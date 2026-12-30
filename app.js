(()=>{var T1=0,lc=1,A1=2;var uh=1,C1=2,En=3,Yn=0,Le=1,An=2,Xn=0,qi=1,cc=2,hc=3,uc=4,R1=5,ui=100,I1=101,P1=102,L1=103,D1=104,U1=200,N1=201,F1=202,O1=203,Yo=204,Zo=205,B1=206,z1=207,k1=208,V1=209,H1=210,G1=211,W1=212,X1=213,q1=214,$o=0,Jo=1,Ko=2,Ji=3,Qo=4,jo=5,ta=6,ea=7,fh=0,Y1=1,Z1=2,qn=0,$1=1,J1=2,K1=3,Q1=4,j1=5,tu=6,eu=7;var dh=300,Ki=301,Qi=302,na=303,ia=304,Kr=306,sa=1e3,pi=1001,ra=1002,on=1003,nu=1004;var js=1005;var pn=1006,fo=1007;var mi=1008;var Pn=1009,ph=1010,mh=1011,Rs=1012,gl=1013,gi=1014,Cn=1015,Us=1016,_l=1017,xl=1018,ji=1020,gh=35902,_h=1021,xh=1022,rn=1023,vh=1024,yh=1025,Yi=1026,ts=1027,Mh=1028,vl=1029,Sh=1030,yl=1031;var Ml=1033,Sr=33776,br=33777,wr=33778,Er=33779,oa=35840,aa=35841,la=35842,ca=35843,ha=36196,ua=37492,fa=37496,da=37808,pa=37809,ma=37810,ga=37811,_a=37812,xa=37813,va=37814,ya=37815,Ma=37816,Sa=37817,ba=37818,wa=37819,Ea=37820,Ta=37821,Tr=36492,Aa=36494,Ca=36495,bh=36283,Ra=36284,Ia=36285,Pa=36286;var Ar=2300,La=2301,po=2302,fc=2400,dc=2401,pc=2402;var iu=3200,su=3201;var wh=0,ru=1,Wn="",be="srgb",rs="srgb-linear",Qr="linear",$t="srgb";var Ii=7680;var mc=519,ou=512,au=513,lu=514,Eh=515,cu=516,hu=517,uu=518,fu=519,gc=35044;var _c="300 es",Rn=2e3,Cr=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,Da=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function du(i,t){return(i%t+t)%t}function go(i,t,e){return(1-e)*i+e*t}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],w=s[1],S=s[4],y=s[7],L=s[2],A=s[5],T=s[8];return r[0]=a*_+o*w+c*L,r[3]=a*m+o*S+c*A,r[6]=a*d+o*y+c*T,r[1]=l*_+h*w+f*L,r[4]=l*m+h*S+f*A,r[7]=l*d+h*y+f*T,r[2]=u*_+p*w+g*L,r[5]=u*m+p*S+g*A,r[8]=u*d+p*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_o.makeScale(t,e)),this}rotate(t){return this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_o=new Dt;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pu(){let i=Rr("canvas");return i.style.display="block",i}var xc={};function ws(i){i in xc||(xc[i]=!0,console.warn(i))}function mu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _u(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===$t&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===$t&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vc=[.64,.33,.3,.6,.15,.06],yc=[.2126,.7152,.0722],Mc=[.3127,.329],Sc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[rs]:{primaries:vc,whitePoint:Mc,transfer:Qr,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:yc,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:vc,whitePoint:Mc,transfer:$t,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:yc,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var Pi,Ua=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pi===void 0&&(Pi=Rr("canvas")),Pi.width=t.width,Pi.height=t.height;let n=Pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vu=0,ke=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=pn,a=mi,o=rn,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Ns(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=dh;ke.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(p+1)/2,L=(d+1)/2,A=(h+u)/4,T=(f+_)/4,C=(g+m)/4;return S>y&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=T/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=C/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=C/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ir(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==p||h!==g){let m=1-o,d=c*u+l*p+h*g+f*_,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let L=Math.sqrt(S),A=Math.atan2(L,d*w);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}let y=o*w;if(c=c*m+u*y,l=l*m+p*y,h=h*m+g*y,f=f*m+_*y,m===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=L,l*=L,h*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*p-l*u,t[e+1]=c*g+h*u+l*f-o*p,t[e+2]=l*g+h*p+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new P,wc=new $n,_i=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),er.subVectors(this.max,ys),Li.subVectors(t.a,ys),Di.subVectors(t.b,ys),Ui.subVectors(t.c,ys),Bn.subVectors(Di,Li),zn.subVectors(Ui,Di),si.subVectors(Li,Ui);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-si.z,si.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,si.z,0,-si.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-si.y,si.x,0];return!yo(e,Li,Di,Ui,er)||(e=[1,0,0,0,1,0,0,0,1],!yo(e,Li,Di,Ui,er))?!1:(nr.crossVectors(Bn,zn),e=[nr.x,nr.y,nr.z],yo(e,Li,Di,Ui,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yn=[new P,new P,new P,new P,new P,new P,new P,new P],en=new P,tr=new _i,Li=new P,Di=new P,Ui=new P,Bn=new P,zn=new P,si=new P,ys=new P,er=new P,nr=new P,ri=new P;function yo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var yu=new _i,Ms=new P,Mo=new P,Is=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Mo)),this.expandByPoint(Ms.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mn=new P,So=new P,ir=new P,kn=new P,bo=new P,sr=new P,wo=new P,Oa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=kn.dot(this.direction),c=-kn.dot(ir),l=kn.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(ir,u),p}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);let n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){bo.subVectors(e,t),sr.subVectors(n,t),wo.crossVectors(bo,sr);let a=this.direction.dot(wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);let c=o*this.direction.dot(sr.crossVectors(kn,sr));if(c<0)return null;let l=o*this.direction.dot(bo.cross(kn));if(l<0||c+l>a)return null;let h=-o*kn.dot(wo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,g=l*h,_=l*f;e[0]=u+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,g=l*h,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,_=o*f;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mu,t,Su)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Vn.crossVectors(n,Be),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Vn.crossVectors(n,Be)),Vn.normalize(),rr.crossVectors(Be,Vn),s[0]=Vn.x,s[4]=rr.x,s[8]=Be.x,s[1]=Vn.y,s[5]=rr.y,s[9]=Be.y,s[2]=Vn.z,s[6]=rr.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],w=n[3],S=n[7],y=n[11],L=n[15],A=s[0],T=s[4],C=s[8],b=s[12],M=s[1],R=s[5],k=s[9],z=s[13],G=s[2],$=s[6],W=s[10],j=s[14],H=s[3],st=s[7],ut=s[11],St=s[15];return r[0]=a*A+o*M+c*G+l*H,r[4]=a*T+o*R+c*$+l*st,r[8]=a*C+o*k+c*W+l*ut,r[12]=a*b+o*z+c*j+l*St,r[1]=h*A+f*M+u*G+p*H,r[5]=h*T+f*R+u*$+p*st,r[9]=h*C+f*k+u*W+p*ut,r[13]=h*b+f*z+u*j+p*St,r[2]=g*A+_*M+m*G+d*H,r[6]=g*T+_*R+m*$+d*st,r[10]=g*C+_*k+m*W+d*ut,r[14]=g*b+_*z+m*j+d*St,r[3]=w*A+S*M+y*G+L*H,r[7]=w*T+S*R+y*$+L*st,r[11]=w*C+S*k+y*W+L*ut,r[15]=w*b+S*z+y*j+L*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*p-n*c*p)+_*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*f-e*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],w=f*m*l-_*u*l+_*c*p-o*m*p-f*c*d+o*u*d,S=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,y=h*_*l-g*f*l+g*o*p-a*_*p-h*o*d+a*f*d,L=g*f*c-h*_*c-g*o*u+a*_*u+h*o*m-a*f*m,A=e*w+n*S+s*y+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=w*T,t[1]=(_*u*r-f*m*r-_*s*p+n*m*p+f*s*d-n*u*d)*T,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*d+n*c*d)*T,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*p-n*c*p)*T,t[4]=S*T,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*T,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*T,t[8]=y*T,t[9]=(g*f*r-h*_*r-g*n*p+e*_*p+h*n*d-e*f*d)*T,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*d+e*o*d)*T,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*p-e*o*p)*T,t[12]=L*T,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*m+e*f*m)*T,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*T,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,g=r*f,_=a*h,m=a*f,d=o*f,w=c*l,S=c*h,y=c*f,L=n.x,A=n.y,T=n.z;return s[0]=(1-(_+d))*L,s[1]=(p+y)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(u+d))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*T,s[9]=(m-w)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ni.set(s[0],s[1],s[2]).length(),a=Ni.set(s[4],s[5],s[6]).length(),o=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let l=1/r,h=1/a,f=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Rn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===Rn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Rn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,p=(n+s)*h,g,_;if(o===Rn)g=(a+r)*f,_=-2*f;else if(o===Cr)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new P,nn=new le,Mu=new P(0,0,0),Su=new P(1,1,1),Vn=new P,rr=new P,Be=new P,Ec=new le,Tc=new $n,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bu=0,Ac=new P,Fi=new $n,Sn=new le,or=new P,Ss=new P,wu=new P,Eu=new $n,Cc=new P(1,0,0),Rc=new P(0,1,0),Ic=new P(0,0,1),Pc={type:"added"},Tu={type:"removed"},Oi={type:"childadded",child:null},Eo={type:"childremoved",child:null},Re=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new mn,n=new $n,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Dt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Ss,or,this.up):Sn.lookAt(or,Ss,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Sn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tu),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new P,bn=new P,To=new P,wn=new P,Bi=new P,zi=new P,Lc=new P,Ao=new P,Co=new P,Ro=new P,Io=new ae,Po=new ae,Lo=new ae,fi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),bn.subVectors(n,e),To.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(bn),c=sn.dot(To),l=bn.dot(bn),h=bn.dot(To),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(a,wn.y),c.addScaledVector(o,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Io.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Io.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Po,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),bn.subVectors(t,e),sn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),sn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),zi.subVectors(r,n),Ao.subVectors(t,n);let c=Bi.dot(Ao),l=zi.dot(Ao);if(c<=0&&l<=0)return e.copy(n);Co.subVectors(t,s);let h=Bi.dot(Co),f=zi.dot(Co);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Bi,a);Ro.subVectors(t,r);let p=Bi.dot(Ro),g=zi.dot(Ro);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(zi,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Lc.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Lc,o);let d=1/(m+_+u);return a=_*d,o=u*d,e.copy(n).addScaledVector(Bi,a).addScaledVector(zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=du(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Wt.fromWorkingColorSpace(Se.copy(this),t),Math.round(we(Se.r*255,0,255))*65536+Math.round(we(Se.g*255,0,255))*256+Math.round(we(Se.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Se.copy(this),e);let n=Se.r,s=Se.g,r=Se.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=be){Wt.fromWorkingColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,s=Se.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ar);let n=go(Hn.h,ar.h,e),s=go(Hn.s,ar.s,e),r=go(Hn.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Bt;Bt.NAMES=Ah;var Au=0,xi=class extends Zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Ns(),this.name="",this.blending=qi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Zo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var he=new P,lr=new wt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}};var Dr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cu=0,Ye=new le,Uo=new Re,ki=new P,ze=new _i,bs=new _i,me=new P,_e=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(ze.min,bs.min),ze.expandByPoint(me),me.addVectors(ze.max,bs.max),ze.expandByPoint(me)):(ze.expandByPoint(bs.min),ze.expandByPoint(bs.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)me.fromBufferAttribute(o,l),c&&(ki.fromBufferAttribute(t,l),me.add(ki)),s=Math.max(s,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,h=new P,f=new P,u=new wt,p=new wt,g=new wt,_=new P,m=new P;function d(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(_),o[b].add(_),o[M].add(_),c[C].add(m),c[b].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,b=w.length;C<b;++C){let M=w[C],R=M.start,k=M.count;for(let z=R,G=R+k;z<G;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new P,y=new P,L=new P,A=new P;function T(C){L.fromBufferAttribute(s,C),A.copy(L);let b=o[C];S.copy(b),S.sub(L.multiplyScalar(L.dot(b))).normalize(),y.crossVectors(A,b);let R=y.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,b=w.length;C<b;++C){let M=w[C],R=M.start,k=M.count;for(let z=R,G=R+k;z<G;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,f=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new De(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dc=new le,oi=new Oa,cr=new Is,Uc=new P,hr=new P,ur=new P,fr=new P,No=new P,dr=new P,Nc=new P,pr=new P,fe=class extends Re{constructor(t=new _e,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(No.fromBufferAttribute(f,t),a?dr.addScaledVector(No,h):dr.addScaledVector(No.sub(e),h))}e.add(dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(cr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(cr,Uc)===null||oi.origin.distanceToSquared(Uc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,L=S;y<L;y+=3){let A=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);s=mr(this,d,t,n,l,h,f,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=mr(this,a,t,n,l,h,f,w,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,L=S;y<L;y+=3){let A=y,T=y+1,C=y+2;s=mr(this,d,t,n,l,h,f,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,S=m+1,y=m+2;s=mr(this,a,t,n,l,h,f,w,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ru(i,t,e,n,s,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Yn,o),c===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,hr),i.getVertexPosition(c,ur),i.getVertexPosition(l,fr);let h=Ru(i,t,e,n,hr,ur,fr,Nc);if(h){let f=new P;fi.getBarycoord(Nc,hr,ur,fr,f),s&&(h.uv=fi.getInterpolatedAttribute(s,o,c,l,f,new wt)),r&&(h.uv1=fi.getInterpolatedAttribute(r,o,c,l,f,new wt)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};fi.getNormal(hr,ur,fr,u.normal),h.face=u,h.barycoord=f}return h}var Ze=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(_,m,d,w,S,y,L,A,T,C,b){let M=y/T,R=L/C,k=y/2,z=L/2,G=A/2,$=T+1,W=C+1,j=0,H=0,st=new P;for(let ut=0;ut<W;ut++){let St=ut*R-z;for(let Ft=0;Ft<$;Ft++){let Kt=Ft*M-k;st[_]=Kt*w,st[m]=St*S,st[d]=G,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[d]=A>0?1:-1,h.push(st.x,st.y,st.z),f.push(Ft/T),f.push(1-ut/C),j+=1}}for(let ut=0;ut<C;ut++)for(let St=0;St<T;St++){let Ft=u+St+$*ut,Kt=u+St+$*(ut+1),q=u+(St+1)+$*(ut+1),tt=u+(St+1)+$*ut;c.push(Ft,Kt,tt),c.push(Kt,q,tt),H+=6}o.addGroup(p,H,b),p+=H,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Pu={clone:es,merge:Ae},Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new P,Fc=new wt,Oc=new wt,Ce=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Oc),e.subVectors(Oc,Fc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vi=-90,Hi=1,Ba=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Vi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Vi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Vi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Vi,Hi,t,e);o.layers=this.layers,this.add(o);let c=new Ce(Vi,Hi,t,e);c.layers=this.layers,this.add(c);let l=new Ce(Vi,Hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends ke{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Xn});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=pn),new Ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=new P,Uu=new P,Nu=new Dt,Tn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fo.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new Is,gr=new P,Ps=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],w=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,m-p,y-d).normalize(),n[1].setComponents(c+r,u+l,m+p,y+d).normalize(),n[2].setComponents(c+a,u+h,m+g,y+w).normalize(),n[3].setComponents(c-a,u-h,m-g,y-w).normalize(),n[4].setComponents(c-o,u-f,m-_,y-S).normalize(),e===Rn)n[5].setComponents(c+o,u+f,m+_,y+S).normalize();else if(e===Cr)n[5].setComponents(o,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gr.x=s.normal.x>0?t.max.x:t.min.x,gr.y=s.normal.y>0?t.max.y:t.min.y,gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fu(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Dn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*u-a;for(let S=0;S<l;S++){let y=S*f-r;g.push(y,-w,0),_.push(0,0,1),m.push(S/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<o;w++){let S=w+l*d,y=w+l*(d+1),L=w+1+l*(d+1),A=w+1+l*d;p.push(S,y,A),p.push(y,L,A)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Ff=`struct PhysicalMaterial {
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
}`,Of=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,od=`#ifdef USE_NORMALMAP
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
#endif`,ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sd=`float getShadowMask() {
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
}`,bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wd=`#ifdef USE_SKINNING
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
#endif`,Ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Td=`#ifdef USE_SKINNING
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
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`#include <common>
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
}`,Wd=`#if DEPTH_PACKING == 3200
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
}`,Xd=`#define DISTANCE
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
}`,qd=`#define DISTANCE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`uniform float scale;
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
}`,Jd=`uniform vec3 diffuse;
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
}`,Kd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,jd=`#define LAMBERT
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
}`,tp=`#define LAMBERT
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
}`,ep=`#define MATCAP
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
}`,np=`#define MATCAP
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
}`,ip=`#define NORMAL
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
}`,sp=`#define NORMAL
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
}`,rp=`#define PHONG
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
}`,op=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,lp=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,hp=`#define TOON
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
}`,up=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 color;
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
}`,mp=`uniform float rotation;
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
}`,gp=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Ou,alphahash_pars_fragment:Bu,alphamap_fragment:zu,alphamap_pars_fragment:ku,alphatest_fragment:Vu,alphatest_pars_fragment:Hu,aomap_fragment:Gu,aomap_pars_fragment:Wu,batching_pars_vertex:Xu,batching_vertex:qu,begin_vertex:Yu,beginnormal_vertex:Zu,bsdfs:$u,iridescence_fragment:Ju,bumpmap_pars_fragment:Ku,clipping_planes_fragment:Qu,clipping_planes_pars_fragment:ju,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:ff,emissivemap_pars_fragment:df,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:_f,envmap_pars_fragment:xf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:If,envmap_vertex:yf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:bf,fog_pars_fragment:wf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:zf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Gf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Jf,morphcolor_vertex:Kf,morphnormal_vertex:Qf,morphtarget_pars_vertex:jf,morphtarget_vertex:td,normal_fragment_begin:ed,normal_fragment_maps:nd,normal_pars_fragment:id,normal_pars_vertex:sd,normal_vertex:rd,normalmap_pars_fragment:od,clearcoat_normal_fragment_begin:ad,clearcoat_normal_fragment_maps:ld,clearcoat_pars_fragment:cd,iridescence_pars_fragment:hd,opaque_fragment:ud,packing:fd,premultiplied_alpha_fragment:dd,project_vertex:pd,dithering_fragment:md,dithering_pars_fragment:gd,roughnessmap_fragment:_d,roughnessmap_pars_fragment:xd,shadowmap_pars_fragment:vd,shadowmap_pars_vertex:yd,shadowmap_vertex:Md,shadowmask_pars_fragment:Sd,skinbase_vertex:bd,skinning_pars_vertex:wd,skinning_vertex:Ed,skinnormal_vertex:Td,specularmap_fragment:Ad,specularmap_pars_fragment:Cd,tonemapping_fragment:Rd,tonemapping_pars_fragment:Id,transmission_fragment:Pd,transmission_pars_fragment:Ld,uv_pars_fragment:Dd,uv_pars_vertex:Ud,uv_vertex:Nd,worldpos_vertex:Fd,background_vert:Od,background_frag:Bd,backgroundCube_vert:zd,backgroundCube_frag:kd,cube_vert:Vd,cube_frag:Hd,depth_vert:Gd,depth_frag:Wd,distanceRGBA_vert:Xd,distanceRGBA_frag:qd,equirect_vert:Yd,equirect_frag:Zd,linedashed_vert:$d,linedashed_frag:Jd,meshbasic_vert:Kd,meshbasic_frag:Qd,meshlambert_vert:jd,meshlambert_frag:tp,meshmatcap_vert:ep,meshmatcap_frag:np,meshnormal_vert:ip,meshnormal_frag:sp,meshphong_vert:rp,meshphong_frag:op,meshphysical_vert:ap,meshphysical_frag:lp,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:up,points_frag:fp,shadow_vert:dp,shadow_frag:pp,sprite_vert:mp,sprite_frag:gp},et={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},dn={basic:{uniforms:Ae([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ae([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ae([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ae([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ae([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ae([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ae([et.points,et.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ae([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ae([et.common,et.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ae([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ae([et.sprite,et.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Ae([et.common,et.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Ae([et.lights,et.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};dn.physical={uniforms:Ae([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var _r={r:0,b:0,g:0},li=new mn,_p=new le;function xp(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1,y=g(w);y===null?d(o,c):y&&y.isColor&&(d(y,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let y=g(S);y&&(y.isCubeTexture||y.mapping===Kr)?(h===void 0&&(h=new fe(new Ze(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:es(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),li.copy(S.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_p.makeRotationFromEuler(li)),h.material.toneMapped=Wt.getTransfer(y.colorSpace)!==$t,(f!==y||u!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new fe(new Dn(2,2),new gn({name:"BackgroundMaterial",uniforms:es(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(y.colorSpace)!==$t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,S){w.getRGB(_r,Ch(i)),n.buffers.color.setClear(_r.r,_r.g,_r.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,d(o,c)},render:_,addToRenderList:m}}function vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,R,k,z,G){let $=!1,W=f(z,k,R);r!==W&&(r=W,l(r.object)),$=p(M,z,k,G),$&&g(M,z,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(M,R,k,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,R,k){let z=k.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let $=G[R.id];$===void 0&&($={},G[R.id]=$);let W=$[z];return W===void 0&&(W=u(c()),$[z]=W),W}function u(M){let R=[],k=[],z=[];for(let G=0;G<e;G++)R[G]=0,k[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,R,k,z){let G=r.attributes,$=R.attributes,W=0,j=k.getAttributes();for(let H in j)if(j[H].location>=0){let ut=G[H],St=$[H];if(St===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(M,R,k,z){let G={},$=R.attributes,W=0,j=k.getAttributes();for(let H in j)if(j[H].location>=0){let ut=$[H];ut===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),G[H]=St,W++}r.attributes=G,r.attributesNum=W,r.index=z}function _(){let M=r.newAttributes;for(let R=0,k=M.length;R<k;R++)M[R]=0}function m(M){d(M,0)}function d(M,R){let k=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;k[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),G[M]!==R&&(i.vertexAttribDivisor(M,R),G[M]=R)}function w(){let M=r.newAttributes,R=r.enabledAttributes;for(let k=0,z=R.length;k<z;k++)R[k]!==M[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function S(M,R,k,z,G,$,W){W===!0?i.vertexAttribIPointer(M,R,k,G,$):i.vertexAttribPointer(M,R,k,z,G,$)}function y(M,R,k,z){_();let G=z.attributes,$=k.getAttributes(),W=R.defaultAttributeValues;for(let j in $){let H=$[j];if(H.location>=0){let st=G[j];if(st===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ut=st.normalized,St=st.itemSize,Ft=t.get(st);if(Ft===void 0)continue;let Kt=Ft.buffer,q=Ft.type,tt=Ft.bytesPerElement,vt=q===i.INT||q===i.UNSIGNED_INT||st.gpuType===gl;if(st.isInterleavedBufferAttribute){let rt=st.data,At=rt.stride,It=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<H.locationSize;Ot++)d(H.location+Ot,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)m(H.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Ot=0;Ot<H.locationSize;Ot++)S(H.location+Ot,St/H.locationSize,q,ut,At*tt,(It+St/H.locationSize*Ot)*tt,vt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)d(H.location+rt,st.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let rt=0;rt<H.locationSize;rt++)S(H.location+rt,St/H.locationSize,q,ut,St*tt,St/H.locationSize*rt*tt,vt)}}else if(W!==void 0){let ut=W[j];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(H.location,ut);break;case 3:i.vertexAttrib3fv(H.location,ut);break;case 4:i.vertexAttrib4fv(H.location,ut);break;default:i.vertexAttrib1fv(H.location,ut)}}}}w()}function L(){C();for(let M in n){let R=n[M];for(let k in R){let z=R[k];for(let G in z)h(z[G].object),delete z[G];delete R[k]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let k in R){let z=R[k];for(let G in z)h(z[G].object),delete z[G];delete R[k]}delete n[M.id]}function T(M){for(let R in n){let k=n[R];if(k[M.id]===void 0)continue;let z=k[M.id];for(let G in z)h(z[G].object),delete z[G];delete k[M.id]}}function C(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function yp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==rn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function Sp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,S=w*4,y=d.clippingState||null;c.value=y,y=h(g,u,S,p);for(let L=0;L!==S;++L)y[L]=e[L];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,y=p;S!==_;++S,y+=4)a.copy(f[S]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function bp(i){let t=new WeakMap;function e(a,o){return o===na?a.mapping=Ki:o===ia&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===na||o===ia)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new za(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Or=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wi=4,Bc=[.125,.215,.35,.446,.526,.582],di=20,Oo=new Or,zc=new Bt,Bo=null,zo=0,ko=0,Vo=!1,hi=(1+Math.sqrt(5))/2,Gi=1/hi,kc=[new P(-hi,Gi,0),new P(hi,Gi,0),new P(-Gi,0,hi),new P(Gi,0,hi),new P(0,hi,-Gi),new P(0,hi,Gi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bo,zo,ko),this._renderer.xr.enabled=Vo,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Us,format:rn,colorSpace:rs,depthBuffer:!1},s=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wp(r)),this._blurMaterial=Ep(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,s){let o=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(zc),h.toneMapping=qn,h.autoClear=!1;let p=new an({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new fe(new Ze,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(zc),_=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):w===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let S=this._cubeSize;xr(s,w*S,d>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Oo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new fe(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);let d=[],w=0;for(let T=0;T<di;++T){let C=T/_,b=Math.exp(-C*C/2);d.push(b),T===0?w+=b:T<m&&(w+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let y=this._sizeLods[s],L=3*y*(s>S-Wi?s-S+Wi:0),A=4*(this._cubeSize-y);xr(e,L,A,3*y,2*y),c.setRenderTarget(e),c.render(f,Oo)}};function wp(i){let t=[],e=[],n=[],s=i,r=i-Wi+1+Bc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Wi?c=Bc[a-i+Wi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),S=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,C=A>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];w.set(b,_*g*A),S.set(u,m*g*A);let M=[A,A,A,A,A,A];y.set(M,d*g*A)}let L=new _e;L.setAttribute("position",new De(w,_)),L.setAttribute("uv",new De(S,m)),L.setAttribute("faceIndex",new De(y,d)),t.push(L),s>Wi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ep(i,t,e){let n=new Float32Array(di),s=new P(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Hc(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Gc(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function Tp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===na||c===ia,h=c===Ki||c===Qi;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Br(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Br(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ap(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cp(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(f){let u=[],p=f.index,g=f.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let S=0,y=w.length;S<y;S+=3){let L=w[S+0],A=w[S+1],T=w[S+2];u.push(L,A,A,T,T,L)}}else if(g!==void 0){let w=g.array;_=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){let L=S+0,A=S+1,T=S+2;u.push(L,A,A,T,T,L)}}else return;let m=new(Th(u)?Ur:Dr)(u,1);m.version=_;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Rp(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function f(u,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ip(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pp(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*L*4*f),T=new Pr(A,y,L,f);T.type=Cn,T.needsUpdate=!0;let C=S*4;for(let M=0;M<f;M++){let R=m[M],k=d[M],z=w[M],G=y*L*4*M;for(let $=0;$<R.count;$++){let W=$*C;p===!0&&(s.fromBufferAttribute(R,$),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),g===!0&&(s.fromBufferAttribute(k,$),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),_===!0&&(s.fromBufferAttribute(z,$),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new wt(y,L)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Lp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var zr=class extends ke{constructor(t,e,n,s,r,a,o,c,l,h=Yi){if(h!==Yi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yi&&(n=gi),n===void 0&&h===ts&&(n=ji),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ih=new ke,Wc=new zr(1,1),Ph=new Pr,Lh=new Fa,Dh=new Fr,Xc=[],qc=[],Yc=new Float32Array(16),Zc=new Float32Array(9),$c=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xc[s];if(r===void 0&&(r=new Float32Array(s),Xc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function Op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;$c.set(n),i.uniformMatrix2fv(this.addr,!1,$c),pe(e,n)}}function Bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),pe(e,n)}}function zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(de(e,n))return;Yc.set(n),i.uniformMatrix4fv(this.addr,!1,Yc),pe(e,n)}}function kp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wc.compareFunction=Eh,r=Wc):r=Ih,e.setTexture2D(t||r,s)}function $p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function Jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dh,s)}function Kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function Qp(i){switch(i){case 5126:return Dp;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return Bp;case 35676:return zp;case 5124:case 35670:return kp;case 35667:case 35671:return Vp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function jp(i,t){i.uniform1fv(this.addr,t)}function t0(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function e0(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function n0(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function i0(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s0(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r0(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o0(i,t){i.uniform1iv(this.addr,t)}function a0(i,t){i.uniform2iv(this.addr,t)}function l0(i,t){i.uniform3iv(this.addr,t)}function c0(i,t){i.uniform4iv(this.addr,t)}function h0(i,t){i.uniform1uiv(this.addr,t)}function u0(i,t){i.uniform2uiv(this.addr,t)}function f0(i,t){i.uniform3uiv(this.addr,t)}function d0(i,t){i.uniform4uiv(this.addr,t)}function p0(i,t,e){let n=this.cache,s=t.length,r=jr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ih,r[a])}function m0(i,t,e){let n=this.cache,s=t.length,r=jr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lh,r[a])}function g0(i,t,e){let n=this.cache,s=t.length,r=jr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Dh,r[a])}function _0(i,t,e){let n=this.cache,s=t.length,r=jr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ph,r[a])}function x0(i){switch(i){case 5126:return jp;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}var ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qp(e.type)}},Va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x0(e.type)}},Ha=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ho=/(\w+)(\])?(\[|\.)?/g;function Jc(i,t){i.seq.push(t),i.map[t.id]=t}function v0(i,t,e){let n=i.name,s=n.length;for(Ho.lastIndex=0;;){let r=Ho.exec(n),a=Ho.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Jc(e,l===void 0?new ka(o,i,t):new Va(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ha(o),Jc(e,f)),e=f}}}var $i=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);v0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y0=37297,M0=0;function S0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qc=new Dt;function b0(i){Wt._getMatrix(Qc,Wt.workingColorSpace,i);let t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S0(i.getShaderSource(t),a)}else return s}function w0(i,t){let e=b0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(i,t){let e;switch(t){case $1:e="Linear";break;case J1:e="Reinhard";break;case K1:e="Cineon";break;case Q1:e="ACESFilmic";break;case tu:e="AgX";break;case eu:e="Neutral";break;case j1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vr=new P;function T0(){Wt.getLuminanceCoefficients(vr);let i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function C0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Es(i){return i!==""}function th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(I0,L0)}var P0=new Map;function L0(i,t){let e=Nt[t];if(e===void 0){let n=P0.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(i){return i.replace(D0,U0)}function U0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function N0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===C1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function F0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Qi:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function B0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case Y1:t="ENVMAP_BLENDING_MIX";break;case Z1:t="ENVMAP_BLENDING_ADD";break}return t}function z0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=N0(e),l=F0(e),h=O0(e),f=B0(e),u=z0(e),p=A0(e),g=C0(r),_=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(m=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==qn?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=Ga(a),a=th(a,e),a=eh(a,e),o=Ga(o),o=th(o,e),o=eh(o,e),a=nh(a),o=nh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=w+m+a,y=w+d+o,L=Kc(s,s.VERTEX_SHADER,S),A=Kc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(L).trim(),G=s.getShaderInfoLog(A).trim(),$=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{let j=jc(s,L,"vertex"),H=jc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+j+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:$,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(L),s.deleteShader(A),C=new $i(s,_),b=R0(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,y0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}var V0=0,Wa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xa(t),e.set(t,n)),n}},Xa=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function H0(i,t,e,n,s,r,a){let o=new Lr,c=new Wa,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,k,z){let G=k.fog,$=z.geometry,W=b.isMeshStandardMaterial?k.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),H=j&&j.mapping===Kr?j.image.height:null,st=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=ut!==void 0?ut.length:0,Ft=0;$.morphAttributes.position!==void 0&&(Ft=1),$.morphAttributes.normal!==void 0&&(Ft=2),$.morphAttributes.color!==void 0&&(Ft=3);let Kt,q,tt,vt;if(st){let Zt=dn[st];Kt=Zt.vertexShader,q=Zt.fragmentShader}else Kt=b.vertexShader,q=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),vt=c.getFragmentShaderID(b);let rt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,re=!!b.map,Ht=!!b.matcap,ce=!!j,N=!!b.aoMap,Xe=!!b.lightMap,zt=!!b.bumpMap,kt=!!b.normalMap,Et=!!b.displacementMap,te=!!b.emissiveMap,bt=!!b.metalnessMap,E=!!b.roughnessMap,x=b.anisotropy>0,F=b.clearcoat>0,Y=b.dispersion>0,J=b.iridescence>0,X=b.sheen>0,yt=b.transmission>0,ot=x&&!!b.anisotropyMap,ft=F&&!!b.clearcoatMap,Gt=F&&!!b.clearcoatNormalMap,K=F&&!!b.clearcoatRoughnessMap,dt=J&&!!b.iridescenceMap,Tt=J&&!!b.iridescenceThicknessMap,Ct=X&&!!b.sheenColorMap,pt=X&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Ut=!!b.specularColorMap,Qt=!!b.specularIntensityMap,I=yt&&!!b.transmissionMap,it=yt&&!!b.thicknessMap,V=!!b.gradientMap,Z=!!b.alphaMap,ct=b.alphaTest>0,at=!!b.alphaHash,Pt=!!b.extensions,oe=qn;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(oe=i.toneMapping);let ye={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:q,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:rs,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:Ht,envMap:ce,envMapMode:ce&&j.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Xe,bumpMap:zt,normalMap:kt,displacementMap:u&&Et,emissiveMap:te,normalMapObjectSpace:kt&&b.normalMapType===ru,normalMapTangentSpace:kt&&b.normalMapType===wh,metalnessMap:bt,roughnessMap:E,anisotropy:x,anisotropyMap:ot,clearcoat:F,clearcoatMap:ft,clearcoatNormalMap:Gt,clearcoatRoughnessMap:K,dispersion:Y,iridescence:J,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Ut,specularIntensityMap:Qt,transmission:yt,transmissionMap:I,thicknessMap:it,gradientMap:V,opaque:b.transparent===!1&&b.blending===qi&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:at,combine:b.combine,mapUv:re&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:Xe&&_(b.lightMap.channel),bumpMapUv:zt&&_(b.bumpMap.channel),normalMapUv:kt&&_(b.normalMap.channel),displacementMapUv:Et&&_(b.displacementMap.channel),emissiveMapUv:te&&_(b.emissiveMap.channel),metalnessMapUv:bt&&_(b.metalnessMap.channel),roughnessMapUv:E&&_(b.roughnessMap.channel),anisotropyMapUv:ot&&_(b.anisotropyMap.channel),clearcoatMapUv:ft&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(b.sheenRoughnessMap.channel),specularMapUv:Vt&&_(b.specularMap.channel),specularColorMapUv:Ut&&_(b.specularColorMap.channel),specularIntensityMapUv:Qt&&_(b.specularIntensityMap.channel),transmissionMapUv:I&&_(b.transmissionMap.channel),thicknessMapUv:it&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(kt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(re||Z),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===$t,decodeVideoTextureEmissive:te&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===$t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Le,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],R;if(M){let k=dn[M];R=Pu.clone(k.uniforms)}else R=b.uniforms;return R}function L(b,M){let R;for(let k=0,z=h.length;k<z;k++){let G=h[k];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new k0(i,M,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:L,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:C}}function G0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,g,_,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=m),t++,d}function o(f,u,p,g,_,m){let d=a(f,u,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,g,_,m){let d=a(f,u,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||W0),n.length>1&&n.sort(u||sh),s.length>1&&s.sort(u||sh)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function X0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rh,i.set(n,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z0=0;function $0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J0(i){let t=new q0,e=Y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new le,a=new le;function o(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,S=0,y=0,L=0,A=0,T=0;l.sort($0);for(let b=0,M=l.length;b<M;b++){let R=l[b],k=R.color,z=R.intensity,G=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*z,f+=k.g*z,u+=k.b*z;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],z);T++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[_]=W;let j=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,j.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=j.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=$,y++}_++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(k).multiplyScalar(z),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let j=R.shadow,H=e.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(z),W.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==L||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=L,C.numLightProbes=T,n.version=Z0++)}function c(l,h){let f=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let S=l[d];if(S.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function oh(i){let t=new J0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function K0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new oh(i),t.set(s,[o])):r>=a.length?(o=new oh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qa=class extends xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`;function t2(i,t,e){let n=new Ps,s=new wt,r=new wt,a=new ae,o=new qa({depthPacking:su}),c=new Ya,l={},h=e.maxTextureSize,f={[Yn]:Le,[Le]:Yn,[An]:An},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Q0,fragmentShader:j0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let d=this.type;this.render=function(A,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=d!==En&&this.type===En,G=d===En&&this.type!==En;for(let $=0,W=A.length;$<W;$++){let j=A[$],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let st=H.getFrameExtents();if(s.multiply(st),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||z===!0||G===!0){let St=this.type!==En?{minFilter:on,magFilter:on}:{};H.map!==null&&H.map.dispose(),H.map=new Ln(s.x,s.y,St),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ut=H.getViewportCount();for(let St=0;St<ut;St++){let Ft=H.getViewport(St);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),k.viewport(a),H.updateMatrices(j,St),n=H.getFrustum(),y(T,C,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===En&&w(H,C),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,R)};function w(A,T){let C=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,C,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,C,p,_,null)}function S(A,T,C,b){let M=null,R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=M.uuid,z=T.uuid,G=l[k];G===void 0&&(G={},l[k]=G);let $=G[z];$===void 0&&($=M.clone(),G[z]=$,T.addEventListener("dispose",L)),M=$}if(M.visible=T.visible,M.wireframe=T.wireframe,b===En?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=C}return M}function y(A,T,C,b,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===En)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let z=t.update(A),G=A.material;if(Array.isArray(G)){let $=z.groups;for(let W=0,j=$.length;W<j;W++){let H=$[W],st=G[H.materialIndex];if(st&&st.visible){let ut=S(A,st,b,M);A.onBeforeShadow(i,A,T,C,z,ut,H),i.renderBufferDirect(C,null,z,ut,A,H),A.onAfterShadow(i,A,T,C,z,ut,H)}}}else if(G.visible){let $=S(A,G,b,M);A.onBeforeShadow(i,A,T,C,z,$,null),i.renderBufferDirect(C,null,z,$,A,null),A.onAfterShadow(i,A,T,C,z,$,null)}}let k=A.children;for(let z=0,G=k.length;z<G;z++)y(k[z],T,C,b,M)}function L(A){A.target.removeEventListener("dispose",L);for(let C in l){let b=l[C],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var e2={[$o]:Jo,[Ko]:ta,[Qo]:ea,[Ji]:jo,[Jo]:$o,[ta]:Ko,[ea]:Qo,[jo]:Ji};function n2(i,t){function e(){let I=!1,it=new ae,V=null,Z=new ae(0,0,0,0);return{setMask:function(ct){V!==ct&&!I&&(i.colorMask(ct,ct,ct,ct),V=ct)},setLocked:function(ct){I=ct},setClear:function(ct,at,Pt,oe,ye){ye===!0&&(ct*=oe,at*=oe,Pt*=oe),it.set(ct,at,Pt,oe),Z.equals(it)===!1&&(i.clearColor(ct,at,Pt,oe),Z.copy(it))},reset:function(){I=!1,V=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,V=null,Z=null,ct=null;return{setReversed:function(at){if(it!==at){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let oe=ct;ct=null,this.setClear(oe)}it=at},getReversed:function(){return it},setTest:function(at){at?rt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(at){V!==at&&!I&&(i.depthMask(at),V=at)},setFunc:function(at){if(it&&(at=e2[at]),Z!==at){switch(at){case $o:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=at}},setLocked:function(at){I=at},setClear:function(at){ct!==at&&(it&&(at=1-at),i.clearDepth(at),ct=at)},reset:function(){I=!1,V=null,Z=null,ct=null,it=!1}}}function s(){let I=!1,it=null,V=null,Z=null,ct=null,at=null,Pt=null,oe=null,ye=null;return{setTest:function(Zt){I||(Zt?rt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Zt){it!==Zt&&!I&&(i.stencilMask(Zt),it=Zt)},setFunc:function(Zt,je,xn){(V!==Zt||Z!==je||ct!==xn)&&(i.stencilFunc(Zt,je,xn),V=Zt,Z=je,ct=xn)},setOp:function(Zt,je,xn){(at!==Zt||Pt!==je||oe!==xn)&&(i.stencilOp(Zt,je,xn),at=Zt,Pt=je,oe=xn)},setLocked:function(Zt){I=Zt},setClear:function(Zt){ye!==Zt&&(i.clearStencil(Zt),ye=Zt)},reset:function(){I=!1,it=null,V=null,Z=null,ct=null,at=null,Pt=null,oe=null,ye=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,S=null,y=null,L=null,A=null,T=new Bt(0,0,0),C=0,b=!1,M=null,R=null,k=null,z=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=j>=2);let st=null,ut={},St=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Kt=new ae().fromArray(St),q=new ae().fromArray(Ft);function tt(I,it,V,Z){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(I,at),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<V;Pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(it+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let vt={};vt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Ji),zt(!1),kt(lc),rt(i.CULL_FACE),N(Xn);function rt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function At(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function It(I,it){return f[I]!==it?(i.bindFramebuffer(I,it),f[I]=it,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Ot(I,it){let V=p,Z=!1;if(I){V=u.get(it),V===void 0&&(V=[],u.set(it,V));let ct=I.textures;if(V.length!==ct.length||V[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Pt=ct.length;at<Pt;at++)V[at]=i.COLOR_ATTACHMENT0+at;V.length=ct.length,Z=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Z=!0);Z&&i.drawBuffers(V)}function re(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let Ht={[ui]:i.FUNC_ADD,[I1]:i.FUNC_SUBTRACT,[P1]:i.FUNC_REVERSE_SUBTRACT};Ht[L1]=i.MIN,Ht[D1]=i.MAX;let ce={[U1]:i.ZERO,[N1]:i.ONE,[F1]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[H1]:i.SRC_ALPHA_SATURATE,[k1]:i.DST_COLOR,[B1]:i.DST_ALPHA,[O1]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[V1]:i.ONE_MINUS_DST_COLOR,[z1]:i.ONE_MINUS_DST_ALPHA,[G1]:i.CONSTANT_COLOR,[W1]:i.ONE_MINUS_CONSTANT_COLOR,[X1]:i.CONSTANT_ALPHA,[q1]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,it,V,Z,ct,at,Pt,oe,ye,Zt){if(I===Xn){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),I!==R1){if(I!==m||Zt!==b){if((d!==ui||y!==ui)&&(i.blendEquation(i.FUNC_ADD),d=ui,y=ui),Zt)switch(I){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,S=null,L=null,A=null,T.set(0,0,0),C=0,m=I,b=Zt}return}ct=ct||it,at=at||V,Pt=Pt||Z,(it!==d||ct!==y)&&(i.blendEquationSeparate(Ht[it],Ht[ct]),d=it,y=ct),(V!==w||Z!==S||at!==L||Pt!==A)&&(i.blendFuncSeparate(ce[V],ce[Z],ce[at],ce[Pt]),w=V,S=Z,L=at,A=Pt),(oe.equals(T)===!1||ye!==C)&&(i.blendColor(oe.r,oe.g,oe.b,ye),T.copy(oe),C=ye),m=I,b=!1}function Xe(I,it){I.side===An?At(i.CULL_FACE):rt(i.CULL_FACE);let V=I.side===Le;it&&(V=!V),zt(V),I.blending===qi&&I.transparent===!1?N(Xn):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function kt(I){I!==T1?(rt(i.CULL_FACE),I!==R&&(I===lc?i.cullFace(i.BACK):I===A1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),R=I}function Et(I){I!==k&&(W&&i.lineWidth(I),k=I)}function te(I,it,V){I?(rt(i.POLYGON_OFFSET_FILL),(z!==it||G!==V)&&(i.polygonOffset(it,V),z=it,G=V)):At(i.POLYGON_OFFSET_FILL)}function bt(I){I?rt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+$-1),st!==I&&(i.activeTexture(I),st=I)}function x(I,it,V){V===void 0&&(st===null?V=i.TEXTURE0+$-1:V=st);let Z=ut[V];Z===void 0&&(Z={type:void 0,texture:void 0},ut[V]=Z),(Z.type!==I||Z.texture!==it)&&(st!==V&&(i.activeTexture(V),st=V),i.bindTexture(I,it||vt[I]),Z.type=I,Z.texture=it)}function F(){let I=ut[st];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(I){Kt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Kt.copy(I))}function pt(I){q.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function Vt(I,it){let V=l.get(it);V===void 0&&(V=new WeakMap,l.set(it,V));let Z=V.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(it,I.name),V.set(I,Z))}function Ut(I,it){let Z=l.get(it).get(I);c.get(it)!==Z&&(i.uniformBlockBinding(it,Z,I.__bindingPointIndex),c.set(it,Z))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ut={},f={},u=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,S=null,y=null,L=null,A=null,T=new Bt(0,0,0),C=0,b=!1,M=null,R=null,k=null,z=null,G=null,Kt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:It,drawBuffers:Ot,useProgram:re,setBlending:N,setMaterial:Xe,setFlipSided:zt,setCullFace:kt,setLineWidth:Et,setPolygonOffset:te,setScissorTest:bt,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Ut,texStorage2D:Gt,texStorage3D:K,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Ct,viewport:pt,reset:Qt}}function ah(i,t,e,n){let s=i2(n);switch(e){case _h:return i*t;case vh:return i*t;case yh:return i*t*2;case Mh:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(t,8)/4;case oa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tr:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i2(i){switch(i){case Pn:case ph:return{byteLength:1,components:1};case Rs:case mh:case Us:return{byteLength:2,components:1};case _l:case xl:return{byteLength:2,components:4};case gi:case gl:case Cn:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Rr("canvas")}function _(E,x,F){let Y=1,J=bt(E);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(Y*J.width),yt=Math.floor(Y*J.height);f===void 0&&(f=g(X,yt));let ot=x?g(X,yt):f;return ot.width=X,ot.height=yt,ot.getContext("2d").drawImage(E,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+yt+")."),ot}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,F,Y,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=x;if(x===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),x===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){let yt=J?Qr:Wt.getTransfer(Y);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=yt===$t?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(E,x){let F;return E?x===null||x===gi||x===ji?F=i.DEPTH24_STENCIL8:x===Cn?F=i.DEPTH32F_STENCIL8:x===Rs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gi||x===ji?F=i.DEPTH_COMPONENT24:x===Cn?F=i.DEPTH_COMPONENT32F:x===Rs&&(F=i.DEPTH_COMPONENT16),F}function L(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==on&&E.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),C(x),x.isVideoTexture&&h.delete(x)}function T(E){let x=E.target;x.removeEventListener("dispose",T),M(x)}function C(E){let x=n.get(E);if(x.__webglInit===void 0)return;let F=E.source,Y=u.get(F);if(Y){let J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(E),Object.keys(Y).length===0&&u.delete(F)}n.remove(E)}function b(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let F=E.source,Y=u.get(F);delete Y[x.__cacheKey],a.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=E.textures;for(let Y=0,J=F.length;Y<J;Y++){let X=n.get(F[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(E)}let R=0;function k(){R=0}function z(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function G(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function $(E,x){let F=n.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,E,x);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function W(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function j(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function H(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){tt(F,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let st={[sa]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},ut={[on]:i.NEAREST,[nu]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},St={[ou]:i.NEVER,[fu]:i.ALWAYS,[au]:i.LESS,[Eh]:i.LEQUAL,[lu]:i.EQUAL,[uu]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function Ft(E,x){if(x.type===Cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===fo||x.magFilter===js||x.magFilter===mi||x.minFilter===pn||x.minFilter===fo||x.minFilter===js||x.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,st[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,st[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,st[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ut[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===on||x.minFilter!==js&&x.minFilter!==mi||x.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let Y=x.source,J=u.get(Y);J===void 0&&(J={},u.set(Y,J));let X=G(x);if(X!==E.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[X].usedTimes++;let yt=J[E.__cacheKey];yt!==void 0&&(J[E.__cacheKey].usedTimes--,yt.usedTimes===0&&b(x)),E.__cacheKey=X,E.__webglTexture=J[X].texture}return F}function q(E,x,F){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let J=Kt(E,x),X=x.source;e.bindTexture(Y,E.__webglTexture,i.TEXTURE0+F);let yt=n.get(X);if(X.version!==yt.__version||J===!0){e.activeTexture(i.TEXTURE0+F);let ot=Wt.getPrimaries(Wt.workingColorSpace),ft=x.colorSpace===Wn?null:Wt.getPrimaries(x.colorSpace),Gt=x.colorSpace===Wn||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let K=_(x.image,!1,s.maxTextureSize);K=te(x,K);let dt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),Ct=S(x.internalFormat,dt,Tt,x.colorSpace,x.isVideoTexture);Ft(Y,x);let pt,Vt=x.mipmaps,Ut=x.isVideoTexture!==!0,Qt=yt.__version===void 0||J===!0,I=X.dataReady,it=L(x,K);if(x.isDepthTexture)Ct=y(x.format===ts,x.type),Qt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,Ct,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Ct,K.width,K.height,0,dt,Tt,null));else if(x.isDataTexture)if(Vt.length>0){Ut&&Qt&&e.texStorage2D(i.TEXTURE_2D,it,Ct,Vt[0].width,Vt[0].height);for(let V=0,Z=Vt.length;V<Z;V++)pt=Vt[V],Ut?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,V,Ct,pt.width,pt.height,0,dt,Tt,pt.data);x.generateMipmaps=!1}else Ut?(Qt&&e.texStorage2D(i.TEXTURE_2D,it,Ct,K.width,K.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,dt,Tt,K.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,K.width,K.height,0,dt,Tt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ut&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ct,Vt[0].width,Vt[0].height,K.depth);for(let V=0,Z=Vt.length;V<Z;V++)if(pt=Vt[V],x.format!==rn)if(dt!==null)if(Ut){if(I)if(x.layerUpdates.size>0){let ct=ah(pt.width,pt.height,x.format,x.type);for(let at of x.layerUpdates){let Pt=pt.data.subarray(at*ct/pt.data.BYTES_PER_ELEMENT,(at+1)*ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,at,pt.width,pt.height,1,dt,Pt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,K.depth,dt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Ct,pt.width,pt.height,K.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,K.depth,dt,Tt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,Ct,pt.width,pt.height,K.depth,0,dt,Tt,pt.data)}else{Ut&&Qt&&e.texStorage2D(i.TEXTURE_2D,it,Ct,Vt[0].width,Vt[0].height);for(let V=0,Z=Vt.length;V<Z;V++)pt=Vt[V],x.format!==rn?dt!==null?Ut?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,V,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(i.TEXTURE_2D,V,Ct,pt.width,pt.height,0,dt,Tt,pt.data)}else if(x.isDataArrayTexture)if(Ut){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ct,K.width,K.height,K.depth),I)if(x.layerUpdates.size>0){let V=ah(K.width,K.height,x.format,x.type);for(let Z of x.layerUpdates){let ct=K.data.subarray(Z*V/K.data.BYTES_PER_ELEMENT,(Z+1)*V/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,K.width,K.height,1,dt,Tt,ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,Tt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,K.width,K.height,K.depth,0,dt,Tt,K.data);else if(x.isData3DTexture)Ut?(Qt&&e.texStorage3D(i.TEXTURE_3D,it,Ct,K.width,K.height,K.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,Tt,K.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,K.width,K.height,K.depth,0,dt,Tt,K.data);else if(x.isFramebufferTexture){if(Qt)if(Ut)e.texStorage2D(i.TEXTURE_2D,it,Ct,K.width,K.height);else{let V=K.width,Z=K.height;for(let ct=0;ct<it;ct++)e.texImage2D(i.TEXTURE_2D,ct,Ct,V,Z,0,dt,Tt,null),V>>=1,Z>>=1}}else if(Vt.length>0){if(Ut&&Qt){let V=bt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,it,Ct,V.width,V.height)}for(let V=0,Z=Vt.length;V<Z;V++)pt=Vt[V],Ut?I&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,dt,Tt,pt):e.texImage2D(i.TEXTURE_2D,V,Ct,dt,Tt,pt);x.generateMipmaps=!1}else if(Ut){if(Qt){let V=bt(K);e.texStorage2D(i.TEXTURE_2D,it,Ct,V.width,V.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Tt,K)}else e.texImage2D(i.TEXTURE_2D,0,Ct,dt,Tt,K);m(x)&&d(Y),yt.__version=X.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function tt(E,x,F){if(x.image.length!==6)return;let Y=Kt(E,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let X=n.get(J);if(J.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+F);let yt=Wt.getPrimaries(Wt.workingColorSpace),ot=x.colorSpace===Wn?null:Wt.getPrimaries(x.colorSpace),ft=x.colorSpace===Wn||yt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Gt=x.isCompressedTexture||x.image[0].isCompressedTexture,K=x.image[0]&&x.image[0].isDataTexture,dt=[];for(let Z=0;Z<6;Z++)!Gt&&!K?dt[Z]=_(x.image[Z],!0,s.maxCubemapSize):dt[Z]=K?x.image[Z].image:x.image[Z],dt[Z]=te(x,dt[Z]);let Tt=dt[0],Ct=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),Vt=S(x.internalFormat,Ct,pt,x.colorSpace),Ut=x.isVideoTexture!==!0,Qt=X.__version===void 0||Y===!0,I=J.dataReady,it=L(x,Tt);Ft(i.TEXTURE_CUBE_MAP,x);let V;if(Gt){Ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,Vt,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){V=dt[Z].mipmaps;for(let ct=0;ct<V.length;ct++){let at=V[ct];x.format!==rn?Ct!==null?Ut?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,Ct,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Vt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,Ct,pt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Vt,at.width,at.height,0,Ct,pt,at.data)}}}else{if(V=x.mipmaps,Ut&&Qt){V.length>0&&it++;let Z=bt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(K){Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,dt[Z].width,dt[Z].height,Ct,pt,dt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,dt[Z].width,dt[Z].height,0,Ct,pt,dt[Z].data);for(let ct=0;ct<V.length;ct++){let Pt=V[ct].image[Z].image;Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Pt.width,Pt.height,Ct,pt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Vt,Pt.width,Pt.height,0,Ct,pt,Pt.data)}}else{Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct,pt,dt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,Ct,pt,dt[Z]);for(let ct=0;ct<V.length;ct++){let at=V[ct];Ut?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Ct,pt,at.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Vt,Ct,pt,at.image[Z])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),X.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function vt(E,x,F,Y,J,X){let yt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),ft=S(F.internalFormat,yt,ot,F.colorSpace),Gt=n.get(x),K=n.get(F);if(K.__renderTarget=x,!Gt.__hasExternalTextures){let dt=Math.max(1,x.width>>X),Tt=Math.max(1,x.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,X,ft,dt,Tt,x.depth,0,yt,ot,null):e.texImage2D(J,X,ft,dt,Tt,0,yt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),kt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,K.__webglTexture,0,zt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,K.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,X=y(x.stencilBuffer,J),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=zt(x);kt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,E)}else{let Y=x.textures;for(let J=0;J<Y.length;J++){let X=Y[J],yt=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),ft=S(X.internalFormat,yt,ot,X.colorSpace),Gt=zt(x);F&&kt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,ft,x.width,x.height):kt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,ft,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ft,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let J=Y.__webglTexture,X=zt(x);if(x.depthTexture.format===Yi)kt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===ts)kt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function It(E){let x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),rt(x.__webglDepthbuffer[Y],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rt(x.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(E,x,F){let Y=n.get(E);x!==void 0&&vt(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&It(E)}function re(E){let x=E.texture,F=n.get(E),Y=n.get(x);E.addEventListener("dispose",T);let J=E.textures,X=E.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let ft=0;ft<x.mipmaps.length;ft++)F.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<x.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ot=0,ft=J.length;ot<ft;ot++){let Gt=n.get(J[ot]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&kt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){let ft=J[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);let Gt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),dt=S(ft.internalFormat,Gt,K,ft.colorSpace,E.isXRRenderTarget===!0),Tt=zt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let ot=0;ot<6;ot++)if(x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)vt(F.__webglFramebuffer[ot][ft],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else vt(F.__webglFramebuffer[ot],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=J.length;ot<ft;ot++){let Gt=J[ot],K=n.get(Gt);e.bindTexture(i.TEXTURE_2D,K.__webglTexture),Ft(i.TEXTURE_2D,Gt),vt(F.__webglFramebuffer,E,Gt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(Gt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ot=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),Ft(ot,x),x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)vt(F.__webglFramebuffer[ft],E,x,i.COLOR_ATTACHMENT0,ot,ft);else vt(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ot,0);m(x)&&d(ot),e.unbindTexture()}E.depthBuffer&&It(E)}function Ht(E){let x=E.textures;for(let F=0,Y=x.length;F<Y;F++){let J=x[F];if(m(J)){let X=w(E),yt=n.get(J).__webglTexture;e.bindTexture(X,yt),d(X),e.unbindTexture()}}}let ce=[],N=[];function Xe(E){if(E.samples>0){if(kt(E)===!1){let x=E.textures,F=E.width,Y=E.height,J=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(E),ot=x.length>1;if(ot)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Gt=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,i.NEAREST),c===!0&&(ce.length=0,N.length=0,ce.push(i.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ce.push(X),N.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Gt=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function zt(E){return Math.min(s.maxSamples,E.samples)}function kt(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Et(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function te(E,x){let F=E.colorSpace,Y=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==rs&&F!==Wn&&(Wt.getTransfer(F)===$t?(Y!==rn||J!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=kt}function r2(i,t){function e(n,s=Wn){let r,a=Wt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===rn)return i.RGBA;if(n===vh)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Er)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ha||n===ua)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Aa||n===Ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===Ra||n===Ia||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Za=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xi=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},o2={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:a2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ja=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,_=new $a,m=e.getContextAttributes(),d=null,w=null,S=[],y=[],L=new wt,A=null,T=new Ce;T.viewport=new ae;let C=new Ce;C.viewport=new ae;let b=[T,C],M=new Za,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=S[q];return tt===void 0&&(tt=new Ts,S[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=S[q];return tt===void 0&&(tt=new Ts,S[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=S[q];return tt===void 0&&(tt=new Ts,S[q]=tt),tt.getHandSpace()};function z(q){let tt=y.indexOf(q.inputSource);if(tt===-1)return;let vt=S[tt];vt!==void 0&&(vt.update(q.inputSource,q.frame,l||a),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let q=0;q<S.length;q++){let tt=y[q];tt!==null&&(y[q]=null,S[q].disconnect(tt))}R=null,k=null,_.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ln(p.framebufferWidth,p.framebufferHeight,{format:rn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,vt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ts:Yi,vt=m.stencil?ji:gi);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Ln(u.textureWidth,u.textureHeight,{format:rn,type:Pn,depthTexture:new zr(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(q){for(let tt=0;tt<q.removed.length;tt++){let vt=q.removed[tt],rt=y.indexOf(vt);rt>=0&&(y[rt]=null,S[rt].disconnect(vt))}for(let tt=0;tt<q.added.length;tt++){let vt=q.added[tt],rt=y.indexOf(vt);if(rt===-1){for(let It=0;It<S.length;It++)if(It>=y.length){y.push(vt),rt=It;break}else if(y[It]===null){y[It]=vt,rt=It;break}if(rt===-1)break}let At=S[rt];At&&At.connect(vt)}}let W=new P,j=new P;function H(q,tt,vt){W.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(vt.matrixWorld);let rt=W.distanceTo(j),At=tt.projectionMatrix.elements,It=vt.projectionMatrix.elements,Ot=At[14]/(At[10]-1),re=At[14]/(At[10]+1),Ht=(At[9]+1)/At[5],ce=(At[9]-1)/At[5],N=(At[8]-1)/At[0],Xe=(It[8]+1)/It[0],zt=Ot*N,kt=Ot*Xe,Et=rt/(-N+Xe),te=Et*-N;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(te),q.translateZ(Et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let bt=Ot+Et,E=re+Et,x=zt-te,F=kt+(rt-te),Y=Ht*re/E*bt,J=ce*re/E*bt;q.projectionMatrix.makePerspective(x,F,Y,J,bt,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function st(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,vt=q.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),M.near=C.near=T.near=tt,M.far=C.far=T.far=vt,(R!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,k=M.far),T.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let rt=q.parent,At=M.cameras;st(M,rt);for(let It=0;It<At.length;It++)st(At[It],rt);At.length===2?H(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),ut(q,M,rt)};function ut(q,tt,vt){vt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Da*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let St=null;function Ft(q,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let rt=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let It=0;It<vt.length;It++){let Ot=vt[It],re=null;if(p!==null)re=p.getViewport(Ot);else{let ce=f.getViewSubImage(u,Ot);re=ce.viewport,It===0&&(t.setRenderTargetTextures(w,ce.colorTexture,u.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(w))}let Ht=b[It];Ht===void 0&&(Ht=new Ce,Ht.layers.enable(It),Ht.viewport=new ae,b[It]=Ht),Ht.matrix.fromArray(Ot.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Ot.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(re.x,re.y,re.width,re.height),It===0&&(M.matrix.copy(Ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Ht)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let It=f.getDepthInformation(vt[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let vt=0;vt<S.length;vt++){let rt=y[vt],At=S[vt];rt!==null&&At!==void 0&&At.update(rt,tt,l||a)}St&&St(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Kt=new Rh;Kt.setAnimationLoop(Ft),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}},ci=new mn,c2=new le;function h2(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ch(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,w,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Le&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Le&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,ci.copy(y),ci.x*=-1,ci.y*=-1,ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(c2.makeRotationFromEuler(ci)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let y=S.program;n.uniformBlockBinding(w,y)}function l(w,S){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(w,L);let A=t.render.frame;r[w.id]!==A&&(u(w),r[w.id]=A)}function h(w){let S=f();w.__bindingPointIndex=S;let y=i.createBuffer(),L=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let S=s[w.id],y=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,T=y.length;A<T;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,M=C.length;b<M;b++){let R=C[b];if(p(R,A,b,L)===!0){let k=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],G=0;for(let $=0;$<z.length;$++){let W=z[$],j=_(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,y,L){let A=w.value,T=S+"_"+y;if(L[T]===void 0)return typeof A=="number"||typeof A=="boolean"?L[T]=A:L[T]=A.clone(),!0;{let C=L[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(w){let S=w.uniforms,y=0,L=16;for(let T=0,C=S.length;T<C;T++){let b=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,R=b.length;M<R;M++){let k=b[M],z=Array.isArray(k.value)?k.value:[k.value];for(let G=0,$=z.length;G<$;G++){let W=z[G],j=_(W),H=y%L,st=H%j.boundary,ut=H+st;y+=st,ut!==0&&L-ut<j.storage&&(y+=L-ut),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let A=y%L;return A>0&&(y+=L-A),w.__size=y,w.__cache={},this}function _(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var kr=class{constructor(t={}){let{canvas:e=pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=qn,this.toneMappingExposure=1;let y=this,L=!1,A=0,T=0,C=null,b=-1,M=null,R=new ae,k=new ae,z=null,G=new Bt(0),$=0,W=e.width,j=e.height,H=1,st=null,ut=null,St=new ae(0,0,W,j),Ft=new ae(0,0,W,j),Kt=!1,q=new Ps,tt=!1,vt=!1,rt=new le,At=new le,It=new P,Ot=new ae,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ce(){return C===null?H:1}let N=n;function Xe(v,D){return e.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),N===null){let D="webgl2";if(N=Xe(D,v),N===null)throw Xe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let zt,kt,Et,te,bt,E,x,F,Y,J,X,yt,ot,ft,Gt,K,dt,Tt,Ct,pt,Vt,Ut,Qt,I;function it(){zt=new Ap(N),zt.init(),Ut=new r2(N,zt),kt=new Mp(N,zt,t,Ut),Et=new n2(N,zt),kt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),te=new Ip(N),bt=new G0,E=new s2(N,zt,Et,bt,kt,Ut,te),x=new bp(y),F=new Tp(y),Y=new Fu(N),Qt=new vp(N,Y),J=new Cp(N,Y,te,Qt),X=new Lp(N,J,Y,te),Ct=new Pp(N,kt,E),K=new Sp(bt),yt=new H0(y,x,F,zt,kt,Qt,K),ot=new h2(y,bt),ft=new X0,Gt=new K0(zt),Tt=new xp(y,x,F,Et,X,p,c),dt=new t2(y,X,kt),I=new u2(N,te,kt,Et),pt=new yp(N,zt,te),Vt=new Rp(N,zt,te),te.programs=yt.programs,y.capabilities=kt,y.extensions=zt,y.properties=bt,y.renderLists=ft,y.shadowMap=dt,y.state=Et,y.info=te}it();let V=new Ja(y,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=zt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=zt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(W,j,!1))},this.getSize=function(v){return v.set(W,j)},this.setSize=function(v,D,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,j=D,e.width=Math.floor(v*H),e.height=Math.floor(D*H),O===!0&&(e.style.width=v+"px",e.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(W*H,j*H).floor()},this.setDrawingBufferSize=function(v,D,O){W=v,j=D,H=O,e.width=Math.floor(v*O),e.height=Math.floor(D*O),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(St)},this.setViewport=function(v,D,O,B){v.isVector4?St.set(v.x,v.y,v.z,v.w):St.set(v,D,O,B),Et.viewport(R.copy(St).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(Ft)},this.setScissor=function(v,D,O,B){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,D,O,B),Et.scissor(k.copy(Ft).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(v){Et.setScissorTest(Kt=v)},this.setOpaqueSort=function(v){st=v},this.setTransparentSort=function(v){ut=v},this.getClearColor=function(v){return v.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(v=!0,D=!0,O=!0){let B=0;if(v){let U=!1;if(C!==null){let Q=C.texture.format;U=Q===Ml||Q===yl||Q===vl}if(U){let Q=C.texture.type,lt=Q===Pn||Q===gi||Q===Rs||Q===ji||Q===_l||Q===xl,mt=Tt.getClearColor(),gt=Tt.getClearAlpha(),Rt=mt.r,Lt=mt.g,_t=mt.b;lt?(g[0]=Rt,g[1]=Lt,g[2]=_t,g[3]=gt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Rt,_[1]=Lt,_[2]=_t,_[3]=gt,N.clearBufferiv(N.COLOR,0,_))}else B|=N.COLOR_BUFFER_BIT}D&&(B|=N.DEPTH_BUFFER_BIT),O&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ft.dispose(),Gt.dispose(),bt.dispose(),x.dispose(),F.dispose(),X.dispose(),Qt.dispose(),I.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",tc),V.removeEventListener("sessionend",ec),ii.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let v=te.autoReset,D=dt.enabled,O=dt.autoUpdate,B=dt.needsUpdate,U=dt.type;it(),te.autoReset=v,dt.enabled=D,dt.autoUpdate=O,dt.needsUpdate=B,dt.type=U}function at(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Pt(v){let D=v.target;D.removeEventListener("dispose",Pt),oe(D)}function oe(v){ye(v),bt.remove(v)}function ye(v){let D=bt.get(v).programs;D!==void 0&&(D.forEach(function(O){yt.releaseProgram(O)}),v.isShaderMaterial&&yt.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,O,B,U,Q){D===null&&(D=re);let lt=U.isMesh&&U.matrixWorld.determinant()<0,mt=b1(v,D,O,B,U);Et.setMaterial(B,lt);let gt=O.index,Rt=1;if(B.wireframe===!0){if(gt=J.getWireframeAttribute(O),gt===void 0)return;Rt=2}let Lt=O.drawRange,_t=O.attributes.position,Xt=Lt.start*Rt,jt=(Lt.start+Lt.count)*Rt;Q!==null&&(Xt=Math.max(Xt,Q.start*Rt),jt=Math.min(jt,(Q.start+Q.count)*Rt)),gt!==null?(Xt=Math.max(Xt,0),jt=Math.min(jt,gt.count)):_t!=null&&(Xt=Math.max(Xt,0),jt=Math.min(jt,_t.count));let ee=jt-Xt;if(ee<0||ee===1/0)return;Qt.setup(U,B,mt,O,gt);let Ie,qt=pt;if(gt!==null&&(Ie=Y.get(gt),qt=Vt,qt.setIndex(Ie)),U.isMesh)B.wireframe===!0?(Et.setLineWidth(B.wireframeLinewidth*ce()),qt.setMode(N.LINES)):qt.setMode(N.TRIANGLES);else if(U.isLine){let Mt=B.linewidth;Mt===void 0&&(Mt=1),Et.setLineWidth(Mt*ce()),U.isLineSegments?qt.setMode(N.LINES):U.isLineLoop?qt.setMode(N.LINE_LOOP):qt.setMode(N.LINE_STRIP)}else U.isPoints?qt.setMode(N.POINTS):U.isSprite&&qt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)qt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))qt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Mt=U._multiDrawStarts,vn=U._multiDrawCounts,Yt=U._multiDrawCount,tn=gt?Y.get(gt).bytesPerElement:1,Ri=bt.get(B).currentProgram.getUniforms();for(let Oe=0;Oe<Yt;Oe++)Ri.setValue(N,"_gl_DrawID",Oe),qt.render(Mt[Oe]/tn,vn[Oe])}else if(U.isInstancedMesh)qt.renderInstances(Xt,ee,U.count);else if(O.isInstancedBufferGeometry){let Mt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,vn=Math.min(O.instanceCount,Mt);qt.renderInstances(Xt,ee,vn)}else qt.render(Xt,ee)};function Zt(v,D,O){v.transparent===!0&&v.side===An&&v.forceSinglePass===!1?(v.side=Le,v.needsUpdate=!0,Qs(v,D,O),v.side=Yn,v.needsUpdate=!0,Qs(v,D,O),v.side=An):Qs(v,D,O)}this.compile=function(v,D,O=null){O===null&&(O=v),d=Gt.get(O),d.init(D),S.push(d),O.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),v!==O&&v.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let B=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let Q=U.material;if(Q)if(Array.isArray(Q))for(let lt=0;lt<Q.length;lt++){let mt=Q[lt];Zt(mt,O,U),B.add(mt)}else Zt(Q,O,U),B.add(Q)}),S.pop(),d=null,B},this.compileAsync=function(v,D,O=null){let B=this.compile(v,D,O);return new Promise(U=>{function Q(){if(B.forEach(function(lt){bt.get(lt).currentProgram.isReady()&&B.delete(lt)}),B.size===0){U(v);return}setTimeout(Q,10)}zt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let je=null;function xn(v){je&&je(v)}function tc(){ii.stop()}function ec(){ii.start()}let ii=new Rh;ii.setAnimationLoop(xn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(v){je=v,V.setAnimationLoop(v),v===null?ii.stop():ii.start()},V.addEventListener("sessionstart",tc),V.addEventListener("sessionend",ec),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(D),D=V.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,D,C),d=Gt.get(v,S.length),d.init(D),S.push(d),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(At),vt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,vt),m=ft.get(v,w.length),m.init(),w.push(m),V.enabled===!0&&V.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&uo(Q,D,-1/0,y.sortObjects)}uo(v,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,ut),Ht=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ht&&Tt.addToRenderList(m,v),this.info.render.frame++,tt===!0&&K.beginShadows();let O=d.state.shadowsArray;dt.render(O,v,D),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,U=m.transmissive;if(d.setupLights(),D.isArrayCamera){let Q=D.cameras;if(U.length>0)for(let lt=0,mt=Q.length;lt<mt;lt++){let gt=Q[lt];ic(B,U,v,gt)}Ht&&Tt.render(v);for(let lt=0,mt=Q.length;lt<mt;lt++){let gt=Q[lt];nc(m,v,gt,gt.viewport)}}else U.length>0&&ic(B,U,v,D),Ht&&Tt.render(v),nc(m,v,D);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),v.isScene===!0&&v.onAfterRender(y,v,D),Qt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],tt===!0&&K.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function uo(v,D,O,B){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)O=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||q.intersectsSprite(v)){B&&Ot.setFromMatrixPosition(v.matrixWorld).applyMatrix4(At);let lt=X.update(v),mt=v.material;mt.visible&&m.push(v,lt,mt,O,Ot.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||q.intersectsObject(v))){let lt=X.update(v),mt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ot.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ot.copy(lt.boundingSphere.center)),Ot.applyMatrix4(v.matrixWorld).applyMatrix4(At)),Array.isArray(mt)){let gt=lt.groups;for(let Rt=0,Lt=gt.length;Rt<Lt;Rt++){let _t=gt[Rt],Xt=mt[_t.materialIndex];Xt&&Xt.visible&&m.push(v,lt,Xt,O,Ot.z,_t)}}else mt.visible&&m.push(v,lt,mt,O,Ot.z,null)}}let Q=v.children;for(let lt=0,mt=Q.length;lt<mt;lt++)uo(Q[lt],D,O,B)}function nc(v,D,O,B){let U=v.opaque,Q=v.transmissive,lt=v.transparent;d.setupLightsView(O),tt===!0&&K.setGlobalState(y.clippingPlanes,O),B&&Et.viewport(R.copy(B)),U.length>0&&Ks(U,D,O),Q.length>0&&Ks(Q,D,O),lt.length>0&&Ks(lt,D,O),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ic(v,D,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new Ln(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Us:Pn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Q=d.state.transmissionRenderTarget[B.id],lt=B.viewport||R;Q.setSize(lt.z,lt.w);let mt=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(G),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&Tt.render(O);let gt=y.toneMapping;y.toneMapping=qn;let Rt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),tt===!0&&K.setGlobalState(y.clippingPlanes,B),Ks(v,O,B),E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let _t=0,Xt=D.length;_t<Xt;_t++){let jt=D[_t],ee=jt.object,Ie=jt.geometry,qt=jt.material,Mt=jt.group;if(qt.side===An&&ee.layers.test(B.layers)){let vn=qt.side;qt.side=Le,qt.needsUpdate=!0,sc(ee,O,B,Ie,qt,Mt),qt.side=vn,qt.needsUpdate=!0,Lt=!0}}Lt===!0&&(E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q))}y.setRenderTarget(mt),y.setClearColor(G,$),Rt!==void 0&&(B.viewport=Rt),y.toneMapping=gt}function Ks(v,D,O){let B=D.isScene===!0?D.overrideMaterial:null;for(let U=0,Q=v.length;U<Q;U++){let lt=v[U],mt=lt.object,gt=lt.geometry,Rt=B===null?lt.material:B,Lt=lt.group;mt.layers.test(O.layers)&&sc(mt,D,O,gt,Rt,Lt)}}function sc(v,D,O,B,U,Q){v.onBeforeRender(y,D,O,B,U,Q),v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(y,D,O,B,v,Q),U.transparent===!0&&U.side===An&&U.forceSinglePass===!1?(U.side=Le,U.needsUpdate=!0,y.renderBufferDirect(O,D,B,U,v,Q),U.side=Yn,U.needsUpdate=!0,y.renderBufferDirect(O,D,B,U,v,Q),U.side=An):y.renderBufferDirect(O,D,B,U,v,Q),v.onAfterRender(y,D,O,B,U,Q)}function Qs(v,D,O){D.isScene!==!0&&(D=re);let B=bt.get(v),U=d.state.lights,Q=d.state.shadowsArray,lt=U.state.version,mt=yt.getParameters(v,U.state,Q,D,O),gt=yt.getProgramCacheKey(mt),Rt=B.programs;B.environment=v.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(v.isMeshStandardMaterial?F:x).get(v.envMap||B.environment),B.envMapRotation=B.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",Pt),Rt=new Map,B.programs=Rt);let Lt=Rt.get(gt);if(Lt!==void 0){if(B.currentProgram===Lt&&B.lightsStateVersion===lt)return oc(v,mt),Lt}else mt.uniforms=yt.getUniforms(v),v.onBeforeCompile(mt,y),Lt=yt.acquireProgram(mt,gt),Rt.set(gt,Lt),B.uniforms=mt.uniforms;let _t=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(_t.clippingPlanes=K.uniform),oc(v,mt),B.needsLights=E1(v),B.lightsStateVersion=lt,B.needsLights&&(_t.ambientLightColor.value=U.state.ambient,_t.lightProbe.value=U.state.probe,_t.directionalLights.value=U.state.directional,_t.directionalLightShadows.value=U.state.directionalShadow,_t.spotLights.value=U.state.spot,_t.spotLightShadows.value=U.state.spotShadow,_t.rectAreaLights.value=U.state.rectArea,_t.ltc_1.value=U.state.rectAreaLTC1,_t.ltc_2.value=U.state.rectAreaLTC2,_t.pointLights.value=U.state.point,_t.pointLightShadows.value=U.state.pointShadow,_t.hemisphereLights.value=U.state.hemi,_t.directionalShadowMap.value=U.state.directionalShadowMap,_t.directionalShadowMatrix.value=U.state.directionalShadowMatrix,_t.spotShadowMap.value=U.state.spotShadowMap,_t.spotLightMatrix.value=U.state.spotLightMatrix,_t.spotLightMap.value=U.state.spotLightMap,_t.pointShadowMap.value=U.state.pointShadowMap,_t.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Lt,B.uniformsList=null,Lt}function rc(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=$i.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function oc(v,D){let O=bt.get(v);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function b1(v,D,O,B,U){D.isScene!==!0&&(D=re),E.resetTextureUnits();let Q=D.fog,lt=B.isMeshStandardMaterial?D.environment:null,mt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,gt=(B.isMeshStandardMaterial?F:x).get(B.envMap||lt),Rt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Lt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),_t=!!O.morphAttributes.position,Xt=!!O.morphAttributes.normal,jt=!!O.morphAttributes.color,ee=qn;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ee=y.toneMapping);let Ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,qt=Ie!==void 0?Ie.length:0,Mt=bt.get(B),vn=d.state.lights;if(tt===!0&&(vt===!0||v!==M)){let qe=v===M&&B.id===b;K.setState(B,v,qe)}let Yt=!1;B.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==vn.state.version||Mt.outputColorSpace!==mt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==gt||B.fog===!0&&Mt.fog!==Q||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==K.numPlanes||Mt.numIntersection!==K.numIntersection)||Mt.vertexAlphas!==Rt||Mt.vertexTangents!==Lt||Mt.morphTargets!==_t||Mt.morphNormals!==Xt||Mt.morphColors!==jt||Mt.toneMapping!==ee||Mt.morphTargetsCount!==qt)&&(Yt=!0):(Yt=!0,Mt.__version=B.version);let tn=Mt.currentProgram;Yt===!0&&(tn=Qs(B,D,U));let Ri=!1,Oe=!1,_s=!1,ne=tn.getUniforms(),fn=Mt.uniforms;if(Et.useProgram(tn.program)&&(Ri=!0,Oe=!0,_s=!0),B.id!==b&&(b=B.id,Oe=!0),Ri||M!==v){Et.buffers.depth.getReversed()?(rt.copy(v.projectionMatrix),gu(rt),_u(rt),ne.setValue(N,"projectionMatrix",rt)):ne.setValue(N,"projectionMatrix",v.projectionMatrix),ne.setValue(N,"viewMatrix",v.matrixWorldInverse);let Fn=ne.map.cameraPosition;Fn!==void 0&&Fn.setValue(N,It.setFromMatrixPosition(v.matrixWorld)),kt.logarithmicDepthBuffer&&ne.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ne.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Oe=!0,_s=!0)}if(U.isSkinnedMesh){ne.setOptional(N,U,"bindMatrix"),ne.setOptional(N,U,"bindMatrixInverse");let qe=U.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ne.setValue(N,"boneTexture",qe.boneTexture,E))}U.isBatchedMesh&&(ne.setOptional(N,U,"batchingTexture"),ne.setValue(N,"batchingTexture",U._matricesTexture,E),ne.setOptional(N,U,"batchingIdTexture"),ne.setValue(N,"batchingIdTexture",U._indirectTexture,E),ne.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ne.setValue(N,"batchingColorTexture",U._colorsTexture,E));let xs=O.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&Ct.update(U,O,tn),(Oe||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,ne.setValue(N,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(fn.envMap.value=gt,fn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(fn.envMapIntensity.value=D.environmentIntensity),Oe&&(ne.setValue(N,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&w1(fn,_s),Q&&B.fog===!0&&ot.refreshFogUniforms(fn,Q),ot.refreshMaterialUniforms(fn,B,H,j,d.state.transmissionRenderTarget[v.id]),$i.upload(N,rc(Mt),fn,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($i.upload(N,rc(Mt),fn,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ne.setValue(N,"center",U.center),ne.setValue(N,"modelViewMatrix",U.modelViewMatrix),ne.setValue(N,"normalMatrix",U.normalMatrix),ne.setValue(N,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let qe=B.uniformsGroups;for(let Fn=0,On=qe.length;Fn<On;Fn++){let ac=qe[Fn];I.update(ac,tn),I.bind(ac,tn)}}return tn}function w1(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function E1(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(v,D,O){bt.get(v.texture).__webglTexture=D,bt.get(v.depthTexture).__webglTexture=O;let B=bt.get(v);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){let O=bt.get(v);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,O=0){C=v,A=D,T=O;let B=!0,U=null,Q=!1,lt=!1;if(v){let gt=bt.get(v);if(gt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)E.setupRenderTarget(v);else if(gt.__hasExternalTextures)E.rebindTextures(v,bt.get(v.texture).__webglTexture,bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let _t=v.depthTexture;if(gt.__boundDepthTexture!==_t){if(_t!==null&&bt.has(_t)&&(v.width!==_t.image.width||v.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(v)}}let Rt=v.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(lt=!0);let Lt=bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?U=Lt[D][O]:U=Lt[D],Q=!0):v.samples>0&&E.useMultisampledRTT(v)===!1?U=bt.get(v).__webglMultisampledFramebuffer:Array.isArray(Lt)?U=Lt[O]:U=Lt,R.copy(v.viewport),k.copy(v.scissor),z=v.scissorTest}else R.copy(St).multiplyScalar(H).floor(),k.copy(Ft).multiplyScalar(H).floor(),z=Kt;if(Et.bindFramebuffer(N.FRAMEBUFFER,U)&&B&&Et.drawBuffers(v,U),Et.viewport(R),Et.scissor(k),Et.setScissorTest(z),Q){let gt=bt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,O)}else if(lt){let gt=bt.get(v.texture),Rt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,O||0,Rt)}b=-1},this.readRenderTargetPixels=function(v,D,O,B,U,Q,lt){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){Et.bindFramebuffer(N.FRAMEBUFFER,mt);try{let gt=v.texture,Rt=gt.format,Lt=gt.type;if(!kt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-B&&O>=0&&O<=v.height-U&&N.readPixels(D,O,B,U,Ut.convert(Rt),Ut.convert(Lt),Q)}finally{let gt=C!==null?bt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(v,D,O,B,U,Q,lt){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){let gt=v.texture,Rt=gt.format,Lt=gt.type;if(!kt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-B&&O>=0&&O<=v.height-U){Et.bindFramebuffer(N.FRAMEBUFFER,mt);let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,Q.byteLength,N.STREAM_READ),N.readPixels(D,O,B,U,Ut.convert(Rt),Ut.convert(Lt),0);let Xt=C!==null?bt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,Xt);let jt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mu(N,jt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Q),N.deleteBuffer(_t),N.deleteSync(jt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,O=0){v.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);let B=Math.pow(2,-O),U=Math.floor(v.image.width*B),Q=Math.floor(v.image.height*B),lt=D!==null?D.x:0,mt=D!==null?D.y:0;E.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,lt,mt,U,Q),Et.unbindTexture()},this.copyTextureToTexture=function(v,D,O=null,B=null,U=0){v.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,v=arguments[1],D=arguments[2],U=arguments[3]||0,O=null);let Q,lt,mt,gt,Rt,Lt,_t,Xt,jt,ee=v.isCompressedTexture?v.mipmaps[U]:v.image;O!==null?(Q=O.max.x-O.min.x,lt=O.max.y-O.min.y,mt=O.isBox3?O.max.z-O.min.z:1,gt=O.min.x,Rt=O.min.y,Lt=O.isBox3?O.min.z:0):(Q=ee.width,lt=ee.height,mt=ee.depth||1,gt=0,Rt=0,Lt=0),B!==null?(_t=B.x,Xt=B.y,jt=B.z):(_t=0,Xt=0,jt=0);let Ie=Ut.convert(D.format),qt=Ut.convert(D.type),Mt;D.isData3DTexture?(E.setTexture3D(D,0),Mt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),Mt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),Mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let vn=N.getParameter(N.UNPACK_ROW_LENGTH),Yt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),tn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ri=N.getParameter(N.UNPACK_SKIP_ROWS),Oe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let _s=v.isDataArrayTexture||v.isData3DTexture,ne=D.isDataArrayTexture||D.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let fn=bt.get(v),xs=bt.get(D),qe=bt.get(fn.__renderTarget),Fn=bt.get(xs.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,qe.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<mt;On++)_s&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(v).__webglTexture,U,Lt+On),v.isDepthTexture?(ne&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,U,jt+On),N.blitFramebuffer(gt,Rt,Q,lt,_t,Xt,Q,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ne?N.copyTexSubImage3D(Mt,U,_t,Xt,jt+On,gt,Rt,Q,lt):N.copyTexSubImage2D(Mt,U,_t,Xt,jt+On,gt,Rt,Q,lt);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ne?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Mt,U,_t,Xt,jt,Q,lt,mt,Ie,qt,ee.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,U,_t,Xt,jt,Q,lt,mt,Ie,ee.data):N.texSubImage3D(Mt,U,_t,Xt,jt,Q,lt,mt,Ie,qt,ee):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,_t,Xt,Q,lt,Ie,qt,ee.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,_t,Xt,ee.width,ee.height,Ie,ee.data):N.texSubImage2D(N.TEXTURE_2D,U,_t,Xt,Q,lt,Ie,qt,ee);N.pixelStorei(N.UNPACK_ROW_LENGTH,vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ri),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe),U===0&&D.generateMipmaps&&N.generateMipmap(Mt),Et.unbindTexture()},this.copyTextureToTexture3D=function(v,D,O=null,B=null,U=0){return v.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,v=arguments[2],D=arguments[3],U=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,O,B,U)},this.initRenderTarget=function(v){bt.get(v).__webglFramebuffer===void 0&&E.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?E.setTextureCube(v,0):v.isData3DTexture?E.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?E.setTexture2DArray(v,0):E.setTexture2D(v,0),Et.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,Et.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Ls=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ns=class extends ke{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new wt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new le;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(we(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends Hr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yr=new P,Go=new bl,Wo=new bl,Xo=new bl,is=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),l=yr);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Go.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,m),Wo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,m),Xo.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Wo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Xo.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Go.calc(c),Wo.calc(c),Xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function f2(i,t){let e=1-i;return e*e*t}function d2(i,t){return 2*(1-i)*i*t}function p2(i,t){return i*i*t}function As(i,t,e,n){return f2(i,t)+d2(i,e)+p2(i,n)}function m2(i,t){let e=1-i;return e*e*e*t}function g2(i,t){let e=1-i;return 3*e*e*i*t}function _2(i,t){return 3*(1-i)*i*i*t}function x2(i,t){return i*i*i*t}function Cs(i,t,e,n,s){return m2(i,t)+g2(i,e)+_2(i,n)+x2(i,s)}var Qa=class extends ln{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends ln{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y),Cs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends ln{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends ln{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends ln{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends ln{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y),As(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(lh(o,c.x,l.x,h.x,f.x),lh(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},v2=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:is,CubicBezierCurve:Qa,CubicBezierCurve3:ja,EllipseCurve:Hr,LineCurve:tl,LineCurve3:el,QuadraticBezierCurve:nl,QuadraticBezierCurve3:Gr,SplineCurve:il});var Wr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new wt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,_=[],m=n/2,d=0;w(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function w(){let y=new P,L=new P,A=0,T=(e-t)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,R=M*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,G=z*c+o,$=Math.sin(G),W=Math.cos(G);L.x=R*$,L.y=-M*n+m,L.z=R*W,f.push(L.x,L.y,L.z),y.set($,T,W).normalize(),u.push(y.x,y.y,y.z),p.push(z,1-M),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=_[b][C],R=_[b+1][C],k=_[b+1][C+1],z=_[b][C+1];(t>0||b!==0)&&(h.push(M,R,z),A+=3),(e>0||b!==r-1)&&(h.push(R,k,z),A+=3)}l.addGroup(d,A,0),d+=A}function S(y){let L=g,A=new wt,T=new P,C=0,b=y===!0?t:e,M=y===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;let R=g;for(let k=0;k<=s;k++){let G=k/s*c+o,$=Math.cos(G),W=Math.sin(G);T.x=b*W,T.y=m*M,T.z=b*$,f.push(T.x,T.y,T.z),u.push(0,M,0),A.x=$*.5+.5,A.y=W*.5*M+.5,p.push(A.x,A.y),g++}for(let k=0;k<s;k++){let z=L+k,G=R+k;y===!0?h.push(G,G+1,z):h.push(G+1,G,z),C+=3}l.addGroup(d,C,y===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class i extends Jn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vi=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new P,u=new P,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let w=[],S=d/n,y=0;d===0&&a===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let A=L/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+S*o),f.y=t*Math.cos(a+S*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(A+y,1-S),w.push(l++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){let S=h[d][w+1],y=h[d][w],L=h[d+1][w],A=h[d+1][w+1];(d!==0||a>0)&&p.push(S,y,A),(d!==n-1||c<Math.PI)&&p.push(y,L,A)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xr=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new P,f=new P,u=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,w=(s+1)*p+g;a.push(_,m,w),a.push(m,d,w)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ds=class i extends _e{constructor(t=new Gr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new wt,h=new P,f=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),w(),d()}function m(S){h=t.getPointAt(S/e,h);let y=a.normals[S],L=a.binormals[S];for(let A=0;A<=s;A++){let T=A/s*Math.PI*2,C=Math.sin(T),b=-Math.cos(T);c.x=b*y.x+C*L.x,c.y=b*y.y+C*L.y,c.z=b*y.z+C*L.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function d(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let L=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),T=(s+1)*S+y,C=(s+1)*(S-1)+y;g.push(L,A,C),g.push(A,T,C)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)l.x=S/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new v2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qr=class extends xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function y2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-n;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,c=2*n-e;break;case pc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-u*m+2*u*_-u*g,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let L=0;L!==o;++L)r[L]=d*a[h+L]+w*a[l+L]+S*a[c+L]+y*a[f+L];return r}},rl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},ol=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&y2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=La;var yi=class extends cn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ar;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends cn{};al.prototype.ValueTypeName="color";var ll=class extends cn{};ll.prototype.ValueTypeName="number";var cl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)$n.slerpFlat(r,0,a,l-o,a,l,c);return r}},Yr=class extends cn{InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends cn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ar;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends cn{};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},M2=new ul,fl=class{constructor(t){this.manager=t!==void 0?t:M2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$r=class extends Zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},qo=new le,ch=new P,hh=new P,dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(ch),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pl=class extends dl{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wl="\\[\\]\\.:\\/",S2=new RegExp("["+wl+"]","g"),El="[^"+wl+"]",b2="[^"+wl.replace("\\.","")+"]",w2=/((?:WC+[\/:])*)/.source.replace("WC",El),E2=/(WCOD+)?/.source.replace("WCOD",b2),T2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),A2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),C2=new RegExp("^"+w2+E2+T2+A2+"$"),R2=["material","materials","bones","map"],ml=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S2,"")}static parseTrackName(t){let e=C2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=ml;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Al=[[480,.1,-.05],[660,-12,-.077],[828,-24.6,-.068],[875,-26.6,0],[915,-23.8,.14],[980,-13.6,.17],[1080,2.9,.16],[1128,10.1,.135],[1175,13.4,.015],[1260,14.4,.014],[1430,17,.018],[1670,23,.038]];function Fh(i,t){if(i<=480||i>=1670)return t;let e=Al.findIndex(u=>u[0]>i),[n,s,r]=Al[e-1],[a,o,c]=Al[e],l=(i-n)/(a-n),h=s+(o-s)*l*l*(3-2*l)+(a-n)*l*(1-l)*(r*(1-l)-c*l),f=Math.min(1,(i-480)/150,(1670-i)/225);return t+(h-t)*f*f*(3-2*f)}var as=16118503,Cl=14688306,Uh=16763163,Kn=1517110,Nh=3298153,{cos:ls,sin:cs,atan:I2,PI:P2}=Math,Oh=[[680,"EAU ROUGE"],[1470,"KEMMEL"],[2100,"LES COMBES"],[4130,"POUHON"],[6480,"SPA \u2022 FRANCORCHAMPS"]];function Bh({at:i,point:t,path:e,box:n,add:s,gradeAt:r}){let a=27,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function c(g,_,m,d,w,S,y,L=!0){let A=i(g),T=t(A,_,m);n(T.x,T.y,T.z,d,w,S,y,L?-I2(r(g)):0,A.h)}function l(g,_,m){for(let d=g;d<_;d+=10){c(d,m*30,-1,10.3,12,9,Kn);for(let w=0;w<5;w++){let S=m*(18+w*2.7);c(d,S,.7+w*1.35,10.25,3.6,3.1,8688537),c(d,S,2.5+w*1.35,10.3,.48,3.2,w%2?2967651:3364470);for(let y=0;y<6;y++)c(d-4+y*1.6,S,3.1+w*1.35,1.3,.82,1,[Cl,as,Uh,1136528,Kn][Math.floor(o()*5)])}c(d,31*m,7,1,16,1,Kn,!1),c(d,25*m,14,10.5,.75,20,2702675),c(d,15*m,13.8,10.5,.95,.45,as)}}l(-135,65,-1),l(540,650,-1),l(975,1095,-1),l(6760,6810,1);for(let[g,_,m]of[[-160,105,3],[425,660,2]])for(let d=g;d<_;d+=12){c(d,25,2,12.4,11,16,as),c(d,16.9,2,10,4,.4,Kn),c(d,16.6,4.4,12.2,.65,.6,Cl);for(let w=1;w<m;w++)c(d,25,3+w*3.6,12.2,3.4,16.6,Nh),c(d,25,4.8+w*3.6,12.5,.45,18.5,as)}let h=i(968),f=t(h,35,3);n(f.x,f.y-3,f.z,20,16,13,10309680,0,h.h);for(let g of[-1,1]){let _=t(h,35+g*3.8,9.7);n(_.x,_.y,_.z,22,.55,9,2897218,0,h.h,g*.46)}for(let g=-2;g<=2;g++)n(f.x+g*3.7*ls(h.h)+6.6*cs(h.h),f.y+2,f.z-g*3.7*cs(h.h)+6.6*ls(h.h),2,2,.2,as,0,h.h);for(let g of[-1,1]){for(let _=-1;_<=1;_++){let m=_*3.4;n(f.x+g*10.1*ls(h.h)+m*cs(h.h),f.y+2,f.z-g*10.1*cs(h.h)+m*ls(h.h),.2,2.6,1.9,Nh,0,h.h)}n(f.x+g*10.15*ls(h.h),f.y-1,f.z-g*10.15*cs(h.h),.35,.4,13.2,as,0,h.h)}for(let[g]of Oh){for(let _ of[-1,1])c(g,12*_,4,1.15,8,1.15,Kn,!1);c(g,0,8.35,1.6,2.9,26,Kn,!1)}let u=[new $e(1,1,5),new $e(1,1,4)],p=[1460285,2122564,2846800,1392693,4423240];for(let g=0;g<7004;g+=g>650&&g<1600?5:12)for(let _ of[-1,1]){let m=i(g);for(let d=0;d<2;d++){let w=_*((d?51:20)+o()*(d?34:14));if(!d&&(g<200||g>6750||g>395&&g<690||g>930&&g<1110))continue;let S=t(m,w);if(e.some((T,C)=>C%3===0&&(T.x-S.x)**2+(T.z-S.z)**2<19**2))continue;let y=12+o()*12+(d?10:0),L=4+o()*4;if(!d&&(g>610&&g<1540||g%3===0)){let T=y*.85;n(S.x,S.y-.5,S.z,.75,12,.75,5650218);for(let C=0;C<3;C++){let b=L*(.96-C*.18),M=u[0].clone().scale(b,T*.53,b);s(M,p[(a>>>8)%3+C],S.x,S.y+T*(.32+.24*C),S.z,0,C*.55)}continue}let A=u[d].clone().scale(L,y+12,L);s(A,p[Math.floor(o()*p.length)],S.x,S.y+y/2-6,S.z,0,o()*P2)}}for(let g of[175,790,1195,2010,3350,4920,6570])for(let _=0;_<6;_++){let m=g+_*9;c(m,-14,4,.12,8,.12,Kn,!1);for(let d=0;d<3;d++)c(m,-14.5-d,7,.1,2.3,1,[Kn,Uh,Cl][d],!1)}}function zh(i,t){for(let[e,n]of Oh){let s=document.createElement("canvas");s.width=1024,s.height=112;let r=s.getContext("2d");r.fillStyle="#132136",r.fillRect(0,0,1024,112);for(let l of[0,906])for(let h=0;h<3;h++)r.fillStyle=["#050711","#ffd51a","#ef2330"][h],r.fillRect(l+39*h,0,39,112);r.font="italic 900 68px sans-serif",r.textAlign="center",r.fillStyle="white",r.fillText(n,512,81,750);let a=new ns(s);a.colorSpace=be;let o=new fe(new Ze(.04,2.72,25.9),new an({map:a})),c=t(e);o.rotation.y=c.h,o.position.set(c.x+.85*ls(c.h),c.y+8.35,c.z-.85*cs(c.h)),i.add(o)}}var Fs=[[0,0],[150,1],[265,3],[340,9],[560,28],[790,39],[870,40],[990,37],[1130,26],[1200,22],[1310,16],[1380,13],[1500,6],[1550,5],[1790,5],[1920,4],[2070,0],[2160,-1],[2370,0],[2540,-1],[2880,-1],[3040,-1],[3200,0],[3337,0]];function Vh(i){let t=(i-Math.floor(i))*3337,e=Fs.findIndex(([u])=>u>t),[n,s]=Fs[e-1],[r,a]=Fs[e],o=(t-n)/(r-n),[c,l]=Fs[e-2]??[n-100,s],[h,f]=Fs[e+1]??[r+100,a];return s+(a-s)*o*o*(3-2*o)+(r-n)*o*(1-o)*((1-o)*(a-l)/(r-c)-o*(f-s)/(h-n))}var to=1518406,Os=16772819,Rl=15609925,kh=3371658,Un=16777215,{cos:Qn,sin:jn,PI:Il}=Math;function Hh({box:i,add:t,at:e,point:n,path:s,length:r}){let a=new Dn(1100,1150);t(a,237241,270,-3.3,-475,0,0,-Il/2);function o(u,p,g,_){let m=(d,w,S,y,L,A,T)=>i(u+_*(d*Qn(g)+S*jn(g)),w,p+_*(S*Qn(g)-d*jn(g)),y*_,L,A*_,T,0,g);m(0,-1.7,0,23,3.8,6,Un),m(0,.1,0,22,.55,6.1,to),m(0,.6,0,23,.5,6.4,Os),m(1,1.8,0,15,2,5.5,Un),m(1,2.5,0,15.2,.9,5.6,kh),m(1,3.2,0,16,.5,6,Un),m(2,4.2,0,10,1.7,4.5,to),m(2,5,0,11,.4,5,Un),m(3,6.9,0,.2,4,.2,Un),m(4,8.2,0,2,.8,.15,Rl),m(4,7.5,0,2,.6,.15,Un),m(1,5.85,0,4,.85,2,Un),m(1,6.6,0,1.3,1,1.3,Un)}for(let u=0;u<16;u++)o(-184,-165-u*16,.14,.82+u%4*.14),o(-110+u*17,-117-Math.max(0,u-12)*4,Il/2,1+u%3*.14),u%2===0&&o(-55+u*20,-264,.55,1.5);for(let u=0;u<100;u++)i(-160+u*79%500,-3.23,-140-u*43%400,2+u%8,.025,.42,7728619);let c=[16766882,16182757,15243899,16303728,15780792];function l(u,p,g,_,m){let d=(S,y,L,A,T,C,b)=>i(u.x+S*Qn(p)+L*jn(p),u.y+y,u.z+L*Qn(p)-S*jn(p),A,T,C,b,0,p),w=c[g%5];d(0,m*1.65-6,0,_,m*3.3+12,15,w);for(let S=0;S<m;S++)d(0,S*3.3+1.6,0,_*.91,1.9,15.15,kh),d(0,S*3.3+2.9,0,_+.8,.4,17,Os);for(let S=-1;S<2;S++)d(S*_*.28,m*1.65,0,.61,m*3.3,15.4,w);d(0,3.25,0,_,1,18,g%2?Rl:1214865),d(0,m*3.3+.7,0,_*.64,1.4,10,Os)}let h=(u,p)=>!s.some(g=>(g.x-u.x)**2+(g.z-u.z)**2<p*p);for(let u=0;u<r/25;u++){let p=u*25,g=e(p);for(let _ of[-1,1]){if(p>1480&&p<3050&&_<0||p>1530&&p<1910)continue;let m=n(g,_*28);h(m,25)&&l(m,g.h,u+(_+1),22,4+u*7%6)}if(u%2===0){let _=n(g,-68);(p<1450||p>3100)&&h(_,40)&&l(_,g.h,u,36,9+u%8)}}let f=e(895);for(let u of[-1,1]){let p=n(f,u*37);if(h(p,26))for(let g of[-1,1]){let _=p.x+g*14*Qn(f.h),m=p.z-g*14*jn(f.h);i(_,p.y+9,m,10,27,10,Os,0,f.h),t(new Jn(4,6,5,8),3503473,_,p.y+25,m),t(new $e(4,8,8),2839390,_,p.y+31,m),i(_,p.y+36,m,.3,4,.3,16757760)}}for(let u of[2460,3050]){let p=e(u);for(let g of[-1,1]){let _=n(p,g*12);i(_.x+Qn(p.h),_.y+4,_.z-jn(p.h),.65,8,.65,to,0,p.h)}}for(let u of[220,1070,1220,1920,2e3,2350,2890]){let p=e(u),g=n(p,-12.7);i(g.x,g.y+2,g.z,.2,4,.2,to),i(g.x,g.y+3.6,g.z,.22,1.8,2.4,Rl,0,p.h),i(g.x,g.y+3.6,g.z,.26,.56,2.4,Un,0,p.h)}for(let u=0;u<r;u+=36){if(u>1520&&u<1930)continue;let p=n(e(u),u>2450&&u<3e3?-16:16);if(h(p,14)){i(p.x,p.y+2,p.z,.47,10,.47,9198647);for(let g=0;g<7;g++){let _=g*2*Il/7;t(new $e(.92,5,4),g%2?43127:27221,p.x+2*Qn(_),p.y+6.6,p.z-2*jn(_),-1.86,_)}}}for(let u=1540;u<1900;u+=5){let p=e(u);i(p.x,p.y+7.6,p.z,7,1.2,32,2503494,0,p.h);let g=n(p,13.7);i(g.x,p.y+3.4,g.z,7,7.4,1.2,6647944,0,p.h);for(let _ of[-1,1]){let m=n(p,_*7);i(m.x,p.y+6.92,m.z,4.7,.18,.55,16774834,0,p.h)}if(u%15===0){let _=n(p,-13.7);i(_.x,p.y+3.4,_.z,1.6,7.4,1.2,Os,0,p.h)}u%30===0&&l({...p,y:p.y+19},p.h,u,32,3)}}function Gh(i,t){let e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");n.fillStyle="#d91136",n.fillRect(0,0,1024,96),n.fillStyle="white",n.font="italic 900 68px sans-serif",n.textAlign="center",n.fillText("M O N A C O    /    A P E X   G P",512,73);let s=new ns(e);s.colorSpace=be;let r=new an({map:s});for(let a of[0,1540,2460,3050]){let o=t(a),c=new fe(new Ze(.8,2.1,25),r);c.rotation.y=o.h,c.position.set(o.x+Qn(o.h),o.y+(a===1540?7:8),o.z-jn(o.h)),i.add(c)}}var Wh={"es-2026":[0,-1,-3,-5,-7,-8,-7,-6,-4,-2,-2,-3,-6,-9,-13,-16,-17,-17,-16,-13,-9,-6,-2,1,5,8,11,13,16,19,21,24,27,30,33,36,39,42,45,49,52,56,59,62,65,69,72,76,78,80,82,85,88,92,96,100,104,107,110,113,115,117,119,120,120,122,125,133,144,156,162,159,150,139,132,131,137,147,160,174,188,201,211,218,220,216,209,200,192,187,185,186,186,186,187,187,186,184,177,169,158,147,137,129,124,122,123,125,127,128,127,124,119,113,106,100,93,88,84,81,81,81,82,80,76,69,61,55,54,58,67,76,83,86,85,81,77,74,73,74,77,82,88,93,99,105,113,122,133,142,150,155,158,157,152,143,131,117,106,98,93,91,91,92,95,102,113,128,144,156,164,168,171,174,178,179,175,166,151,133,115,98,84,73,65,57,51,44,36,30,28,34,48,64,78,83,79,66,51,37,25,18,12,8,5,3,1,0,0,0,-1,-1,-2,-3,-4,-4,-3,-2,-1,-1,-3,-5,-7,-8,-8,-6,-5,-3,-2,-2,-2,-4,-5,-6,-6,-5,-3,-2,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,-1,-2,-3,-4,-4,-3,-2,-1,0,0,0],"it-1922":[0,0,0,-1,-1,-2,-2,-1,0,2,4,6,8,9,11,12,13,13,13,12,11,9,7,6,6,7,9,12,16,19,23,26,29,32,35,38,41,45,48,51,54,58,62,66,70,74,77,80,83,85,87,88,88,87,85,81,77,72,68,64,63,63,66,70,74,78,81,82,82,82,80,79,78,77,77,78,80,82,85,88,91,94,96,98,100,100,100,98,97,95,92,89,86,83,81,78,76,74,73,72,73,74,76,79,83,88,92,97,101,104,105,105,104,100,95,88,80,71,62,53,46,41,39,39,42,47,54,62,70,79,86,93,99,103,105,107,107,107,106,106,106,106,106,107,107,107,106,105,104,103,102,102,101,101,101,100,99,98,96,94,90,87,84,82,81,82,84,87,90,92,93,92,90,87,83,78,73,68,63,58,55,52,50,49,49,49,49,49,48,46,44,41,38,35,32,28,23,18,13,8,3,-1,-5,-9,-13,-17,-22,-26,-31,-36,-40,-43,-46,-47,-47,-45,-43,-39,-35,-31,-27,-23,-21,-19,-19,-20,-23,-27,-31,-36,-41,-45,-49,-52,-54,-56,-57,-58,-58,-58,-57,-56,-54,-52,-50,-49,-48,-48,-49,-52,-55,-58,-61,-64,-65,-65,-64,-63,-60,-57,-54,-51,-48,-45,-43,-41,-38,-36,-34,-32,-30,-29,-28,-26,-25,-23,-22,-20,-19,-17,-15,-13,-11,-9,-7,-6,-4,-2,-1],"be-1925":[0,6,13,21,29,37,45,53,60,66,70,72,73,72,69,65,60,55,48,41,34,27,20,12,4,-5,-15,-26,-38,-52,-66,-81,-97,-114,-131,-148,-164,-180,-194,-207,-218,-227,-234,-239,-241,-241,-238,-233,-226,-217,-205,-192,-177,-161,-143,-124,-105,-85,-64,-44,-24,-4,15,34,51,68,84,100,114,127,140,151,161,170,177,184,190,195,199,203,207,211,215,220,225,231,238,246,254,264,273,283,293,304,314,323,332,340,348,355,361,367,372,377,382,387,392,396,400,404,408,411,414,417,419,423,426,431,436,442,449,456,463,470,477,482,486,488,489,488,486,482,477,470,463,455,447,437,427,417,406,395,383,372,361,351,341,333,325,318,312,305,298,290,280,269,255,239,220,200,178,155,132,108,86,65,44,25,8,-8,-24,-38,-51,-64,-76,-89,-101,-113,-125,-137,-150,-163,-177,-191,-205,-220,-236,-251,-267,-282,-298,-312,-326,-339,-351,-362,-372,-381,-388,-395,-400,-405,-408,-411,-412,-412,-411,-409,-407,-403,-399,-396,-392,-389,-387,-386,-386,-387,-390,-394,-399,-405,-411,-416,-422,-426,-430,-433,-434,-435,-435,-435,-434,-434,-434,-434,-435,-438,-442,-447,-453,-460,-467,-475,-482,-488,-492,-495,-495,-494,-491,-486,-480,-473,-467,-460,-453,-447,-441,-435,-430,-424,-419,-413,-406,-399,-392,-385,-378,-371,-364,-357,-351,-345,-339,-333,-327,-322,-316,-310,-304,-297,-290,-284,-276,-269,-262,-255,-247,-240,-234,-228,-223,-218,-215,-213,-212,-212,-212,-213,-213,-213,-212,-210,-207,-202,-195,-188,-180,-171,-161,-151,-142,-132,-122,-113,-104,-96,-88,-82,-76,-72,-69,-67,-67,-68,-70,-74,-78,-82,-85,-88,-90,-90,-89,-86,-81,-75,-68,-61,-53,-46,-39,-32,-26,-21,-16,-11,-6],"jp-1962":[0,-5,-11,-17,-24,-31,-39,-47,-55,-63,-69,-75,-80,-85,-91,-96,-102,-108,-114,-119,-122,-124,-125,-124,-122,-120,-119,-118,-118,-120,-123,-127,-131,-134,-136,-136,-134,-132,-129,-125,-122,-118,-114,-109,-101,-91,-80,-67,-55,-45,-39,-34,-32,-29,-25,-20,-11,-1,11,23,36,48,59,68,76,81,83,83,82,81,80,80,80,82,84,88,95,105,118,131,144,153,159,160,157,152,147,143,140,139,139,139,138,136,133,129,125,122,120,120,119,120,120,120,120,119,117,115,114,112,112,113,115,119,124,128,131,133,133,131,129,128,128,131,137,146,158,173,189,204,218,230,238,243,245,246,245,244,242,239,236,234,232,231,232,235,240,246,251,255,256,254,250,244,238,232,227,222,218,216,214,213,214,217,222,229,237,247,256,264,270,274,275,274,273,272,273,274,277,280,282,284,285,285,284,283,281,277,271,262,251,237,221,206,191,179,169,161,156,153,152,152,153,155,157,158,159,159,159,159,158,157,157,158,160,164,169,175,183,190,195,199,200,197,191,183,173,162,152,144,138,136,137,140,146,152,158,163,168,171,173,174,174,174,175,175,177,179,181,185,188,191,194,197,199,200,202,203,204,205,205,206,206,206,205,204,201,196,187,175,160,143,125,107,91,76,64,54,46,41,37,35,33,32,30,27,23,19,15,10,5],"gb-1948":[0,-1,-1,-1,-1,-1,-1,-1,0,1,1,2,3,4,5,7,8,10,12,15,17,19,22,24,26,27,28,29,29,29,28,28,28,28,28,28,28,28,27,26,25,24,22,20,18,15,12,9,7,4,2,1,0,-1,-1,-1,-1,-1,-2,-2,-3,-5,-6,-8,-11,-14,-17,-20,-24,-27,-29,-30,-31,-31,-30,-29,-28,-27,-27,-26,-27,-28,-30,-31,-34,-36,-38,-40,-42,-44,-45,-46,-48,-50,-52,-55,-58,-60,-63,-64,-65,-64,-63,-60,-58,-54,-51,-47,-44,-41,-38,-36,-35,-34,-34,-35,-36,-38,-40,-43,-45,-48,-51,-54,-57,-61,-64,-68,-72,-75,-79,-81,-83,-84,-85,-85,-85,-84,-84,-84,-84,-84,-85,-86,-87,-89,-90,-91,-92,-92,-91,-90,-89,-87,-85,-82,-79,-76,-73,-70,-67,-63,-60,-57,-53,-49,-46,-42,-38,-34,-30,-27,-24,-22,-21,-20,-20,-19,-19,-19,-18,-17,-15,-14,-12,-10,-8,-6,-4,-2,0,2,3,4,5,5,5,5,6,6,7,9,10,12,14,15,16,16,16,15,13,12,11,10,10,10,11,12,13,14,15,16,18,19,20,22,23,23,24,24,23,23,22,21,20,20,19,18,17,16,14,12,10,8,5,2,0,-3,-5,-7,-9,-11,-12,-14,-14,-15,-15,-16,-16,-17,-17,-18,-18,-18,-18,-18,-17,-17,-17,-17,-18,-19,-20,-21,-22,-23,-24,-25,-25,-24,-23,-21,-19,-16,-14,-11,-8,-5,-3,-1,0,1,1,1],"br-1940":[0,2,2,1,1,1,3,5,7,8,9,8,6,2,-3,-10,-19,-28,-39,-49,-60,-71,-80,-90,-98,-105,-112,-118,-124,-130,-136,-143,-150,-157,-163,-169,-175,-181,-187,-195,-204,-214,-223,-232,-239,-245,-248,-250,-252,-254,-258,-264,-272,-280,-289,-296,-301,-304,-306,-307,-308,-310,-314,-319,-325,-332,-338,-345,-352,-360,-369,-378,-388,-397,-405,-411,-414,-415,-414,-413,-411,-410,-409,-408,-407,-405,-402,-395,-386,-375,-362,-348,-336,-325,-316,-307,-298,-287,-274,-259,-243,-228,-215,-203,-194,-185,-177,-170,-163,-158,-155,-155,-157,-162,-169,-177,-186,-196,-206,-217,-227,-235,-242,-245,-244,-240,-233,-223,-213,-201,-189,-176,-165,-154,-145,-140,-139,-143,-150,-162,-176,-192,-208,-225,-241,-256,-271,-284,-296,-307,-317,-326,-335,-342,-348,-351,-352,-350,-345,-338,-330,-322,-313,-304,-295,-286,-278,-268,-258,-246,-232,-216,-199,-180,-162,-143,-125,-108,-93,-81,-71,-63,-56,-51,-46,-40,-34,-28,-22,-17,-15,-16,-20,-27,-35,-42,-47,-50,-50,-47,-44,-40,-38,-37,-38,-40,-42,-44,-43,-40,-34,-27,-18,-10,-4],"bh-2002":[0,3,6,9,12,15,17,18,19,20,20,19,18,17,17,17,17,19,20,20,19,16,12,8,5,4,5,7,10,14,18,23,27,32,38,43,48,54,59,64,68,72,75,79,84,89,96,102,109,115,121,127,133,138,143,148,153,157,161,165,169,172,174,176,176,176,175,174,174,174,176,180,185,190,195,198,200,200,199,196,193,190,187,184,181,178,175,171,168,163,158,153,147,140,134,127,121,116,112,109,106,104,102,100,98,96,93,91,88,84,81,78,75,73,72,72,73,74,76,77,78,79,79,78,78,77,75,74,71,69,66,64,62,61,61,61,62,62,63,64,64,65,66,67,68,69,70,71,71,70,68,66,63,60,57,54,51,49,48,48,49,52,55,58,62,66,70,75,80,84,89,93,96,99,102,105,109,112,117,122,127,133,140,147,155,162,170,178,186,193,199,204,207,209,209,207,203,198,192,186,180,176,172,170,168,166,165,163,162,160,159,158,157,157,156,154,152,148,144,139,133,127,120,114,107,101,94,88,82,77,73,71,69,69,68,68,67,66,65,63,61,59,57,55,52,50,48,46,43,41,38,34,31,28,27,27,27,28,28,27,25,21,16,11,6,2,0,-2,-3,-3,-2],"at-1969":[0,1,3,5,9,14,20,27,36,45,56,67,81,95,109,124,139,151,162,172,179,184,187,189,189,189,189,188,188,188,189,191,194,197,201,205,209,214,219,224,229,235,242,249,257,266,276,288,301,315,330,347,364,383,404,425,447,470,493,516,539,560,580,597,611,621,628,631,632,630,626,620,613,605,596,588,579,570,562,554,547,541,536,530,526,521,515,510,504,498,491,484,476,468,460,452,443,434,424,414,404,393,382,371,360,349,339,329,320,312,306,301,298,296,296,297,298,300,302,305,308,311,314,316,318,319,319,317,314,308,301,291,280,268,254,239,223,208,194,180,168,157,149,142,137,134,133,133,134,136,139,142,145,148,151,154,157,160,163,168,173,179,186,193,200,206,212,217,222,225,228,231,233,234,234,234,232,229,225,220,214,207,198,189,179,168,157,145,132,119,106,93,81,71,61,53,46,40,35,31,27,23,20,16,13,11,8,6,4,3,2,1,0,0,0],"hu-1986":[0,-11,-22,-32,-41,-48,-53,-56,-58,-59,-60,-61,-64,-69,-75,-83,-91,-100,-108,-115,-120,-124,-126,-128,-130,-131,-133,-134,-136,-137,-137,-137,-138,-139,-140,-141,-143,-146,-149,-154,-160,-167,-177,-187,-199,-210,-221,-232,-240,-248,-255,-263,-270,-279,-288,-298,-308,-316,-324,-330,-335,-339,-341,-343,-343,-342,-339,-335,-329,-322,-313,-304,-295,-286,-278,-271,-266,-263,-260,-259,-258,-258,-257,-257,-256,-254,-251,-247,-241,-233,-224,-214,-203,-192,-181,-170,-160,-150,-141,-131,-122,-114,-108,-103,-100,-100,-103,-107,-112,-118,-122,-125,-127,-128,-126,-123,-118,-113,-106,-100,-94,-89,-86,-85,-85,-87,-89,-90,-91,-90,-88,-86,-81,-77,-71,-66,-60,-55,-50,-46,-43,-41,-39,-39,-39,-40,-40,-42,-43,-44,-45,-46,-48,-49,-50,-52,-53,-55,-57,-59,-62,-66,-70,-76,-82,-89,-96,-103,-110,-116,-122,-126,-129,-130,-129,-127,-122,-117,-111,-105,-99,-93,-88,-84,-78,-72,-64,-55,-44,-33,-21,-9,1,9,15,18,18,16,14,11,9,9,9,11,15,18,22,26,29,32,35,37,39,39,38,35,29,21,11],"nl-1948":[0,2,3,4,6,7,8,8,8,8,8,7,6,6,7,8,9,11,14,16,17,17,17,15,13,10,7,4,1,-1,-2,-3,-3,-2,-1,0,1,1,2,2,2,1,1,0,-2,-3,-5,-7,-8,-8,-8,-8,-7,-6,-4,-3,-2,-1,-1,-2,-3,-5,-7,-10,-13,-15,-17,-18,-19,-20,-20,-19,-18,-16,-14,-11,-8,-5,-1,2,5,8,10,11,12,11,11,10,9,8,8,8,8,7,7,7,6,5,4,4,2,1,-1,-4,-7,-10,-14,-17,-19,-21,-22,-23,-23,-22,-22,-21,-21,-21,-21,-21,-22,-23,-23,-23,-23,-22,-20,-18,-15,-13,-11,-9,-8,-8,-9,-10,-12,-14,-16,-18,-19,-20,-21,-21,-20,-19,-17,-16,-14,-12,-10,-9,-9,-9,-9,-11,-12,-13,-15,-16,-18,-19,-21,-22,-23,-24,-25,-26,-27,-27,-27,-26,-25,-24,-22,-21,-19,-17,-16,-14,-13,-12,-11,-10,-9,-7,-6,-5,-3,-2,-1,0,2,3,4,4,5,4,4,3,2,1,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-1],"us-2012":[0,7,14,20,27,34,42,53,66,83,102,122,144,164,183,198,207,211,209,201,189,174,157,140,124,108,94,82,72,66,62,62,64,67,71,75,76,76,75,73,71,69,68,67,66,64,62,60,57,54,52,50,49,49,49,49,50,50,51,52,53,55,56,58,60,61,61,61,60,58,57,56,56,57,59,62,67,73,80,89,100,112,125,138,151,163,173,180,183,182,177,168,156,141,125,107,90,74,60,50,43,41,43,47,54,62,70,78,86,93,100,105,108,108,105,98,88,75,61,47,34,22,12,5,1,0,1,5,10,17,23,30,36,42,48,52,56,58,58,56,52,48,42,36,30,25,20,17,15,15,15,16,16,15,14,11,7,2,-2,-7,-11,-13,-15,-14,-13,-11,-9,-8,-10,-13,-18,-23,-28,-32,-34,-33,-29,-24,-17,-10,-3,3,8,12,14,15,14,13,11,9,9,8,9,10,13,16,20,26,32,38,44,49,52,55,56,57,57,58,59,61,65,69,75,80,85,89,91,89,85,77,67,56,43,30,18,6,-5,-15,-23,-28,-32,-34,-34,-33,-34,-35,-38,-43,-49,-56,-64,-72,-79,-86,-92,-97,-100,-102,-101,-99,-94,-88,-81,-75,-69,-65,-62,-59,-57,-56,-54,-53,-51,-49,-46,-43,-39,-36,-33,-30,-27,-25,-23,-19,-14,-7],"it-1953":[0,3,6,9,12,14,17,18,19,18,16,14,11,9,9,9,12,16,21,26,31,34,36,35,34,32,29,27,25,24,24,24,25,26,28,30,31,33,34,34,33,32,29,27,24,21,18,16,15,14,15,17,19,22,24,25,26,26,26,25,25,24,24,25,26,28,30,33,36,39,42,45,47,49,51,53,55,57,60,63,68,74,82,91,101,112,123,134,144,154,162,170,178,185,193,201,208,216,224,232,239,247,254,261,268,276,283,290,297,303,308,311,314,316,316,316,314,310,305,299,291,282,272,262,251,241,231,221,210,200,190,180,172,165,159,155,151,147,144,142,139,138,138,139,142,146,152,159,166,174,181,188,195,202,208,213,218,223,227,232,237,242,249,257,265,273,280,286,291,293,294,294,292,290,288,286,284,282,279,275,271,265,259,254,248,243,238,234,230,226,222,218,213,207,201,193,183,171,156,139,120,101,82,64,49,36,25,17,11,6,3,0,-3,-5,-8,-10,-12,-14,-15,-16,-16,-15,-14,-12,-10,-8,-7,-6,-6,-6,-8,-10,-12,-14,-16,-17,-17,-16,-16,-14,-12,-10,-8,-5,-3],"de-1932":[0,-6,-12,-18,-23,-26,-28,-27,-25,-22,-17,-12,-7,-2,2,5,7,9,10,11,12,13,14,16,18,20,24,28,34,41,48,56,63,69,74,77,79,81,81,82,82,83,84,86,87,89,91,93,95,97,98,98,97,96,94,94,94,95,97,101,104,108,111,113,115,116,116,117,119,121,124,127,131,135,138,141,144,145,145,145,144,143,142,141,140,138,136,134,130,127,122,118,112,107,101,96,91,86,83,81,80,80,81,81,81,80,78,75,72,69,68,67,68,70,74,79,83,88,92,95,98,99,101,102,102,103,103,103,104,105,107,110,114,119,123,126,128,128,127,125,123,119,116,112,109,104,100,96,92,89,86,84,82,80,79,79,78,77,76,74,72,68,63,56,49,41,32,24,17,11,6,2,0,-2,-3,-4,-5,-5,-6,-6,-6,-5,-5,-3,-2,0,1,1,-1,-4,-8,-13,-17,-21,-24,-24,-24,-23,-22,-21,-21,-22,-23,-23,-24,-23,-21,-18,-14,-9,-4,1,5,7,9,9,8,7,6,5,6,6,8,9,10,10,8,5],"de-1927":[0,-2,-5,-7,-9,-11,-13,-14,-16,-17,-19,-21,-24,-27,-32,-37,-42,-47,-52,-57,-61,-65,-69,-73,-78,-83,-89,-94,-99,-104,-107,-111,-113,-115,-116,-117,-118,-120,-122,-125,-129,-136,-144,-154,-166,-177,-189,-199,-207,-213,-217,-219,-219,-217,-214,-210,-205,-199,-191,-183,-174,-164,-155,-147,-141,-136,-133,-132,-132,-132,-134,-137,-141,-146,-152,-158,-165,-173,-182,-191,-201,-212,-223,-234,-245,-255,-264,-271,-278,-283,-287,-291,-295,-298,-302,-305,-308,-313,-317,-323,-330,-337,-346,-356,-366,-378,-390,-402,-415,-428,-440,-452,-464,-475,-486,-496,-506,-515,-522,-529,-534,-538,-540,-540,-540,-538,-535,-531,-526,-519,-511,-502,-492,-481,-470,-459,-448,-437,-426,-417,-408,-399,-391,-382,-373,-363,-351,-339,-325,-311,-296,-281,-266,-250,-235,-221,-210,-200,-193,-188,-184,-182,-180,-179,-177,-175,-173,-171,-168,-167,-166,-166,-168,-171,-174,-179,-185,-190,-196,-201,-204,-205,-204,-200,-196,-192,-190,-190,-194,-201,-212,-224,-239,-253,-266,-279,-290,-300,-309,-317,-323,-328,-332,-333,-333,-330,-327,-323,-317,-312,-306,-301,-295,-290,-284,-278,-271,-263,-255,-245,-233,-220,-206,-192,-178,-165,-153,-142,-131,-120,-109,-97,-86,-74,-64,-53,-44,-36,-28,-22,-17,-14,-13,-12,-12,-13,-13,-12,-11,-9,-6,-3,0,2,3,3,2],"pt-2008":[0,-3,-5,-6,-7,-7,-8,-8,-9,-9,-10,-11,-12,-12,-12,-11,-9,-5,1,9,17,25,33,39,43,46,46,45,44,44,44,46,49,51,54,55,55,53,50,46,41,38,36,37,41,47,54,63,72,81,88,94,99,104,109,115,122,129,138,146,154,159,161,159,155,147,138,126,114,102,90,81,74,71,71,75,84,95,109,124,139,152,164,173,179,183,185,185,185,185,184,183,181,178,175,170,165,160,154,148,143,138,136,136,139,146,156,168,181,192,200,205,207,205,201,196,190,183,177,170,164,158,154,152,154,158,166,177,190,203,217,229,241,250,257,262,263,261,254,243,229,213,195,178,162,148,138,131,129,130,134,141,147,153,156,157,156,154,152,154,158,166,176,187,196,203,206,206,203,199,193,187,180,173,165,158,152,147,142,139,136,134,132,129,127,125,123,121,118,113,107,98,87,74,60,46,31,17,4,-7,-17,-24,-29,-32,-32,-29,-25,-20,-14,-9,-4,1,4,7,10,14,17,22,27,32,37,41,45,47,48,47,44,39,32,25,17,10,4],"my-1999":[0,-6,-11,-16,-19,-21,-22,-21,-20,-19,-17,-15,-12,-8,-3,2,7,10,11,8,1,-8,-20,-31,-42,-50,-57,-62,-67,-72,-78,-86,-95,-104,-113,-121,-130,-138,-147,-155,-163,-169,-173,-176,-176,-176,-173,-170,-166,-162,-157,-152,-147,-143,-139,-134,-129,-123,-115,-104,-92,-78,-63,-49,-36,-26,-20,-16,-16,-17,-19,-21,-23,-24,-25,-27,-28,-30,-31,-32,-31,-30,-27,-23,-19,-15,-11,-8,-7,-7,-9,-11,-14,-17,-19,-20,-19,-18,-15,-13,-10,-9,-7,-7,-7,-8,-11,-14,-17,-20,-22,-23,-23,-22,-21,-19,-18,-18,-17,-17,-18,-19,-21,-25,-29,-35,-41,-47,-52,-55,-55,-52,-46,-40,-33,-28,-25,-25,-25,-27,-29,-30,-30,-27,-23,-16,-7,4,16,29,40,50,58,64,70,75,80,86,91,94,96,94,88,80,69,57,46,35,27,20,16,12,10,6,1,-6,-14,-25,-35,-45,-53,-60,-64,-66,-67,-67,-66,-65,-63,-61,-59,-58,-57,-58,-60,-61,-63,-63,-64,-64,-64,-65,-66,-66,-64,-59,-50,-38,-24,-9,5,17,26,31,32,31,28,25,23,23,25,30,35,41,46,50,53,55,55,54,52,49,46,42,39,37,36,36,38,38,38,35,30,25,20,17,15,16,17,17,16,12,7,2,-3,-6,-6,-3,2,9,16,23,27,29,27,24,19,14,9,7,7,8,10,11,12,12,9,5],"tr-2005":[0,5,10,15,19,22,23,22,19,14,7,-2,-13,-26,-41,-55,-69,-83,-95,-105,-112,-118,-121,-121,-119,-115,-108,-99,-88,-76,-62,-47,-31,-16,0,16,31,46,61,75,89,102,115,128,140,152,163,172,179,184,185,182,177,169,159,148,139,131,126,123,121,120,119,117,114,110,104,97,89,81,72,62,52,41,30,19,8,-3,-14,-23,-32,-40,-47,-54,-60,-66,-73,-80,-87,-93,-100,-106,-111,-115,-116,-115,-111,-104,-95,-85,-73,-61,-49,-37,-26,-16,-6,3,11,19,28,36,45,54,63,71,78,83,87,90,92,93,94,94,96,97,98,99,100,101,101,100,98,96,92,88,82,74,66,57,46,35,23,9,-5,-20,-36,-52,-69,-85,-100,-115,-128,-141,-153,-164,-174,-183,-191,-198,-204,-209,-213,-215,-216,-215,-212,-208,-203,-196,-188,-179,-170,-162,-155,-150,-147,-147,-148,-151,-154,-158,-162,-165,-168,-170,-171,-172,-172,-172,-171,-170,-167,-163,-157,-150,-141,-131,-121,-111,-100,-89,-78,-68,-57,-47,-38,-29,-23,-18,-15,-14,-16,-20,-26,-33,-43,-54,-65,-77,-88,-97,-105,-111,-116,-120,-122,-124,-124,-124,-123,-120,-116,-110,-103,-96,-88,-81,-73,-66,-59,-51,-44,-36,-28,-21,-14,-8,-4,-1,0,0,-2,-5,-9,-13,-15,-17,-18,-17,-16,-14,-12,-10,-7,-4],"fr-1969":[0,1,3,5,8,10,13,15,16,17,17,17,16,14,11,9,6,5,5,7,10,13,17,21,24,26,27,27,27,26,26,25,25,25,25,25,24,23,22,22,22,23,26,29,33,38,43,48,53,59,66,72,79,86,93,99,103,106,106,104,99,93,86,79,71,64,57,51,46,41,36,31,26,22,19,17,17,18,21,25,30,37,45,54,63,72,81,89,96,103,109,115,121,127,132,137,141,145,148,150,151,152,153,152,151,150,147,144,140,135,129,124,119,114,111,109,108,107,107,106,104,100,96,90,83,76,69,63,56,51,46,42,39,38,37,38,39,40,41,42,43,44,45,45,45,43,41,37,32,27,21,16,11,6,2,-1,-4,-7,-10,-12,-15,-19,-23,-27,-31,-35,-39,-42,-46,-49,-52,-55,-57,-59,-61,-63,-65,-66,-67,-67,-67,-66,-64,-62,-61,-60,-59,-60,-62,-66,-70,-74,-79,-84,-88,-91,-95,-98,-101,-103,-106,-109,-112,-115,-118,-120,-122,-123,-124,-124,-123,-123,-122,-121,-121,-120,-120,-120,-120,-120,-120,-121,-122,-122,-123,-124,-124,-124,-123,-121,-119,-117,-114,-111,-108,-106,-104,-102,-100,-98,-96,-94,-92,-90,-88,-86,-84,-83,-82,-80,-79,-77,-75,-73,-69,-65,-60,-54,-49,-45,-41,-39,-38,-39,-41,-43,-45,-48,-49,-50,-50,-50,-48,-46,-43,-39,-35,-31,-26,-21,-17,-12,-8,-5,-2,-1,0,0,0,-1,-1],"fr-1960":[0,-4,-7,-11,-15,-19,-23,-27,-30,-34,-38,-42,-46,-52,-58,-65,-71,-78,-84,-90,-95,-99,-102,-104,-104,-103,-101,-98,-95,-92,-89,-86,-84,-81,-79,-76,-73,-69,-65,-61,-57,-52,-47,-42,-37,-32,-28,-23,-19,-14,-10,-5,0,5,10,14,18,23,27,31,35,40,45,50,56,62,68,74,81,87,92,98,103,107,112,117,123,129,136,143,149,154,156,156,153,149,143,136,129,122,116,110,105,100,95,90,86,81,77,73,68,63,57,51,45,38,32,26,21,16,11,7,3,-2,-7,-12,-17,-23,-29,-35,-40,-46,-51,-56,-61,-65,-67,-69,-69,-68,-65,-61,-56,-50,-45,-39,-33,-27,-22,-16,-10,-4,1,7,13,19,25,31,38,44,51,58,64,70,75,81,86,92,98,104,111,118,125,132,139,145,151,156,161,165,169,173,175,177,178,178,177,175,172,169,165,161,156,151,145,138,131,123,114,105,95,84,74,64,54,45,37,29,21,14,7,0,-6,-12,-16,-19,-21,-20,-18,-14,-9,-3,4,10,14,18,19,19,17,15,11,7,4],"it-1914":[0,5,11,18,26,33,40,45,49,51,50,46,39,29,16,2,-14,-30,-46,-59,-70,-77,-80,-78,-70,-58,-41,-21,1,23,44,63,79,92,103,112,119,126,133,141,149,159,169,179,190,201,213,224,236,248,259,269,277,282,286,286,284,280,273,266,257,247,237,227,217,207,198,190,184,180,178,179,181,186,192,199,206,213,218,222,223,222,218,213,205,197,188,180,171,163,156,148,139,129,118,105,90,73,56,37,18,0,-18,-34,-50,-63,-75,-86,-95,-103,-109,-114,-119,-122,-125,-127,-129,-130,-130,-129,-127,-124,-120,-114,-107,-99,-88,-77,-63,-48,-32,-14,4,23,42,61,78,93,106,116,124,129,132,134,135,135,136,136,136,137,138,138,138,137,136,135,134,132,131,131,132,133,136,139,142,146,149,153,156,158,160,160,160,159,158,155,152,148,143,137,130,121,113,103,93,84,75,67,61,55,51,48,45,43,41,39,38,36,34,33,33,33,34,35,37,38,39,38,37,36,34,33,33,34,37,41,46,52,57,60,61,60,55,48,38,26,13,-1,-15,-28,-40,-51,-60,-68,-73,-77,-78,-79,-77,-75,-72,-68,-64,-60,-56,-53,-49,-46,-43,-40,-36,-33,-30,-27,-24,-22,-19,-17,-14,-11,-8,-4],"pt-1972":[0,-3,-5,-6,-7,-7,-8,-9,-10,-11,-12,-12,-13,-15,-18,-24,-31,-40,-50,-59,-68,-76,-83,-88,-93,-97,-101,-105,-109,-114,-119,-124,-128,-130,-130,-128,-122,-116,-110,-105,-104,-107,-114,-123,-133,-142,-149,-153,-154,-152,-148,-142,-134,-125,-116,-107,-100,-93,-88,-84,-80,-78,-76,-75,-75,-76,-77,-79,-82,-84,-85,-85,-83,-80,-75,-68,-60,-52,-43,-35,-28,-22,-17,-15,-15,-16,-18,-21,-23,-25,-26,-25,-24,-22,-19,-16,-13,-11,-9,-9,-10,-11,-12,-13,-12,-10,-8,-4,-1,1,2,3,2,0,-3,-6,-11,-17,-24,-32,-42,-53,-66,-80,-95,-109,-123,-136,-147,-155,-159,-160,-159,-155,-149,-143,-135,-127,-117,-106,-93,-78,-62,-46,-30,-17,-7,1,5,7,8,9,10,11,14,19,24,31,38,45,52,59,64,68,71,72,70,66,61,54,47,42,37,35,34,34,36,39,41,43,46,48,51,54,57,60,62,62,60,56,49,41,33,25,19,15,13,12,14,15,17,18,18,17,15,12,8,4],"za-1961":[0,-2,-2,0,2,4,6,6,4,-2,-10,-22,-35,-49,-62,-74,-82,-88,-91,-91,-90,-89,-87,-86,-85,-83,-81,-78,-74,-69,-63,-56,-49,-42,-37,-32,-29,-27,-25,-22,-17,-11,-3,8,20,34,48,63,77,91,105,117,127,137,144,150,154,156,156,155,153,151,148,146,145,145,145,146,148,150,151,153,153,153,150,146,140,133,124,115,106,98,92,88,87,88,91,95,100,105,111,116,122,128,136,144,153,161,168,172,174,173,170,165,159,153,147,143,139,135,131,126,120,112,103,93,83,75,70,66,66,67,72,78,86,97,110,124,140,157,174,192,211,228,246,263,279,294,307,319,328,336,340,341,338,330,317,300,280,259,238,219,202,189,177,166,156,144,132,118,103,87,72,57,44,33,25,19,17,16,18,22,26,30,34,37,39,39,38,37,36,36,36,37,39,40,41,41,40,37,33,27,21,14,8,2,-2,-6,-8,-9,-10,-11,-12,-14,-17,-19,-21,-23,-24,-24,-24,-23,-21,-17,-13,-8,-2,4,9,12,14,14,13,10,6,3],"us-1956":[0,-3,-6,-10,-14,-18,-23,-28,-34,-39,-46,-53,-60,-67,-75,-83,-91,-100,-109,-118,-128,-137,-147,-156,-166,-175,-184,-192,-201,-209,-216,-224,-230,-235,-239,-241,-242,-240,-236,-229,-219,-207,-192,-176,-159,-142,-126,-110,-97,-84,-74,-65,-58,-53,-48,-45,-42,-40,-39,-38,-37,-36,-36,-35,-33,-31,-28,-25,-21,-17,-12,-7,-1,4,10,15,20,25,31,36,41,46,51,56,62,67,73,78,83,89,94,99,103,108,113,117,122,127,132,136,141,146,150,154,157,159,161,161,161,159,157,154,151,146,140,133,125,115,105,94,83,73,64,56,50,44,39,33,27,20,13,5,-4,-13,-23,-34,-45,-56,-68,-81,-93,-106,-118,-129,-141,-151,-162,-171,-181,-190,-200,-209,-218,-228,-237,-245,-252,-258,-262,-264,-264,-260,-254,-245,-234,-221,-206,-190,-174,-159,-144,-129,-116,-104,-92,-81,-72,-63,-54,-47,-40,-34,-28,-23,-19,-15,-12,-9,-7,-5,-4,-3,-3,-4,-5,-7,-9,-12,-16,-20,-25,-30,-36,-41,-45,-49,-51,-50,-47,-42,-34,-25,-15,-4,6,15,22,27,30,32,32,32,31,29,28,28,28,29,31,33,36,39,41,43,45,47,48,49,50,51,52,52,53,53,54,54,54,54,54,53,52,51,49,48,46,44,41,39,37,34,32,29,27,24,21,19,16,13,11,8,5,3],"au-1953":[0,-1,-3,-5,-6,-8,-10,-12,-13,-15,-16,-18,-19,-20,-21,-21,-22,-22,-22,-22,-22,-21,-21,-20,-19,-18,-17,-16,-15,-13,-11,-10,-8,-6,-4,-2,0,2,3,5,6,8,9,9,9,9,9,8,7,5,3,1,-1,-3,-5,-7,-9,-11,-12,-13,-13,-13,-12,-11,-9,-6,-4,-1,3,6,10,13,17,20,23,26,28,30,31,32,33,33,33,32,31,30,29,27,25,23,21,19,17,15,13,10,7,5,2,0,-3,-6,-8,-11,-13,-15,-16,-17,-18,-19,-19,-18,-18,-16,-15,-13,-11,-9,-7,-5,-4,-2,0,1,1,2,2,2,2,2,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,4,5,7,10,12,15,18,21,23,26,28,30,32,34,35,36,36,37,37,36,35,35,33,32,31,30,28,27,25,24,22,20,19,17,15,14,12,10,9,7,6,4,3,3,2,2,2,3,3,4,5,6,7,7,8,8,8,8,8,7,6,5,4,2,1,0,-2,-4,-5,-7,-8,-9,-11,-12,-13,-14,-15,-16,-16,-17,-17,-18,-18,-17,-17,-17,-16,-15,-14,-12,-11,-9,-8,-6,-4,-2,-1,0,2,2,3,3,4,3,3,2,1],"cn-2004":[0,-1,-1,-2,-2,-2,-2,-3,-3,-3,-3,-4,-4,-5,-5,-6,-7,-8,-8,-9,-10,-10,-11,-11,-11,-11,-10,-10,-9,-8,-7,-6,-5,-4,-3,-1,0,1,2,3,4,4,5,6,7,8,8,9,9,10,10,10,11,11,11,11,11,10,10,10,9,9,8,7,6,5,4,4,3,2,1,0,0,-1,-1,-1,-2,-2,-2,-1,-1,-1,0,1,1,2,3,4,6,7,8,9,10,10,11,12,12,12,12,12,12,12,11,11,11,10,10,9,9,9,8,8,8,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,2,2,1,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-1,0,0,1,2,2,3,4,4,5,5,6,6,6,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,7,7,7,7,7,7,8,8,9,9,10,11,12,13,14,14,15,16,16,16,16,16,16,16,15,15,14,14,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,10,10,10,9,9,8,8,8,8,8,9,9,9,10,10,11,11,11,12,12,13,13,14,14,15,15,16,16,17,18,18,19,19,20,20,20,20,19,19,18,17,17,15,14,13,12,11,10,9,7,6,5,4,3,2,1,1],"sa-2021":[0,0,0,0,-1,-2,-2,-3,-4,-5,-6,-7,-8,-9,-10,-11,-11,-12,-12,-12,-12,-12,-12,-11,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,-1,0,0,0,0,0,-1,-1,-2,-3,-4,-4,-5,-6,-7,-8,-9,-10,-11,-12,-13,-14,-15,-16,-16,-17,-18,-19,-20,-21,-21,-22,-23,-24,-25,-26,-27,-28,-29,-31,-32,-34,-35,-37,-39,-40,-42,-43,-44,-45,-45,-45,-44,-43,-41,-38,-35,-32,-28,-24,-20,-16,-12,-9,-5,-2,1,4,6,8,10,12,13,14,15,15,16,16,16,16,16,15,15,14,13,12,11,10,9,8,7,5,4,3,2,2,1,1,0,0,0,0,0,0,1,1,0,0,0,-1,-1,-2,-3,-4,-5,-7,-8,-9,-10,-11,-12,-13,-14,-14,-15,-15,-15,-15,-15,-14,-13,-12,-11,-9,-8,-6,-4,-2,0,1,2,3,4,4,4,4,3,2,0,-1,-3,-4,-6,-8,-9,-10,-11,-12,-13,-14,-14,-14,-14,-14,-15,-15,-15,-15,-15,-16,-16,-17,-17,-18,-19,-19,-20,-20,-20,-20,-19,-18,-17,-16,-14,-13,-11,-8,-6,-4,-3,-1,1,2,3,4,5,6,6,6,6,6,6,6,6,6,5,5,4,4,3,3,2,1,1,0,0,0,0,0,0,1,1,2,3,4,5,5,6,7,8,8,9,9,10,10,11,11,11,12,12,12,13,13,13,13,14,14,13,13,13,12,12,11,10,9,8,7,6,5,4,3,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,0,0],"us-2022":[0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-3,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0],"ca-1978":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,1,1,2,2,3,4,5,6,7,9,10,11,13,14,15,16,16,16,16,16,15,15,14,12,11,10,9,8,8,7,7,6,6,7,7,7,7,8,8,8,8,8,8,7,7,6,6,5,4,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"az-2016":[0,-1,-1,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,2,4,6,8,11,13,16,19,22,25,28,31,35,38,42,46,50,54,58,63,67,71,74,78,81,84,86,87,89,89,89,89,88,87,85,83,81,79,76,73,70,68,65,62,60,57,55,53,51,49,47,46,45,44,44,44,44,44,44,45,46,48,49,51,52,54,56,58,59,61,62,64,65,66,67,68,69,69,70,70,70,70,69,69,68,66,64,62,60,57,55,52,49,46,43,41,39,37,36,36,36,37,39,41,44,47,51,55,60,64,69,74,79,83,88,93,97,102,107,113,118,124,131,139,147,155,164,174,184,194,204,215,225,235,244,253,261,268,275,281,286,291,295,298,300,301,302,302,302,300,298,295,291,286,280,273,265,256,247,236,224,211,198,185,171,157,144,130,117,105,93,83,73,64,57,50,44,39,35,31,28,26,24,22,21,20,19,19,18,18,18,18,18,18,18,18,19,19,19,20,20,20,20,20,21,21,21,21,21,22,22,23,24,25,26,28,30,32,34,36,38,40,42,44,45,46,47,47,47,47,46,46,45,44,44,44,44,44,45,46,47,48,50,52,54,56,57,59,60,61,61,62,62,61,61,60,59,58,56,54,52,50,48,45,43,40,36,33,30,26,23,20,17,14,11,9,7,5,4,3,2,1],"sg-2008":[0,-1,-3,-5,-7,-9,-11,-13,-16,-18,-21,-23,-25,-27,-29,-30,-31,-32,-32,-31,-30,-29,-27,-24,-20,-16,-10,-4,2,10,18,26,35,44,52,60,68,74,80,84,87,89,89,87,84,81,76,70,63,57,50,43,36,30,24,19,15,11,9,6,5,4,3,3,2,2,2,1,1,0,-1,-2,-4,-6,-7,-9,-11,-13,-14,-16,-17,-18,-19,-19,-20,-20,-20,-21,-21,-21,-22,-23,-24,-25,-27,-29,-31,-34,-36,-39,-42,-45,-47,-48,-49,-50,-49,-48,-45,-42,-37,-32,-26,-19,-13,-5,2,9,16,23,29,35,41,45,49,53,56,58,60,62,64,65,67,68,70,72,74,76,78,81,84,87,90,93,97,100,102,105,108,110,112,113,114,115,115,115,114,113,111,109,106,104,100,97,94,90,87,84,82,80,79,78,78,78,79,81,83,85,88,90,93,96,99,101,103,105,106,107,108,108,107,106,105,103,101,99,96,94,92,90,88,87,87,87,87,88,89,91,93,95,97,99,101,102,104,105,105,105,105,104,103,101,98,95,91,87,82,76,70,64,57,51,44,38,32,27,22,18,14,11,9,7,6,4,3,2,1],"mx-1962":[0,-1,-2,-3,-3,-4,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-6,-8,-10,-12,-14,-16,-19,-22,-24,-27,-29,-32,-34,-35,-36,-37,-37,-37,-36,-35,-34,-32,-31,-29,-28,-27,-26,-26,-26,-26,-28,-29,-31,-33,-35,-38,-40,-41,-43,-44,-44,-44,-44,-43,-42,-40,-39,-37,-35,-33,-32,-30,-29,-27,-26,-26,-25,-25,-25,-25,-26,-26,-27,-28,-29,-30,-31,-32,-33,-34,-34,-35,-35,-36,-36,-36,-36,-35,-35,-34,-33,-32,-32,-30,-29,-28,-27,-26,-25,-24,-24,-23,-24,-24,-25,-27,-30,-33,-37,-41,-46,-51,-56,-61,-66,-70,-74,-77,-80,-81,-82,-81,-79,-77,-74,-70,-66,-61,-57,-52,-47,-43,-39,-35,-32,-29,-27,-25,-23,-22,-21,-21,-20,-20,-20,-21,-21,-22,-22,-23,-24,-24,-25,-25,-26,-26,-26,-26,-26,-25,-25,-24,-24,-23,-23,-23,-22,-23,-23,-24,-25,-26,-27,-29,-30,-32,-33,-34,-34,-35,-34,-33,-32,-29,-27,-23,-20,-16,-12,-8,-4,0,3,5,7,9,10,10,10,9,8,7,6,4,3,1],"us-2023":[0,-2,-4,-5,-7,-8,-8,-9,-9,-9,-8,-8,-7,-6,-5,-4,-3,-2,0,1,2,3,3,4,5,5,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,8,8,8,8,7,7,6,5,5,4,3,2,0,-1,-2,-4,-5,-7,-8,-10,-12,-13,-15,-16,-17,-19,-20,-21,-22,-23,-24,-24,-25,-26,-26,-26,-27,-27,-27,-27,-27,-27,-26,-26,-25,-24,-23,-22,-21,-20,-18,-17,-15,-14,-12,-10,-8,-7,-5,-3,-2,-1,1,2,2,3,3,4,4,3,3,2,2,1,0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-2,-1,0,1,2,3,4,6,7,9,11,13,15,17,19,22,24,27,29,32,35,38,40,43,46,48,51,53,56,58,60,62,64,66,68,70,71,73,74,75,76,77,78,79,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,95,96,96,97,97,98,98,98,99,99,99,100,100,101,101,102,103,103,104,105,106,107,107,108,109,110,111,112,113,114,115,115,116,117,117,118,118,119,119,119,119,118,118,117,116,115,114,113,112,111,109,108,107,105,104,102,101,99,98,96,94,93,91,89,87,85,83,80,78,76,73,71,68,65,63,60,58,55,52,49,47,44,41,38,35,32,29,25,22,19,16,13,10,7,5,2],"qa-2004":[0,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-5,-5,-5,-4,-3,-3,-2,-1,0,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-2,-3,-4,-5,-6,-6,-7,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-14,-15,-16,-17,-19,-20,-21,-23,-24,-25,-26,-28,-28,-29,-30,-30,-30,-30,-30,-29,-28,-27,-26,-24,-22,-20,-18,-16,-14,-12,-10,-7,-5,-3,-1,1,3,4,5,6,7,7,8,8,7,7,6,6,5,4,3,2,1,0,-1,-2,-2,-3,-4,-4,-5,-5,-5,-5,-4,-4,-3,-2,-1,0,1,1,2,2,2,1,1,0,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-2,0,1,3,4,6,7,8,9,10,10,11,11,11,11,10,10,10,10,9,9,9,8,7,7,6,5,4,2,1,0,-2,-3,-4,-6,-7,-8,-9,-10,-10,-10,-9,-9,-7,-6,-4,-1,1,4,7,10,13,16,18,20,22,24,25,25,26,26,25,25,24,24,23,22,21,21,20,20,20,19,19,19,19,19,19,19,18,18,17,17,16,15,14,13,13,12,11,11,10,10,10,10,11,11,11,12,12,13,13,13,13,14,14,13,13,13,13,12,12,11,11,10,10,9,9,8,8,7,6,6,5,4,3,2,1],"ae-2009":[0,0,-1,-1,0,0,1,2,3,5,6,7,7,8,8,7,7,6,4,3,1,0,-2,-3,-4,-5,-5,-5,-5,-5,-4,-3,-1,0,1,3,4,5,6,6,6,6,6,6,5,5,4,3,2,1,0,-1,-2,-3,-3,-4,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,3,4,4,5,5,5,6,5,5,4,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,1,1,2,3,4,4,5,5,6,6,7,8,8,9,10,12,13,14,16,17,19,21,22,24,25,26,27,28,28,28,28,28,27,27,26,25,24,22,21,19,18,16,15,13,11,9,8,6,4,1,-1,-3,-5,-7,-10,-12,-14,-16,-17,-19,-20,-21,-21,-22,-22,-22,-21,-20,-20,-18,-17,-16,-15,-13,-12,-11,-9,-8,-7,-6,-4,-3,-2,-1,0,2,3,4,5,6,7,8,9,10,10,11,11,12,12,12,12,12,12,12,11,11,10,9,9,8,7,6,5,4,3,2,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,1,2,3,4,4,5,5,5,5,4,4,3,2,1,1],"ar-1952":[0,-3,-6,-9,-12,-15,-18,-20,-23,-25,-27,-29,-31,-33,-35,-36,-38,-39,-41,-42,-43,-43,-44,-44,-44,-44,-44,-43,-42,-41,-40,-39,-38,-37,-36,-35,-33,-32,-30,-29,-27,-25,-22,-20,-17,-14,-11,-8,-5,-2,0,2,4,4,4,4,2,0,-3,-6,-10,-14,-19,-23,-28,-32,-36,-40,-44,-47,-49,-51,-52,-53,-54,-54,-53,-53,-52,-50,-48,-46,-44,-42,-40,-38,-36,-33,-32,-30,-28,-27,-26,-25,-25,-25,-25,-25,-25,-26,-26,-26,-26,-25,-24,-23,-21,-19,-16,-13,-9,-6,-2,2,6,10,14,17,20,23,25,28,29,31,32,33,34,35,35,36,37,37,38,39,41,42,44,46,48,50,52,55,57,60,62,64,66,67,68,69,69,69,68,67,65,63,60,58,54,51,47,43,38,33,28,22,16,10,3,-5,-13,-21,-30,-39,-49,-58,-68,-77,-86,-94,-102,-109,-115,-119,-122,-124,-125,-123,-121,-116,-111,-103,-95,-86,-76,-66,-55,-45,-34,-25,-16,-8,-1,4,9,12,14,15,15,15,13,11,9,6,3],"us-1909":[0,1,1,2,2,3,3,4,5,5,6,6,7,8,8,9,9,10,11,11,12,12,13,13,14,14,15,15,15,15,15,16,16,16,16,15,15,15,15,15,15,15,14,14,14,14,14,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,10,10,9,9,9,9,9,8,8,8,8,8,7,7,7,7,6,6,6,6,5,5,5,5,4,4,4,3,3,3,2,2,2,1,1,0,0,0,-1,-1,-1,-2,-2,-3,-3,-4,-4,-4,-5,-5,-6,-6,-7,-7,-8,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-13,-14,-14,-14,-14,-14,-14,-13,-13,-13,-13,-12,-12,-12,-11,-11,-10,-10,-9,-9,-8,-8,-7,-6,-5,-5,-4,-3,-2,-1,-1,0,0,1,1,2,2,2,1,1,1,1,0,0,-1,-1,-2,-2,-2,-2,-3,-3,-2,-2,-2,-2,-1,-1,-1],"br-1977":[0,1,1,2,2,2,2,3,3,3,3,3,2,2,2,2,2,1,1,1,0,0,-1,-1,-2,-2,-3,-3,-3,-3,-3,-3,-2,-2,-1,0,1,2,3,4,4,5,5,5,5,5,5,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-3,-2,-2,-1,0,1,2,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,6,7,8,9,11,13,15,17,20,23,26,29,32,35,38,40,43,45,46,48,49,49,50,50,49,49,48,48,47,46,45,43,42,41,40,38,37,36,35,34,32,31,30,30,29,28,27,26,25,24,23,21,20,18,16,14,12,10,7,5,3,1,-1,-2,-4,-5,-6,-6,-6,-6,-6,-6,-5,-4,-4,-3,-2,-1,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-6,-5,-5,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-3,-3,-2,-1,-1],"ru-2014":[0,-1,-3,-4,-6,-8,-9,-11,-13,-15,-16,-18,-19,-21,-22,-23,-24,-24,-25,-25,-25,-26,-26,-26,-26,-26,-26,-27,-27,-28,-28,-29,-29,-30,-31,-31,-32,-32,-33,-33,-33,-33,-33,-32,-32,-32,-31,-31,-30,-29,-29,-29,-28,-28,-28,-28,-28,-28,-27,-27,-27,-27,-26,-26,-25,-25,-24,-23,-23,-22,-22,-21,-20,-20,-19,-19,-18,-17,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-8,-7,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-8,-8,-8,-9,-9,-9,-10,-10,-10,-10,-11,-11,-11,-12,-12,-12,-12,-12,-12,-12,-12,-11,-11,-11,-10,-9,-9,-8,-7,-7,-6,-6,-5,-5,-5,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-9,-9,-9,-10,-10,-10,-10,-10,-9,-9,-9,-9,-8,-8,-8,-8,-7,-7,-7,-7,-7,-8,-8,-8,-9,-9,-10,-10,-11,-12,-12,-13,-14,-15,-16,-16,-17,-18,-18,-19,-19,-19,-19,-19,-19,-19,-19,-19,-18,-18,-17,-17,-16,-15,-15,-14,-14,-13,-13,-12,-12,-12,-13,-13,-14,-14,-15,-16,-18,-19,-21,-22,-24,-26,-27,-29,-30,-32,-33,-34,-36,-36,-37,-38,-38,-38,-38,-38,-38,-37,-37,-36,-35,-34,-33,-32,-30,-29,-28,-26,-25,-24,-22,-21,-20,-18,-17,-15,-14,-12,-11,-9,-7,-6,-4,-2,0,2,4,6,7,9,10,11,12,13,13,13,13,13,13,12,11,10,9,8,7,6,5,4,3,1]};var L2=new Int8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-8,-8,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-7,-8,-7,-7,-7,-7,-7,-7,-7,-7,-7,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,0,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,9,9,9,9,9,9,8,8,8,8,8,7,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,3,2,2,1,1,1,1,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,0,1,1,1,2,2,2,3,3,3,3,4,4,4,5,5,5,6,6,6,6,7,7,7,8,8,8,8,9,9,9,10,10,10,11,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,16,16,16,16,16,16,16,16,16,16,16,16,16,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,13,13,13,13,13,14,14,14,14,15,15,15,15,15,15,16,16,16,16,17,17,17,17,18,18,18,18,18,19,19,19,19,19,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,21,21,21,21,21,21,21,21,21,21,20,20,20,20,20,19,19,19,19,19,18,18,18,18,17,17,17,17,17,16,16,16,16,15,15,15,14,14,14,14,14,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9,9,8,8,8,8,8,7,7,7,7,7,6,6,6,6,6,6,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,2,3,2,2,2,2,2,2,2,2,2,2,2,2,1,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]);function Xh(i){return Float32Array.from(i,(t,e)=>{let n=0;for(let s=-4;s<=4;s++)n+=i[(e+s+i.length)%i.length];return n/9})}var Bs=Xh(Xh(L2));function qh(i){let t=(i-Math.floor(i))*Bs.length,e=Math.floor(t),n=t-e;return Bs[e]*(1-n)+Bs[(e+1)%Bs.length]*n-Bs[0]}var hs=[{name:"Madrid",id:"es-2026",points:[[0,0],[-191.08,.16],[-203.33,4.94],[-212.46,46.77],[-219.17,52.52],[-250.07,52.78],[-285.83,52.09],[-316.05,44.99],[-351.2,22.51],[-373.64,-7.83],[-476.17,-260.5],[-532.28,-393.47],[-547.16,-444.84],[-555.62,-479.54],[-558.9,-500.3],[-564.3,-563.39],[-560.28,-629.37],[-549.33,-677.69],[-533.44,-729.01],[-506.43,-775.2],[-482.81,-802.49],[-473.62,-811.54],[-472.14,-820.01],[-481.47,-828],[-488.54,-837.96],[-485.45,-848.2],[-476.35,-857.27],[-469.93,-868.73],[-468.11,-893.48],[-473.16,-940.29],[-478.82,-972.69],[-490.39,-1000.45],[-500.61,-1021.07],[-504.18,-1043.69],[-509.69,-1123.92],[-515.09,-1154.35],[-525.48,-1170.57],[-524.35,-1180.47],[-511.87,-1187.13],[-489.72,-1198.57],[-476.32,-1213.92],[-473.34,-1230.97],[-476.43,-1252.83],[-497.24,-1314.31],[-496.96,-1330.25],[-479.58,-1436.53],[-469.31,-1477.49],[-454.02,-1492.73],[-423.56,-1508.73],[-389.35,-1527.92],[-373.63,-1549.1],[-369.39,-1577.28],[-370.07,-1594.63],[-391.28,-1689.41],[-389.86,-1719.32],[-382.19,-1748.83],[-364.66,-1773.43],[-341.08,-1793.12],[-309.16,-1802.63],[-276.52,-1801.91],[-242.6,-1794.16],[-212.03,-1771.24],[-184.67,-1736.86],[-170.88,-1700.54],[-172.06,-1661.17],[-180.57,-1626.82],[-200.38,-1592.64],[-226.73,-1561.07],[-240.12,-1545.83],[-362.9,-1437.9],[-426.43,-1369.74],[-433.05,-1357.06],[-432.65,-1337.6],[-414.78,-1313.72],[-351.52,-1250.84],[-326.64,-1220.07],[-317.54,-1196.47],[-315.24,-1173.51],[-334.29,-1064.57],[-334.42,-1042.59],[-327.12,-1015.57],[-314.53,-986.72],[-299.77,-963.38],[-277.36,-943.7],[-249.69,-928.89],[-114.64,-905.27],[-89.68,-911.57],[-63.51,-920.83],[-51.31,-921.87],[-42.52,-910.81],[-15.45,-849.6],[16.33,-761.37],[21.95,-739.64],[30.63,-720.54],[49.67,-703.38],[69.76,-696.12],[151,-692.58],[188.8,-685.29],[224.98,-665.24],[246.22,-635.45],[254.41,-610.09],[255.44,-356.9],[254.45,-326],[257.42,-310.4],[272.95,-305.76],[299.19,-318.86],[313.83,-320.04],[409.97,-315.14],[416.93,-304.51],[424.53,-239.68],[429.95,-155.49],[429.48,-45],[426.42,-16.62],[408.05,-1.57],[383.27,-.24]]},{name:"M\xF3naco",id:"mc-1929",points:[[0,0],[-10.06,-1.34],[-18.05,-6.1],[-28.21,-15.21],[-34.95,-22.96],[-50.72,-45.54],[-138.43,-162.54],[-144.79,-170.77],[-144.67,-180.07],[-138.55,-189.6],[-130.4,-195.06],[-119.44,-197.49],[-108.56,-195.39],[-99.75,-193],[-92.35,-191.7],[-82.52,-193.46],[-74.51,-196.52],[-58.59,-201.92],[-45.06,-204.75],[-37.28,-205.11],[-32.17,-207.02],[-29.28,-211.62],[-29.24,-217.92],[-32.42,-223.59],[-38.43,-226.83],[-44.72,-225.61],[-52.26,-219.88],[-86.28,-206.46],[-93.82,-205.36],[-100.24,-207.2],[-104.64,-210.37],[-108.53,-214.07],[-110.69,-225.83],[-110.01,-242.79],[-110.63,-252.32],[-111.5,-262.17],[-112.1,-275.65],[-109.07,-289.22],[-103.44,-295.18],[-91.78,-294.54],[-28.98,-272.97],[33.44,-243.52],[71.96,-220.83],[98.19,-200.58],[126.25,-170.94],[148.2,-139.93],[173.75,-96.91],[188.17,-41.99],[193.4,-10.29],[202.24,50.44],[203.84,89.97],[200.42,146.59],[195.52,182.23],[193.5,201.32],[197.8,205.97],[202.32,207.58],[207.32,210.27],[211.85,214.15],[212.22,222.6],[210.78,233.95],[200.36,243.86],[197.97,250.29],[181.81,349.29],[174.41,398.65],[168.15,444.24],[166.35,456.82],[165.32,465.27],[169.55,472.85],[184.72,487.34],[199.78,500.28],[215.31,511.68],[226.86,518.1],[247.54,527.43],[284.36,538.75],[293.65,541.12],[300.75,540.31],[308.45,536.73],[320.79,527.4],[330.56,521.58],[339.5,520.48],[351.32,522.52],[433.88,532.52],[448.68,533.18],[453.37,533.42],[459.14,535.49],[462.79,540.37],[465.83,549.62],[467.26,558.38],[472.06,561.76],[483.69,563.66],[511.8,562.59],[533.38,560.41],[550.96,556.86],[574.96,548.92],[597.8,536.77],[609.01,526.17],[620.04,513.83],[625.4,507.61],[630.54,505.2],[644.27,504.78],[650.27,508.78],[652.16,516.42],[651.08,547.48],[648.81,564.3],[645.85,574.94],[641.63,583.94],[635.37,588.54],[630.54,591.05],[621.75,588.57],[614.3,587.85],[604.83,588.03],[580.02,598.25],[557.36,604.4],[540.29,609.36],[510.26,611.03],[428.36,610.06],[402.26,608.69],[375,605.04],[335.41,599.04],[284.77,588.44],[252.57,578.77],[228.36,569.97],[203.58,559.58],[187.22,549.44],[172.85,539.23],[163.83,533.66],[155.59,529.75],[142.29,526.43],[134.11,524.22],[130.1,520.16],[128.92,512.48],[129.9,494.93],[133.64,480.15],[137.2,459.42],[142.06,430.5],[145.11,404.49],[145.55,336.12],[146.51,298.11],[150.96,264.35],[155.78,241.74],[154.77,222.66],[146.17,165.8],[143.78,141.26],[146.22,107.24],[150.49,79.49],[153.86,52.81],[153.14,37.02],[147.48,16.39],[136.33,-3.37],[125.66,-15.84],[112.94,-23.79],[98.25,-27.53],[83.86,-29.16],[67.21,-28.27],[50.76,-25.39],[38.63,-16.75],[25.25,-8.99],[19.09,-5.12],[12.73,-1.73]]},{name:"Monza",id:"it-1922",points:[[0,0],[-430.4,7.82],[-610.97,9.83],[-618.45,8.8],[-623.19,4.12],[-624.84,-2.13],[-624.66,-10.07],[-624.87,-17.49],[-626.13,-24.25],[-630.26,-28.53],[-635.83,-31.63],[-640.58,-32.08],[-645.77,-31.54],[-740.67,4.3],[-766.84,10.69],[-790.7,14.57],[-817,15.41],[-945.2,18.97],[-966.38,17.4],[-986.21,14.83],[-1007.72,10.09],[-1031.12,3.27],[-1054.11,-5.01],[-1080.28,-18.05],[-1102.18,-32],[-1127.43,-51.24],[-1150.21,-72.55],[-1171.61,-96.74],[-1190.65,-123.05],[-1209.64,-153.05],[-1223.87,-183.62],[-1237.33,-217.48],[-1248.27,-256.23],[-1256.1,-296.24],[-1285.89,-452.21],[-1317.35,-643.73],[-1319.53,-655.1],[-1323.36,-660.73],[-1329.08,-665.23],[-1352.19,-669.27],[-1358.67,-671.42],[-1363.35,-675.55],[-1366.7,-683.12],[-1374.17,-708.75],[-1383.31,-736.56],[-1400.54,-775.6],[-1479.72,-949.64],[-1484.98,-964.84],[-1486.5,-979.57],[-1485.32,-994.03],[-1482.27,-1004.53],[-1477.52,-1014.82],[-1472.16,-1024.62],[-1460.85,-1037.39],[-1451.67,-1044.84],[-1440.09,-1050.66],[-1426.84,-1054.38],[-1342.13,-1070.99],[-1197.65,-1100.84],[-1184.55,-1101.72],[-1175.9,-1100.27],[-1168.22,-1097.38],[-1162.41,-1091.95],[-1153.97,-1081.7],[-1078.16,-970.38],[-1014.58,-880.04],[-975.55,-823.75],[-955.85,-796.57],[-929.58,-766.38],[-909.35,-744.81],[-889.57,-726.49],[-789.02,-631.13],[-714.08,-563.83],[-560.22,-421.1],[-467.48,-335.2],[-453.1,-323.68],[-444.28,-319.5],[-435.89,-319.43],[-425.93,-320.46],[-404.37,-325.98],[-392.52,-328.15],[-375.26,-329.94],[-365.71,-329.52],[-353.38,-327.03],[-338.77,-322.98],[-323.66,-315.3],[-307.77,-304.41],[-294.36,-291.46],[-284.32,-280.9],[-276.85,-275.65],[-267.08,-272.03],[-249.39,-269.63],[-169.64,-268.18],[-84.64,-266.79],[676.26,-266.76],[703.7,-266.31],[716.64,-264.44],[730.25,-259.34],[741.66,-251.67],[752.11,-242.57],[762.87,-229.34],[770.23,-214.36],[775.3,-196.78],[775.76,-181.47],[774.14,-166.97],[769.54,-149.8],[763.9,-133],[756.84,-120.2],[747.37,-104.81],[731.77,-86.97],[717.32,-74.35],[701.61,-63.01],[682.67,-52.67],[661.57,-42.65],[639.73,-34.35],[620.78,-29.57],[591.9,-23.37],[562.75,-19.88],[535.14,-16.55],[480.54,-9.48],[432.63,-3.58],[380.43,.88],[311.56,1.98],[93.32,1.85]]},{name:"Spa-Francorchamps",id:"be-1925",points:[[0,0],[-228.91,.01],[-237.25,-3.38],[-241.6,-11.69],[-239.56,-22.65],[-230.92,-31.22],[-195.94,-54.37],[-112.91,-111.61],[-67.86,-136.19],[-16.02,-158.94],[33.86,-177.39],[80.5,-187.95],[346.52,-235.87],[362.66,-240.72],[384.4,-252.43],[424.02,-272.92],[446.3,-279.08],[472.34,-280.14],[494.17,-277.87],[516.63,-271.8],[555.21,-255.5],[569.42,-250.72],[583.73,-248.34],[604.01,-247.86],[765.75,-254.16],[868.55,-258.26],[904.32,-255.22],[930.11,-251.58],[969.51,-242.11],[1211.03,-182.77],[1578.27,-93.56],[1666.11,-71.33],[1679.03,-65.4],[1691.38,-55.36],[1698.14,-41.82],[1701.24,-25.94],[1700.75,-8.27],[1703.88,4.18],[1709.82,14.88],[1721.04,27.13],[1735.1,34.2],[1827.17,62.72],[1841.08,71.18],[1852.18,81.4],[1860.63,99.36],[1863.49,116.57],[1887.78,406.97],[1885.76,423.27],[1878.61,436.63],[1866.59,448.18],[1851.87,454.82],[1835.48,456.08],[1821.71,452.54],[1808.52,445.96],[1798.93,435.13],[1790.82,420.81],[1788.3,405.27],[1784.35,282.19],[1779.95,266.55],[1773.01,255.36],[1762.49,246.38],[1747.25,239.12],[1615.36,213.51],[1563.62,199.35],[1409.31,146.3],[1322.01,113.72],[1306.71,108.8],[1288.33,107.04],[1271.42,108.98],[1251.12,114.8],[1233.17,123.94],[1217.59,136.32],[1205.23,151.61],[1170.36,203.92],[1160.77,226.04],[1155.29,248.15],[1152.44,272.17],[1153.96,293.94],[1160.31,321.85],[1170.45,343.15],[1187.3,369.78],[1286.37,495],[1374.36,606.59],[1386.5,626.66],[1392.09,645.36],[1391.98,666.61],[1387.3,685.32],[1379.22,700.53],[1367.44,713.69],[1354.22,723.08],[1328.33,736.43],[1314.47,746.93],[1302.15,762.16],[1294.36,779.99],[1290.49,798.18],[1292.14,816.59],[1297.77,830.97],[1306.02,849.3],[1389.84,1009.4],[1392.77,1022.22],[1392.41,1035.62],[1388.01,1049.57],[1379.18,1062.96],[1366.77,1071.83],[1292.62,1105.06],[1248.82,1124.54],[1233.09,1126.67],[1214.82,1127.84],[1199.12,1125.64],[1181.95,1120.64],[1166.06,1112.51],[1148.85,1099.28],[1136.25,1084.28],[1120.14,1064.88],[1095.61,1035.73],[1071.8,995.94],[1053.62,956.83],[1035.6,902.89],[1013.63,817.51],[1007.02,771.02],[1006.76,734.48],[1014.19,551.44],[1013.13,523.7],[1009.15,495.69],[1002.59,468.15],[993.08,442.38],[982.11,417.15],[958,378.09],[933.06,343.38],[875.22,263.67],[861.84,247.8],[845.78,233.68],[823.35,219.92],[800.77,211.81],[735.48,202.01],[663.72,190.95],[574.63,176.28],[543.37,167.62],[507.23,155.59],[474.86,142.37],[447.85,130.33],[325.2,70.68],[318.31,64.76],[315.53,56.85],[317.86,48.52],[326.81,37.17],[334.16,24.34],[337.35,14.53],[334.29,5.07],[327.89,-.57],[316.23,-2.42],[217.1,.43]]},{name:"Suzuka",id:"jp-1962",points:[[0,0],[-189,.65],[-412.44,-.54],[-434.79,-2.22],[-454.08,-8.82],[-469.71,-16.89],[-482.52,-27.83],[-491.19,-37.72],[-519.9,-82.86],[-525.16,-97.39],[-525.68,-112.6],[-523.77,-123.44],[-516.04,-139.41],[-505.62,-151.15],[-490.19,-160.76],[-470.22,-165.07],[-440.85,-161.97],[-289.15,-144.83],[-268.75,-148.44],[-256.77,-156.16],[-240.96,-169.71],[-213.22,-202.74],[-194.61,-215.51],[-176.56,-220.47],[-158.33,-220.42],[-144.24,-215.88],[-75.12,-183.94],[-55.42,-178.19],[-34.69,-177.85],[-16.64,-182.46],[2.28,-191.43],[17.47,-204.06],[50.02,-242.23],[68.2,-257.25],[84.12,-264.68],[104.32,-269.28],[125.58,-267.32],[144.13,-261.57],[159.36,-253.36],[171.72,-242.91],[180.34,-231.76],[216.45,-169.97],[224.58,-158.4],[238.02,-146.46],[248.85,-140.94],[266.22,-134.98],[283.66,-133.11],[305.54,-139.04],[329.29,-148.63],[356.65,-160.67],[378.91,-172.8],[393.82,-183.19],[412.67,-199.55],[430.79,-220.78],[444.11,-238.28],[452.02,-255.52],[456.62,-271],[463.77,-295.14],[468.77,-322.59],[469,-358.72],[465.08,-390.36],[437.88,-532.2],[435.95,-539.96],[442.65,-553.46],[518.97,-664.76],[525.34,-670.73],[535.99,-673.87],[546.5,-670.05],[554.38,-665.66],[632.01,-627.99],[770.74,-548.69],[796.36,-534.26],[808.46,-525.92],[819.15,-515.19],[829.34,-502.98],[837.87,-487.88],[845.79,-472.23],[870.26,-423.85],[874.7,-417.22],[881.13,-414.03],[888.7,-413.1],[896.85,-415.47],[903.99,-420.1],[908.56,-426.5],[909.63,-437.2],[906.13,-449.68],[884.24,-508.83],[868.92,-554.86],[860.8,-583.33],[857.24,-604.26],[856.99,-619.96],[857.58,-646.09],[862.46,-670.1],[871.65,-691.84],[892.31,-725.87],[914.87,-755.61],[934.39,-775.92],[961.35,-797.05],[992.65,-818.73],[1030.59,-840.61],[1056.32,-852.94],[1081.3,-861.75],[1106.71,-867.96],[1136.13,-872.39],[1170.19,-873.93],[1196.85,-871.54],[1224.13,-866.61],[1314.23,-835.67],[1355.76,-824.65],[1373.62,-821.72],[1390.41,-823.93],[1406.39,-831.78],[1421.59,-844.42],[1435.97,-862.69],[1447.29,-881.26],[1457.12,-900.46],[1463.7,-921.65],[1464.56,-942.7],[1458.53,-960.82],[1448.8,-973.94],[1432.66,-985.75],[1418.31,-991.7],[1402.53,-996.1],[1385.61,-995.3],[1355.02,-991.36],[1319.03,-984.55],[1282.94,-978.66],[1240.35,-968.55],[1193.96,-955.07],[1148.28,-939.83],[1102.42,-918.47],[1060.33,-900.26],[1021.3,-878.1],[959.78,-840.58],[889.55,-801.38],[807.3,-751.65],[728.08,-700.37],[671.82,-666.07],[596.85,-623.58],[581.52,-612.34],[569.42,-598.57],[559.87,-581.27],[551.86,-563.4],[540.27,-528.85],[532.4,-494.78],[528.14,-464.22],[527.07,-429.85],[531.29,-360.47],[536.88,-265.58],[536.87,-240.51],[535.54,-223.75],[533.93,-208.75],[532.34,-198.48],[529.6,-194.47],[523.48,-191.24],[502.72,-188.06],[488.25,-185.35],[480.33,-179.94],[476.1,-172.21],[474.8,-160.02],[475.82,-137.41],[474.23,-114.25],[467.64,-92.36],[452.97,-71.12],[436.67,-53.49],[416.5,-37.27],[392.74,-24.02],[371.08,-14],[339.78,-4.85],[306.98,-.5],[269.75,1.03]]},{name:"Silverstone",id:"gb-1948",points:[[0,0],[-187.64,-.54],[-220.55,-5.51],[-245.24,-16.21],[-260.83,-28.67],[-278.56,-53.38],[-288.7,-80.65],[-295.84,-114.46],[-305.02,-171.57],[-314.62,-227.72],[-317.64,-289.08],[-317.83,-327.52],[-314.38,-420.36],[-309.34,-499.42],[-309.79,-530.51],[-318.93,-560.37],[-337.49,-602.58],[-344.78,-626.35],[-342.82,-643.6],[-336.91,-663.51],[-297.99,-743.78],[-292.94,-777.05],[-295.64,-801.42],[-305.13,-822.82],[-332.35,-868.93],[-337.79,-889.53],[-336.5,-913.09],[-329.33,-934],[-308.25,-955.78],[-282.48,-970.89],[-247.59,-987.19],[-220.44,-1000.05],[-200.63,-1016.15],[-176.55,-1049.27],[-128.4,-1122.8],[135.55,-1518.69],[220.21,-1627.47],[243.76,-1653.83],[262.04,-1667.38],[282.72,-1675.58],[303.79,-1678.93],[322.62,-1675.68],[343.2,-1669.03],[360.24,-1659.68],[374.88,-1645.74],[386.46,-1624.6],[389.79,-1616.48],[406.04,-1570.8],[425.1,-1529.55],[446.42,-1495.02],[461.22,-1473.7],[477.94,-1451.65],[507.69,-1415.25],[572.93,-1321.5],[579.81,-1316.19],[589.81,-1314.17],[600.26,-1318.04],[633.45,-1342.98],[644.29,-1345.69],[654.69,-1343.64],[663.23,-1339.19],[674.71,-1326.09],[686.79,-1311.27],[701.4,-1287.85],[711.37,-1263.27],[717.74,-1238.47],[722.53,-1210.67],[722.37,-1199.63],[719.33,-1188.85],[712.4,-1178.97],[695.79,-1157.23],[446.77,-886.98],[390.92,-827.22],[379.4,-816.08],[360.11,-805.75],[337.88,-802.49],[320.02,-803.54],[295.58,-807.86],[227.88,-824.43],[205.47,-829.13],[182.16,-832.23],[155.15,-830.96],[130.38,-826.94],[107.53,-816.81],[-44.78,-716.79],[-54.62,-711.42],[-66.46,-706.68],[-78.22,-706.62],[-86.8,-710.63],[-94.27,-718.67],[-98.36,-727.41],[-114.98,-814.23],[-121.21,-826.86],[-130.58,-835.07],[-142.27,-836.68],[-155.75,-832.08],[-164.73,-822.39],[-170.97,-811.89],[-183.56,-785.1],[-193.71,-762.33],[-201.86,-739.83],[-207.07,-717.74],[-211.24,-694.33],[-211.8,-669.7],[-207.94,-658.29],[-196.72,-643.1],[226.37,-181.82],[238.14,-172.84],[254.75,-162.41],[275.82,-157.39],[298.29,-157.94],[321.86,-166.88],[330.87,-176.12],[337.85,-190.24],[353.97,-265.63],[360.63,-280.78],[373.02,-292.4],[390.75,-299.18],[409.55,-300.18],[429.68,-293.01],[443.32,-281.84],[451.16,-269.52],[456.83,-255.39],[456.75,-240.65],[452.47,-225.18],[438.92,-200.6],[369.01,-88.49],[347.96,-67.71],[327.71,-50.54],[298.98,-30],[275.85,-16.78],[247.32,-7.72],[222.81,-2.11],[171.76,-.32]]},{name:"Interlagos",id:"br-1940",points:[[0,0],[-234.71,1.2],[-259.44,1.36],[-274.36,4.01],[-298.11,12.53],[-305.61,18.11],[-312.27,27.17],[-314.91,37.14],[-315.43,48.71],[-313.86,55.21],[-301.98,77.19],[-287.16,99.39],[-283.82,107.51],[-282.95,117.21],[-284.69,126.36],[-292.21,138.36],[-316.18,161.79],[-330.82,181.47],[-339.17,196.74],[-344.9,211.2],[-349.12,224.67],[-351.84,245.37],[-352.38,261.56],[-350.38,282.2],[-344.62,302.52],[-335.35,323.51],[-324.05,341.45],[-311.02,356.66],[-298.24,368.75],[-283.27,379.92],[-200.68,429.72],[-158.7,452.58],[-87.48,491.5],[3.79,540.13],[152.63,622.63],[206.31,652.36],[243.96,673.28],[261.48,682.99],[272.87,687.88],[284.29,689.51],[292.55,688.65],[303.03,684.88],[313.35,675.91],[321.85,664.57],[330.27,647.22],[354.94,595.2],[362.73,574.42],[365.12,560.9],[366.97,544.09],[366.33,527.6],[361.78,512.01],[357.49,497.22],[350.18,481.67],[339.61,465.82],[322.42,443.45],[261.52,368.8],[223.62,324.42],[191.17,286.58],[158.97,245.97],[140.81,224.3],[127.22,207.68],[119.9,196.66],[116.4,185.55],[115.01,170.66],[116.88,155.12],[123.14,132.68],[129.44,118.26],[136.25,107.24],[143.82,97.77],[158.39,81.97],[168.79,74.92],[178.31,70.9],[191.33,67.99],[208.11,67.5],[232.61,67.81],[254.92,68.61],[295.32,72.32],[311.7,75.21],[327.92,79.64],[339.35,86.64],[344.03,94.47],[345.19,99.4],[345.65,105.31],[344.63,112.95],[340.7,120.28],[335.38,127.68],[312.93,145.59],[305.38,153.16],[300.71,159.35],[297.32,166.39],[295.05,173.09],[294.11,180.86],[295.28,192.11],[302.23,206.84],[310.64,216.24],[320.83,222.72],[330.17,225.72],[341.56,227.02],[351.25,225.05],[367.58,219.08],[378.39,212.65],[415.77,189.78],[437.65,178.68],[456.36,171.93],[479.71,169.53],[507.79,170.22],[524.57,171.52],[539.41,173.7],[551.03,177.7],[557.94,184.4],[561.82,189.49],[562.29,196.25],[562.28,201.73],[559.52,208.09],[554.43,215.02],[502.82,241.45],[459.3,264.56],[453.36,268.95],[442.01,278.83],[434.37,288.59],[429.37,297.01],[424.7,307.73],[420.87,317.83],[417.73,329.78],[415.66,349.28],[416.66,364.81],[421.54,382.27],[430.14,400.89],[439.29,412.38],[449.69,424.81],[482.18,459.28],[520.82,498.05],[562.77,541.45],[568.09,544.91],[574.87,547.16],[582.15,547],[590.39,545.29],[598.49,540.08],[611,526.07],[625.47,504.77],[655.46,461.69],[660.3,453.01],[665.14,441.59],[668.62,416.98],[670.38,395.08],[672.21,346.65],[670.89,330.09],[665.94,296.6],[663.15,279.98],[652.97,239.47],[646.96,222.88],[639.23,208.06],[631.01,192.91],[621.78,179.93],[610.23,167.52],[594.69,154.94],[577.57,143.65],[541.87,123.64],[496.47,100.23],[452.92,81.29],[407.7,56.23],[373.31,38.77],[349.86,25.24],[332.12,18.22],[307.32,11.4],[277.4,5.3],[254.44,2.96],[227.25,1.96],[187.69,2.16],[62.96,.36]]},{name:"Melbourne",id:"au-1953",points:[[0,0],[-125.54,1.01],[-314.5,-.53],[-325.41,-.62],[-335.26,-5.85],[-338.19,-9.52],[-339.7,-14.14],[-344.24,-25.01],[-348.32,-39.64],[-356.98,-54.88],[-369.82,-71.43],[-380.22,-82.56],[-404.51,-100.23],[-419.31,-106.8],[-436.87,-111.54],[-453.35,-112.96],[-486.6,-112.86],[-524.44,-111.13],[-579.17,-110.11],[-649.26,-112.26],[-677.42,-113.16],[-758.95,-122.25],[-800.89,-128.22],[-848.64,-138.75],[-946.89,-165.4],[-973.24,-174.07],[-991.72,-181.84],[-998.35,-189.82],[-1000.5,-198.05],[-996.75,-209.35],[-975.94,-239.01],[-937.97,-296.53],[-934.65,-304.27],[-933.45,-310.03],[-934.39,-315.69],[-941.21,-329.46],[-951.38,-340.98],[-1047.73,-430.72],[-1082.97,-463.68],[-1085.08,-467.39],[-1086.75,-489.31],[-1084.49,-505.57],[-1064.74,-627.74],[-1058.06,-652.52],[-1014.7,-755.71],[-997.04,-793.37],[-987.1,-833.52],[-979.65,-864.1],[-972.64,-874.12],[-965.94,-880.98],[-955.97,-883.57],[-937.96,-882.11],[-919.15,-883.34],[-895.81,-887.37],[-871.89,-898.27],[-846.58,-918.11],[-825.26,-937.57],[-805.4,-952.28],[-779.45,-964.89],[-754.33,-973.85],[-721.65,-978.75],[-697.65,-980.13],[-668.6,-976.35],[-636.35,-967.76],[-608.86,-953.61],[-588.58,-941.68],[-572.94,-930.29],[-462.13,-853.94],[-450.29,-842.37],[-438.08,-826.44],[-428.28,-807.47],[-421.42,-789.81],[-417.37,-766.5],[-415.4,-746.77],[-411.94,-723.81],[-407.25,-709.31],[-400.69,-694.18],[-391.57,-678.62],[-307.92,-556.2],[-296.83,-542.14],[-282.69,-526.42],[-269.01,-512.75],[-242.98,-489.12],[-220.85,-472.75],[-193.47,-455.97],[-165.56,-441.15],[-138.71,-431.23],[-112.82,-423.03],[-75.2,-414.78],[-50.91,-410.17],[-10.44,-409.02],[112.21,-416.41],[130.4,-418.74],[145.3,-423.12],[155.76,-426.84],[173.66,-436.43],[187.93,-448.52],[203.33,-465.2],[217.73,-479.78],[231.22,-494.39],[243.54,-505.94],[256.24,-513.63],[271.39,-518.89],[282.28,-521.93],[305.65,-523.32],[438.51,-534.18],[487.56,-538.63],[516.25,-536.07],[537.19,-534.55],[564.5,-528.4],[600.04,-514.29],[641.87,-493.9],[768.18,-424.43],[847.43,-379.23],[867.96,-365.19],[878.49,-358.28],[884.03,-353.12],[881.91,-346.29],[873.73,-327.87],[835.66,-238.15],[796.05,-146.11],[792.38,-139.6],[785.04,-130.52],[774.33,-121.21],[759.77,-115.12],[742.33,-111.66],[730.52,-111.15],[715.42,-114.43],[604.45,-147.2],[542.62,-161.72],[534.34,-163.65],[528.06,-163.33],[523.51,-161.29],[517.62,-155.87],[515.92,-149.61],[521.52,-59.27],[521.52,-47.47],[518.88,-37.44],[514.07,-26.33],[508.64,-17.59],[502.23,-11.32],[493.15,-5.22],[478.96,1.6],[465.69,3.88],[459.65,3.95]]},{name:"Shangh\xE1i",id:"cn-2004",points:[[0,0],[-95.09,.54],[-111.8,-1.94],[-131.46,-6.75],[-147.62,-16.64],[-158.38,-24.64],[-171.78,-38.65],[-180.72,-51.69],[-186.64,-65.48],[-189.85,-80.78],[-191.92,-95.91],[-188.89,-110.71],[-184.23,-127.4],[-178.91,-139.58],[-172.14,-150.84],[-162.43,-159.78],[-150.32,-166.54],[-126.1,-170.79],[-105.89,-165.85],[-91.58,-155.96],[-86.77,-147.24],[-84.21,-138.5],[-86.35,-127.71],[-93.3,-113.3],[-105.44,-92.04],[-109.47,-82.74],[-107.96,-72.09],[-101.21,-59.69],[-86.81,-49.78],[-68.5,-49.07],[-57.7,-52.84],[-49.23,-61.51],[-41.28,-70.42],[-32.49,-82.79],[-25.45,-97.18],[-20.1,-114.27],[-19.29,-129.61],[-24.08,-148.04],[-27.6,-159.64],[-40.25,-185.93],[-75.79,-249.01],[-101.09,-306.38],[-123.67,-346.87],[-151.31,-399.45],[-158.33,-422.76],[-160.29,-438.78],[-171.41,-563.77],[-175.51,-601.45],[-178.07,-638.19],[-176.52,-646.95],[-169.89,-652.88],[-159.01,-654.56],[-142.89,-647.31],[-128.2,-631.38],[-116.5,-615.61],[-105.58,-596.25],[-90.03,-569.83],[-78.49,-539.01],[-60.28,-475.83],[-35.99,-390.7],[-27.42,-366.55],[-17.74,-346.93],[-6.03,-328.41],[9.6,-314.31],[27.06,-302.5],[45.74,-293.71],[68.63,-288.12],[89.81,-287.17],[111.21,-289.49],[133.87,-296.98],[156.23,-307.63],[175.12,-321.3],[199.32,-351.5],[236.54,-397.37],[250.81,-410.57],[264.31,-418.59],[279.95,-423.34],[302.29,-427.13],[321.76,-423.98],[337.82,-418.45],[351.22,-409.24],[362.22,-397.41],[369.58,-387.5],[375.55,-376.33],[396.85,-288.16],[404.11,-275.07],[415.24,-268.58],[427.19,-267.83],[438.62,-269.38],[492.08,-312.89],[500.13,-322.24],[502.48,-331.83],[501.53,-342.35],[443.65,-534.19],[406.25,-648.91],[365.83,-777.29],[357.34,-782.57],[347.41,-782.36],[336.77,-776.85],[323.59,-767.73],[310.74,-757.95],[300.01,-754.06],[287.6,-753.32],[276.1,-758.3],[266.72,-771.91],[256.35,-791.12],[252.35,-805.59],[250.86,-818.29],[252.89,-836.2],[257.84,-851.67],[264.32,-866.2],[272.69,-879.24],[290.01,-893.29],[304.93,-899.93],[324.25,-903.33],[343.87,-902.76],[359,-900.66],[376.76,-895.3],[398.83,-883.96],[412.55,-873.64],[426.31,-861.14],[443.11,-835.43],[455.72,-803.78],[585.8,-435.92],[667.6,-209.1],[709.95,-90.99],[746.45,15.4],[796.1,150.83],[849.9,293.33],[852.18,305.2],[849.15,315.21],[840.3,320.59],[829.1,316.82],[808.3,299.86],[797.01,286.81],[784.5,271.99],[677.76,14.73],[671.63,9.01],[658.79,4.73],[446.68,3.07]]},{name:"Bar\xE9in",id:"bh-2002",points:[[0,0],[-336.04,6.58],[-556.24,8.16],[-566.29,4.44],[-568.26,-4.26],[-566.16,-13.85],[-561.29,-21.17],[-517.5,-68.81],[-513.44,-81.4],[-515.08,-94.91],[-544.42,-172.74],[-547.42,-191.58],[-547.13,-208.78],[-471.58,-732.1],[-467.22,-750.09],[-457.82,-760.03],[-445.3,-762.92],[-433.26,-761.69],[-419.47,-756.45],[-405.32,-745.94],[-393.75,-733.5],[-379.28,-716.4],[-329.92,-656.11],[-275.38,-608.34],[-262.73,-596.56],[-245.09,-587.41],[-193.32,-567.39],[-181.99,-560.23],[-173.68,-548.74],[-166.81,-537.28],[-163.81,-518.54],[-170.52,-461.37],[-169.24,-446.04],[-165.38,-430.34],[-158.01,-417.6],[-142.64,-402.45],[8.43,-294.23],[18.92,-283.54],[22.23,-267.71],[14.95,-257.38],[-.6,-253.04],[-24.54,-252.5],[-190.83,-272.37],[-294.89,-283.41],[-315.38,-284.84],[-334.06,-280.95],[-347.93,-276.19],[-361.59,-267.25],[-400.09,-218.07],[-402.88,-211.44],[-400.55,-204.46],[-393.05,-200.72],[-264.8,-189.63],[-179.54,-188.99],[-26.25,-187.98],[133.8,-189.69],[279.68,-190.63],[303.48,-194.16],[317.2,-204.31],[324.25,-219.43],[327.48,-240.26],[324.92,-261.42],[318.46,-287.69],[304.1,-314.28],[286.84,-336.44],[262.86,-357.78],[239.73,-370.37],[172.76,-392.56],[144.41,-405.4],[127.6,-418.19],[112.14,-435.24],[98.07,-455.85],[89.36,-485.01],[87.26,-517.38],[91.48,-540.66],[104.64,-572.06],[140.87,-654.81],[152.16,-671.93],[165.54,-686.75],[178.27,-694.45],[192.47,-703.92],[205.54,-704.54],[219.38,-698.11],[233.67,-684.6],[249.21,-665.85],[620.67,-69.67],[626.96,-58.78],[628.36,-41.06],[621.41,-33.04],[565.24,-3.19],[542.43,.29],[499.11,1.75],[261.26,5.36]]},{name:"Yeda",id:"sa-2021",points:[[0,0],[-432.47,2.53],[-441.64,7.92],[-444.68,14.19],[-445.03,47.87],[-449.79,55.41],[-455.92,61.5],[-465.48,64.59],[-477.23,64.12],[-505.41,48.66],[-567.62,2.85],[-577,-2.92],[-596.97,-10.18],[-655.08,-19.93],[-839.17,-48.68],[-875.36,-58.02],[-889.1,-55.69],[-911.64,-28.91],[-925.66,-17.43],[-939.36,-9.32],[-969.22,-2.08],[-996.66,-2.06],[-1027.11,-10.78],[-1048.97,-22.81],[-1060.3,-33.9],[-1085.43,-66.05],[-1100.46,-79.69],[-1117.59,-89.47],[-1146.34,-96.64],[-1197.35,-101.51],[-1222.82,-95.18],[-1232.81,-89.08],[-1253.83,-73.43],[-1264.93,-65.75],[-1275.99,-60.99],[-1299.39,-62.55],[-1389.74,-94.78],[-1408.51,-104.57],[-1427.07,-132.67],[-1432.65,-151.83],[-1433.34,-192.83],[-1435.45,-205.28],[-1451.53,-224.82],[-1489.49,-245.19],[-1519.37,-262.2],[-1560.22,-291.7],[-1584.99,-311.77],[-1629.4,-335.19],[-1660.32,-348.41],[-1696.54,-359.07],[-1839.19,-401.71],[-2025.04,-452.25],[-2038.2,-452],[-2056.53,-446.42],[-2070.29,-436.05],[-2084.49,-417.78],[-2088.24,-395.88],[-2085.74,-379.71],[-2080.92,-362.44],[-2062.92,-343.44],[-2034.76,-327.56],[-2007.25,-319.83],[-1983.63,-317.87],[-1918.73,-330.72],[-1887.42,-338.79],[-1845.32,-340.07],[-1819.92,-337.5],[-1785.58,-330.3],[-1760.36,-320.63],[-1731.63,-307.49],[-1703.86,-286.62],[-1681.37,-265.69],[-1655.12,-238.6],[-1629.1,-214.96],[-1597.62,-197.85],[-1574.63,-190.55],[-1557.01,-184.63],[-1545.83,-173.8],[-1537.62,-160.38],[-1534.19,-142.49],[-1535.55,-106.85],[-1523.94,-77.51],[-1510.11,-61.01],[-1496.64,-52.13],[-1468.95,-36.95],[-1435.75,-24.26],[-1412.89,-16.58],[-1386.58,-10.12],[-1357.94,-5.06],[-1320.05,-4.92],[-1247.39,-13.1],[-1192.59,-16.74],[-1148.21,-13.34],[-1110.21,-5.57],[-1075.57,7.71],[-1054.77,16.99],[-1008.5,32.12],[-994.5,33.89],[-972.3,37.98],[-930.14,38.25],[-902.35,35.09],[-871.54,28.49],[-823.77,16.94],[-788.27,10.29],[-752.26,8.38],[-699.9,11.31],[-663.05,19.02],[-622.51,30.37],[-586.38,43.72],[-554.55,59.1],[-512.83,81.83],[-499.02,91.79],[-486.45,100.91],[-473.43,104.2],[-459.32,104.93],[-441.91,100.02],[-429.06,92.71],[-400.62,74.77],[-381.52,67.6],[-357.05,63.22],[-275.59,72.24],[-255.91,78.64],[-235.76,93.68],[-211.15,119.78],[-125.85,207.28],[-98.38,230.76],[-65.02,253.4],[-40.3,265.95],[-17.33,275.41],[38,288.91],[96.11,293.12],[131.75,295.1],[166.15,296.56],[209.03,297.83],[256.45,293.55],[314.28,283.32],[347.36,273.47],[386.14,260.2],[435.34,239.89],[487.82,209.81],[528.4,178.67],[615.44,114.23],[632.9,94.23],[633.79,77.35],[629.76,60.88],[617.76,47.28],[601.77,42.77],[496.09,31.8],[278.86,5.83],[193.67,1.64],[122.52,.43]]},{name:"Miami",id:"us-2022",points:[[0,0],[-241.2,-.44],[-249.13,-6.59],[-252.47,-14.81],[-253.43,-27.9],[-233.45,-78.37],[-229.63,-97.94],[-239.71,-122.7],[-258.24,-144.04],[-272.76,-175.56],[-275.48,-199.81],[-258.55,-247.46],[-228.5,-284.36],[-207.11,-305.32],[-171.02,-328.9],[-139.08,-341.56],[-96.08,-347.39],[138.04,-351.16],[171.71,-351.59],[185.6,-357.21],[200.71,-365.03],[213.95,-375.85],[228.69,-392.96],[238.75,-411.19],[246.63,-433.67],[256.3,-454.79],[275.61,-471.73],[296.13,-481.99],[323.23,-484.87],[353.67,-479.52],[382.39,-472.97],[408.53,-475.51],[431.69,-484.15],[453.84,-503.89],[472.2,-525.2],[485.75,-546.12],[491.79,-567.98],[492.19,-597.42],[483.55,-623.07],[471.33,-641.43],[459.35,-651.46],[447.12,-655.85],[428.4,-654.79],[411.53,-644.33],[393.54,-626.77],[370.18,-612.4],[315.81,-592.73],[216.79,-555.91],[127.48,-496.83],[-7.8,-404.92],[-53.73,-393.22],[-111.71,-380.7],[-158.29,-370.43],[-219.75,-354.82],[-278.7,-330.62],[-332.76,-297.98],[-383.41,-253.77],[-423.64,-203.77],[-514.64,-88],[-566.75,-19.68],[-590.59,15.32],[-646.99,112.1],[-674.33,169.08],[-675.81,186.94],[-666.53,195.26],[-653.41,198.06],[-624.87,197.68],[-603.66,199.51],[-585.97,210.42],[-574.06,225.83],[-566.28,248.77],[-570.52,266.91],[-580.39,280.33],[-620.75,302.12],[-638.53,316.81],[-643.64,327.67],[-648.81,348.47],[-646.65,397.18],[-640.39,404.24],[-628.1,402.09],[-615.11,403.15],[-606.42,416.39],[-590.35,478.23],[-583.59,486.29],[-572.62,487.69],[-529.83,466.21],[68.12,123.76],[547.73,-144.72],[559.16,-156.76],[555.38,-169.28],[542.43,-179.75],[517.36,-184],[480.33,-187.47],[444.3,-185.18],[418.82,-177.05],[400.4,-163.41],[381.98,-140.12],[342.75,-79.79],[316.87,-52.26],[280.77,-25.29],[239.86,-7.2],[195.18,.07]]},{name:"Montreal",id:"ca-1978",points:[[0,0],[-111.78,.49],[-194.21,1.03],[-254.52,-1.72],[-302.88,-10.56],[-428.72,-52.61],[-444.71,-53.11],[-456.56,-44.78],[-481.58,-10],[-488.83,-3.57],[-500.78,-2.26],[-511.78,-6.02],[-521.93,-13.81],[-528.43,-26.01],[-530.77,-40.19],[-527.16,-57.35],[-519.05,-75.39],[-496.83,-117.84],[-480.04,-146.39],[-458.02,-172.33],[-433.67,-196.42],[-364.81,-249.35],[-320.9,-280.15],[-308.19,-285.03],[-298.6,-284.84],[-289.46,-282.44],[-270.36,-271.41],[-258.14,-266.44],[-247.54,-265.64],[-237.91,-268.31],[-132.84,-323.01],[-118.91,-333.69],[-96.2,-354.86],[-80.79,-367.14],[-55.88,-378.85],[-30.95,-383.07],[-6.06,-384.43],[13.3,-382.66],[152.92,-352.76],[164.64,-350.29],[174.91,-353.3],[183.99,-360.86],[190.9,-375.89],[190.26,-398.16],[191.31,-410.68],[198.57,-424.67],[209.38,-435.61],[219.96,-442.78],[232.43,-448.67],[243.24,-451.57],[264.1,-454.26],[289.33,-455.07],[320.49,-455.51],[345.76,-451.14],[454.51,-437.22],[512.18,-424.11],[558.46,-412.93],[608.74,-398.11],[647.99,-384.19],[678.65,-372.07],[823.09,-302.06],[835.65,-292.8],[839.27,-282.56],[839.34,-272.67],[837.49,-258.49],[838.79,-246.91],[842.67,-235.19],[852.12,-221.41],[864.11,-209.97],[881.38,-198.29],[1025.47,-128.82],[1104.73,-96.59],[1161.55,-79.44],[1220.45,-64.64],[1239.98,-61],[1260.87,-58.99],[1401.83,-58.03],[1410.16,-57.23],[1417.14,-54.8],[1422.97,-46.96],[1422.46,-34.33],[1418.23,-27.18],[1411.01,-23.05],[1405.54,-22.37],[1374.69,-25.53],[1327.6,-30.75],[1311.91,-32.15],[1293.73,-29.85],[1249.17,-18.54],[1209.64,-8.47],[961.62,32.1],[929.8,36.22],[272.61,35.32],[245.41,35.24],[237,32.11],[231.51,24.82],[229.69,13.53],[224.38,5.4],[217.36,1.06],[207.49,-.54],[93.45,.42]]},{name:"Red Bull Ring",id:"at-1969",points:[[0,0],[-89.52,-.28],[-311.65,.38],[-326.21,-2.37],[-333.42,-13.53],[-341.13,-48.8],[-373.48,-130.81],[-407.56,-223.65],[-432.31,-304.2],[-453.51,-382.75],[-480.35,-540.52],[-488.09,-582.72],[-503.55,-634.14],[-531.79,-696.71],[-582.77,-785.33],[-630.02,-867.07],[-631.59,-876.71],[-628.7,-885.74],[-620.1,-888.27],[-602.38,-886.74],[-547.9,-878.69],[-494.51,-866.55],[-440.06,-851.36],[-389.46,-832.35],[-331.83,-806.51],[-157.3,-721.61],[-76.26,-687.98],[103.18,-631.63],[116.61,-622.6],[122.97,-610.06],[123.4,-597.95],[119.38,-586.47],[111.65,-576.67],[86.54,-555.62],[67.58,-542.27],[34.9,-526.02],[1.7,-518.1],[-36.54,-515.92],[-76.32,-520.02],[-115.43,-533.29],[-263.4,-599.64],[-284.88,-602.64],[-303.4,-601.16],[-320.85,-594.89],[-337.54,-584.73],[-350.1,-570.69],[-359.25,-554.13],[-364.42,-538.1],[-366.62,-519.67],[-365.38,-505.28],[-325.55,-354.39],[-316.66,-337.25],[-300.13,-319.33],[-278.53,-307.99],[-255.88,-304.11],[-229.94,-307.52],[-212.48,-315.28],[-192.86,-329.61],[-174.27,-343.64],[-155.41,-354.84],[-134.44,-362.24],[-110.37,-368.92],[-78.46,-371.76],[-46.4,-370.19],[194.92,-310.83],[380.7,-265.8],[400.05,-260.14],[417.29,-248.37],[429.84,-232.55],[438.14,-213.49],[442.08,-190.18],[445.73,-53.28],[444.81,-41.07],[440.3,-33.06],[434.2,-27.55],[416.37,-19.89],[393.79,-13.5],[365.2,-7.57],[333.4,-3.08],[296.59,-.97]]},{name:"Hungaroring",id:"hu-1986",points:[[0,0],[-255.83,-.44],[-330.81,.26],[-340.52,-3.38],[-348.52,-8.38],[-354.04,-16.77],[-355.77,-25.33],[-354.49,-33.02],[-350.84,-40.61],[-343.17,-48.84],[-330.3,-59.08],[-293.75,-86.73],[-266.51,-101.72],[-239.39,-112.63],[-209.21,-121.87],[-183.99,-125.88],[-163.63,-127.31],[44.37,-128.01],[57.59,-130.57],[68.3,-135.68],[77.35,-142.88],[82.7,-151.25],[88.41,-160.48],[90.77,-170.31],[91.43,-180.21],[90.68,-188.27],[87.92,-198.14],[80.82,-209.25],[75.9,-214.71],[66.91,-220.34],[58.34,-226.16],[-27.48,-259.01],[-40.43,-267.46],[-48.33,-275.94],[-52.37,-285.37],[-57.43,-297.39],[-61.15,-309.2],[-84.68,-421.69],[-128.12,-623.42],[-133.51,-656.62],[-134.5,-688.64],[-133.04,-725.3],[-134.06,-734.42],[-136.15,-742.84],[-141.04,-750.32],[-149.32,-756.51],[-279.82,-853.5],[-288,-862.34],[-294.19,-872.18],[-298.92,-883.19],[-301.94,-894.84],[-300.54,-907.31],[-297.1,-920.13],[-291.93,-931.49],[-284.54,-940.06],[-273.45,-948.31],[-261.04,-954.07],[-244.24,-958.77],[-222.82,-961.03],[-207.17,-962.12],[-188.5,-962.9],[-168.17,-963.03],[-139.46,-959.16],[-15.26,-940.08],[-6.61,-935.6],[-1.27,-931.05],[2.95,-925.03],[3.35,-917.4],[1.99,-907.65],[1.06,-899.53],[2.6,-894.09],[8.84,-886.97],[17.04,-880.15],[114.16,-808.01],[129.14,-799.9],[136.91,-797.98],[144.25,-796.59],[152.81,-796.57],[160.69,-799.58],[174.44,-806.54],[230.76,-839.26],[244.48,-843.49],[254.66,-844.21],[263.84,-844.13],[274.95,-840.18],[282.19,-834.58],[290.81,-828.08],[298,-819.04],[304.05,-807.81],[361.61,-709.73],[373.71,-693.8],[382.58,-684.81],[393.44,-676.83],[405.2,-670],[517.19,-630.56],[531.48,-622.61],[539.11,-615.19],[545.62,-607.73],[551.06,-598.71],[555.87,-589.04],[558.28,-578.89],[558.51,-567.14],[549.29,-404.47],[543.26,-257.11],[540.33,-207.92],[536.95,-199.27],[531.76,-193.72],[525.49,-190.15],[518.32,-189.14],[509.92,-189.7],[412.07,-207.02],[397.22,-208.55],[332.43,-209.28],[322.59,-207.42],[313.37,-204.77],[303.99,-199.31],[297.33,-192.72],[291.16,-180.44],[290.47,-169.24],[291.9,-158.88],[294.27,-150.82],[300.2,-142.05],[307.7,-134.66],[317.33,-129.68],[326.76,-127.11],[453.97,-126.46],[478.63,-124.77],[488.41,-121.05],[499.34,-113.69],[509.88,-103.34],[517.26,-91.88],[520.99,-80.08],[523.66,-68.15],[522.96,-55.52],[517.67,-39.96],[510.16,-26.6],[499.3,-15.26],[485.11,-6.68],[469.99,-2.04],[453.36,-.87]]},{name:"Zandvoort",id:"nl-1948",points:[[0,0],[-284.47,1.72],[-389.41,1.04],[-402.87,-3.45],[-413.32,-12.82],[-420.33,-24.89],[-422.86,-37.74],[-419.99,-52.06],[-413.75,-63.83],[-403.62,-72.95],[-390.56,-78.83],[-360.23,-78.58],[-269.5,-79.34],[-229.18,-84.26],[-189.91,-95.96],[-155.66,-112.97],[-139.94,-115.7],[-127.04,-111.93],[-107.77,-101.64],[-94.03,-87.62],[-56.34,-48.79],[-42.3,-40.64],[-27.64,-42.99],[-15.49,-47.6],[-5.35,-57.55],[-.46,-70.22],[-.6,-83.41],[-8.28,-100.5],[-71.26,-174.18],[-95.29,-210.6],[-110.78,-244.21],[-121.24,-275.3],[-128.45,-305.84],[-130.78,-328.79],[-137.75,-365.04],[-148.04,-396.86],[-161.71,-416.73],[-179.61,-440.04],[-208.75,-464.87],[-248.49,-491.72],[-270.92,-511.79],[-286.77,-531.4],[-302.46,-559.48],[-311.73,-582.89],[-346.58,-682.13],[-350.88,-706.61],[-349.28,-731.67],[-342.9,-751.67],[-333.48,-766.76],[-322.02,-782.41],[-306.38,-794.75],[-288.33,-804.2],[-269.29,-810.17],[-248.41,-812.64],[-223.26,-809.54],[-143.97,-790.6],[-110.17,-785.56],[-14.44,-782.17],[-.69,-766.97],[11.15,-746.04],[19.01,-724.53],[25.28,-697.94],[27.35,-668.47],[25.78,-635.33],[17.87,-599.81],[6.28,-575.04],[-3.88,-567.15],[-17.08,-564.75],[-36.65,-568.87],[-52.59,-579.83],[-69.97,-598.5],[-91.8,-633.71],[-116.22,-666.2],[-142.87,-694],[-163.48,-706.89],[-181.85,-707.32],[-199.12,-701.14],[-213.38,-688.13],[-222.16,-666.39],[-221.17,-650.61],[-199.73,-575.47],[-169.18,-503.57],[-127.73,-430.98],[-84.22,-373.17],[-54.76,-338.45],[-19.79,-301.2],[15.9,-266.53],[50.75,-240.72],[61.49,-230.37],[63.55,-220.63],[55.45,-207.28],[42.27,-191.12],[39.82,-175.5],[45.91,-159.36],[59.71,-146.91],[74.33,-143.36],[87.9,-144.58],[110.63,-158.66],[297.89,-278.4],[311.08,-284.85],[326.49,-286.85],[340.73,-285.64],[350.7,-282.84],[366.81,-272.33],[377.01,-258.14],[406.19,-192.08],[411.19,-178.21],[416.45,-157.15],[418.43,-133.9],[417.85,-113.85],[409.7,-84.05],[396.41,-61.29],[383.93,-44.32],[364.49,-27.58],[345.73,-16.94],[312.65,-5.43],[287.16,-1.9],[14.25,.1]]},{name:"Bak\xFA",id:"az-2016",points:[[0,0],[-163.99,.79],[-173.81,3.52],[-182.13,10.15],[-186.58,18.05],[-189.29,31.03],[-185.89,124.69],[-183.11,228.35],[-181.49,334.3],[-176.81,341.35],[-169.13,346.28],[-13.84,349.31],[175.2,355.11],[438.92,349.23],[666.97,342.52],[687.33,340.13],[699.09,321.44],[701.21,118.2],[706.76,107.03],[764.6,105.36],[877.74,104.96],[959.42,93.33],[1006.27,85.58],[1030.49,72.75],[1038.83,51.89],[1039.64,23.14],[1047.77,13.05],[1065.19,6.04],[1229.87,-36.11],[1345.76,-66.37],[1393.94,-77.9],[1410.17,-82.28],[1421.84,-77.84],[1426.45,-62.37],[1416.54,94.49],[1415.09,119.1],[1421.81,125.44],[1435.39,126.46],[1447.24,141.61],[1457.32,152.87],[1481.19,161.37],[1494.41,169.13],[1498.88,177.53],[1496.56,192.85],[1493.86,223.7],[1497.47,240.92],[1511.48,245.26],[1574.97,248.77],[1633.03,249.62],[1764.72,244.37],[1865.82,229.95],[1892.24,223.23],[1913.87,204.96],[1966.01,141.26],[2028.6,63.51],[2036.82,47.3],[2103.23,-140.14],[2111.64,-156.99],[2111.07,-168.1],[1966.76,-343.58],[1940.67,-372.58],[1912.07,-405.9],[1891.51,-426.41],[1877.27,-428.92],[1857.65,-415.84],[1814.72,-381.81],[1768.12,-343.9],[1724.08,-307.68],[1713.67,-301.58],[1527.87,-236.24],[1501.1,-226.53],[1478.23,-204.44],[1424.74,-118.98],[1411.45,-101.05],[1394.17,-90],[1364.07,-82.67],[1121.25,-18.7],[1077.33,-8.52],[1052.07,-5.66],[980.48,-3.29],[827.38,-2.97],[679.22,-1.05],[533.42,-.56],[420.46,.04],[166.04,.68]]},{name:"Singapur",id:"sg-2008",points:[[0,0],[-218.09,-.79],[-246.19,-1.79],[-259.52,-6.38],[-270.45,-15.57],[-318.81,-57.53],[-326.63,-64.96],[-328.92,-71.98],[-328.78,-80.46],[-325.21,-99.43],[-308.5,-186.95],[-275.69,-320.94],[-268.87,-337.57],[-260.83,-347.56],[-250.36,-354.86],[-230.76,-359.49],[-212.21,-357.99],[-201.33,-355.96],[-195.15,-358.71],[-191.27,-377.53],[-188.18,-397.12],[-168.96,-496.61],[-115.87,-776.89],[-107.21,-810.49],[-97.51,-833.56],[-82.03,-856.51],[19.28,-944.81],[61.56,-982.71],[68.22,-989.08],[71.24,-999.07],[70.66,-1012.12],[65.59,-1022.53],[60.3,-1029.62],[7.71,-1055.16],[-32.21,-1070.27],[-153.73,-1111.03],[-398.1,-1194.19],[-402.99,-1197.64],[-407.1,-1201.89],[-411.12,-1209.36],[-411.89,-1217.74],[-410.32,-1227.7],[-407.83,-1232.06],[-391.7,-1241.62],[-373.81,-1250.95],[-354.13,-1257.02],[-343.79,-1265.01],[-303.18,-1303.81],[-280.31,-1322.75],[-265.44,-1334.5],[-252.59,-1341.26],[-222.84,-1345.86],[-209.63,-1342.84],[-199.76,-1339.05],[-188.72,-1331.53],[-180.85,-1333.6],[-175.65,-1344.07],[-166.01,-1363.35],[-152.6,-1379.2],[-134.82,-1398.49],[-118.13,-1413.01],[-105.16,-1417.3],[-87.69,-1417.74],[-72.59,-1416.37],[-46.45,-1395.85],[64.72,-1312.33],[208.36,-1204.74],[234.35,-1185.58],[245.67,-1169.41],[249.7,-1162.83],[250.98,-1142.53],[237.88,-1126.52],[219.56,-1106.52],[112.27,-1028.53],[107.01,-1020.97],[107.75,-1014.05],[118.75,-1006.19],[183.85,-960.96],[258.29,-902.18],[270.15,-891.63],[272.08,-882.76],[263.23,-868.42],[256.89,-860.33],[75.43,-625.42],[53.92,-585.95],[44.65,-557.8],[-24.96,-201.37],[-24.1,-187.05],[-18.11,-167.8],[-9.6,-151.44],[6.54,-139.54],[22.77,-134.89],[62.49,-132.33],[117.38,-135.44],[207.96,-154.97],[227.52,-160.94],[243.52,-164.6],[262.57,-165.16],[286.47,-161.94],[338.92,-149.49],[358.63,-137.56],[369.55,-123.34],[369.11,-112.66],[365.3,-103.45],[351.71,-94.55],[343.49,-89.85],[335.18,-85.38],[325.52,-76.62],[311.27,-55.4],[303.43,-37],[302.51,-12.75],[295.92,-1.12],[286.3,3.96],[271.78,5.69],[152.53,-.56]]},{name:"Austin",id:"us-2012",points:[[0,0],[-210.66,-.87],[-266.12,2.35],[-306.78,7.74],[-320.89,10.95],[-325.84,12.89],[-329.68,17.18],[-331.75,22.77],[-331.24,29.01],[-329.65,33.82],[-325.62,37.99],[-233.77,96.57],[-191.79,124.04],[-180.54,133.8],[-172.33,143.28],[-163.72,155.13],[-157.46,167.56],[-150.82,184.2],[-148.02,200.63],[-146.63,216.2],[-147.54,234.28],[-151.96,249.77],[-159.04,269.34],[-197.6,375.58],[-213.21,419.24],[-214.7,431],[-214.33,443.42],[-214.08,453.81],[-211.01,466.08],[-207.99,476.27],[-198.28,505.18],[-197.8,516.8],[-197.72,530.71],[-202.09,543.48],[-206.3,552.87],[-218.61,573.88],[-227,591.79],[-230.12,604.28],[-230.29,614.3],[-228.22,626.08],[-222.19,637.28],[-211.66,656.22],[-204.57,668],[-197.87,681.92],[-194.69,693.39],[-192.62,705.17],[-191.98,717.94],[-192.4,730.27],[-195.3,745.83],[-199.83,762.12],[-206.3,777.81],[-214.56,792.94],[-223.35,803.97],[-231.98,811.34],[-239.42,816.64],[-253.64,822.5],[-354.56,846.89],[-363.99,849.67],[-371.54,855.62],[-375.42,862.64],[-383.07,883.36],[-389.43,910.97],[-391.93,933.55],[-391.2,960.23],[-391.83,978.66],[-395.14,992],[-401.26,1003.47],[-407.12,1010.78],[-417.38,1018.87],[-431.61,1024.72],[-444.35,1026.87],[-457.08,1025.47],[-464.92,1023.75],[-473.8,1020.72],[-482.91,1016.62],[-492.8,1015.1],[-500.98,1017.6],[-507.16,1022.48],[-617.4,1157.3],[-623.66,1166.89],[-626.75,1173.99],[-627.79,1180.89],[-631.24,1337.23],[-634.52,1474.39],[-634.34,1528.75],[-629.61,1556.93],[-626.53,1562.55],[-621.67,1566.06],[-616.58,1566],[-610.32,1565.72],[-604.91,1563.43],[-600.28,1559.21],[-594.87,1552.26],[-487.99,1393.96],[-410.39,1287.57],[-321.57,1174.3],[-211.06,1044.48],[-139.63,966.11],[-72.39,895.14],[131.83,694.09],[153.23,669.87],[154.82,665.37],[152.95,660.2],[149.89,657.25],[143.15,655.23],[115.53,650.46],[9.55,620.82],[-41.27,602.31],[-46.82,598.07],[-51.57,589.25],[-52.66,581.36],[-50.08,572.68],[-46.14,567.6],[-37.74,559],[6.35,529.58],[12,528.37],[18.16,528.88],[24.93,530.18],[32.63,533.42],[59.2,549.74],[69.97,555.94],[82.23,559.54],[131.43,565.91],[138.04,566.06],[144.59,564.29],[150.11,561.2],[178.81,542.52],[183.89,537.94],[185.41,533.36],[185.62,527.26],[183.06,521.23],[176.72,516.91],[54.74,468.68],[2.73,445.88],[-7.52,436.6],[-15.45,425.63],[-20.51,415.64],[-25.04,405.24],[-31.87,384.64],[-37.74,360.6],[-37.87,349.42],[-34.12,335.87],[-27.78,322.81],[-.56,270.14],[6.32,261.33],[14.42,254.23],[31,243.13],[47.43,233.56],[65.25,226.84],[85.74,220.7],[106.08,217.93],[120.92,217.52],[135.56,223.2],[237.97,252.98],[313.47,270.66],[322.22,271.67],[330.02,269.61],[338.87,265.17],[345.31,259.53],[352.67,249.62],[360.95,237.16],[367.42,226.13],[470.06,33.9],[474.16,20.78],[473.17,12.24],[470.11,4.63],[464.73,1.54],[457.95,.24],[450.28,-.34],[316.02,-1.61]]},{name:"Ciudad de M\xE9xico",id:"mx-1962",points:[[0,0],[-361.47,1.62],[-478.58,3.02],[-601.23,9.48],[-660.63,10.58],[-814.24,10.93],[-1082.24,9.59],[-1137.9,6.46],[-1147.66,4.16],[-1153.14,.68],[-1156.59,-5.66],[-1158.1,-11.73],[-1157.51,-77.97],[-1159.58,-83.51],[-1163.43,-88.23],[-1193.19,-99.22],[-1201.79,-102.25],[-1207,-108.34],[-1207.9,-114.61],[-1208.19,-155.83],[-1204.76,-193.33],[-1196.29,-230.43],[-1185.45,-264.27],[-1094.2,-485.58],[-982.15,-732.62],[-975.13,-749.44],[-975.22,-758.96],[-978.2,-766.49],[-983.38,-771.58],[-1030.15,-791.8],[-1035.01,-795.37],[-1036.59,-801.98],[-1034.4,-808.12],[-1027.98,-815.88],[-956.08,-888.08],[-948.6,-892.85],[-941.99,-894.8],[-935.57,-893.59],[-919.49,-886.36],[-916.11,-880.57],[-914.33,-868.15],[-910.11,-575.85],[-908.33,-567.13],[-903.42,-559.43],[-896.94,-553.4],[-887.44,-548.48],[-840.65,-528.15],[-823.28,-516.4],[-812.71,-508.38],[-800.95,-492.12],[-787.37,-467.6],[-775.39,-453.5],[-762.72,-444.22],[-749.35,-438.17],[-731.69,-433.29],[-595.98,-432.09],[-580.57,-429.58],[-570.31,-423.09],[-565.21,-418.55],[-560.54,-411.82],[-535.67,-360.99],[-528.67,-351.34],[-518.65,-342.79],[-495.3,-332.91],[-389.39,-294.13],[-359.34,-286.32],[-316.8,-282.32],[19.54,-281.8],[26.65,-280.24],[30.88,-276.58],[34.96,-270.32],[36.84,-261.62],[54.44,-177.91],[69.56,-120.41],[73.01,-114.07],[78.57,-110.04],[85.76,-107.93],[94.23,-110.15],[102.28,-119.83],[111.5,-139.09],[117.51,-145.22],[125.07,-149.44],[134.27,-150.31],[145.43,-147.09],[158.51,-143.13],[170.76,-141.18],[227.51,-143.03],[237.19,-141.27],[242.07,-138.27],[246.68,-131.98],[248.27,-125.36],[246.93,-108.8],[241.97,-86.45],[234.01,-67.25],[221.68,-43.85],[205.89,-26.78],[184.79,-12.1],[164.72,-3.51],[144.54,-.06],[114.53,.54]]},{name:"Las Vegas",id:"us-2023",points:[[0,0],[-82.51,-.1],[-99.91,-.2],[-115.94,2.91],[-130.27,11.93],[-136.81,27.21],[-136.33,42.23],[-128.41,62.97],[-117.66,79.89],[-104.16,93.41],[-88.36,103.2],[-44.9,116.8],[5.77,120.04],[21.85,124.32],[47.06,142.52],[57.69,154.99],[69.94,183.75],[74.04,202.02],[74.48,222],[65.79,263.5],[50.99,290.3],[-583.58,863.62],[-596.76,868.27],[-608.48,864.91],[-723.41,730.6],[-758.87,691.21],[-782.04,674.79],[-796.67,672.82],[-840.16,669.67],[-864.29,672.31],[-887.39,678.46],[-906.53,685.06],[-927.81,697.74],[-951.61,714.58],[-963.75,726.57],[-961.87,737.83],[-947.01,758.88],[-945.28,769.32],[-949.01,782.94],[-960.8,797.49],[-971.83,805.38],[-1020.3,815.28],[-1031.67,819.63],[-1053.29,824.95],[-1066.25,841.5],[-1062.79,865.37],[-1041.07,896.14],[-860.2,1110.3],[-802.69,1197.66],[-792.29,1234.17],[-796.2,1288.2],[-823.04,1355.41],[-877.06,1469.78],[-880.93,1515.86],[-875.94,1555.62],[-862.89,1588.94],[-840.63,1639.47],[-809.94,1691.97],[-803.04,1696.74],[-793.41,1698.6],[-774.15,1689.63],[-759.63,1684.99],[-628.34,1651.07],[-549.11,1632.16],[-508.59,1622.98],[-468.7,1615.08],[-399.04,1600.72],[-312.85,1573],[-253.21,1545.86],[-185.3,1513.89],[-137.32,1490.29],[-91.88,1464.17],[-47.37,1435.99],[15.6,1392.13],[50.32,1364.26],[91.46,1330.81],[198.03,1234.78],[258.94,1179.93],[305.22,1138.44],[555.94,931.55],[682.9,823.5],[745.13,768.31],[822.17,704.15],[824.46,694.58],[821.33,687.06],[808.83,673.49],[803.67,659.87],[806.23,616.63],[799.86,586.48],[781.39,555.21],[680.8,437.03],[544.15,286.94],[433.97,161.47],[378.96,101.24],[327.65,57.49],[271.34,14.1],[253.06,6.03],[236.45,1.15],[220.39,-.27]]},{name:"Lusail",id:"qa-2004",points:[[0,0],[-319.85,-.56],[-444.31,-.21],[-464.08,-6.53],[-481.36,-18.98],[-492.05,-33.6],[-496.76,-49.95],[-497.39,-71.43],[-490.07,-91.61],[-477.24,-107.4],[-322.07,-197.02],[-311.45,-207.88],[-301.56,-224.5],[-296.56,-247.09],[-302.59,-270.86],[-313.67,-288.66],[-328.68,-299.75],[-447.22,-360.92],[-462.09,-371.6],[-473.15,-383.93],[-482.73,-397.6],[-488.45,-412.79],[-595.07,-720.84],[-597.85,-736.12],[-593.42,-754.94],[-586.03,-771.34],[-573.11,-785.03],[-558.91,-793.48],[-473.4,-820.58],[-458.42,-820.64],[-441.11,-814.87],[-427.74,-806.73],[-416.44,-795.52],[-408.93,-780.59],[-340.89,-581.14],[-333.92,-570.26],[-323.31,-563.97],[-312.17,-561.6],[-301.77,-563.84],[-291.13,-569.7],[-282.68,-581.19],[-280.44,-591.21],[-279.37,-605.28],[-246.72,-870.43],[-240.45,-885.51],[-228.29,-901.67],[-213.53,-912.76],[-195.62,-917.92],[-177.06,-916.93],[-161.05,-911.76],[-148.46,-904.5],[-138.6,-893.63],[-129.41,-876.98],[-126.54,-865.74],[-122.04,-841.23],[-110.79,-810.49],[-97.71,-782.85],[-81.75,-757.03],[-60.44,-731.57],[-45.22,-715.36],[-16.25,-691.03],[-5.33,-677.98],[1.36,-662.26],[3.32,-648.22],[1.97,-631.58],[-35.95,-491.5],[-35.53,-477.17],[-32.75,-464.85],[-23.23,-453.37],[-12.51,-444.98],[6.44,-437.4],[31.39,-441.19],[67.31,-451.45],[113.86,-472.12],[155.28,-497.65],[189.42,-527.98],[218.15,-561.29],[241.58,-596.37],[259.84,-638.73],[340.88,-834.65],[353.76,-849.62],[373.77,-864.08],[393.5,-872.78],[420.33,-876.33],[523.4,-875.48],[539.02,-871.44],[551.47,-864.6],[563.45,-855.52],[575.15,-837.5],[645.71,-712.12],[649.12,-699.34],[648,-683.81],[644.81,-668.86],[634.63,-651.95],[475.17,-463.1],[466.87,-448],[463.06,-430.55],[464.74,-413.03],[470.9,-397.94],[676.62,-92.35],[683.8,-72.95],[684.71,-54.95],[677.2,-33.74],[667.45,-19.89],[653.46,-8.83],[632.66,-1.17]]},{name:"Yas Marina",id:"ae-2009",points:[[0,0],[-241.28,-.81],[-254.36,1.62],[-265.12,10.08],[-273.5,22.67],[-276.56,35.89],[-275,50.42],[-259.39,216.52],[-255.32,234.98],[-248.21,249.16],[-235.12,263.61],[-223.57,271.48],[-159.32,301.63],[-138.57,316.03],[-123.53,329.63],[-110.49,345.87],[-101.02,360.71],[-94.15,372.96],[-87.33,398.73],[-86.2,417.78],[-88.7,438.01],[-96.12,461.36],[-107.2,485.43],[-132.79,547.08],[-145.26,593.65],[-150.54,627.25],[-151.58,656.85],[-153.89,809.51],[-154.7,905.79],[-153.82,917.09],[-152.75,926.3],[-146.91,936.39],[-136.19,948.05],[-129.23,951.59],[-120.95,953.63],[-112.76,953.43],[-103.69,951.22],[-96.38,945.64],[-91.65,940.14],[-85.34,930.73],[-64.58,889.1],[-41.8,827.85],[125.56,491.77],[190.71,361.7],[226.89,289.11],[254.29,232.75],[284.46,162.24],[345.5,33.16],[402.69,-82.81],[409.03,-94.01],[411.47,-102.73],[410.98,-108.05],[407.19,-113.83],[397.03,-115.57],[358.69,-116.31],[350.38,-117.46],[344.79,-126.4],[334.64,-210.56],[332.35,-226.42],[323.52,-261.97],[314.56,-287.82],[293.38,-330],[268.04,-369.3],[234.53,-407.16],[90.95,-556.46],[58.35,-591.28],[32.3,-615.92],[-2.87,-646.18],[-33.34,-669.87],[-83.3,-703.07],[-129.18,-731.8],[-197.16,-776.23],[-226.54,-793.06],[-244.04,-795.59],[-263.06,-794.43],[-281.33,-787.01],[-291.54,-779.59],[-298.73,-771.87],[-306.48,-760.08],[-311.59,-748.27],[-315.17,-737.14],[-316.19,-718.04],[-314.29,-703.8],[-310.72,-689.78],[-304.46,-676.83],[-294.75,-664.53],[-282.13,-653.27],[-268.32,-644.76],[-247.34,-638.72],[-79.53,-601.57],[-59,-595.93],[-50.26,-592.71],[-41.23,-587.99],[42.04,-518.51],[50.28,-510.32],[55.39,-501.56],[59.65,-483.75],[67.12,-381.74],[64.64,-374.14],[59.01,-369.56],[51.32,-368.5],[-25.89,-367.69],[-35.32,-365.2],[-41.43,-363.02],[-48.29,-357.71],[-55.86,-347.25],[-59.19,-333.51],[-68.9,-264.96],[-65.03,-252.46],[-59.2,-244.5],[-49.44,-239.12],[-35.76,-234.09],[-23.68,-230.73],[-7.35,-227.91],[9.03,-226.87],[170.28,-229.22],[184.03,-228.32],[201.25,-225.26],[217.75,-219.95],[228.82,-214.5],[235.55,-206.41],[242.37,-196.74],[274.8,-112.18],[292.2,-72.97],[295.43,-61.68],[296.77,-47.07],[296.19,-34.85],[294.39,-20.34],[290.61,-10.8],[283.82,-4.47],[276.12,-1.85],[259.2,-1.17]]},{name:"Imola",id:"it-1953",points:[[0,0],[-32.67,-.21],[-236.78,-42.42],[-309.57,-49.56],[-351.96,-49.7],[-564.45,-29.14],[-668.72,-3.7],[-681.64,4.95],[-687.8,12.67],[-689.58,19.8],[-696.99,53.09],[-702.57,63.7],[-715.49,72.8],[-811.21,122.3],[-825.44,138.42],[-977.68,523.11],[-979.44,533.35],[-979.11,545.8],[-962.27,605.28],[-962.2,614.73],[-967.45,626.33],[-973.37,634.27],[-1155.79,792.36],[-1160.98,801.41],[-1162.82,812.09],[-1160.42,823.53],[-1153.55,837.15],[-1144.73,844.54],[-1134.75,847.47],[-1119.46,847.14],[-823.77,806.63],[-790.09,804.05],[-740.27,806.47],[-704.15,811.43],[-654.92,820.41],[-604.43,829.27],[-578.26,834.2],[-561.79,830.74],[-549.33,824.43],[-533.27,808.63],[-517.23,779.16],[-492.75,716.83],[-487.13,689.55],[-485.52,658.63],[-490.61,627.2],[-527.94,456.92],[-527.54,446.24],[-522.53,433.97],[-501.73,400.8],[-474.56,357.91],[-466.54,353.73],[-455.87,352.54],[-448.44,355.71],[-407.61,371.76],[-395.09,373.34],[31.67,367.46],[37.18,369.76],[42.61,382.39],[46.68,393.48],[51.32,396.23],[60.32,396.38],[230.22,325.1],[251.65,312.94],[322.28,263.5],[362.64,226.3],[401.71,186.54],[497.11,91.79],[516.44,77.86],[537.48,67.37],[662.79,10.75],[672.21,1.46],[673.45,-13.12],[670.82,-24.66],[632.32,-104.44],[623.42,-111.93],[613.68,-114.86],[600.05,-115.32],[589.16,-112.46],[420.65,-47.2],[360.82,-23.63],[328.25,-11.61],[299.85,-4.96],[280.68,-1.37]]},{name:"Hockenheim",id:"de-1932",points:[[0,0],[-135.18,.87],[-257.95,6.05],[-266.02,3.52],[-272.53,-2.47],[-314.96,-52.21],[-333.68,-75.19],[-350.05,-97.91],[-363.2,-120.13],[-373.57,-140.92],[-389.61,-177.89],[-417.3,-254.47],[-505.93,-492.23],[-506.04,-500.45],[-503.13,-510.04],[-496.23,-515.84],[-485.36,-520.12],[-467.59,-522.03],[-447.52,-520],[-432.3,-514.08],[-412.13,-503.83],[-400.56,-500.09],[-389.99,-497.88],[-373.54,-498.09],[-360.45,-500.81],[-344.83,-509.02],[-304.14,-535.25],[-262.7,-564.04],[-221.82,-595.53],[-184.42,-625.7],[-157.8,-649.21],[-127.23,-679.87],[-99.62,-711.55],[-76.71,-739.69],[-48.43,-778.65],[-30.45,-806.33],[-11.01,-839.06],[3.29,-867.57],[19.5,-905.66],[33.36,-944],[44.07,-984.27],[53.31,-1030.99],[64.6,-1120.81],[91.49,-1420.88],[93.91,-1429.74],[99.22,-1435.82],[107,-1437.31],[113.69,-1435.53],[118.46,-1430.79],[120.92,-1423.86],[137.59,-1295.6],[173.06,-1027.61],[171.83,-1010.49],[165.52,-993.89],[29.29,-783.64],[24.59,-773.94],[27.01,-764.6],[37.48,-754.76],[56.8,-744.03],[82.81,-733.78],[106.09,-730.2],[130.13,-731.5],[153.96,-736.21],[166.34,-736.45],[177.69,-733.3],[187.13,-728.73],[195.76,-721.23],[206.3,-707.96],[213.7,-694.35],[218.75,-679.45],[224.82,-652.08],[244.48,-509.51],[265.79,-341.23],[266.27,-326.6],[264.3,-311.78],[259.65,-299.64],[251.87,-287.15],[244.01,-277.04],[233.86,-268.12],[221.47,-260.7],[205.49,-254.04],[180.99,-248.19],[-9.85,-198.88],[-21.1,-193.82],[-30.51,-186.4],[-36.49,-176.36],[-40.63,-165.5],[-40.66,-154.44],[-37,-144.09],[-31.29,-134.13],[-22.85,-126.24],[-12.61,-120.79],[.15,-116.96],[66.89,-107.7],[78.57,-107.79],[91.87,-109.92],[105.28,-115.88],[115.77,-124.23],[135.96,-143.17],[147.6,-151.36],[159.79,-156.06],[175.63,-159.87],[230.85,-169.04],[244.63,-168.6],[253.58,-166.61],[261.73,-161.7],[269.65,-155.03],[275.18,-143.7],[279,-127.53],[288.96,-69.57],[289.85,-50.94],[286.87,-39.93],[281.41,-28.66],[272.22,-16.85],[258.79,-8.55],[242.69,-2.92],[224.25,.12],[204.98,1.3]]},{name:"N\xFCrburgring",id:"de-1927",points:[[0,0],[-397.29,1.48],[-478.24,.31],[-513.06,-4.37],[-546.43,-9.48],[-618.31,-23.32],[-628.4,-31.15],[-630.97,-39.91],[-626.7,-49.83],[-614.6,-58],[-586.21,-74.38],[-557.12,-84.34],[-504.22,-99.35],[-494.58,-105.89],[-484.75,-116.51],[-477.02,-131.16],[-474.19,-149.17],[-475.06,-163.81],[-479.59,-178.04],[-488.13,-191.1],[-495.85,-198.27],[-547.55,-237.09],[-573.62,-252.22],[-597.63,-264.79],[-619.29,-270.08],[-633.44,-270.78],[-643.63,-267.01],[-654.3,-256.76],[-662.34,-244.49],[-661.96,-226.87],[-653.46,-211.16],[-630.85,-190.51],[-619.47,-178.05],[-615.88,-167.79],[-616.92,-153.66],[-624.48,-143.58],[-648.13,-123.69],[-684.38,-95.33],[-746.25,-52.24],[-777.96,-30.68],[-805.42,-12.42],[-825.12,-1.34],[-896.63,34.07],[-964.16,69.55],[-985.46,80.12],[-994.48,87.14],[-1002.75,94.12],[-1010.54,106.33],[-1015.48,118.41],[-1018.77,132.48],[-1018.54,148.06],[-1016.57,157.32],[-1004.3,192.5],[-989.16,234.06],[-987.13,248.45],[-989.79,259.99],[-994.02,268.37],[-1001.34,276.31],[-1006.31,279.83],[-1018.5,286.48],[-1036.1,286.08],[-1090.36,269.02],[-1163.73,248.15],[-1200.7,240.19],[-1238.93,233.49],[-1304.9,229.9],[-1341.26,229.36],[-1379.33,233.1],[-1417.25,237.78],[-1454.45,244.77],[-1527.85,263.24],[-1545.31,263.3],[-1558.57,257.01],[-1567.13,248.67],[-1573.54,236.5],[-1575.46,222.7],[-1572.88,209.34],[-1565.42,198.06],[-1556.13,189.26],[-1543.53,183.81],[-1514.6,183.8],[-1282.49,185.33],[-1255.13,185.48],[-1241.91,182.71],[-1226.12,176.69],[-1209.83,167.38],[-1191.81,150.96],[-1179.09,132.98],[-1163.01,101.16],[-1152.68,86.94],[-1132.27,66.76],[-1112.2,54],[-900.97,-53.18],[-808.96,-99.97],[-774.09,-119.45],[-766.4,-129.86],[-761.31,-145.9],[-760.8,-154.41],[-763.13,-162.61],[-811.44,-289.42],[-812.74,-308.13],[-809.53,-322.12],[-802.3,-335.37],[-788.77,-350.16],[-777.28,-357.22],[-761.82,-362.3],[-734.37,-365.55],[-569.52,-380.13],[-405.61,-395.19],[-391.25,-393.49],[-373.66,-390.57],[-353.39,-383.21],[-285.13,-344.88],[10.39,-169.95],[16.13,-169.84],[21.07,-174.02],[26.56,-183.65],[33.78,-194.7],[41.87,-199.49],[57.75,-195.29],[115.51,-173.28],[147.25,-155.26],[251.92,-89.3],[264.22,-76.86],[269.86,-59.93],[268.97,-42.33],[264.71,-29.72],[258.29,-20.07],[246.25,-8.36],[231.19,-.97],[3.62,.02],[3.62,.02]]},{name:"Portim\xE3o",id:"pt-2008",points:[[0,0],[-317.59,.65],[-392.9,-.33],[-401.84,-2.18],[-408.64,-9.04],[-415.01,-20.57],[-418.88,-33.95],[-443.43,-99.62],[-458.9,-145.14],[-458.91,-159.07],[-455.37,-168.92],[-390.42,-282.15],[-382.42,-287.03],[-374.92,-287.8],[-368.4,-286.74],[-361.32,-282.48],[-356.05,-273.12],[-335.33,-191.86],[-329.64,-178.78],[-319.49,-166.34],[-312.62,-161.31],[-300.81,-154.2],[-279.94,-149.63],[222.9,-148.15],[245.69,-149.01],[255.56,-155.56],[258.51,-164.94],[256.05,-175.61],[248.78,-183.62],[231.28,-190.26],[99.19,-244.21],[72.57,-254.04],[40.08,-259.58],[16.34,-259.45],[-5.92,-256.41],[-153.43,-226.02],[-168.63,-226.65],[-183.62,-232.74],[-195.76,-241.51],[-208.56,-257.95],[-254.97,-327.56],[-255.85,-336.11],[-254.72,-345.19],[-248.37,-357.55],[-238.06,-365.99],[-227.6,-368.59],[65.01,-328.07],[78.33,-326.97],[95.9,-328.98],[110.1,-331.69],[130.07,-341.58],[150.32,-358.03],[260.77,-475.13],[275.11,-483.52],[298.07,-491.34],[333.87,-494.43],[347.63,-492.47],[357.66,-487.17],[363.58,-480.48],[368.87,-469.63],[371.1,-309.37],[373.45,-298.35],[380.71,-281.5],[392.49,-262.32],[409.13,-245.97],[430.37,-234.28],[542.86,-182.51],[554.26,-180.77],[564.17,-184.26],[576.34,-191.16],[582.27,-204.84],[583.28,-217.09],[580.73,-223.45],[496.67,-347.03],[493.77,-362.16],[494.86,-377.06],[504.3,-393.69],[521.55,-404.55],[539.21,-410.87],[550.9,-412.09],[573.59,-410.22],[585.73,-406.24],[599.12,-399.41],[611.38,-388.67],[631.43,-362.94],[715.75,-238.27],[726.81,-213.4],[733.5,-192.19],[736.2,-176],[737.58,-151.63],[735.49,-129.64],[727.98,-103.33],[718.81,-83.67],[707.25,-64.52],[691.71,-46.79],[673.94,-29.72],[652.85,-17.58],[632.57,-8.24],[606.27,.37],[10.28,.03]]},{name:"Sepang",id:"my-1999",points:[[0,0],[-300.09,.74],[-313.7,-1.46],[-325.58,-8.62],[-333.38,-18.24],[-337.05,-30.75],[-336.51,-44.48],[-330.39,-58.43],[-317.93,-68.33],[-301.85,-72.04],[-283.81,-66.94],[-250.75,-52.09],[-239.22,-53.06],[-228.86,-61.78],[-224.84,-73.12],[-226.72,-88.6],[-235.65,-104.86],[-256.59,-135.08],[-265.04,-153.19],[-269.81,-174.23],[-271.25,-195.12],[-269.39,-218.52],[-259.16,-275.68],[-247.95,-302],[-231.5,-328.46],[-215.73,-345.09],[-192.04,-363.3],[-167.63,-376.68],[-142.61,-383.69],[-2.54,-417.29],[102.84,-449.32],[173.58,-473.45],[219.25,-489.91],[234.98,-494.88],[246.33,-493.53],[255.66,-486.57],[258.21,-473.92],[268.78,-366.56],[276.03,-311.11],[287.11,-243.7],[297.01,-217.25],[308.92,-197.97],[330.44,-177.82],[352.23,-163.86],[374.42,-156.43],[396.55,-153.67],[422.15,-155.51],[448.8,-163.5],[468.18,-175.17],[507.03,-210.62],[525.43,-219.81],[553.81,-227.1],[577.4,-226],[600.35,-221.06],[618.51,-211.84],[634.24,-197.15],[816.54,47.09],[816.75,58.32],[811.1,70.64],[770.87,144.41],[760.03,150.77],[747.65,152.67],[563.76,148.68],[390.28,155.07],[294.82,163.01],[285.3,169.58],[281.47,181.38],[288.35,195.48],[352.55,237.92],[366.06,253.88],[374.6,276.55],[377.98,299.7],[374.62,332.09],[368.02,359],[359.83,385.12],[341.1,417.84],[314.36,450.69],[300.56,457.92],[287.8,459.02],[273.76,455.23],[262.97,446.93],[66.74,257.46],[52.48,250.88],[33.68,248.27],[12.61,251.81],[-67.06,284.89],[-88.01,289.67],[-112.57,291.04],[-133.88,289.12],[-173.07,278.78],[-199.25,265.47],[-215.7,250.16],[-236.77,217.38],[-243.2,193.55],[-243.29,179.32],[-232.19,164.21],[-210.4,157.17],[634.57,70.68],[647.33,61.15],[657.66,41.75],[654.58,24.63],[640.69,7.75],[616.15,1.9]]},{name:"Estambul",id:"tr-2005",points:[[0,0],[-232.23,3.18],[-251.31,7.54],[-262.66,21.59],[-263.1,34.93],[-261.01,97.3],[-258.96,130.28],[-263.77,153.53],[-276.52,185.61],[-304.07,217.14],[-343.77,242.06],[-418.86,267.73],[-460.85,275.78],[-512.33,281.86],[-603.94,280.33],[-660.82,271.29],[-692.37,265.11],[-735.81,249.4],[-755.87,248.1],[-778.99,253.22],[-803.3,269.13],[-818.42,290.59],[-827.65,312.71],[-833.15,387.61],[-838.6,401.86],[-850.81,409.24],[-866.51,405.99],[-912.81,390.37],[-954.86,381.67],[-978.61,382.79],[-990.92,392.31],[-996.02,405.72],[-997.65,472.32],[-993.09,488.18],[-980.71,502.46],[-657.16,760.77],[-637.87,782.87],[-633.08,800.93],[-637.06,816.84],[-644.39,829.79],[-656.89,838.58],[-691.11,850.74],[-718.4,851.47],[-740.83,848.31],[-847.03,805.28],[-933.89,764.99],[-977.23,742.14],[-998.79,732.67],[-1013.94,733.41],[-1094.18,758.13],[-1105.63,768.51],[-1143.06,833.28],[-1146.33,850.71],[-1143.05,867.78],[-1125.09,920.45],[-1106.4,953.8],[-1076.33,997.93],[-1060.53,1009.4],[-1034.93,1016.86],[-998.48,1019.73],[-512.35,978.58],[-482.64,969.47],[-470.98,959.36],[-469.01,943.14],[-480.2,912.71],[-486.71,887.57],[-481.41,861.91],[-242.09,440.57],[-219.21,421.17],[-185.22,400.54],[472.07,202.97],[485.45,193.68],[491.1,178.45],[491.4,163.26],[482.27,145.32],[470.3,137.83],[430.32,132.86],[420.41,125.8],[416.56,116.47],[421.79,98.31],[447.09,32.62],[448.13,19.29],[440.71,8.53],[427.4,5.78]]},{name:"Paul Ricard",id:"fr-1969",points:[[0,0],[-303.67,.01],[-459.31,-1.01],[-467.07,1.54],[-472.5,6.37],[-475.2,12.35],[-474.95,18.18],[-472.34,24.04],[-434.74,76.66],[-428,88.61],[-425.87,96.24],[-425.29,105.74],[-425.75,118.7],[-428.93,133.58],[-435.16,147.57],[-444.11,159.7],[-455.35,169.52],[-469.42,178.97],[-484.83,184.11],[-498.86,185.54],[-512.62,184.11],[-540.72,179.03],[-566.13,176.66],[-593.21,176.81],[-619.55,180.34],[-643.62,186.05],[-666.9,195.22],[-688.84,205.34],[-711.61,220.01],[-734.2,237.2],[-750.3,253.38],[-764.73,271.08],[-777.88,290.33],[-790.09,310.83],[-798.69,330.54],[-803.82,343.69],[-809.06,354.26],[-815.2,362.85],[-822.95,369.45],[-832.65,374.17],[-844.18,375.67],[-855.83,374.73],[-865.22,371.93],[-872.67,367.65],[-880.73,361.89],[-890.12,352.64],[-900.04,339.61],[-905.07,328.3],[-908.66,316.47],[-910.96,303.1],[-911.5,292.86],[-911.25,216.76],[-912.05,190.33],[-914.51,162.52],[-919.48,131.28],[-923.96,114.24],[-927.7,104.63],[-932.28,96.2],[-939.18,89.55],[-946.96,84.83],[-955.84,81.08],[-968.46,78.08],[-982.27,77.39],[-999.8,78.26],[-1016.1,81.42],[-1030.57,87.12],[-1042.2,94],[-1052.6,102.62],[-1061.85,113.58],[-1069.37,125.18],[-1076.15,137.63],[-1080,148.55],[-1082.75,159.18],[-1083.44,170.21],[-1083.86,182.43],[-1081.48,195.89],[-1079.29,206.69],[-1074.88,217.2],[-1069.36,226.86],[-1063.67,235.14],[-929.58,409.71],[-920.34,421.86],[-912.61,430.41],[-904.71,437.7],[-892.05,446.41],[-878.53,455.31],[-866.59,460.79],[-852.76,465.39],[-836.99,468.66],[-819.78,471.39],[-803.08,471.84],[-789.1,471.14],[-776.79,469.06],[-765.47,466.33],[-676.15,440.65],[-570.59,409.19],[-469.42,378.41],[-349.17,341.66],[-241.51,309.87],[-227.65,306.6],[-213.95,304.72],[-107.27,299.44],[-87.9,298.56],[-76.69,300.67],[-33.53,316.01],[-24.38,316.89],[-13.23,315.69],[-4.59,311.07],[1.11,306.73],[5.03,299.12],[7.18,291.61],[14.87,246.11],[17.46,237.56],[23.05,231.34],[30.86,227.36],[128.7,197.72],[438.12,104.25],[563.48,66.97],[936.64,-46.02],[1023.84,-72.19],[1033.27,-74.04],[1042.54,-73.81],[1048.75,-71.96],[1056.03,-69.65],[1064.64,-66.26],[1072.08,-61.98],[1115.1,-37.3],[1124.7,-33.4],[1134.99,-28.62],[1147.87,-25.26],[1160.97,-20.67],[1172.18,-18.7],[1192.4,-16.85],[1210.8,-16.43],[1225.95,-18.02],[1241.71,-22.03],[1254.62,-27.23],[1262.15,-31.7],[1268.84,-38.76],[1274.65,-47.1],[1277.84,-55.55],[1279.87,-65.64],[1280.13,-72.41],[1278.27,-79.69],[1255.9,-146.42],[1252.44,-154.99],[1249.88,-158.36],[1244.81,-161.79],[1238.82,-162.55],[1232.23,-160.06],[1222.14,-151.82],[1190.61,-118.58],[1180.26,-110.7],[1168.96,-104.06],[1157.32,-101.08],[1147.32,-101.46],[1137.5,-103.22],[1130.34,-106.32],[1121.89,-111.1],[1116.27,-116.06],[1112.04,-120.82],[1107.75,-128.07],[1095.59,-151.17],[1091.74,-156.22],[1086.46,-160.74],[1080.35,-164.08],[1072.58,-164.75],[1061.2,-165.33],[1001.08,-158.51],[953.04,-151.64],[912.57,-141.29],[877.14,-132.11],[857.89,-128.81],[836.93,-125.32],[812.57,-124.01],[780.67,-122.14],[735.57,-123.39],[700.95,-122.81],[676.63,-126.16],[642.94,-131.47],[630.4,-131.17],[614.54,-129.04],[555.63,-120.48],[539.16,-115.93],[528.59,-109.15],[520.34,-100.91],[513.65,-90.63],[509.42,-78.73],[508.11,-68.49],[508.31,-55.48],[508.07,-44.79],[505.32,-34.02],[500.35,-26.31],[493.6,-19.21],[483.63,-11.62],[472.67,-4.54],[461.25,-.47],[452.65,.05],[387.06,-.17],[300.17,-.71],[203.41,.94],[108.37,.02]]},{name:"Magny-Cours",id:"fr-1960",points:[[0,0],[-196.55,.67],[-218.62,9.11],[-233.28,18.31],[-269.81,61.36],[-314.67,117.99],[-318.81,131.15],[-324.99,161.85],[-339.94,191.54],[-354.94,208.36],[-363.8,215.04],[-385.85,228.01],[-408.38,233.55],[-429.74,234.52],[-446.93,233.08],[-469.58,225.82],[-489.88,213.13],[-505.52,199.69],[-519.57,178.64],[-526.13,158.96],[-528.18,141.37],[-526.04,115.46],[-507.44,38.08],[-493.67,-5.39],[-479.57,-36.19],[-466.94,-58.45],[-320.87,-264.64],[-304.34,-285.16],[-270.28,-321.31],[-239.66,-348.39],[37.03,-548.6],[46.93,-552.61],[55.58,-547.89],[58.17,-540.31],[55.42,-530.54],[6.82,-447.58],[-89.52,-358.12],[-102.8,-346.68],[-263.55,-137.37],[-270.02,-131.86],[-280.67,-129.31],[-307.35,-127.26],[-322.83,-122.67],[-341.88,-110.66],[-356.36,-96.53],[-380.95,-64.45],[-408.24,-16.93],[-429.58,33.29],[-432.72,56.84],[-429.48,78.35],[-419.27,95.18],[-399.35,105.59],[-384.09,103.79],[-372.86,99.44],[-363.67,87.81],[-358.72,75.3],[-355.14,38.14],[-351.44,25.04],[-341.72,4.82],[-325.86,-16.53],[-305.93,-32.76],[-242.78,-74.8],[-225.98,-88.33],[-210.84,-102.08],[-13.76,-351.92],[-3.31,-357.32],[55.18,-366.73],[64.7,-372.31],[85.08,-395.09],[96.57,-409.94],[117.02,-441.55],[126.63,-461.87],[162.87,-550.83],[169.39,-553.76],[188.06,-546.61],[201.41,-532.61],[211.3,-514.91],[220.2,-482.92],[225.76,-450.37],[226.29,-408.35],[232.07,-257.88],[235.99,-225.11],[248.03,-178.18],[265.53,-141.52],[351.69,-8.2],[351.58,-1.24],[346.35,5.97],[314.19,19.39],[263.12,28.58],[249.67,27.05],[246.44,17.39],[244.59,7.58],[239.38,1.69],[210.29,.39]]},{name:"Mugello",id:"it-1914",points:[[0,0],[-83.25,-.18],[-155.52,-2.23],[-281.06,-16.07],[-384.06,-26.34],[-494,-25.77],[-661.26,-17.55],[-679.22,-19.84],[-691.26,-24.97],[-702.41,-31.63],[-713.98,-49.26],[-718.35,-66.6],[-716.29,-83.15],[-708.96,-98.03],[-698.47,-110.99],[-671.5,-123.89],[-640.76,-132.69],[-554.08,-153.88],[-543.58,-157.89],[-535.68,-164.16],[-527.64,-174.18],[-522.96,-186.28],[-519.62,-214.64],[-512.07,-262.35],[-504.36,-275.82],[-492.1,-286.76],[-480.66,-293.83],[-467.84,-298.89],[-451.55,-300.58],[-432.28,-298.62],[-113.1,-247.01],[-102.07,-247.92],[-92.73,-250.71],[-85.22,-254.61],[-78.07,-259.84],[-67.13,-270.72],[-38.97,-303.73],[-28.49,-312.38],[-18.15,-317.02],[-6.62,-320.09],[4.95,-320.9],[14.95,-320.04],[37.45,-315.22],[294.52,-245.46],[303.85,-241.23],[314.04,-235.09],[321.99,-227.69],[327.63,-221.1],[331.97,-212.51],[368.22,-130.14],[374.8,-120.37],[389.76,-105.23],[404.71,-95.53],[418.65,-89.16],[434.54,-85.76],[452.77,-83.94],[469.65,-84.58],[591.8,-94.85],[609.86,-96.38],[628.21,-96.45],[648.95,-93.12],[664.56,-88.72],[681.8,-79.88],[695.72,-70.59],[709.16,-55.3],[719.13,-39.33],[726.12,-21.58],[731.45,4.11],[733.74,16.25],[734.52,30.47],[729.09,119.53],[726.86,135.45],[719.16,154.36],[710.34,168.06],[698.18,182.21],[680.81,193.96],[667.03,200.15],[639.47,209.27],[390.17,268.02],[380.28,269.04],[365.78,267.66],[354.02,261.26],[344.49,253.87],[334.91,239.04],[310.03,185],[303.22,175.24],[294.6,167.44],[283.14,161.18],[264.11,155.68],[244.1,156.94],[-60.28,200.93],[-75.25,202.03],[-93.6,199.13],[-109.12,193.02],[-120.6,184.83],[-130.04,173.01],[-135.91,159.67],[-139.24,141.95],[-136.33,122.12],[-128.56,105.82],[-117.98,94.93],[-101.46,84],[-84.43,79.07],[-61.23,77.87],[-17.71,84.75],[63.75,106.45],[74.33,106.43],[85.71,104.92],[98.77,100.38],[156.66,74.47],[167.07,72.69],[188.75,75.16],[568.1,159.08],[580.34,158.68],[596.51,158.35],[608.27,155.26],[629.73,145.28],[640.45,136.08],[652.63,119.28],[658.64,102.02],[660.01,78.23],[655.38,63.02],[643.74,42.53],[628.12,26.72],[608.59,14.96],[583.06,5.27],[547.56,-.29],[379.18,-.78]]},{name:"Estoril",id:"pt-1972",points:[[0,0],[-431.76,-.28],[-441.47,-4.02],[-449.38,-14.45],[-451.66,-25.64],[-448.51,-38.6],[-409.75,-95.86],[-384.16,-179.64],[-367.44,-245.38],[-359.7,-260.83],[-349.98,-269.41],[-333.38,-275.16],[-241.44,-287.86],[-138.63,-297.04],[-124.91,-293.72],[-113.77,-283.77],[-108.47,-267.59],[-110.21,-250.69],[-119.38,-235.3],[-134.53,-224.94],[-165.94,-214.56],[-276.87,-193.25],[-289.11,-186.3],[-298.93,-179.36],[-307.13,-165.19],[-308.12,-149.44],[-305.48,-137.72],[-296.21,-122.63],[-282.19,-113.89],[-265.56,-110.6],[-251.28,-112.21],[-13.47,-166.46],[-2.04,-166.78],[11.64,-163.54],[475.4,-48.46],[490.99,-48.87],[501.43,-53.61],[511.41,-61.62],[520.21,-76.15],[523.21,-88.04],[522.33,-106.24],[517.92,-123.52],[510.55,-139.76],[501.64,-151.82],[488.11,-163.97],[473.97,-171.87],[135.8,-258.56],[125.51,-265.82],[115.99,-278.4],[111.97,-289.5],[110.03,-303.03],[112.43,-314.55],[118.28,-328.84],[129.39,-341.93],[143.01,-353.68],[330.41,-467.16],[343.01,-472.48],[356.29,-475.73],[371.51,-476.67],[390.27,-470.08],[410.93,-457.09],[456.04,-412.35],[505.06,-353.68],[517.94,-323.04],[526.5,-259.33],[533.41,-242.98],[545.59,-232.4],[566.85,-228.73],[635.32,-234.26],[658.53,-229.38],[683.9,-216.64],[703.28,-201.68],[721.24,-174.44],[728.41,-148.57],[730.35,-116.54],[724.33,-87.47],[712.18,-60.98],[698.25,-40.94],[674.71,-21.91],[653.98,-10.41],[627.03,-1.96],[598.55,.04]]},{name:"Buenos Aires",id:"ar-1952",points:[[0,0],[-276.07,-.97],[-346.41,-5.96],[-362.02,-14.1],[-371.09,-33.12],[-369.15,-56.94],[-358.87,-79.92],[-345.92,-92.86],[-265.12,-146.95],[-245.56,-153.81],[-216.6,-153.58],[-27.15,-120.91],[-11.4,-125.23],[-1.2,-130.04],[6.97,-139.69],[12.23,-151.7],[11.34,-170.53],[6.48,-182.64],[-3.29,-193.46],[-173.78,-287.36],[-193.29,-288.48],[-206.51,-286.18],[-227.41,-277.33],[-246.78,-260.76],[-264.25,-231.67],[-277.65,-217],[-290.02,-206.21],[-363.36,-167.46],[-387.41,-161.91],[-417.53,-166.89],[-440.52,-183.48],[-455.68,-206.82],[-460.52,-232.97],[-456.55,-259.57],[-438.33,-285.52],[-423.72,-294.16],[-36.09,-495.32],[-5.91,-502.31],[28.18,-504.06],[56.11,-500.16],[87.85,-489.74],[124.25,-468.31],[255.33,-322.18],[263.3,-302.99],[262.61,-290.16],[253.56,-275.4],[235.8,-267.86],[219.92,-268.76],[206.3,-278.34],[160.33,-331.6],[147.26,-338.13],[124.23,-342.31],[109.51,-348.51],[97.25,-362.08],[67.19,-400.12],[50,-409.63],[30.62,-410.95],[12.51,-407.16],[-57.55,-366.3],[-69.15,-353.15],[-74.25,-338.48],[-74.45,-324.11],[-68.44,-309.67],[-59.58,-296.38],[222.72,-143.76],[237.43,-143.41],[249.21,-149.06],[254.66,-159.98],[257.69,-176.13],[257.55,-197.46],[264.08,-208.77],[282.58,-212.38],[335.3,-205.47],[356.08,-200.44],[376.47,-185.33],[566.71,30.43],[573.43,43.73],[568.25,59.88],[554.04,73.33],[536.76,77.57],[521.15,74.06],[494.7,61.33],[486.9,50.63],[487.79,33.48],[483.07,23.38],[471.18,13.19],[454.88,6.62],[429.5,2.34],[351.45,-1.15]]},{name:"Kyalami",id:"za-1961",points:[[0,0],[-249.52,-.01],[-277.07,-5.35],[-600.84,-91.72],[-641.79,-97.64],[-654.96,-93.18],[-664.21,-79.71],[-664.52,-64.62],[-663.44,-56.29],[-611.68,29.99],[-607.35,46.57],[-607.12,64.41],[-634.2,136.25],[-633.67,165.54],[-620.37,230.74],[-614.54,240.84],[-603.28,249.69],[-590.72,251.83],[-452.94,235.92],[-132.51,201.77],[-105.8,203.69],[-78.19,212.75],[-51.34,227.6],[-32.17,245.21],[-16.95,267.73],[-5.86,293.97],[-2.22,318.58],[-2.73,342.74],[-43.82,526.62],[-41.1,541.42],[-35.02,555.47],[-23.7,568.02],[-7.98,575.67],[8.61,576.48],[228.78,553.24],[243.17,548.62],[254.76,541.41],[266.81,530.54],[277.22,518.87],[283.99,506.3],[292.7,477.97],[301.22,463.69],[312.84,451.86],[325.97,442.86],[342.22,434.67],[359.83,429.98],[376.76,428.18],[390.66,428.18],[414.79,433.37],[426.33,437.38],[553.25,500.5],[563.81,509.57],[622.4,562.77],[722.12,622.94],[737.35,625.9],[751.83,620.39],[761.6,610.65],[766.25,594.73],[755.94,548.79],[744.35,526.64],[728.71,512.45],[439.96,385.62],[415.76,378.2],[383.42,374.35],[351.58,376.53],[317.82,387.03],[294.75,398.94],[210.67,457.49],[171.39,477.14],[98.39,501.19],[79.08,495.7],[67.52,479.72],[66.45,456.97],[88.09,405.81],[97.02,368.93],[99.97,335.7],[99.16,279.71],[93.45,229.09],[99.82,216.74],[108.94,206.77],[260.65,41.57],[266.8,26.32],[260.81,13.54],[249.39,3.36],[225.13,.18]]},{name:"Watkins Glen",id:"us-1956",points:[[0,0],[-330.18,.7],[-344.39,-4.32],[-356.93,-17.6],[-361.63,-37.73],[-362.16,-56.91],[-334.58,-292.02],[-323.17,-323.11],[-308.26,-350.15],[-284.05,-375.62],[-255.69,-395.7],[-229.73,-408.55],[-203.41,-417.65],[-183.95,-421.85],[-122.69,-432.51],[-99.03,-441.76],[-76.13,-453.83],[-48.92,-474.4],[-26.28,-498.61],[29.8,-577.24],[62.34,-609.19],[91.9,-632.72],[122.59,-650.98],[175.6,-673.81],[219.62,-683.62],[259.38,-689.2],[1030.16,-767.69],[1049.93,-767.31],[1070.86,-762.82],[1088.63,-755.82],[1106.92,-744.58],[1122.62,-730.62],[1138.5,-709.03],[1148.58,-684.83],[1152.69,-661.87],[1153.35,-635.8],[1147.7,-611.35],[1135.51,-586.7],[1118.59,-564.86],[929.68,-386.52],[919.77,-366.05],[916.35,-349.39],[918.21,-325.37],[930.25,-298.43],[944.32,-283.87],[962.59,-272.87],[976.44,-268.15],[1007.65,-267.48],[1314.33,-303.87],[1330.8,-301.38],[1348.25,-294.35],[1358.47,-285.93],[1368.7,-272.5],[1375.43,-253.42],[1375.93,-233],[1369.38,-213.58],[1358.26,-197.8],[1341.62,-184.76],[1325.33,-174.86],[1304.99,-170.68],[776.79,-89.65],[759.08,-92.39],[745.69,-101.74],[734.13,-116.81],[730.5,-132.74],[731.28,-155.46],[737.41,-181.09],[811.4,-369.68],[811.55,-388.74],[807.77,-403.43],[794.99,-420.14],[778.84,-432.67],[757.44,-440.82],[739.07,-440.15],[459.98,-355.13],[442.51,-342.93],[428.18,-328.65],[416.17,-309.69],[411.31,-289.81],[409.05,-277.42],[410.23,-59.62],[399.77,-35.66],[383.1,-18.35],[360.56,-4.09],[334.08,1.08]]},{name:"Indian\xE1polis",id:"us-1909",points:[[0,0],[-662.65,.12],[-672.77,-2.71],[-677.85,-7.76],[-680.27,-16.04],[-680.53,-35.26],[-680.11,-64.92],[-681.58,-76.61],[-685.58,-87.36],[-690.39,-96.09],[-700.33,-105.06],[-712.81,-110.89],[-724.65,-112.42],[-737.42,-111.85],[-773.82,-108.89],[-786.47,-109.02],[-798.65,-110.55],[-820.36,-116.56],[-844.41,-128.39],[-862.5,-142.1],[-872.31,-152.47],[-884.34,-168.91],[-899.53,-199.87],[-916.13,-237.26],[-918.54,-246.5],[-917.74,-258.34],[-914.22,-267.43],[-902.42,-284.42],[-886.79,-296.81],[-879.45,-300.68],[-866.98,-305.12],[-855.91,-306.32],[-824.1,-306.87],[-777.25,-306.56],[-741.68,-307.16],[-732.23,-306.1],[-719.84,-302.29],[-706.69,-295.39],[-695.85,-285.1],[-608,-159.93],[-594.56,-147.41],[-577.08,-140.04],[-567.74,-139.24],[-552.22,-141.19],[-541.58,-144.59],[-527.34,-155.24],[-518.12,-164.97],[-511.74,-175.17],[-506.47,-188.81],[-504.86,-202.04],[-505.28,-215.92],[-510.12,-233.52],[-538.52,-275.94],[-543.44,-285.64],[-545.05,-294.87],[-544.39,-303.99],[-537.75,-317.62],[-526.35,-329.17],[-506.51,-339.94],[-495.19,-343.59],[-484.35,-344.62],[49.15,-344.93],[62.16,-346.64],[65.25,-348.01],[75.21,-352.38],[86.47,-360.78],[97.2,-372.69],[100.91,-378.97],[106.87,-393.74],[109.27,-405.13],[110.51,-414.51],[108.72,-451.3],[108.32,-467.71],[110.15,-479.98],[116.34,-493.61],[121.54,-501.19],[129.37,-508.66],[136.37,-512.88],[146.67,-516.82],[157.41,-519.6],[167.61,-524.15],[175.18,-529.07],[181.41,-536.56],[185.84,-545.29],[188.66,-553.77],[189.88,-562.01],[190.26,-576.13],[185.9,-651.13],[188.73,-660.93],[195.33,-670.07],[201.98,-674.48],[210,-678.44],[236.87,-686.15],[262.56,-689.74],[277.15,-689.42],[290.58,-688.14],[349.31,-678.58],[425.9,-666.39],[442.6,-661.04],[461.11,-654.35],[485.35,-638.57],[507.51,-621.31],[523.3,-604.39],[542.15,-575.32],[555.84,-543.24],[562.21,-519.47],[566.46,-489.15],[572,-407.74],[575.6,-303.27],[576.46,-242.26],[573.59,-218.77],[568.21,-194.16],[562.67,-176.67],[558.11,-165.83],[543.68,-136.32],[532.31,-117.83],[508.63,-87.36],[488.73,-69.48],[478.25,-59.67],[460.67,-46.25],[424.2,-24.42],[387.46,-10.58],[350.11,-3.59],[329.12,-1.62],[297.41,.34]]},{name:"Jacarepagu\xE1",id:"br-1977",points:[[0,0],[-240.25,-.54],[-273.24,-4.32],[-298.38,-16.11],[-320.9,-40.17],[-334.17,-62.92],[-340.93,-89.19],[-341.07,-118.64],[-335.51,-147.22],[-317.57,-170.12],[-299.62,-189.09],[-274.99,-198.42],[-261.83,-199.83],[-129.41,-196.87],[-106.53,-205.52],[-93.01,-218.84],[-82.92,-233.73],[-78.66,-252.63],[-79,-411.56],[-85.21,-430.64],[-94.92,-444.64],[-107.32,-456.84],[-128.94,-468.2],[-148.35,-472.49],[-171.16,-473.73],[-187.95,-472.3],[-215.15,-457.22],[-366.34,-350.73],[-427.83,-287.39],[-441.45,-273.27],[-443.58,-261.8],[-442.33,-88.15],[-450.13,-70.13],[-472.47,-58.67],[-501.49,-55.38],[-535.87,-69.38],[-558.41,-77.25],[-582.16,-78.83],[-600.96,-63.79],[-614.52,-36.52],[-613.45,-8.88],[-598.41,14.77],[-577.18,31.75],[-558.69,39.19],[-384.32,74.78],[93.81,81.27],[395.49,71.06],[424.06,60.81],[447.73,44.85],[464.32,23.3],[473.95,-1.36],[480.36,-26.34],[479.84,-47.47],[477.55,-72.07],[473.51,-93.97],[462.83,-114.15],[448.22,-134.65],[429.68,-152.1],[408.04,-166.49],[375.85,-176.46],[334.44,-185.93],[302.36,-194.99],[291.73,-205.73],[279.3,-225],[277.25,-241.97],[279.84,-263.45],[306.4,-411.6],[307.57,-426.89],[307.07,-446.22],[303.06,-460.7],[295.51,-477.3],[286.22,-491.31],[274.67,-500.47],[148.23,-596.42],[133.27,-601.96],[116.99,-602.34],[97.63,-597.41],[81.4,-586.88],[65.63,-567.02],[60.94,-549.92],[57.26,-212.48],[63.87,-196.33],[75.43,-185.37],[93,-175.78],[371.09,-110.91],[387.01,-97.38],[396.74,-79],[400.88,-59.68],[394.35,-38.18],[385.2,-21.39],[368.98,-8.17],[344.86,-.63]]},{name:"Sochi",id:"ru-2014",points:[[0,0],[-199.87,-.21],[-234.25,-7.09],[-274.03,-21.28],[-310.79,-41.46],[-353.14,-76.83],[-460.08,-173.78],[-619.2,-317.4],[-788.7,-471.35],[-795.22,-484.3],[-794.53,-491.01],[-784.85,-501.23],[-771.72,-516.56],[-764.83,-531.92],[-737.31,-668.97],[-734.79,-713.41],[-744.03,-760.46],[-769.26,-808.06],[-806.4,-846.23],[-849.69,-870.77],[-895.31,-882.34],[-933.17,-882.92],[-974.44,-876.28],[-1012.57,-859.04],[-1049.74,-831.53],[-1076.2,-800.15],[-1150.72,-677.81],[-1162.25,-668.61],[-1175.09,-667.16],[-1191.65,-673.51],[-1536.57,-844.75],[-1545.52,-851.01],[-1554.56,-863.96],[-1555.11,-877.3],[-1550.88,-889.19],[-1441.75,-1057.34],[-1419.97,-1080.59],[-1399.87,-1095.81],[-1375.25,-1108.93],[-1274.4,-1149],[-1264.87,-1150.63],[-1256.88,-1146.06],[-1248.55,-1138.92],[-1068.16,-934.35],[-1062.27,-930.15],[-1054.49,-927.76],[-1046.2,-927.43],[-981.16,-949.54],[-972.06,-953.69],[-960.98,-959.7],[-952.53,-966.91],[-800.33,-1165.13],[-792.39,-1170.26],[-783.59,-1172],[-773.2,-1171.3],[-762.95,-1167.13],[-688.56,-1114.78],[-659.94,-1087.11],[-634.46,-1060.21],[-604.29,-1020.33],[-580.84,-983.05],[-557.89,-937.93],[-539.59,-893.26],[-505.8,-815.82],[-491.23,-772.21],[-480.21,-725.06],[-470.15,-672.85],[-442.76,-488.59],[-431.12,-440.68],[-415.73,-400.5],[-393.77,-358.78],[-365.71,-319.28],[-334.12,-286.01],[-279.95,-238.9],[-275.53,-226.34],[-279.77,-217.33],[-329.71,-159.38],[-332.99,-145.21],[-328.95,-127.29],[-317.9,-112.26],[-298.08,-93.07],[-268.89,-75.99],[-234.07,-66.6],[-196.1,-64.83],[-110.57,-62.01],[-102.25,-64.5],[-97.08,-69],[-95.84,-80.6],[-92.33,-136],[-87.06,-149.14],[-74.96,-160.34],[-59.78,-163.9],[70.72,-163.84],[191.81,-166.87],[284.98,-166.58],[297.39,-160.91],[301.71,-146.65],[321.09,-23.91],[321.48,-11.63],[315.75,-3.3],[305.3,-.01]]}];var Yh=i=>Wh[hs[i-5]?.id],zs=i=>i>=0&&i<4||i===4||i===6||!!Yh(i);function Zh(i,t){if(i<4){let u=2*Math.PI*t,[p,g,_]=[[4,1,3],[8,2,4],[25,4,2],[16,3,4]][i];return p*(1-Math.cos(u))+g*(1-Math.cos(u*_))}if(i===6)return Vh(t);if(i===4)return qh(t);let e=Yh(i);if(!e)return 0;let n=e.length,s=(t-Math.floor(t))*n,r=Math.floor(s),a=s-r,o=e[(r+n-1)%n],c=e[r],l=e[(r+1)%n],h=e[(r+2)%n],f=(2*c+a*(l-o+a*(2*o-5*c+4*l-h+a*(3*(c-l)+h-o))))/20;return i===8?Fh((t-Math.floor(t))*7004,f):f}function $h(i){let n=i.map(h=>h.x),s=i.map(h=>h.z),r=Math.min(...n)-240,a=Math.min(...s)-240,o=Math.ceil((Math.max(...n)+240-r)/18),c=Math.ceil((Math.max(...s)+240-a)/18),l=new Float32Array((o+1)*(c+1)).fill(1/0);for(let h of i){let f=(h.x-r)/18,u=(h.z-a)/18;for(let p=Math.floor(u)-2;p<=Math.ceil(u)+2;p++)for(let g=Math.floor(f)-2;g<=Math.ceil(f)+2;g++){let _=p*(o+1)+g,m=Math.hypot(g-f,p-u)*18;l[_]=Math.min(l[_],h.y-1.1+Math.max(0,m-39)*.3)}}for(let h=0;h<2;h++)for(let f=0;f<l.length;f++){let u=h?l.length-1-f:f;if(Number.isFinite(l[u]))continue;let p=h?1:-1,g=u%(o+1)===(h?o:0)?1/0:l[u+p];l[u]=Math.min(g,l[u+p*(o+1)]??1/0)}return{ys:l,step:18,left:r,top:a,cols:o,rows:c}}var ti=[[[0,0],[-240,0],[-355,105],[-290,215],[-60,180],[80,295],[290,290],[370,75],[245,0]],[[0,0],[-210,0],[-335,-95],[-460,40],[-345,215],[-110,315],[55,204],[245,308],[352,208],[292,0]],[[0,0],[-195,0],[-285,120],[-450,85],[-490,284],[-275,410],[-75,262],[60,364],[238,358],[373,110],[210,0]],[[0,0],[-180,0],[-300,0],[-350,0],[-370,5],[-385,20],[-390,40],[-385,60],[-370,75],[-350,80],[-260,80],[-225,80],[-195,95],[-165,128],[-135,143],[-95,143],[5,143],[40,149],[65,170],[72,200],[65,230],[40,251],[5,257],[-100,257],[-145,253],[-190,225],[-235,221],[-282,243],[-301,288],[-285,341],[-234,373],[-140,380],[80,380],[145,377],[193,340],[211,277],[240,248],[293,235],[330,210],[352,143],[344,75],[297,25],[225,0],[120,0]]];ti.push([[0,0],[-232.57,0],[-362.44,0],[-495.64,0],[-636.8,0],[-684.61,1.74],[-696.64,-.29],[-705.99,-3.04],[-711.8,-6.84],[-719.06,-15.62],[-724.02,-24.69],[-726.42,-32.22],[-727.01,-40.61],[-726.94,-71.16],[-728.21,-80],[-733.32,-94.08],[-739.63,-104.06],[-751.75,-116.37],[-761.92,-121.25],[-845.18,-153.19],[-854.73,-158.95],[-863.42,-165.65],[-874.74,-174.83],[-883.4,-184.79],[-889.49,-194.42],[-895.56,-205.25],[-901.44,-217.86],[-904.95,-231.48],[-906.84,-249.38],[-906.13,-259.66],[-904.61,-269.68],[-903.06,-278.83],[-892.62,-307.08],[-881.79,-324.56],[-867.85,-341.06],[-856.48,-350.22],[-842.77,-360.87],[-827.1,-370.29],[-809.25,-378.34],[-779.09,-388.27],[-753.59,-394.37],[-732.23,-397.07],[-713.97,-397.01],[-481.11,-397.35],[-471.22,-394.76],[-460.51,-389.23],[-446.12,-375.41],[-440.76,-364.24],[-437.95,-354.21],[-437.24,-341.08],[-439.11,-324.55],[-442.62,-312.49],[-454.13,-293.39],[-464.95,-282.32],[-484.16,-268.97],[-496.4,-262.21],[-511.56,-256.75],[-528.17,-254.21],[-554.97,-252.02],[-721.99,-253.09],[-731.38,-250.1],[-738.49,-245.8],[-745.71,-238.57],[-749.29,-231.38],[-751.71,-224.44],[-752.1,-215.73],[-749.96,-206.56],[-747.26,-200],[-739.29,-191.56],[-734.71,-188.26],[-610.52,-106.35],[-590.65,-96.69],[-568.57,-88.52],[-543.54,-82.12],[-522.85,-79.47],[-422.67,-79],[-408.89,-80.84],[-400.16,-83.41],[-389.66,-92.71],[-382.87,-105.18],[-380.23,-119.44],[-381.13,-148],[-379.11,-165.12],[-376.05,-175.81],[-370.98,-187.68],[-367.07,-194.98],[-317.07,-266.76],[-260.91,-347.87],[-249.35,-358.82],[-235.87,-367.35],[-224.64,-372.59],[-213.29,-376.82],[-197.64,-377.77],[-186.66,-377.83],[-168.48,-374.57],[-153.71,-369.26],[263.52,-122.58],[278.82,-114.35],[290.16,-112.18],[299.03,-113.27],[307.8,-117.64],[315.33,-126.04],[319.92,-134.95],[322,-144.92],[323.14,-158.24],[320.3,-176.81],[316.76,-187.17],[310.58,-200.67],[304.29,-211.65],[296.83,-221.98],[286.41,-231.82],[268.23,-243.15],[254.7,-250.23],[231.16,-257.18],[210.34,-265.65],[198.8,-273.31],[187.14,-289.05],[183.06,-300.25],[181.63,-315.78],[183.53,-330.17],[189.02,-341.81],[196.33,-353.03],[206.73,-361.67],[211.79,-365.47],[228.82,-371.72],[243.13,-372.71],[257.53,-369.22],[383.86,-327.44],[396.49,-323.43],[409.7,-316.64],[419.39,-308.99],[430.21,-296.65],[439.12,-283.4],[444.42,-269.43],[446.52,-256.59],[446.49,-227.84],[446.29,-195.63],[445.17,-167.17],[445.86,-149.7],[445.88,-89.19],[445.16,-74.17],[442.41,-63.18],[438.14,-52.12],[431.94,-41.41],[422.12,-29.58],[412.03,-20.05],[395.55,-9.42],[379.16,-2.39],[347.87,0]]);ti.push(...hs.map(i=>i.points));var Si=ti[6],[Jh,Kh]=Si[117],eo=Math.atan2(Si[116][1]-Si[118][1],Si[116][0]-Si[118][0]);ti[6]=[...Si.slice(117),...Si.slice(0,117)].map(([i,t])=>[(i-Jh)*Math.cos(eo)+(t-Kh)*Math.sin(eo),(t-Kh)*Math.cos(eo)-(i-Jh)*Math.sin(eo)]);ti[6].splice(48,31,[-608,-675],[-618,-686],[-620,-695],[-616,-703],[-607,-709],[-595,-710],[-581,-710],[-570,-712],[-555,-719],[-537,-727],[-518.25,-734],[-510.25,-739],[-505.25,-747],[-505.25,-756],[-510.25,-764],[-518.25,-769],[-529,-769],[-548,-760],[-564,-751],[-575,-746],[-585,-745],[-594,-749],[-599,-758],[-602,-771],[-605,-787],[-608,-802]);function jh(i,t,e,n,s){if(!Number.isFinite(i?.x)||!Number.isFinite(i?.y))return;let r=Math.PI/180,a=t*r,o=i.x*Math.cos(a)-i.y*Math.sin(a),c=i.x*Math.sin(a)+i.y*Math.cos(a);if(Math.hypot(o,c)<1.3)return;(!e||e.rotation!==t)&&(e={rotation:t,sign:Math.sign(c)||1,angle:Math.atan2(-o*(Math.sign(c)||1),Math.abs(c))});let l=Math.atan2(-o*e.sign,c*e.sign)-e.angle,h=Math.atan2(Math.sin(l),Math.cos(l))/r,f=Math.min(1,Math.max(0,Math.abs(h)-1.5)/([42,30,21][n]-1.5)),u=Math.sign(h)*f*(.62+.38*f);return{center:e,value:s?-u:u}}function t1(i,t,e,n){let s=i.speed,r=(Math.abs(t)<Math.abs(i.wheel)?18:10)*[.65,1,1.8][i.profile??1];i.wheel+=(t-i.wheel)*(1-Math.exp(-r*n)),Math.abs(i.wheel)<.001&&(i.wheel=0);let a=[34,31,28][e],o=i.wheel*Math.sign(s)*Math.min(Math.abs(s)/12,1.65,a/Math.max(Math.abs(s),1))*n;i.x-=Math.cos(i.h-o/2)*s*n,i.z+=Math.sin(i.h-o/2)*s*n,i.h-=o}function e1(i,t){for(let e=0;e<5;e++){let n=t(i.d),s=i.x-n.x,r=i.z-n.z;i.l=-s*Math.sin(n.h)-r*Math.cos(n.h);let a=-s*Math.cos(n.h)+r*Math.sin(n.h);if(Math.abs(a)<.001||e===4)return n;i.d+=a}}function n1(i,t,e,n,s){if(t.brake)return i>0?Math.max(0,i-42*s):Math.max(e?-6:-10,i-8*s);if(t.gas||t.boost){let r=e?14:n;return i>r?Math.max(r,i-(e?32:15)*s):Math.min(r,i+s*(i<0?32:e?8:t.boost?32:16))}return Math.sign(i)*Math.max(0,Math.abs(i)-(e?24:7)*s)}var no=9.45;function i1(i,t,e){let n=[];for(let s=0;s<e;s++){let r=i(s*t/e),a=Math.sin(r.h)*no,o=Math.cos(r.h)*no;n.push([{x:r.x+a,z:r.z+o},{x:r.x-a,z:r.z-o}])}return{sections:n,step:t/e}}function Qh(i,t,e,n){if(Math.min(i.x,t.x,e.x)>.1||Math.max(i.x,t.x,e.x)<-.1||Math.min(i.z,t.z,e.z)>n+.195||Math.max(i.z,t.z,e.z)<n-.195)return!1;function a(o,c,l){let h=c.z-o.z,f=o.x-c.x,u=.1*Math.abs(h)+.195*Math.abs(f),p=o.x*h+(o.z-n)*f,g=l.x*h+(l.z-n)*f;return Math.min(p,g)>u||Math.max(p,g)<-u}return!a(i,t,e)&&!a(t,e,i)&&!a(e,i,t)}function Pl(i,{sections:t,step:e}){let n=Math.cos(i.h),s=Math.sin(i.h),r=l=>({x:(l.x-i.x)*n-(l.z-i.z)*s+1.59,z:(l.x-i.x)*s+(l.z-i.z)*n}),a=t.length,o=Math.floor(i.d/e),c=l=>t[(l%a+a)%a];for(let l of[0,1,-1,2,-2]){let h=c(o+l),f=c(o+l+1),u=r(h[0]),p=r(h[1]),g=r(f[0]),_=r(f[1]);for(let m of[-.87,.87])if(Qh(u,_,g,m)||Qh(u,p,_,m))return!1}return!0}var Ll=[1,1.45,1.9];function s1(i,t,e,n,s){let r=(74-t*1.52)/(1+e*2.4);return Math.max(0,Math.min(i+14*s,Math.max(i-28*s,r))-9.81*n*s)}function r1(i,t,e,n,s,r){let a=(i.length+1)*n;if(t>=a||e<a||i.length>=3)return;let o=s-r*(e-a)/(e-t);i.push({end:o,duration:o-(i.at(-1)?.end??0)})}function a1(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new _e,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=o1(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let g=o1(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function o1(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new De(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);o.setComponent(u+f,g,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ht=i=>document.querySelector(i),Hl=ht("#sky"),Ai=ht("aside"),ve=ht("dialog"),Gl=ht("section"),D2=ht("center"),ro=["#ff2537","#ff891d","#ffe125","#00e6af","#2483ff","#ac59ff","#ffffff"],Wl=["F\xE1cil","Intermedio","Profesional"],us=["Costa Solar","Dunas Rojas","Valle Alpino","Sierra Brava","Montmel\xF3",...hs.map(i=>i.name)],fs=["T\xFA","Sol","Max","Ada","Kai","Leo"],xt={color:0,setup:1,level:0,sound:!0,sens:2,cockpit:!0,hills:!0,seasons:{},best:{}};try{Object.assign(xt,JSON.parse(localStorage.apex1||"{}"))}catch{}function ni(){try{localStorage.apex1=JSON.stringify(xt)}catch{ht("footer").textContent="Almacenamiento no disponible"}}var{sin:He,cos:Ge,PI:Ve}=Math,l1=(i,t,e)=>Math.max(t,Math.min(i,e));function io(i,t,e){let n="";for(let s=0;s<10;s++)n+='<path transform="rotate('+(-92+s*21)+')" d="M0 0 Q38 -50 102 2 L66 -8 57 -19 61 -7 33 -10 26 -18 28 -8Z"/>';return'<g fill="#282047" transform="translate('+i+" "+t+") scale("+e+')"><path d="M-11 0 Q18 -112 0 -208 Q35 -110 9 0Z"/><g transform="translate(0 -201)">'+n+"</g></g>"}Hl.innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none">
<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#148cdf"/><stop offset=".43" stop-color="#55d5fa"/><stop offset=".78" stop-color="#ffb799"/><stop offset="1" stop-color="#ff7768"/></linearGradient>
<linearGradient id="b" x2="0" y2="1"><stop stop-color="#636182"/><stop offset="1" stop-color="#1b1b38"/></linearGradient>
<radialGradient id="c"><stop stop-color="#ffed96"/><stop offset="1" stop-color="#ffae72" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#a)" d="M0 0H1440V500H0Z"/><circle fill="url(#c)" cx="546" cy="342" r="248"/><circle fill="#fff5c3" cx="546" cy="342" r="95"/>
<path fill="#fff1df" opacity=".8" d="M0 205L156 179 220 189 370 193 236 207 0 212ZM630 167L806 146 890 151 988 168ZM220 269L342 251 464 265ZM569 312L826 282 930 317Z"/>
<path fill="#99679b" d="M0 419V274L171 323 230 304 378 379 447 358 555 395 762 302 847 336 1100 206 1440 322V435Z"/>
<path fill="#ff9877" d="M230 304L378 379 267 349 285 355ZM762 302L707 363 731 325 555 395Z"/>
<path fill="#53477c" d="M0 425V252L80 294 175 360 258 363 405 425ZM580 424L755 370 848 300 1100 403V429Z"/>
<path fill="#29bed6" d="M0 421H1440V490H0Z"/><path fill="#ffe397" d="M418 423H634L514 430 618 435 408 442 580 434Z"/>
${io(45,458,1.11)+io(186,451,.79)+io(788,453,.98)+io(850,454,.64)}
<path fill="url(#b)" d="M0 462H1440V900H0Z"/>
<path stroke="#262241" stroke-width="12" d="M0 448H1440M0 463H1440"/><path stroke="#fff1dc" stroke-width="5" d="M0 441H1440M0 452H1440"/>
<path fill="#db455a" d="M0 493L1440 461V470L0 518Z"/><path stroke="white" stroke-width="13" stroke-dasharray="75" d="M0 500L1440 463"/>
<path fill="#ffffff38" d="M0 740L970 529 0 765ZM397 900L1440 568 473 900Z"/></svg>`;var Nl=new kr({canvas:ht("#view"),alpha:!0,antialias:!0}),_n=new Vr,xe=new Ce(36,1,.1,600),c1=new Jr(16772566,2.25);c1.position.set(-5,9,4);_n.add(c1,new $r(16775935,9733069,1.7));var ie=1316391,Dl=3158853,Ke=16448255;function Xl(){let i=[];function t(e,n,s,r,a,o=0,c=0,l=0){e.rotateX(l),e.rotateZ(o),e.rotateY(c),e.translate(s,r,a),e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv");let h=[],f=new Bt(n);for(let u=0;u<e.attributes.position.count;u++)h.push(f.r,f.g,f.b);e.setAttribute("color",new Jt(h,3)),i.push(e)}return{add:t,box:(e,n,s,r,a,o,c,...l)=>t(new Ze(r,a,o),c,e,n,s,...l),finish:()=>new fe(a1(i),new qr({vertexColors:!0,flatShading:!0,roughness:.65}))}}function Fl(i,t=!0,e=!1){let{add:n,box:s,finish:r}=Xl();function a(l,h){let f=[],u=l.map(([g,_,m,d])=>[[-m,0],[m,0],[m,d*.64],[m*.67,d],[-m*.67,d],[-m,d*.64]].map(([w,S])=>[g,_+S,w]));for(let g=1;g<u.length;g++)for(let _=0;_<6;_++){let m=u[g-1],d=u[g],w=(_+1)%6;f.push(...m[_],...d[_],...d[w],...m[_],...d[w],...m[w])}for(let g of[u[0].slice().reverse(),u.at(-1)])for(let _=1;_<5;_++)f.push(...g[0],...g[_+1],...g[_]);let p=new _e;p.setAttribute("position",new Jt(f,3)),p.computeVertexNormals(),n(p,h,0,0,0)}if(s(.55,.14,0,2.9,.09,1.74,ie),a([[-2.65,.18,.12,.12],[-1.42,.34,.21,.23],[-.65,.18,.31,.52],[.45,.16,.39,.55],[2.12,.18,.22,.24]],i),e){let l=[];for(let f=0;f<=24;f++){let u=f*Ve/24;l.push(new P(.26-.83*He(u),.78+.22*He(u),.425*Ge(u)))}let h=new is(l);n(new Ds(h,28,.044,8,!1),1120298,0,0,0),n(new Ds(h,28,.011,5,!1),i,0,.039,0),s(-.56,.84,0,.063,.33,.041,ie,-.17),s(-.09,.701,0,.95,.05,.6,ie),s(-1.28,.65,0,.014,.3,.014,ie);for(let f of[-1,1])s(.13,.655,.36*f,1.32,.19,.175,i),s(.13,.735,.285*f,1.2,.09,.062,Dl),s(-.356,.722,.52*f,.106,.102,.268,ie),s(-.299,.72,.52*f,.009,.071,.23,9623287),s(-.293,.705,.52*f,.012,.036,.23,4280680),s(-.35,.777,.52*f,.134,.021,.27,i),s(-.93,.63,.17*f,.49,.018,.033,Ke,.16)}else a([[.32,.56,.27,.54],[.68,.46,.32,.61],[1.94,.34,.18,.12]],i),s(.31,.951,0,.08,.2,.29,ie),s(.02,.71,0,.7,.07,.53,ie),n(new vi(.215,12,8),16764696,.075,.795,0),n(new vi(.222,12,8,0,Ve*2,1.08,.72),ie,.075,.795,0),s(-.38,.783,0,.07,.24,.055,ie,-.23),n(new Xr(.36,.036,6,16),ie,-.016,.9,0,0,0,Ve/2);s(-2.39,.104,0,.59,.075,2.03,ie),s(-2.25,.182,0,.29,.06,2,i,.21),s(2.22,.93,0,.4,.13,1.85,ie,.19),s(2.24,1.057,0,.36,.065,1.86,i,.14),s(2.19,.67,0,.1,.57,.13,ie),s(2.29,.34,0,.09,.13,.17,16722234);for(let l of[-1,1]){s(-2.38,.195,l,.65,.27,.055,i),s(2.21,.91,.92*l,.52,.45,.06,i),s(-2.44,.247,.59*l,.22,.04,.79,Ke,.21),s(-2.15,.269,.61*l,.22,.06,.75,ie,.34),s(.42,.397,.55*l,1.69,.41,.54,i),s(-.437,.42,.55*l,.03,.24,.42,ie),s(.47,.35,.825*l,1.58,.11,.015,Ke,.075),s(-.41,.7,.505*l,.2,.093,.19,i),s(-.41,.663,.38*l,.045,.04,.26,ie),s(-1.61,.451,.183*l,1.53,.042,.024,Ke,.155,-l*.057);for(let h of[-1.59,1.61]){let u=function(p,g,_,m){n(new Jn(p,p,g,t?24:12),m,h,.39,_*l,0,0,Ve/2)},f=h<0?.39:.49;for(let p of[-1,1])s(h+p*.23,.34,.54*l,.065,.069,.89,ie,0,p*l*.59);if(u(.39,f,.87,1447460),u(.323,f+.008,.87,16762666),u(.301,f+.013,.87,ie),u(.228,f+.018,.87,Dl),u(.197,f+.022,.87,592661),t)for(let p=0;p<6;p++)s(h,.39,(.884+f/2)*l,.395,.026,.014,Dl,p*Ve/6);u(.073,f+.065,.87,10923450)}}let o=r(),c=new fe(new Wr(1,24),new an({color:1052450,transparent:!0,opacity:.66}));return c.scale.set(3.12,1.28,1),c.rotation.x=-Ve/2,c.position.y=.036,o.add(c),o}function U2(){let{box:i,add:t,finish:e}=Xl();i(0,0,0,.062,.17,.35,1053476),i(.033,.014,0,.012,.099,.156,3754342),i(.041,.014,0,.008,.084,.144,529190);for(let r=-6;r<=6;r++)i(.036,.077,r*.02,.009,.012,.012,r<0?65433:r<4?16730411:5685247);for(let r of[-1,1]){i(.047,.021,r*.05,.01,.006,.029,63231),i(.047,-.006,r*.05,.01,.005,.033,16765227),i(0,0,r*.175,.079,.193,.05,ie);for(let o=0;o<3;o++)t(new Jn(.013,.013,.012,8),[16724273,55290,16770867][o],.039,.042-o*.044,r*.119,Ve/2);i(.092,-.102,r*.191,.27,.078,.09,ie,-.61),i(.061,-.075,r*.19,.053,.085,.098,15790329,-.61);let a=new vi(1,10,7).scale(.06,.085,.052);t(a,15199231,.034,-.012,r*.184),i(.086,-.015,r*.185,.018,.072,.062,2700618),i(.098,-.01,r*.185,.01,.012,.054,16337458),t(new vi(1,8,6).scale(.031,.047,.021),Ke,.065,.028,r*.155,.36)}let n=e(),s=new an({color:16777215});for(let[r,a]of[[1,0],[.5,-1],[-.5,-1],[-1,0],[-.5,1],[.5,1],[0,0]]){let o=new fe(new Ze(.004,a?.004:.021,a?.022:.004),s);o.position.set(.049,.014+r*.027,a*.012),n.add(o)}return n.position.set(-.238,.803,0),n}var N2=new P,Qe,oo;function h1(){We.visible=!xt.cockpit,Qe.visible=xt.cockpit,xe.fov=xt.cockpit?62:65,xe.updateProjectionMatrix()}var We,Ol=.66,Fe=!1,un=!1;function $s(){if(!Fe){let i=innerWidth<=innerHeight;xe.fov=32,xe.setViewOffset(innerWidth,innerHeight,i?0:innerWidth*.176,innerHeight*(i?.207:-.105),innerWidth,innerHeight);let t=Math.max(7.5,(i?11:17.5)/xe.aspect);xe.position.set(-He(Ol)*t,.31*t,Ge(Ol)*t),xe.lookAt(0,.45,0)}Nl.render(_n,xe)}function ql(){Nl.setPixelRatio(Math.min(1,Math.sqrt(105e4/(innerWidth*innerHeight)))),Nl.setSize(innerWidth,innerHeight),xe.aspect=innerWidth/innerHeight,xe.updateProjectionMatrix(),$s()}window.onresize=ql;var Gs;ht("#view").onpointerdown=i=>{Gs=i.clientX,ht("#view").setPointerCapture(i.pointerId)};ht("#view").onpointermove=i=>{Gs!=null&&!Fe&&(Ol+=(i.clientX-Gs)*.009,Gs=i.clientX,$s())};window.addEventListener("pointerup",()=>Gs=null);function so(i){i.traverse(t=>{t.geometry?.dispose(),t.material?.map?.dispose(),t.material?.dispose()}),_n.remove(i)}function u1(){We&&so(We),We=Fl(ro[xt.color]),_n.add(We),$s()}var Bl=(i,t)=>"<div class=row>"+t.map((e,n)=>`<button data-${i}="${n}" class="${xt[i]===n?"on":""}">${e}</button>`).join("")+"</div>",Te=(i,t,e="go")=>`<button id="${i}" class="${e}">${t}</button>`;function co(){Ai.innerHTML=`<h1>Tu monoplaza</h1><label>Color</label><div class="row colors">${ro.map((i,t)=>`<button aria-label="${["Rojo","Naranja","Amarillo","Verde","Azul","Violeta","Blanco"][t]}" style="background:${i}" data-color="${t}" class="${xt.color===t?"on":""}">${xt.color===t?"\u2714":""}</button>`).join("")}</div>
<label>Configuraci\xF3n</label>${Bl("setup",["Agarre","Equilibrado","Velocidad"])}
<label>Dificultad</label>${Bl("level",Wl)}${Te("next","Continuar")}`,ht("#next").onclick=ho}Ai.onclick=i=>{for(let t of["setup","color","level"])i.target.dataset[t]!=null&&(xt[t]=+i.target.dataset[t],ni(),co(),t==="color"&&u1())};var Xs,ge,Nn=0,ao;function F2(i){let t=ti[i],e=t.map(l=>l[0]),n=t.map(l=>l[1]),s=Math.min(...e),r=Math.min(...n),a=Math.max(...e)-s,o=Math.max(...n)-r,c=Math.max(a,o)*.08;return`<svg viewBox="${s-c} ${r-c} ${a+2*c} ${o+2*c}"><polygon points="${t.join(" ")}" fill="none" stroke="#ffdf32" stroke-linejoin="round" stroke-width="${c*.65}"/></svg>`}function lo(){Xs=!1;let i=9,t=Nn===8?[3,0,1,2]:Array.from({length:5},(e,n)=>4+Nn*5+n);Ai.innerHTML='<h1>Circuitos</h1><div class="row pagination"><button id="prev">\u276E</button><span>'+(Nn===8?"Originales":"F1 \xB7 "+(1+5*Nn)+"\u2013"+(5+5*Nn)+" de 40")+'</span><button id="more">\u276F</button></div>'+t.map(e=>`<button id="t${e}" class="track">${F2(e)}<span>${us[e]}${zs(e)?" <em>\u26F0</em>":""}</span><small>${qs(xt.best[f1(e)])}</small></button>`).join("")+Te("back","\u2039 Volver","wide"),t.forEach(e=>ht("#t"+e).onclick=()=>Yl(e)),ht("#prev").onclick=()=>{Nn=(Nn+i-1)%i,lo()},ht("#more").onclick=()=>{Nn=(Nn+1)%i,lo()},ht("#back").onclick=ho}function ho(){let i=xt.seasons[xt.level];Ai.innerHTML=`<h1>Modo de juego</h1><label>${Wl[xt.level]} \xB7 3 vueltas</label>${Te("quick","Carrera r\xE1pida")}${Te("season",i?"Continuar temporada":"Temporada","wide")}<p>${i?"GP "+(i.round+1)+"/5 \xB7 "+i.points[0]+" puntos":"5 grandes premios por temporada"}</p>${Te("back","\u2039 Garaje","wide")}`,ht("#back").onclick=co,ht("#quick").onclick=lo,ht("#season").onclick=()=>{Xs=!0,xt.series??={},ao=i?i.calendar??[0,1,2,3,4]:Array.from({length:5},(t,e)=>4+5*(xt.series[xt.level]||0)+e),Yl(ao[i?.round||0])}}function qs(i){if(i==null)return"--:--";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")}function f1(i){return xt.level+"-"+i+(zs(i)&&xt.hills?"-hills":"")}function Ws(){return zs(ge)&&xt.hills}function ps(i,t=4){return(ue(i+t).y-ue(i-t).y)/(t*2)}function Yl(i){if(ge=i,Ai.innerHTML=`<h1>${us[i]}</h1><label>${Xs?"GP "+(ao.indexOf(i)+1)+"/5":"Carrera r\xE1pida"} \xB7 ${Wl[xt.level]}</label><p>${i===8?"7.004 m \xB7 Eau Rouge, Raidillon y Kemmel. ":i===6?"3.337 m \xB7 Casino, t\xFAnel y puerto. ":i===4?"4.657 m \xB7 14 curvas. ":i===3?"Dos horquillas, chicanes y una recta larga. ":""}Gira la tablet como un volante. Frena antes de la curva y endereza al salir.</p><p>Mant\xE9n pulsado el rayo para usar el KERS. Frena para recargarlo.</p>${Te("start","A pista")}${Te("back","\u2039 Volver","wide")}`,ht("#back").onclick=Xs?ho:lo,zs(i)){ht("#start").insertAdjacentHTML("beforebegin",'<div class="row"><button id="hills">Con desnivel</button><button id="flat">Plano</button></div>');for(let t of["hills","flat"]){let e=t==="hills",n=ht("#"+t);n.classList.toggle("on",xt.hills===e),n.onclick=()=>{xt.hills=e,ni(),Yl(i)}}}ht("#start").onclick=V2}function d1(){ht("#sound").innerHTML=`<svg width="25" height="25" viewBox="0 0 24 24" fill="white"><path d="M2 9H6L12 4V20L6 15H2Z"/><path fill="none" stroke="white" stroke-width="2" d="${xt.sound?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M15 16L22 9"}"/></svg>`}ht("#sound").onclick=()=>{xt.sound=!xt.sound,ni(),d1()};var O2=["Suave","Normal","Directo"];xt.directDefault||(xt.sens=2,xt.directDefault=!0,ni());document.querySelectorAll(".reload").forEach(i=>i.onclick=()=>location.reload());ht("#settings").onclick=()=>{ve.innerHTML="<h2>Ajustes</h2><label>Sensibilidad de giro</label>"+Bl("sens",O2)+"<p>Suave 42\xB0 \xB7 Normal 30\xB0 \xB7 Directo 21\xB0</p><p>"+k2()+"</p>"+Te("ok","Listo"),ve.querySelectorAll("[data-sens]").forEach(i=>i.onclick=()=>{xt.sens=+i.dataset.sens,ni(),ve.close(),ht("#settings").click()}),ht("#ok").onclick=()=>ve.close(),ve.showModal()};d1();ql();u1();co();var Vs,Ti=[],Ee,Je,nt,hn,Hs,Ys,Ne={},Ci=0,Zs=null,ms=!1,ks,bi,ds;function ue(i){let t=(i/Ee%1+1)%1*2048,e=Math.floor(t),n=Je[e],s=Je[e+1],r=t-e;return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r,y:n.y+(s.y-n.y)*r,h:n.h+Zl(s.h-n.h)*r}}function Zl(i){return Math.atan2(He(i),Ge(i))}function Ue(i,t,e=0){return new P(i.x-He(i.h)*t,e+i.y,i.z-Ge(i.h)*t)}var $l,Jl,zl;function B2(){let i=ht("#map"),t=Je.filter((f,u)=>u%4===0),e=t.map(f=>f.x),n=t.map(f=>f.z),s=Math.min(...e),r=Math.min(...n),a=Math.max(...e)-s,o=Math.max(...n)-r,c=Math.max(a/180,o/105),l=c*9;i.setAttribute("viewBox",[s-l,r-l,a+2*l,o+2*l].join(" "));let h=t.map(f=>f.x+","+f.z).join(" ");i.innerHTML=[["#10152b",6],["white",2.5]].map(([f,u])=>`<polyline points="${h}" fill="none" stroke="${f}" stroke-width="${u*c}" stroke-linejoin="round"/>`).join("")+fs.map((f,u)=>`<circle stroke="#10152b" stroke-width="${c*1.6}" fill="${u===fs.length-1?"#ffdf32":"#ff655f"}" r="${c*(u===fs.length-1?6:3.6)}"/>`).join(""),zl=Array.from(i.querySelectorAll("circle")).reverse()}function z2(){let i=ge===8,t=ge===6,e=ge>=3?2:ge,n=new is(ti[ge].map(([l,h])=>new P(l,0,h)),!0);n.arcLengthDivisions=3e3,Ee=n.getLength(),Je=n.getSpacedPoints(2048).map((l,h)=>{let f=n.getTangentAt(h/2048);return l.h=Math.atan2(f.z,-f.x),l}),Ws()&&Je.forEach((l,h)=>l.y=Zh(ge,h/2048)),B2(),us[ge]==="Suzuka"&&Je.forEach((l,h)=>{h>1350&&(l.y+=4.5*(1+Ge(Ve*Math.min(1,Math.hypot(l.x-610,l.z+633)/150))))});let{add:s,box:r,finish:a}=Xl(),o=Math.ceil(Ee/5),c=i?5804869:t?11577755:[3650960,15898709,6863698][e];if($l=i1(ue,Ee,o),t)Hh({box:r,add:s,at:ue,point:Ue,path:Je,length:Ee});else if(Ws()){let{ys:l,step:h,left:f,top:u,cols:p,rows:g}=$h(Je),_=new Dn(p*h,g*h,p,g);_.rotateX(-Ve/2).translate(f+p*h/2,0,u+g*h/2);let m=_.attributes.position;for(let d=0;d<l.length;d++)m.setY(d,l[d]);_.computeVertexNormals(),s(_,c,0,0,0)}else s(new Dn(8e3,8e3,64,64),c,0,-.08,0,0,0,-Ve/2);if(i&&Bh({at:ue,point:Ue,path:Je,box:r,add:s,gradeAt:ps}),ge===4){r(-60,0,-22,380,.03,18,5593195),r(-60,5,-36,360,10,14,13883884);for(let l=0;l<36;l++){let h=115-l*10;r(h,2,-28.9,8,4,.2,2567234),r(h,7,-28.9,9.7,3,.2,2115691),r(h,5,-28,10,1,2,15940917),r(h,9,38,.7,18,.7,4412534)}for(let l=0;l<12;l++)r(-60,1+l*.97,17+l*1.9,360,1.1,2,[15020611,15838754,2442649][Math.floor(l/4)]);r(-60,18,28,370,.6,28,Ke),r(-60,17.4,14,370,1,.5,14889272)}for(let l=0;l<o;l++){let u=function(_,m,d,w=0,S=0,y=0){let L=new _e().setFromPoints([Ue(h,_,-S),Ue(f,m,-y),Ue(f,_,-S),Ue(h,_,-S),Ue(h,m,-y),Ue(f,m,-y)]);L.computeVertexNormals(),s(L,d,0,w,0)},h=ue(Ee*l/o),f=ue(Ee*(l+1)/o);if(Ws()||t){let _=i&&(l*Ee/o>850&&l*Ee/o<1210||l*Ee/o>6450)?2454881:c;u(-15,-9.45,_),u(9.45,15,_),t?(u(-15,-15,9010546,0,58,0),u(15,15,9010546,0,0,58)):us[ge]==="Suzuka"&&l/o>.66&&Math.hypot(h.x-610,h.z+633)<85?(u(15,-15,3487818,-.55),u(-15,-15,3487818,0,.55,0),u(15,15,3487818,0,0,.55)):(u(-25,-15,c,0,12,0),u(15,25,c,0,0,12))}let p=t&&l*Ee/o>1540&&l*Ee/o<1900?2434873:4277336,g=!i&&l%3===0?11250619:p;u(-3.93,3.93,p);for(let _ of[-1,1]){let m=function(T,C,b){_<0?u(-C,-T,b):u(T,C,b)};m(3.93,4.07,g),m(4.07,8.34,p),m(8.34,8.52,Ke),m(8.52,no,l%2?i?16763928:Ke:16004164);let d=Ue(h,_*13);if(ge>=5&&Je.some(T=>(T.x-d.x)**2+(T.z-d.z)**2<121&&Math.abs(T.y-d.y)<4))continue;let w=Ue(f,_*13),S=w.x-d.x,y=w.z-d.z,L=w.y-d.y;if(r((d.x+w.x)/2,(d.y+w.y)/2+.39,(d.z+w.z)/2,Math.hypot(S,L,y)+.12,1.08,.45,i?l%10<5?14953776:16763670:l%6<3?Ke:t?14229562:2503767,Math.atan2(L,Math.hypot(S,y)),Math.atan2(-y,S)),t){l%2===0&&r(d.x,d.y+2.35,d.z,.15,3,.15,3950166);for(let T of[1.35,3.8])r((d.x+w.x)/2,(d.y+w.y)/2+T,(d.z+w.z)/2,Math.hypot(S,L,y)+.12,.08,.08,5594992,Math.atan2(L,Math.hypot(S,y)),Math.atan2(-y,S));continue}if(us[ge]==="Suzuka"&&l/o>.66&&Math.hypot(h.x-610,h.z+633)<150)continue;let A=Zl(ue(Ee*l/o+18).h-h.h);if(l%2===0&&A*_>.21){r(d.x,d.y+1.85,d.z,.18,2,2.7,ie,0,h.h);for(let T of[-1,1])r(d.x+.14*Ge(h.h),d.y+1.85+T*.39,d.z-.14*He(h.h),.12,.32,1.45,16767764,0,h.h,T*_*.68)}else l%15===0&&(r(d.x,d.y+2.4,d.z,.14,4.8,.14,ie),r(d.x,d.y+3.8,d.z,.28,2.4,1.15,l%2?16722005:16768039,0,h.h),r(d.x,d.y+4,d.z,.31,.48,1.17,Ke,0,h.h));if(!i&&l%7===0&&!(ge===4&&h.x<140&&h.x>-260&&Math.abs(h.z)<1)){if(d=Ue(h,_*(19+8*He(l))),Je.some(C=>(C.x-d.x)**2+(C.z-d.z)**2<225))continue;let T=5+3*Ge(l);if(r(d.x,d.y+T/2,d.z,.52,T,.52,7684149),ge===0)for(let C=0;C<6;C++)s(new $e(1,5,4),C%2?33633:44146,d.x+1.9*Ge(C*Ve/3),d.y+T,d.z-1.9*He(C*Ve/3),-1.75,C*Ve/3);else s(new $e(2.6,T+3,6),ge===1?13129008:25158,d.x,d.y+T*.84,d.z)}}if(!i&&!t&&l%16===0){let _=Ue(h,-70),m=25+24*He(l);if(Je.some(d=>Math.hypot(d.x-_.x,d.z-_.z)<48))continue;s(new $e(31,m+20,7),[6579105,12011314,5470112][e],_.x,_.y+m/2,_.z)}}for(let l=0;l<24;l++)for(let h=0;h<2;h++)r(h*.75,ue(-h*.75).y+.025,l*.75-8.625,.75,.02,.75,(l+h)%2?Ke:ie,-Math.atan(ps(0)));for(let l of[-1,1])r(0,4,11*l,1,8,1,ie);r(0,8,0,1,2.4,23,ie);for(let l=-9;l<=9;l++)r(0,8,l,1.04,1,1,l%2?Ke:16759332);Vs=a(),i&&zh(Vs,ue),t&&Gh(Vs,ue),_n.add(Vs),_n.fog=i?new Ls(11392238,105,535):new Ls([16764609,16767892,12381439][e],55,265),document.body.style.background="linear-gradient("+["#218ff5,#83e6ff 20%,#ffcec1","#ff8542,#ffbe55 20%,#ffdb94","#288af0,#7fceff 20%,#bcecff"][e]+" 36%)"}var p1=0,kl=!1,Kl=!1;function k2(){return window.isSecureContext?kl?"Sensor \xB7 Permiso denegado":window.DeviceMotionEvent?ms&&Fe?"Sensor activo \xB7 "+Math.round(Ci*100)+" %":Kl?"Levanta la tablet como un volante":Fe?"Sin lecturas \xB7 Revisa permisos":"Conexi\xF3n segura \xB7 Prueba el sensor en pista":"Sensor no disponible":""}function m1(i){if(!Fe||un)return;let t=jh(i.accelerationIncludingGravity,screen.orientation?.angle??window.orientation??0,Zs,xt.sens,xt.reverse);Kl=!t&&Number.isFinite(i.accelerationIncludingGravity?.x),t&&(Zs=t.center,Ci=t.value,p1=performance.now(),ms||(ms=!0))}window.addEventListener("devicemotion",m1);async function V2(){ht("#start").disabled=!0;try{ks??=new AudioContext,ks.resume(),bi||(bi=ks.createOscillator(),ds=ks.createGain(),ds.gain.value=0,bi.type="triangle",bi.connect(ds).connect(ks.destination),bi.start())}catch{}try{window.DeviceMotionEvent?.requestPermission&&(kl=await DeviceMotionEvent.requestPermission()!=="granted")}catch{kl=!0}Kl=!1,Fe=!0,un=!1,Ne={},Zs=null,ms=!1,Ci=0;for(let i of[Ai,Hl,ht("header"),ht("footer")])i.hidden=!0;Gl.hidden=!1,xe.clearViewOffset(),xe.fov=65,xe.updateProjectionMatrix(),z2(),Qe=Fl(ro[xt.color],!0,!0),oo=U2(),Qe.add(oo),_n.add(Qe),h1(),Ti=fs.slice(1).map((i,t)=>{let e=Fl(ro[(xt.color+t+1)%7],!1);return _n.add(e),{id:t+1,m:e}}),g1()}function g1(){cancelAnimationFrame(Jl),Ne={},Zs=null,Ci=0,un=!1,nt={d:-26,k:100,m:We,id:0,laps:[]},x1(2.6),Ti.forEach((i,t)=>Object.assign(i,{d:-5-t*4,l:t%2?2.6:-2.6,speed:0,finish:null})),ht("#recover").hidden=!0,ht("#split").textContent="",hn=0,Hs=3,Ys=performance.now(),Ql(Ys)}var _1={ArrowUp:"gas",ArrowDown:"brake",ArrowLeft:"left",ArrowRight:"right",Space:"boost"};window.onkeydown=i=>{Fe&&(Ne[_1[i.code]]=!0,i.code==="Escape"&&!un&&Js())};window.onkeyup=i=>Ne[_1[i.code]]=!1;for(let i of["gas","brake","boost"]){let t=ht("#"+i);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),Ne[i]=!0},t.onlostpointercapture=()=>Ne[i]=!1}function x1(i){let t=ue(nt.d),e=Ue(t,i);Object.assign(nt,{x:e.x,z:e.z,h:t.h,l:i,wheel:0,speed:0,blocked:!1})}function v1(){!Fe||un||ht("#recover").hidden||(x1(0),ht("#recover").hidden=!0)}Gl.addEventListener("pointerdown",v1,!0);ht("#recover").onclick=v1;function H2(i){hn+=i;let t=Ne.left?-1:Ne.right?1:Ci,e=Ne.boost&&nt.k>0&&!Ne.brake&&nt.speed>=0;nt.k=l1(nt.k+i*(e?-27:Ne.brake&&nt.speed>0?13:1.6),0,100);let n=78+xt.setup*5+(e?22:0);if(nt.speed=n1(nt.speed,{gas:Ne.gas,brake:Ne.brake,boost:e},Pl(nt,$l),n,i),Ws()&&nt.speed!==0){let h=9.81*ps(nt.d)*Ge(nt.h-ue(nt.d).h);nt.speed=Math.sign(nt.speed)*Math.max(0,Math.abs(nt.speed)-Math.sign(nt.speed)*h*i)}nt.profile=xt.sens;let{x:s,z:r,h:a,l:o,d:c}=nt;t1(nt,t,xt.setup,i);let l=e1(nt,ue);Math.abs(nt.l)>11.5-1.6*Math.abs(He(nt.h-l.h))?Object.assign(nt,{x:s,z:r,h:a,l:o,d:c,speed:0,blocked:!0}):nt.speed!==0&&(nt.blocked=!1),r1(nt.laps,c,nt.d,Ee,hn,i);for(let h of Ti){let f=0;for(let p=0;p<95;p+=18)f=Math.max(f,Math.abs(Zl(ue(h.d+p+21).h-ue(h.d+p).h))*(1-p/150));let u=i*Ll[xt.level];h.speed=s1(h.speed,h.id,f,Ws()?ps(h.d):0,u),h.d+=u*h.speed,h.l+=(3.6*He(hn*Ll[xt.level]*.45+h.id*4)-h.l)*u*.6,Math.abs(h.d-nt.d)<4.85&&Math.abs(h.l-nt.l)<2.13&&(h.l=l1(nt.l+(nt.l>h.l?-2.3:2.3),-8,8),nt.speed*=.85),h.d>=3*Ee&&!h.finish&&(h.finish=hn)}}function Ql(i){if(un||!Fe)return;ms&&i-p1>650&&(ms=!1,Ci=0);let t=Math.min(.15,(i-Ys)/1e3);if(Ys=i,Hs>0)Hs-=t;else for(;t>0;)H2(Math.min(t,.016)),t-=.016;for(let n of[nt,...Ti]){let s=ue(n.d);n.m.rotation.z=-Math.atan(ps(n.d)*(n===nt?Ge(nt.h-s.h):1)),zl[n.id].setAttribute("cx",s.x),zl[n.id].setAttribute("cy",s.z),n===nt?(We.position.set(nt.x,s.y,nt.z),We.rotation.y=nt.h):(n.m.position.copy(Ue(s,n.l)),n.m.rotation.y=s.h)}if(xt.cockpit){Qe.position.copy(We.position),Qe.rotation.y=nt.h,oo.rotation.x=-nt.wheel*1.05;let n=Math.min(8,1+Math.floor(Math.abs(nt.speed)/11)),s=[0,6,91,79,102,109,125,7,127][n];oo.children.forEach((o,c)=>o.visible=!!(s&1<<c));let r=ps(nt.d,8)*Ge(nt.h-ue(nt.d).h);Qe.rotation.z=-Math.atan(r),xe.position.set(.74,1.47,0).applyQuaternion(Qe.quaternion).add(Qe.position);let a=N2.set(-9.26,-.55,0).applyQuaternion(Qe.quaternion).add(Qe.position);xe.lookAt(a)}else xe.position.set(nt.x+9*Ge(nt.h),4.2+ue(nt.d-9).y,nt.z-9*He(nt.h)),xe.lookAt(nt.x-10*Ge(nt.h),.53+ue(nt.d+10).y,nt.z+10*He(nt.h));ht("#recover").hidden=!Pl(nt,$l),ht("#lap").textContent=Math.min(3,nt.laps.length+1)+"/3";let e=nt.laps.at(-1);ht("#timer").textContent=qs(hn-(e?.end??0)),ht("#split").hidden=!e||hn-e.end>6,e&&(ht("#split").textContent="V"+nt.laps.length+" \xB7 "+qs(e.duration)),ht("#rank").textContent=1+Ti.filter(n=>n.d>nt.d).length+"\xBA",ht("#speed").textContent=(nt.speed<0?"R ":"")+Math.round(Math.abs(nt.speed)*3.6),D2.textContent=Hs>0?Math.ceil(Hs):hn<.8?"\xA1YA!":"",ht("#boost").style.setProperty("--k",nt.k+"%"),bi&&(bi.frequency.value=64+Math.abs(nt.speed)%23*5+Math.abs(nt.speed)*1.7,ds.gain.value=xt.sound?.055:0),$s(),nt.d>=Ee*3?G2():Jl=requestAnimationFrame(Ql)}function y1(){un=!0,Ne={},ds&&(ds.gain.value=0)}function Js(){y1(),ve.innerHTML="<h2>Pausa</h2><p>Centra la tablet para recalibrar.</p>"+Te("resume","Reanudar")+Te("restart","Reiniciar carrera","wide")+Te("pauseFull","Pantalla completa","wide")+Te("camera",xt.cockpit?"Ver desde atr\xE1s":"Ver desde el cockpit","wide")+Te("reverse",xt.reverse?"Giro invertido":"Giro normal","wide")+Te("exit","Salir al garaje","wide"),ht("#pauseFull").onclick=()=>Ei(!0),gs(),ht("#restart").onclick=()=>{ve.close(),Ei(),g1()},ht("#resume").onclick=()=>{ve.close(),Ei(),Zs=null,Ci=0,un=!1,Ys=performance.now(),Jl=requestAnimationFrame(Ql)},ht("#camera").onclick=()=>{xt.cockpit=!xt.cockpit,ni(),h1(),ht("#resume").click()},ht("#reverse").onclick=()=>{xt.reverse=!xt.reverse,ni(),ht("#reverse").textContent=xt.reverse?"Giro invertido":"Giro normal"},ht("#exit").onclick=M1,ve.showModal()}ht("#pause").onclick=Js;ve.oncancel=i=>{Fe&&i.preventDefault()};document.onvisibilitychange=()=>{document.hidden&&Fe&&!un&&Js(),document.hidden||gs()};function G2(){y1(),hn=nt.laps.at(-1).end;let i=[nt,...Ti].sort((r,a)=>a.d-r.d),t=i.indexOf(nt)+1,e=f1(ge);xt.best[e]=Math.min(xt.best[e]||1/0,hn);let n=t+"\xBA puesto",s=us[ge]+" \xB7 "+qs(hn)+'<div class="splits">'+nt.laps.map((r,a)=>"<span>V"+(a+1)+" <em>"+qs(r.duration)+"</em></span>").join("")+"</div>";if(Xs){let r=xt.seasons[xt.level]??={round:0,calendar:ao,points:fs.map(()=>0)};i.forEach((o,c)=>r.points[o.id]+=[25,18,15,12,10,8][c]),r.round++;let a=fs.map((o,c)=>({name:o,p:r.points[c]})).sort((o,c)=>c.p-o.p);s+="<label>Temporada \xB7 "+r.round+"/5</label>"+a.map(o=>"<div class=row><span>"+o.name+"</span><em>"+o.p+" pts</em></div>").join(""),r.round===5&&(xt.series[xt.level]=((xt.series[xt.level]||0)+1)%8,n=a.findIndex(o=>o.name==="T\xFA")+1+"\xBA en temporada",s=t+"\xBA \xB7 "+s,delete xt.seasons[xt.level])}ni(),ve.innerHTML="<h2>"+n+"</h2>"+s+Te("exit","Continuar"),ht("#exit").onclick=()=>{M1(),ho()},ve.showModal()}function M1(){ve.close(),Fe=!1,window.addEventListener("devicemotion",m1),so(Qe),We.visible=!0,We.rotation.z=0,so(Vs),Ti.forEach(i=>so(i.m)),We.position.set(0,0,0),We.rotation.y=0,_n.fog=_n.background=null,Gl.hidden=!0;for(let i of[Ai,Hl,ht("header"),ht("footer")])i.hidden=!1;co(),$s()}var Ul=document.documentElement,ei=ht("#fullscreen"),jl=ht("#restoreFull");jl.innerHTML=ei.innerHTML;jl.onclick=()=>Ei(!0);window.addEventListener("pageshow",gs);window.addEventListener("focus",gs);var wi=()=>document.fullscreenElement||document.webkitFullscreenElement,Vl=navigator.standalone||matchMedia("(display-mode: standalone)").matches;async function S1(){try{await screen.orientation?.lock?.("landscape")}catch{}}ht("#rotate").onclick=()=>wi()||Vl?S1():Ei();matchMedia("(orientation: portrait)").addEventListener("change",i=>{i.matches&&Fe&&!un&&Js()});function gs(){(wi()||Vl)&&S1();let i=!!wi()||matchMedia("(display-mode: fullscreen)").matches;jl.hidden=i,ht("#pauseFull")&&(ht("#pauseFull").hidden=i),ei.hidden=!!Vl,ei.title=wi()?"Salir de pantalla completa":"Pantalla completa",ei.setAttribute("aria-label",ei.title),ei.setAttribute("aria-pressed",String(!!wi())),requestAnimationFrame(ql)}async function Ei(i=!1){if(!(wi()||matchMedia("(display-mode: fullscreen)").matches))try{await(Ul.requestFullscreen||Ul.webkitRequestFullscreen).call(Ul,{navigationUI:"hide"})}catch{if(i){if(ve.open&&ht("#pauseFull")){ht("#pauseFull").textContent="El navegador no lo permite";return}if(Fe&&!un){Js(),ht("#pauseFull").textContent="El navegador no lo permite";return}ve.innerHTML="<h2>Pantalla completa</h2><p>El navegador no ha permitido la pantalla completa. Prueba a a\xF1adir el juego a la pantalla de inicio y abrirlo desde su icono.</p>"+Te("closeFull","Volver"),ht("#closeFull").onclick=()=>ve.close(),ve.showModal()}}}document.addEventListener("click",i=>{ei.contains(i.target)||Ei()},{capture:!0,once:!0});ei.onclick=()=>{wi()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):Ei(!0)};for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,gs);gs();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
