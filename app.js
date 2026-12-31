(()=>{function Dc(i,t){i.finish=null,i.laps=[],i.splits=new Float32Array(Math.ceil(t/5)+1),i.nextSplit=0}function Lo(i,t,e,n){if(!(i.d<=t))for(;i.nextSplit<i.splits.length&&i.nextSplit*5<=i.d;){let s=i.nextSplit*5;i.splits[i.nextSplit++]=e-n*(i.d-s)/(i.d-t)}}function Uc(i,t,e){if(t.finish&&i.finish)return t.finish-i.finish;if(t.d<0||t.d>i.d)return null;let n=Math.floor(t.d/5);if(n>=i.nextSplit)return null;let s=n+1<i.nextSplit,r=s?5:i.d-n*5,o=s?i.splits[n+1]:e,a=r>0?(t.d-n*5)/r:0;return Math.max(0,e-(i.splits[n]*(1-a)+o*a))}function Nc(i){if(i==null)return"\u2014";let t=Math.round(i*10),e=Math.floor(t/600),n=(t%600/10).toFixed(1);return e?"+"+e+":"+n.padStart(4,"0"):"+"+n+" s"}var vu={"Aston Martin":"#009879","Red Bull":"#2341ab",Ferrari:"#ff2438",Mercedes:"#00e2cd",Williams:"#298cff",McLaren:"#ff8100",Alpine:"#fa82bc",Audi:"#c9cbd4",Haas:"#eceef5","Racing Bulls":"#7688ff",Cadillac:"#555d6b"},Fc=[["ALO","Fernando Alonso","Aston Martin"],["VER","Max Verstappen","Red Bull"],["LEC","Charles Leclerc","Ferrari"],["ANT","Kimi Antonelli","Mercedes"],["SAI","Carlos Sainz","Williams"],["NOR","Lando Norris","McLaren"],["RUS","George Russell","Mercedes"],["PIA","Oscar Piastri","McLaren"],["HAM","Lewis Hamilton","Ferrari"],["GAS","Pierre Gasly","Alpine"],["HAD","Isack Hadjar","Red Bull"],["ALB","Alexander Albon","Williams"],["BEA","Oliver Bearman","Haas"],["HUL","Nico H\xFClkenberg","Audi"],["PER","Sergio P\xE9rez","Cadillac"],["COL","Franco Colapinto","Alpine"],["LAW","Liam Lawson","Racing Bulls"],["STR","Lance Stroll","Aston Martin"],["BOR","Gabriel Bortoleto","Audi"],["BOT","Valtteri Bottas","Cadillac"],["LIN","Arvid Lindblad","Racing Bulls"],["CAM","Rafael C\xE2mara","Haas"]].map(([i,t,e])=>({code:i,name:t,team:e,color:i==="ALO"?"#00a88d":vu[e]}));function Oc(i,t,e){let n=Fc.slice(0,i-1);return i===22&&e&&(n[20]=Fc[21]),[{code:"T\xFA",name:"T\xFA",team:"Apex GP",color:t},...n]}var yu=0,Bc=1,Mu=2;var Gh=1,Su=2,Dn=3,ni=0,ke=1,ze=2,ti=0,rs=1,zc=2,kc=3,Vc=4,bu=5,Mi=100,wu=101,Tu=102,Eu=103,Au=104,Cu=200,Ru=201,Iu=202,Pu=203,da=204,pa=205,Lu=206,Du=207,Uu=208,Nu=209,Fu=210,Ou=211,Bu=212,zu=213,ku=214,ma=0,ga=1,_a=2,cs=3,xa=4,va=5,ya=6,Ma=7,Wh=0,Vu=1,Hu=2,ei=0,Gu=1,Wu=2,Xu=3,qu=4,Yu=5,Zu=6,$u=7;var Xh=300,hs=301,us=302,Sa=303,ba=304,fo=306,wa=1e3,wi=1001,Ta=1002,$e=1003,Ju=1004;var fr=1005;var yn=1006,Do=1007;var Ti=1008;var Bn=1009,qh=1010,Yh=1011,Xs=1012,Bl=1013,Ei=1014,Mn=1015,$s=1016,zl=1017,kl=1018,fs=1020,Zh=35902,$h=1021,Jh=1022,fn=1023,Kh=1024,Qh=1025,os=1026,ds=1027,Vl=1028,Hl=1029,jh=1030,Gl=1031;var Wl=1033,Fr=33776,Or=33777,Br=33778,zr=33779,Ea=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,kr=36492,Ya=36494,Za=36495,t1=36283,$a=36284,Ja=36285,Ka=36286;var Vr=2300,Qa=2301,Uo=2302,Hc=2400,Gc=2401,Wc=2402;var Ku=3200,Qu=3201;var e1=0,ju=1,jn="",Se="srgb",xs="srgb-linear",po="linear",Qt="srgb";var Gi=7680;var Xc=519,tf=512,ef=513,nf=514,n1=515,sf=516,rf=517,of=518,af=519,qc=35044,i1=35048;var Yc="300 es",Nn=2e3,Hr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var No=Math.PI/180,ja=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function lf(i,t){return(i%t+t)%t}function Fo(i,t,e){return(1-e)*i+e*t}function Ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],v=s[4],x=s[7],C=s[2],T=s[5],E=s[8];return r[0]=o*_+a*S+l*C,r[3]=o*m+a*v+l*T,r[6]=o*p+a*x+l*E,r[1]=c*_+u*S+d*C,r[4]=c*m+u*v+d*T,r[7]=c*p+u*x+d*E,r[2]=h*_+f*S+g*C,r[5]=h*m+f*v+g*T,r[8]=h*p+f*x+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new Ut;function s1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=Gr("canvas");return i.style.display="block",i}var Zc={};function ks(i){i in Zc||(Zc[i]=!0,console.warn(i))}function hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function uf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ff(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $c=[.64,.33,.3,.6,.15,.06],Jc=[.2126,.7152,.0722],Kc=[.3127,.329],Qc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[xs]:{primaries:$c,whitePoint:Kc,transfer:po,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:Jc,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:$c,whitePoint:Kc,transfer:Qt,toXYZ:Qc,fromXYZ:jc,luminanceCoefficients:Jc,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});var Wi,tl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Gr("canvas")),Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},df=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pf=0,Ve=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=yn,o=Ti,a=fn,l=Bn,c=i.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Js(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Xh;Ve.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(f+1)/2,C=(p+1)/2,T=(u+h)/4,E=(d+_)/4,R=(g+m)/4;return v>x&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-_)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==h||c!==f||u!==g){let m=1-a,p=l*h+c*f+u*g+d*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,p*S);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let x=a*S;if(l=l*m+h*x,c=c*m+f*x,u=u*m+g*x,d=d*m+_*x,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-a*f,t[e+2]=c*g+u*f+a*h-l*d,t[e+3]=u*g-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zo=new P,th=new si,zn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),pr.subVectors(this.max,Us),Xi.subVectors(t.a,Us),qi.subVectors(t.b,Us),Yi.subVectors(t.c,Us),Yn.subVectors(qi,Xi),Zn.subVectors(Yi,qi),pi.subVectors(Xi,Yi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!ko(e,Xi,qi,Yi,pr)||(e=[1,0,0,0,1,0,0,0,1],!ko(e,Xi,qi,Yi,pr))?!1:(mr.crossVectors(Yn,Zn),e=[mr.x,mr.y,mr.z],ko(e,Xi,qi,Yi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,dr=new zn,Xi=new P,qi=new P,Yi=new P,Yn=new P,Zn=new P,pi=new P,Us=new P,pr=new P,mr=new P,mi=new P;function ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),u=n.dot(mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mf=new zn,Ns=new P,Vo=new P,Ai=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Vo)),this.expandByPoint(Ns.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new P,Ho=new P,gr=new P,$n=new P,Go=new P,_r=new P,Wo=new P,il=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=$n.dot(this.direction),l=-$n.dot(gr),c=$n.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ho).addScaledVector(gr,h),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){Go.subVectors(e,t),_r.subVectors(n,t),Wo.crossVectors(Go,_r);let o=this.direction.dot(Wo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,t);let l=a*this.direction.dot(_r.crossVectors($n,_r));if(l<0)return null;let c=a*this.direction.dot(Go.cross($n));if(c<0||l+c>o)return null;let u=-a*$n.dot(Wo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-h*d,e[8]=g*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-_*d}else if(t.order==="XZY"){let h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=o*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,_f)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Jn.crossVectors(n,Ye),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Jn.crossVectors(n,Ye)),Jn.normalize(),xr.crossVectors(Ye,Jn),s[0]=Jn.x,s[4]=xr.x,s[8]=Ye.x,s[1]=Jn.y,s[5]=xr.y,s[9]=Ye.y,s[2]=Jn.z,s[6]=xr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],v=n[7],x=n[11],C=n[15],T=s[0],E=s[4],R=s[8],b=s[12],y=s[1],I=s[5],L=s[9],U=s[13],z=s[2],q=s[6],G=s[10],Q=s[14],H=s[3],it=s[7],ot=s[11],gt=s[15];return r[0]=o*T+a*y+l*z+c*H,r[4]=o*E+a*I+l*q+c*it,r[8]=o*R+a*L+l*G+c*ot,r[12]=o*b+a*U+l*Q+c*gt,r[1]=u*T+d*y+h*z+f*H,r[5]=u*E+d*I+h*q+f*it,r[9]=u*R+d*L+h*G+f*ot,r[13]=u*b+d*U+h*Q+f*gt,r[2]=g*T+_*y+m*z+p*H,r[6]=g*E+_*I+m*q+p*it,r[10]=g*R+_*L+m*G+p*ot,r[14]=g*b+_*U+m*Q+p*gt,r[3]=S*T+v*y+x*z+C*H,r[7]=S*E+v*I+x*q+C*it,r[11]=S*R+v*L+x*G+C*ot,r[15]=S*b+v*U+x*Q+C*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*f-n*l*f)+_*(+e*l*f-e*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*d+e*a*h+s*o*d-n*o*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=d*m*c-_*h*c+_*l*f-a*m*f-d*l*p+a*h*p,v=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,x=u*_*c-g*d*c+g*a*f-o*_*f-u*a*p+o*d*p,C=g*d*l-u*_*l-g*a*h+o*_*h+u*a*m-o*d*m,T=e*S+n*v+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=S*E,t[1]=(_*h*r-d*m*r-_*s*f+n*m*f+d*s*p-n*h*p)*E,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*E,t[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*f-n*l*f)*E,t[4]=v*E,t[5]=(u*m*r-g*h*r+g*s*f-e*m*f-u*s*p+e*h*p)*E,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*f+e*l*f)*E,t[8]=x*E,t[9]=(g*d*r-u*_*r-g*n*f+e*_*f+u*n*p-e*d*p)*E,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*f-e*a*f)*E,t[12]=C*E,t[13]=(u*_*s-g*d*s+g*n*h-e*_*h-u*n*m+e*d*m)*E,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*E,t[15]=(o*d*s-u*a*s+u*n*l-e*d*l-o*n*h+e*a*h)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,_=o*u,m=o*d,p=a*d,S=l*c,v=l*u,x=l*d,C=n.x,T=n.y,E=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+x)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(h+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(m-S)*E,s[10]=(1-(h+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,u=1/o,d=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),f,g;if(a===Nn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Hr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn){let l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(o-r),h=(e+t)*c,f=(n+s)*u,g,_;if(a===Nn)g=(o+r)*d,_=-2*d;else if(a===Hr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new P,hn=new re,gf=new P(0,0,0),_f=new P(1,1,1),Jn=new P,xr=new P,Ye=new P,eh=new re,nh=new si,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xf=0,ih=new P,$i=new si,In=new re,vr=new P,Fs=new P,vf=new P,yf=new si,sh=new P(1,0,0),rh=new P(0,1,0),oh=new P(0,0,1),ah={type:"added"},Mf={type:"removed"},Ji={type:"childadded",child:null},Xo={type:"childremoved",child:null},Ee=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Sn,n=new si,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Ut}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Fs,vr,this.up):In.lookAt(vr,Fs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(In),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new P(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new P,Pn=new P,qo=new P,Ln=new P,Ki=new P,Qi=new P,lh=new P,Yo=new P,Zo=new P,$o=new P,Jo=new fe,Ko=new fe,Qo=new fe,Si=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Pn.subVectors(n,e),qo.subVectors(t,e);let o=un.dot(un),a=un.dot(Pn),l=un.dot(qo),c=Pn.dot(Pn),u=Pn.dot(qo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jo.setScalar(0),Ko.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jo,r.x),o.addScaledVector(Ko,r.y),o.addScaledVector(Qo,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Pn.subVectors(t,e),un.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ki.subVectors(s,n),Qi.subVectors(r,n),Yo.subVectors(t,n);let l=Ki.dot(Yo),c=Qi.dot(Yo);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,s);let u=Ki.dot(Zo),d=Qi.dot(Zo);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ki,o);$o.subVectors(t,r);let f=Ki.dot($o),g=Qi.dot($o);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qi,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return lh.subVectors(r,s),a=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(lh,a);let p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Ki,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},r1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=lf(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jo(o,r,t+1/3),this.g=jo(o,r,t),this.b=jo(o,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=r1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return qt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Pe(Ie.r*255,0,255))*65536+Math.round(Pe(Ie.g*255,0,255))*256+Math.round(Pe(Ie.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Se){qt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(yr);let n=Fo(Kn.h,yr.h,e),s=Fo(Kn.s,yr.s,e),r=Fo(Kn.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Nt;Nt.NAMES=r1;var Sf=0,Ci=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Js(),this.name="",this.blending=rs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new P,Mr=new bt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qc&&(t.usage=this.usage),t}};var Yr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},bf=0,tn=new re,ta=new Ee,ji=new P,Ze=new zn,Os=new zn,Me=new P,de=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(s1(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Ze.min,Os.min),Ze.expandByPoint(Me),Me.addVectors(Ze.max,Os.max),Ze.expandByPoint(Me)):(Ze.expandByPoint(Os.min),Ze.expandByPoint(Os.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Me.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(t,c),Me.add(ji)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let c=new P,u=new P,d=new P,h=new bt,f=new bt,g=new bt,_=new P,m=new P;function p(R,b,y){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(_),a[b].add(_),a[y].add(_),l[R].add(m),l[b].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,b=S.length;R<b;++R){let y=S[R],I=y.start,L=y.count;for(let U=I,z=I+L;U<z;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new P,x=new P,C=new P,T=new P;function E(R){C.fromBufferAttribute(s,R),T.copy(C);let b=a[R];v.copy(b),v.sub(C.multiplyScalar(C.dot(b))).normalize(),x.crossVectors(T,b);let I=x.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=S.length;R<b;++R){let y=S[R],I=y.start,L=y.count;for(let U=I,z=I+L;U<z;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new De(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ch=new re,gi=new il,Sr=new Ai,hh=new P,br=new P,wr=new P,Tr=new P,ea=new P,Er=new P,uh=new P,Ar=new P,jt=class extends Ee{constructor(t=new de,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(ea.fromBufferAttribute(d,t),o?Er.addScaledVector(ea,u):Er.addScaledVector(ea.sub(e),u))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(Sr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Sr,hh)===null||gi.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),gi.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,C=v;x<C;x+=3){let T=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);s=Cr(this,p,t,n,c,u,d,T,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Cr(this,o,t,n,c,u,d,S,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,C=v;x<C;x+=3){let T=x,E=x+1,R=x+2;s=Cr(this,p,t,n,c,u,d,T,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,v=m+1,x=m+2;s=Cr(this,o,t,n,c,u,d,S,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wf(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ni,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Cr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,br),i.getVertexPosition(l,wr),i.getVertexPosition(c,Tr);let u=wf(i,t,e,n,br,wr,Tr,uh);if(u){let d=new P;Si.getBarycoord(uh,br,wr,Tr,d),s&&(u.uv=Si.getInterpolatedAttribute(s,a,l,c,d,new bt)),r&&(u.uv1=Si.getInterpolatedAttribute(r,a,l,c,d,new bt)),o&&(u.normal=Si.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};Si.getNormal(br,wr,Tr,h.normal),u.face=h,u.barycoord=d}return u}var Ue=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function g(_,m,p,S,v,x,C,T,E,R,b){let y=x/E,I=C/R,L=x/2,U=C/2,z=T/2,q=E+1,G=R+1,Q=0,H=0,it=new P;for(let ot=0;ot<G;ot++){let gt=ot*I-U;for(let Pt=0;Pt<q;Pt++){let Bt=Pt*y-L;it[_]=Bt*S,it[m]=gt*v,it[p]=z,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=T>0?1:-1,u.push(it.x,it.y,it.z),d.push(Pt/E),d.push(1-ot/R),Q+=1}}for(let ot=0;ot<R;ot++)for(let gt=0;gt<E;gt++){let Pt=h+gt+q*ot,Bt=h+gt+q*(ot+1),X=h+(gt+1)+q*(ot+1),j=h+(gt+1)+q*ot;l.push(Pt,Bt,j),l.push(Bt,X,j),H+=6}a.addGroup(f,H,b),f+=H,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Tf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function o1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Ef={clone:ps,merge:Le},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$r=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new P,fh=new bt,dh=new bt,Te=class extends $r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,fh,dh),e.subVectors(dh,fh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,sl=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(ts,es,t,e);s.layers=this.layers,this.add(s);let r=new Te(ts,es,t,e);r.layers=this.layers,this.add(r);let o=new Te(ts,es,t,e);o.layers=this.layers,this.add(o);let a=new Te(ts,es,t,e);a.layers=this.layers,this.add(a);let l=new Te(ts,es,t,e);l.layers=this.layers,this.add(l);let c=new Te(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jr=class extends Ve{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ti});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=yn),new sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},na=new P,Rf=new P,If=new Ut,Un=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=na.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),s=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new Ai,Rr=new P,qs=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,h-c,m-f,x-p).normalize(),n[1].setComponents(l+r,h+c,m+f,x+p).normalize(),n[2].setComponents(l+o,h+u,m+g,x+S).normalize(),n[3].setComponents(l-o,h-u,m-g,x-S).normalize(),n[4].setComponents(l-a,h-d,m-_,x-v).normalize(),e===Nn)n[5].setComponents(l+a,h+d,m+_,x+v).normalize();else if(e===Hr)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function a1(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wn=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let S=p*h-o;for(let v=0;v<c;v++){let x=v*d-r;g.push(x,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,x=S+c*(p+1),C=S+1+c*(p+1),T=S+1+c*p;f.push(v,x,T),f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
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
}`,yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Id=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Vf,begin_vertex:Hf,beginnormal_vertex:Gf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:jf,color_vertex:td,common:ed,cube_uv_reflection_fragment:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:rd,emissivemap_fragment:od,emissivemap_pars_fragment:ad,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:wd,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:_d,fog_pars_fragment:xd,gradientmap_pars_fragment:vd,lightmap_pars_fragment:yd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:Sd,lights_pars_begin:bd,lights_toon_fragment:Td,lights_toon_pars_fragment:Ed,lights_phong_fragment:Ad,lights_phong_pars_fragment:Cd,lights_physical_fragment:Rd,lights_physical_pars_fragment:Id,lights_fragment_begin:Pd,lights_fragment_maps:Ld,lights_fragment_end:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:Bd,map_pars_fragment:zd,map_particle_fragment:kd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:Wd,morphcolor_vertex:Xd,morphnormal_vertex:qd,morphtarget_pars_vertex:Yd,morphtarget_vertex:Zd,normal_fragment_begin:$d,normal_fragment_maps:Jd,normal_pars_fragment:Kd,normal_pars_vertex:Qd,normal_vertex:jd,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:ap,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:xp,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ep,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distanceRGBA_vert:zp,distanceRGBA_frag:kp,equirect_vert:Vp,equirect_frag:Hp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:$p,meshmatcap_frag:Jp,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:o0,shadow_vert:a0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},st={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},vn={basic:{uniforms:Le([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Le([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Le([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Le([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Le([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Le([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Le([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Le([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Le([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Le([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Le([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Le([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Le([st.lights,st.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};vn.physical={uniforms:Le([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Ir={r:0,b:0,g:0},xi=new Sn,u0=new re;function f0(i,t,e,n,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function _(S){let v=!1,x=g(S);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===fo)?(u===void 0&&(u=new jt(new Ue(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ps(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xi.copy(v.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(xi)),u.material.toneMapped=qt.getTransfer(x.colorSpace)!==Qt,(d!==x||h!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new jt(new wn(2,2),new bn({name:"BackgroundMaterial",uniforms:ps(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=qt.getTransfer(x.colorSpace)!==Qt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Ir,o1(i)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m}}function d0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,I,L,U,z){let q=!1,G=d(U,L,I);r!==G&&(r=G,c(r.object)),q=f(y,U,L,z),q&&g(y,U,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(y,I,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,I,L){let U=L.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let q=z[I.id];q===void 0&&(q={},z[I.id]=q);let G=q[U];return G===void 0&&(G=h(l()),q[U]=G),G}function h(y){let I=[],L=[],U=[];for(let z=0;z<e;z++)I[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,I,L,U){let z=r.attributes,q=I.attributes,G=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let ot=z[H],gt=q[H];if(gt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ot===void 0||ot.attribute!==gt||gt&&ot.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(y,I,L,U){let z={},q=I.attributes,G=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let ot=q[H];ot===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let gt={};gt.attribute=ot,ot&&ot.data&&(gt.data=ot.data),z[H]=gt,G++}r.attributes=z,r.attributesNum=G,r.index=U}function _(){let y=r.newAttributes;for(let I=0,L=y.length;I<L;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),z[y]!==I&&(i.vertexAttribDivisor(y,I),z[y]=I)}function S(){let y=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==y[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function v(y,I,L,U,z,q,G){G===!0?i.vertexAttribIPointer(y,I,L,z,q):i.vertexAttribPointer(y,I,L,U,z,q)}function x(y,I,L,U){_();let z=U.attributes,q=L.getAttributes(),G=I.defaultAttributeValues;for(let Q in q){let H=q[Q];if(H.location>=0){let it=z[Q];if(it===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let ot=it.normalized,gt=it.itemSize,Pt=t.get(it);if(Pt===void 0)continue;let Bt=Pt.buffer,X=Pt.type,j=Pt.bytesPerElement,yt=X===i.INT||X===i.UNSIGNED_INT||it.gpuType===Bl;if(it.isInterleavedBufferAttribute){let lt=it.data,At=lt.stride,It=it.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let zt=0;zt<H.locationSize;zt++)v(H.location+zt,gt/H.locationSize,X,ot,At*j,(It+gt/H.locationSize*zt)*j,yt)}else{if(it.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,it.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let lt=0;lt<H.locationSize;lt++)v(H.location+lt,gt/H.locationSize,X,ot,gt*j,gt/H.locationSize*lt*j,yt)}}else if(G!==void 0){let ot=G[Q];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(H.location,ot);break;case 3:i.vertexAttrib3fv(H.location,ot);break;case 4:i.vertexAttrib4fv(H.location,ot);break;default:i.vertexAttrib1fv(H.location,ot)}}}}S()}function C(){R();for(let y in n){let I=n[y];for(let L in I){let U=I[L];for(let z in U)u(U[z].object),delete U[z];delete I[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let L in I){let U=I[L];for(let z in U)u(U[z].object),delete U[z];delete I[L]}delete n[y.id]}function E(y){for(let I in n){let L=n[I];if(L[y.id]===void 0)continue;let U=L[y.id];for(let z in U)u(U[z].object),delete U[z];delete L[y.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function p0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function g0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,v=S*4,x=p.clippingState||null;l.value=x,x=u(g,h,v,f);for(let C=0;C!==v;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _0(i){let t=new WeakMap;function e(o,a){return a===Sa?o.mapping=hs:a===ba&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===ba)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kr=class extends $r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ss=4,ph=[.125,.215,.35,.446,.526,.582],bi=20,ia=new Kr,mh=new Nt,sa=null,ra=0,oa=0,aa=!1,yi=(1+Math.sqrt(5))/2,ns=1/yi,gh=[new P(-yi,ns,0),new P(yi,ns,0),new P(-ns,0,yi),new P(ns,0,yi),new P(0,yi,-ns),new P(0,yi,ns),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:$s,format:fn,colorSpace:xs,depthBuffer:!1},s=_h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=v0(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,s){let a=new Te(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(mh),u.toneMapping=ei,u.autoClear=!1;let f=new be({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new jt(new Ue,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(mh),_=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Pr(s,S*v,p>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===hs||t.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new jt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let p=[],S=0;for(let E=0;E<bi;++E){let R=E/_,b=Math.exp(-R*R/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let x=this._sizeLods[s],C=3*x*(s>v-ss?s-v+ss:0),T=4*(this._cubeSize-x);Pr(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(d,ia)}};function x0(i){let t=[],e=[],n=[],s=i,r=i-ss+1+ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ss?l=ph[o-i+ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,R=T>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(b,_*g*T),v.set(h,m*g*T);let y=[T,T,T,T,T,T];x.set(y,p*g*T)}let C=new de;C.setAttribute("position",new De(S,_)),C.setAttribute("uv",new De(v,m)),C.setAttribute("faceIndex",new De(x,p)),t.push(C),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _h(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function v0(i,t,e){let n=new Float32Array(bi),s=new P(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function xh(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function vh(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function y0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sa||l===ba,u=l===hs||l===us;if(c||u){let d=t.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Qr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Qr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function M0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S0(i,t,e,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let v=0,x=S.length;v<x;v+=3){let C=S[v+0],T=S[v+1],E=S[v+2];h.push(C,T,T,E,E,C)}}else if(g!==void 0){let S=g.array;_=g.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let C=v+0,T=v+1,E=v+2;h.push(C,T,T,E,E,C)}}else return;let m=new(s1(h)?Zr:Yr)(h,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function b0(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(h,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function w0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T0(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*C*4*d),E=new Xr(T,x,C,d);E.type=Mn,E.needsUpdate=!0;let R=v*4;for(let y=0;y<d;y++){let I=m[y],L=p[y],U=S[y],z=x*C*4*y;for(let q=0;q<I.count;q++){let G=q*R;f===!0&&(s.fromBufferAttribute(I,q),T[z+G+0]=s.x,T[z+G+1]=s.y,T[z+G+2]=s.z,T[z+G+3]=0),g===!0&&(s.fromBufferAttribute(L,q),T[z+G+4]=s.x,T[z+G+5]=s.y,T[z+G+6]=s.z,T[z+G+7]=0),_===!0&&(s.fromBufferAttribute(U,q),T[z+G+8]=s.x,T[z+G+9]=s.y,T[z+G+10]=s.z,T[z+G+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:E,size:new bt(x,C)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function E0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var jr=class extends Ve{constructor(t,e,n,s,r,o,a,l,c,u=os){if(u!==os&&u!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===os&&(n=Ei),n===void 0&&u===ds&&(n=fs),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},l1=new Ve,yh=new jr(1,1),c1=new Xr,h1=new nl,u1=new Jr,Mh=[],Sh=[],bh=new Float32Array(16),wh=new Float32Array(9),Th=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mo(i,t){let e=Sh[t];e===void 0&&(e=new Int32Array(t),Sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),ye(e,n)}}function L0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),ye(e,n)}}function D0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),ye(e,n)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yh.compareFunction=n1,r=yh):r=l1,e.setTexture2D(t||r,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||h1,s)}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||u1,s)}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||c1,s)}function q0(i){switch(i){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return I0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return B0;case 36294:return z0;case 36295:return k0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(i,t){i.uniform1fv(this.addr,t)}function Z0(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function $0(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function J0(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function K0(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q0(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j0(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t2(i,t){i.uniform1iv(this.addr,t)}function e2(i,t){i.uniform2iv(this.addr,t)}function n2(i,t){i.uniform3iv(this.addr,t)}function i2(i,t){i.uniform4iv(this.addr,t)}function s2(i,t){i.uniform1uiv(this.addr,t)}function r2(i,t){i.uniform2uiv(this.addr,t)}function o2(i,t){i.uniform3uiv(this.addr,t)}function a2(i,t){i.uniform4uiv(this.addr,t)}function l2(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||l1,r[o])}function c2(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||h1,r[o])}function h2(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||u1,r[o])}function u2(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||c1,r[o])}function f2(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return $0;case 35666:return J0;case 35674:return K0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return t2;case 35667:case 35671:return e2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return u2}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}},al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f2(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},la=/(\w+)(\])?(\[|\.)?/g;function Eh(i,t){i.seq.push(t),i.map[t.id]=t}function d2(i,t,e){let n=i.name,s=n.length;for(la.lastIndex=0;;){let r=la.exec(n),o=la.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eh(e,c===void 0?new ol(a,i,t):new al(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ll(a),Eh(e,d)),e=d}}}var ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p2=37297,m2=0;function g2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ch=new Ut;function _2(i){qt._getMatrix(Ch,qt.workingColorSpace,i);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g2(i.getShaderSource(t),o)}else return s}function x2(i,t){let e=_2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v2(i,t){let e;switch(t){case Gu:e="Linear";break;case Wu:e="Reinhard";break;case Xu:e="Cineon";break;case qu:e="ACESFilmic";break;case Zu:e="AgX";break;case $u:e="Neutral";break;case Yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lr=new P;function y2(){qt.getLuminanceCoefficients(Lr);let i=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function S2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vs(i){return i!==""}function Ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(w2,E2)}var T2=new Map;function E2(i,t){let e=Ot[t];if(e===void 0){let n=T2.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}var A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(A2,C2)}function C2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function I2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case us:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===us&&(t="ENVMAP_MODE_REFRACTION"),t}function L2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function D2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R2(e),c=I2(e),u=P2(e),d=L2(e),h=D2(e),f=M2(e),g=S2(r),_=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Ot.tonemapping_pars_fragment:"",e.toneMapping!==ei?v2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,x2("linearToOutputTexel",e.outputColorSpace),y2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=cl(o),o=Ih(o,e),o=Ph(o,e),a=cl(a),a=Ih(a,e),a=Ph(a,e),o=Lh(o),a=Lh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,x=S+p+a,C=Ah(s,s.VERTEX_SHADER,v),T=Ah(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(T).trim(),q=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{let Q=Rh(s,C,"vertex"),H=Rh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Q+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||z==="")&&(G=!1);G&&(I.diagnostics={runnable:q,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(C),s.deleteShader(T),R=new ls(s,_),b=b2(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,p2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}var N2=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ul(t),e.set(t,n)),n}},ul=class{constructor(t){this.id=N2++,this.code=t,this.usedTimes=0}};function F2(i,t,e,n,s,r,o){let a=new qr,l=new hl,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,L,U){let z=L.fog,q=U.geometry,G=b.isMeshStandardMaterial?L.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),H=Q&&Q.mapping===fo?Q.image.height:null,it=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ot!==void 0?ot.length:0,Pt=0;q.morphAttributes.position!==void 0&&(Pt=1),q.morphAttributes.normal!==void 0&&(Pt=2),q.morphAttributes.color!==void 0&&(Pt=3);let Bt,X,j,yt;if(it){let Jt=vn[it];Bt=Jt.vertexShader,X=Jt.fragmentShader}else Bt=b.vertexShader,X=b.fragmentShader,l.update(b),j=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);let lt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,zt=U.isBatchedMesh===!0,he=!!b.map,Wt=!!b.matcap,pe=!!Q,O=!!b.aoMap,Qe=!!b.lightMap,Vt=!!b.bumpMap,Ht=!!b.normalMap,Tt=!!b.displacementMap,ne=!!b.emissiveMap,wt=!!b.metalnessMap,A=!!b.roughnessMap,M=b.anisotropy>0,B=b.clearcoat>0,Z=b.dispersion>0,K=b.iridescence>0,Y=b.sheen>0,Mt=b.transmission>0,ct=M&&!!b.anisotropyMap,dt=B&&!!b.clearcoatMap,Xt=B&&!!b.clearcoatNormalMap,tt=B&&!!b.clearcoatRoughnessMap,pt=K&&!!b.iridescenceMap,Et=K&&!!b.iridescenceThicknessMap,Ct=Y&&!!b.sheenColorMap,mt=Y&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,Ft=!!b.specularColorMap,te=!!b.specularIntensityMap,D=Mt&&!!b.transmissionMap,at=Mt&&!!b.thicknessMap,W=!!b.gradientMap,$=!!b.alphaMap,ft=b.alphaTest>0,ht=!!b.alphaHash,Lt=!!b.extensions,ue=ei;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ce={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:Bt,fragmentShader:X,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:zt,batchingColor:zt&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:xs,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Wt,envMap:pe,envMapMode:pe&&Q.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:Qe,bumpMap:Vt,normalMap:Ht,displacementMap:h&&Tt,emissiveMap:ne,normalMapObjectSpace:Ht&&b.normalMapType===ju,normalMapTangentSpace:Ht&&b.normalMapType===e1,metalnessMap:wt,roughnessMap:A,anisotropy:M,anisotropyMap:ct,clearcoat:B,clearcoatMap:dt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:tt,dispersion:Z,iridescence:K,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:Y,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:Gt,specularColorMap:Ft,specularIntensityMap:te,transmission:Mt,transmissionMap:D,thicknessMap:at,gradientMap:W,opaque:b.transparent===!1&&b.blending===rs&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:ft,alphaHash:ht,combine:b.combine,mapUv:he&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:Qe&&_(b.lightMap.channel),bumpMapUv:Vt&&_(b.bumpMap.channel),normalMapUv:Ht&&_(b.normalMap.channel),displacementMapUv:Tt&&_(b.displacementMap.channel),emissiveMapUv:ne&&_(b.emissiveMap.channel),metalnessMapUv:wt&&_(b.metalnessMap.channel),roughnessMapUv:A&&_(b.roughnessMap.channel),anisotropyMapUv:ct&&_(b.anisotropyMap.channel),clearcoatMapUv:dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(b.sheenRoughnessMap.channel),specularMapUv:Gt&&_(b.specularMap.channel),specularColorMapUv:Ft&&_(b.specularColorMap.channel),specularIntensityMapUv:te&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:at&&_(b.thicknessMap.channel),alphaMapUv:$&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ht||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(he||$),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===Qt,decodeVideoTextureEmissive:ne&&b.emissiveMap.isVideoTexture===!0&&qt.getTransfer(b.emissiveMap.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(S(y,b),v(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let y=g[b.type],I;if(y){let L=vn[y];I=Ef.clone(L.uniforms)}else I=b.uniforms;return I}function C(b,y){let I;for(let L=0,U=u.length;L<U;L++){let z=u[L];if(z.cacheKey===y){I=z,++I.usedTimes;break}}return I===void 0&&(I=new U2(i,y,b,r),u.push(I)),I}function T(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:R}}function O2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,h,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,h,f,g,_,m){let p=o(d,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,h,f,g,_,m){let p=o(d,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||B2),n.length>1&&n.sort(h||Uh),s.length>1&&s.sort(h||Uh)}function u(){for(let d=t,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function z2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function V2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H2=0;function G2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W2(i){let t=new k2,e=V2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new re,o=new re;function a(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,v=0,x=0,C=0,T=0,E=0;c.sort(G2);for(let b=0,y=c.length;b<y;b++){let I=c[b],L=I.color,U=I.intensity,z=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*U,d+=L.g*U,h+=L.b*U;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],U);E++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,H=e.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(L).multiplyScalar(U),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let Q=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,Q.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=q,x++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(L).multiplyScalar(U),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,H=e.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(U),G.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=C,R.numLightProbes=E,n.version=H2++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Fh(i){let t=new W2(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function X2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fh(i),t.set(s,[a])):r>=o.length?(a=new Fh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fl=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y2=`uniform sampler2D shadow_pass;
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
}`;function Z2(i,t,e){let n=new qs,s=new bt,r=new bt,o=new fe,a=new fl({depthPacking:Qu}),l=new dl,c={},u=e.maxTextureSize,d={[ni]:ke,[ke]:ni,[ze]:ze},h=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:q2,fragmentShader:Y2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(T,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ti),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==Dn&&this.type===Dn,z=p===Dn&&this.type!==Dn;for(let q=0,G=T.length;q<G;q++){let Q=T[q],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let it=H.getFrameExtents();if(s.multiply(it),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,H.mapSize.y=r.y)),H.map===null||U===!0||z===!0){let gt=this.type!==Dn?{minFilter:$e,magFilter:$e}:{};H.map!==null&&H.map.dispose(),H.map=new dn(s.x,s.y,gt),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ot=H.getViewportCount();for(let gt=0;gt<ot;gt++){let Pt=H.getViewport(gt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),L.viewport(o),H.updateMatrices(Q,gt),n=H.getFrustum(),x(E,R,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Dn&&S(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,I)};function S(T,E){let R=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,R,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,R,f,_,null)}function v(T,E,R,b){let y=null,I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let L=y.uuid,U=E.uuid,z=c[L];z===void 0&&(z={},c[L]=z);let q=z[U];q===void 0&&(q=y.clone(),z[U]=q,E.addEventListener("dispose",C)),y=q}if(y.visible=E.visible,y.wireframe=E.wireframe,b===Dn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=R}return y}function x(T,E,R,b,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let U=t.update(T),z=T.material;if(Array.isArray(z)){let q=U.groups;for(let G=0,Q=q.length;G<Q;G++){let H=q[G],it=z[H.materialIndex];if(it&&it.visible){let ot=v(T,it,b,y);T.onBeforeShadow(i,T,E,R,U,ot,H),i.renderBufferDirect(R,null,U,ot,T,H),T.onAfterShadow(i,T,E,R,U,ot,H)}}}else if(z.visible){let q=v(T,z,b,y);T.onBeforeShadow(i,T,E,R,U,q,null),i.renderBufferDirect(R,null,U,q,T,null),T.onAfterShadow(i,T,E,R,U,q,null)}}let L=T.children;for(let U=0,z=L.length;U<z;U++)x(L[U],E,R,b,y)}function C(T){T.target.removeEventListener("dispose",C);for(let R in c){let b=c[R],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var $2={[ma]:ga,[_a]:ya,[xa]:Ma,[cs]:va,[ga]:ma,[ya]:_a,[Ma]:xa,[va]:cs};function J2(i,t){function e(){let D=!1,at=new fe,W=null,$=new fe(0,0,0,0);return{setMask:function(ft){W!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),W=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ht,Lt,ue,Ce){Ce===!0&&(ft*=ue,ht*=ue,Lt*=ue),at.set(ft,ht,Lt,ue),$.equals(at)===!1&&(i.clearColor(ft,ht,Lt,ue),$.copy(at))},reset:function(){D=!1,W=null,$.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,W=null,$=null,ft=null;return{setReversed:function(ht){if(at!==ht){let Lt=t.get("EXT_clip_control");at?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let ue=ft;ft=null,this.setClear(ue)}at=ht},getReversed:function(){return at},setTest:function(ht){ht?lt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ht){W!==ht&&!D&&(i.depthMask(ht),W=ht)},setFunc:function(ht){if(at&&(ht=$2[ht]),$!==ht){switch(ht){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ht}},setLocked:function(ht){D=ht},setClear:function(ht){ft!==ht&&(at&&(ht=1-ht),i.clearDepth(ht),ft=ht)},reset:function(){D=!1,W=null,$=null,ft=null,at=!1}}}function s(){let D=!1,at=null,W=null,$=null,ft=null,ht=null,Lt=null,ue=null,Ce=null;return{setTest:function(Jt){D||(Jt?lt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Jt){at!==Jt&&!D&&(i.stencilMask(Jt),at=Jt)},setFunc:function(Jt,an,En){(W!==Jt||$!==an||ft!==En)&&(i.stencilFunc(Jt,an,En),W=Jt,$=an,ft=En)},setOp:function(Jt,an,En){(ht!==Jt||Lt!==an||ue!==En)&&(i.stencilOp(Jt,an,En),ht=Jt,Lt=an,ue=En)},setLocked:function(Jt){D=Jt},setClear:function(Jt){Ce!==Jt&&(i.clearStencil(Jt),Ce=Jt)},reset:function(){D=!1,at=null,W=null,$=null,ft=null,ht=null,Lt=null,ue=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,C=null,T=null,E=new Nt(0,0,0),R=0,b=!1,y=null,I=null,L=null,U=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Q>=2);let it=null,ot={},gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Bt=new fe().fromArray(gt),X=new fe().fromArray(Pt);function j(D,at,W,$){let ft=new Uint8Array(4),ht=i.createTexture();i.bindTexture(D,ht),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<W;Lt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(at+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ht}let yt={};yt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(cs),Vt(!1),Ht(Bc),lt(i.CULL_FACE),O(ti);function lt(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function At(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function It(D,at){return d[D]!==at?(i.bindFramebuffer(D,at),d[D]=at,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function zt(D,at){let W=f,$=!1;if(D){W=h.get(at),W===void 0&&(W=[],h.set(at,W));let ft=D.textures;if(W.length!==ft.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Lt=ft.length;ht<Lt;ht++)W[ht]=i.COLOR_ATTACHMENT0+ht;W.length=ft.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)}function he(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Wt={[Mi]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};Wt[Eu]=i.MIN,Wt[Au]=i.MAX;let pe={[Cu]:i.ZERO,[Ru]:i.ONE,[Iu]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[zu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function O(D,at,W,$,ft,ht,Lt,ue,Ce,Jt){if(D===ti){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),D!==bu){if(D!==m||Jt!==b){if((p!==Mi||x!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,x=Mi),Jt)switch(D){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,C=null,T=null,E.set(0,0,0),R=0,m=D,b=Jt}return}ft=ft||at,ht=ht||W,Lt=Lt||$,(at!==p||ft!==x)&&(i.blendEquationSeparate(Wt[at],Wt[ft]),p=at,x=ft),(W!==S||$!==v||ht!==C||Lt!==T)&&(i.blendFuncSeparate(pe[W],pe[$],pe[ht],pe[Lt]),S=W,v=$,C=ht,T=Lt),(ue.equals(E)===!1||Ce!==R)&&(i.blendColor(ue.r,ue.g,ue.b,Ce),E.copy(ue),R=Ce),m=D,b=!1}function Qe(D,at){D.side===ze?At(i.CULL_FACE):lt(i.CULL_FACE);let W=D.side===ke;at&&(W=!W),Vt(W),D.blending===rs&&D.transparent===!1?O(ti):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let $=D.stencilWrite;a.setTest($),$&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),y=D)}function Ht(D){D!==yu?(lt(i.CULL_FACE),D!==I&&(D===Bc?i.cullFace(i.BACK):D===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=D}function Tt(D){D!==L&&(G&&i.lineWidth(D),L=D)}function ne(D,at,W){D?(lt(i.POLYGON_OFFSET_FILL),(U!==at||z!==W)&&(i.polygonOffset(at,W),U=at,z=W)):At(i.POLYGON_OFFSET_FILL)}function wt(D){D?lt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+q-1),it!==D&&(i.activeTexture(D),it=D)}function M(D,at,W){W===void 0&&(it===null?W=i.TEXTURE0+q-1:W=it);let $=ot[W];$===void 0&&($={type:void 0,texture:void 0},ot[W]=$),($.type!==D||$.texture!==at)&&(it!==W&&(i.activeTexture(W),it=W),i.bindTexture(D,at||yt[D]),$.type=D,$.texture=at)}function B(){let D=ot[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){Bt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Bt.copy(D))}function mt(D){X.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Gt(D,at){let W=c.get(at);W===void 0&&(W=new WeakMap,c.set(at,W));let $=W.get(D);$===void 0&&($=i.getUniformBlockIndex(at,D.name),W.set(D,$))}function Ft(D,at){let $=c.get(at).get(D);l.get(at)!==$&&(i.uniformBlockBinding(at,$,D.__bindingPointIndex),l.set(at,$))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},it=null,ot={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,v=null,x=null,C=null,T=null,E=new Nt(0,0,0),R=0,b=!1,y=null,I=null,L=null,U=null,z=null,Bt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:It,drawBuffers:zt,useProgram:he,setBlending:O,setMaterial:Qe,setFlipSided:Vt,setCullFace:Ht,setLineWidth:Tt,setPolygonOffset:ne,setScissorTest:wt,activeTexture:A,bindTexture:M,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:pt,texImage3D:Et,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:Xt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:dt,scissor:Ct,viewport:mt,reset:te}}function Oh(i,t,e,n){let s=K2(n);switch(e){case $h:return i*t;case Kh:return i*t;case Qh:return i*t*2;case Vl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case jh:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case Ea:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case t1:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K2(i){switch(i){case Bn:case qh:return{byteLength:1,components:1};case Xs:case Yh:case $s:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case Ei:case Bl:case Mn:return{byteLength:4,components:1};case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Gr("canvas")}function _(A,M,B){let Z=1,K=wt(A);if((K.width>B||K.height>B)&&(Z=B/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(Z*K.width),Mt=Math.floor(Z*K.height);d===void 0&&(d=g(Y,Mt));let ct=M?g(Y,Mt):d;return ct.width=Y,ct.height=Mt,ct.getContext("2d").drawImage(A,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+Mt+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,M,B,Z,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=M;if(M===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),M===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),M===i.RGBA){let Mt=K?po:qt.getTransfer(Z);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Mt===Qt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,M){let B;return A?M===null||M===Ei||M===fs?B=i.DEPTH24_STENCIL8:M===Mn?B=i.DEPTH32F_STENCIL8:M===Xs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===fs?B=i.DEPTH_COMPONENT24:M===Mn?B=i.DEPTH_COMPONENT32F:M===Xs&&(B=i.DEPTH_COMPONENT16),B}function C(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&u.delete(M)}function E(A){let M=A.target;M.removeEventListener("dispose",E),y(M)}function R(A){let M=n.get(A);if(M.__webglInit===void 0)return;let B=A.source,Z=h.get(B);if(Z){let K=Z[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(A),Object.keys(Z).length===0&&h.delete(B)}n.remove(A)}function b(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let B=A.source,Z=h.get(B);delete Z[M.__cacheKey],o.memory.textures--}function y(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let K=0;K<M.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=A.textures;for(let Z=0,K=B.length;Z<K;Z++){let Y=n.get(B[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(A)}let I=0;function L(){I=0}function U(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function q(A,M){let B=n.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,A,M);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function G(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){X(B,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function Q(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){X(B,A,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function H(A,M){let B=n.get(A);if(A.version>0&&B.__version!==A.version){j(B,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let it={[wa]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},ot={[$e]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},gt={[tf]:i.NEVER,[af]:i.ALWAYS,[ef]:i.LESS,[n1]:i.LEQUAL,[nf]:i.EQUAL,[of]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function Pt(A,M){if(M.type===Mn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===Do||M.magFilter===fr||M.magFilter===Ti||M.minFilter===yn||M.minFilter===Do||M.minFilter===fr||M.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,it[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,it[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,it[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==fr&&M.minFilter!==Ti||M.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let Z=M.source,K=h.get(Z);K===void 0&&(K={},h.set(Z,K));let Y=z(M);if(Y!==A.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[Y].usedTimes++;let Mt=K[A.__cacheKey];Mt!==void 0&&(K[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(M)),A.__cacheKey=Y,A.__webglTexture=K[Y].texture}return B}function X(A,M,B){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let K=Bt(A,M),Y=M.source;e.bindTexture(Z,A.__webglTexture,i.TEXTURE0+B);let Mt=n.get(Y);if(Y.version!==Mt.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let ct=qt.getPrimaries(qt.workingColorSpace),dt=M.colorSpace===jn?null:qt.getPrimaries(M.colorSpace),Xt=M.colorSpace===jn||ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let tt=_(M.image,!1,s.maxTextureSize);tt=ne(M,tt);let pt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),Ct=v(M.internalFormat,pt,Et,M.colorSpace,M.isVideoTexture);Pt(Z,M);let mt,Gt=M.mipmaps,Ft=M.isVideoTexture!==!0,te=Mt.__version===void 0||K===!0,D=Y.dataReady,at=C(M,tt);if(M.isDepthTexture)Ct=x(M.format===ds,M.type),te&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Ct,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,pt,Et,null));else if(M.isDataTexture)if(Gt.length>0){Ft&&te&&e.texStorage2D(i.TEXTURE_2D,at,Ct,Gt[0].width,Gt[0].height);for(let W=0,$=Gt.length;W<$;W++)mt=Gt[W],Ft?D&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,Et,mt.data):e.texImage2D(i.TEXTURE_2D,W,Ct,mt.width,mt.height,0,pt,Et,mt.data);M.generateMipmaps=!1}else Ft?(te&&e.texStorage2D(i.TEXTURE_2D,at,Ct,tt.width,tt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,pt,Et,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,tt.width,tt.height,0,pt,Et,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Ct,Gt[0].width,Gt[0].height,tt.depth);for(let W=0,$=Gt.length;W<$;W++)if(mt=Gt[W],M.format!==fn)if(pt!==null)if(Ft){if(D)if(M.layerUpdates.size>0){let ft=Oh(mt.width,mt.height,M.format,M.type);for(let ht of M.layerUpdates){let Lt=mt.data.subarray(ht*ft/mt.data.BYTES_PER_ELEMENT,(ht+1)*ft/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ht,mt.width,mt.height,1,pt,Lt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,mt.width,mt.height,tt.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ct,mt.width,mt.height,tt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,mt.width,mt.height,tt.depth,pt,Et,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Ct,mt.width,mt.height,tt.depth,0,pt,Et,mt.data)}else{Ft&&te&&e.texStorage2D(i.TEXTURE_2D,at,Ct,Gt[0].width,Gt[0].height);for(let W=0,$=Gt.length;W<$;W++)mt=Gt[W],M.format!==fn?pt!==null?Ft?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,mt.width,mt.height,pt,Et,mt.data):e.texImage2D(i.TEXTURE_2D,W,Ct,mt.width,mt.height,0,pt,Et,mt.data)}else if(M.isDataArrayTexture)if(Ft){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Ct,tt.width,tt.height,tt.depth),D)if(M.layerUpdates.size>0){let W=Oh(tt.width,tt.height,M.format,M.type);for(let $ of M.layerUpdates){let ft=tt.data.subarray($*W/tt.data.BYTES_PER_ELEMENT,($+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,pt,Et,ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Et,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,tt.width,tt.height,tt.depth,0,pt,Et,tt.data);else if(M.isData3DTexture)Ft?(te&&e.texStorage3D(i.TEXTURE_3D,at,Ct,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Et,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,tt.width,tt.height,tt.depth,0,pt,Et,tt.data);else if(M.isFramebufferTexture){if(te)if(Ft)e.texStorage2D(i.TEXTURE_2D,at,Ct,tt.width,tt.height);else{let W=tt.width,$=tt.height;for(let ft=0;ft<at;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ct,W,$,0,pt,Et,null),W>>=1,$>>=1}}else if(Gt.length>0){if(Ft&&te){let W=wt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,at,Ct,W.width,W.height)}for(let W=0,$=Gt.length;W<$;W++)mt=Gt[W],Ft?D&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,pt,Et,mt):e.texImage2D(i.TEXTURE_2D,W,Ct,pt,Et,mt);M.generateMipmaps=!1}else if(Ft){if(te){let W=wt(tt);e.texStorage2D(i.TEXTURE_2D,at,Ct,W.width,W.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Et,tt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,pt,Et,tt);m(M)&&p(Z),Mt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function j(A,M,B){if(M.image.length!==6)return;let Z=Bt(A,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let Y=n.get(K);if(K.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);let Mt=qt.getPrimaries(qt.workingColorSpace),ct=M.colorSpace===jn?null:qt.getPrimaries(M.colorSpace),dt=M.colorSpace===jn||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,pt=[];for(let $=0;$<6;$++)!Xt&&!tt?pt[$]=_(M.image[$],!0,s.maxCubemapSize):pt[$]=tt?M.image[$].image:M.image[$],pt[$]=ne(M,pt[$]);let Et=pt[0],Ct=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),Gt=v(M.internalFormat,Ct,mt,M.colorSpace),Ft=M.isVideoTexture!==!0,te=Y.__version===void 0||Z===!0,D=K.dataReady,at=C(M,Et);Pt(i.TEXTURE_CUBE_MAP,M);let W;if(Xt){Ft&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Gt,Et.width,Et.height);for(let $=0;$<6;$++){W=pt[$].mipmaps;for(let ft=0;ft<W.length;ft++){let ht=W[ft];M.format!==fn?Ct!==null?Ft?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,Gt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,0,0,ht.width,ht.height,Ct,mt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,Gt,ht.width,ht.height,0,Ct,mt,ht.data)}}}else{if(W=M.mipmaps,Ft&&te){W.length>0&&at++;let $=wt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Gt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Ft?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pt[$].width,pt[$].height,Ct,mt,pt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,pt[$].width,pt[$].height,0,Ct,mt,pt[$].data);for(let ft=0;ft<W.length;ft++){let Lt=W[ft].image[$].image;Ft?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,0,0,Lt.width,Lt.height,Ct,mt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,Gt,Lt.width,Lt.height,0,Ct,mt,Lt.data)}}else{Ft?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ct,mt,pt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,Ct,mt,pt[$]);for(let ft=0;ft<W.length;ft++){let ht=W[ft];Ft?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,0,0,Ct,mt,ht.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,Gt,Ct,mt,ht.image[$])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function yt(A,M,B,Z,K,Y){let Mt=r.convert(B.format,B.colorSpace),ct=r.convert(B.type),dt=v(B.internalFormat,Mt,ct,B.colorSpace),Xt=n.get(M),tt=n.get(B);if(tt.__renderTarget=M,!Xt.__hasExternalTextures){let pt=Math.max(1,M.width>>Y),Et=Math.max(1,M.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,dt,pt,Et,M.depth,0,Mt,ct,null):e.texImage2D(K,Y,dt,pt,Et,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,tt.__webglTexture,0,Vt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,tt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(A,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Z=M.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,Y=x(M.stencilBuffer,K),Mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Vt(M);Ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{let Z=M.textures;for(let K=0;K<Z.length;K++){let Y=Z[K],Mt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),dt=v(Y.internalFormat,Mt,ct,Y.colorSpace),Xt=Vt(M);B&&Ht(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,dt,M.width,M.height):Ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let K=Z.__webglTexture,Y=Vt(M);if(M.depthTexture.format===os)Ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===ds)Ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function It(A){let M=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=Z}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,A)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(M.__webglDepthbuffer[Z],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),lt(M.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(A,M,B){let Z=n.get(A);M!==void 0&&yt(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&It(A)}function he(A){let M=A.texture,B=n.get(A),Z=n.get(M);A.addEventListener("dispose",E);let K=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Mt=K.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let dt=0;dt<M.mipmaps.length;dt++)B.__webglFramebuffer[ct][dt]=i.createFramebuffer()}else B.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)B.__webglFramebuffer[ct]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,dt=K.length;ct<dt;ct++){let Xt=n.get(K[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Ht(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){let dt=K[ct];B.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);let Xt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),pt=v(dt.internalFormat,Xt,tt,dt.colorSpace,A.isXRRenderTarget===!0),Et=Vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,pt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)yt(B.__webglFramebuffer[ct][dt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else yt(B.__webglFramebuffer[ct],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,dt=K.length;ct<dt;ct++){let Xt=K[ct],tt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Pt(i.TEXTURE_2D,Xt),yt(B.__webglFramebuffer,A,Xt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(Xt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),Pt(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)yt(B.__webglFramebuffer[dt],A,M,i.COLOR_ATTACHMENT0,ct,dt);else yt(B.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,ct,0);m(M)&&p(ct),e.unbindTexture()}A.depthBuffer&&It(A)}function Wt(A){let M=A.textures;for(let B=0,Z=M.length;B<Z;B++){let K=M[B];if(m(K)){let Y=S(A),Mt=n.get(K).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}let pe=[],O=[];function Qe(A){if(A.samples>0){if(Ht(A)===!1){let M=A.textures,B=A.width,Z=A.height,K=i.COLOR_BUFFER_BIT,Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),ct=M.length>1;if(ct)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);let Xt=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,K,i.NEAREST),l===!0&&(pe.length=0,O.length=0,pe.push(i.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pe.push(Y),O.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);let Xt=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Vt(A){return Math.min(s.maxSamples,A.samples)}function Ht(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function ne(A,M){let B=A.colorSpace,Z=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==xs&&B!==jn&&(qt.getTransfer(B)===Qt?(Z!==fn||K!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ht}function j2(i,t){function e(n,s=jn){let r,o=qt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Jh)return i.RGB;if(n===fn)return i.RGBA;if(n===Kh)return i.LUMINANCE;if(n===Qh)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===jh)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(o===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Ya||n===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===t1||n===$a||n===Ja||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pl=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},t3={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t3)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},e3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n3=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:e3,fragmentShader:n3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=new ml,m=e.getContextAttributes(),p=null,S=null,v=[],x=[],C=new bt,T=null,E=new Te;E.viewport=new fe;let R=new Te;R.viewport=new fe;let b=[E,R],y=new pl,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=v[X];return j===void 0&&(j=new Hs,v[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=v[X];return j===void 0&&(j=new Hs,v[X]=j),j.getGripSpace()},this.getHand=function(X){let j=v[X];return j===void 0&&(j=new Hs,v[X]=j),j.getHandSpace()};function U(X){let j=x.indexOf(X.inputSource);if(j===-1)return;let yt=v[j];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||o),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let X=0;X<v.length;X++){let j=x[X];j!==null&&(x[X]=null,v[X].disconnect(j))}I=null,L=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,S=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new dn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,yt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?ds:os,yt=m.stencil?fs:Ei);let At={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(At),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new dn(h.textureWidth,h.textureHeight,{format:fn,type:Bn,depthTexture:new jr(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(X){for(let j=0;j<X.removed.length;j++){let yt=X.removed[j],lt=x.indexOf(yt);lt>=0&&(x[lt]=null,v[lt].disconnect(yt))}for(let j=0;j<X.added.length;j++){let yt=X.added[j],lt=x.indexOf(yt);if(lt===-1){for(let It=0;It<v.length;It++)if(It>=x.length){x.push(yt),lt=It;break}else if(x[It]===null){x[It]=yt,lt=It;break}if(lt===-1)break}let At=v[lt];At&&At.connect(yt)}}let G=new P,Q=new P;function H(X,j,yt){G.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(yt.matrixWorld);let lt=G.distanceTo(Q),At=j.projectionMatrix.elements,It=yt.projectionMatrix.elements,zt=At[14]/(At[10]-1),he=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],pe=(At[9]-1)/At[5],O=(At[8]-1)/At[0],Qe=(It[8]+1)/It[0],Vt=zt*O,Ht=zt*Qe,Tt=lt/(-O+Qe),ne=Tt*-O;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ne),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),At[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let wt=zt+Tt,A=he+Tt,M=Vt-ne,B=Ht+(lt-ne),Z=Wt*he/A*wt,K=pe*he/A*wt;X.projectionMatrix.makePerspective(M,B,Z,K,wt,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,yt=X.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=R.near=E.near=j,y.far=R.far=E.far=yt,(I!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,L=y.far),E.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,y.layers.mask=E.layers.mask|R.layers.mask;let lt=X.parent,At=y.cameras;it(y,lt);for(let It=0;It<At.length;It++)it(At[It],lt);At.length===2?H(y,E,R):y.projectionMatrix.copy(E.projectionMatrix),ot(X,y,lt)};function ot(X,j,yt){yt===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ja*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let gt=null;function Pt(X,j){if(u=j.getViewerPose(c||o),g=j,u!==null){let yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let lt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let It=0;It<yt.length;It++){let zt=yt[It],he=null;if(f!==null)he=f.getViewport(zt);else{let pe=d.getViewSubImage(h,zt);he=pe.viewport,It===0&&(t.setRenderTargetTextures(S,pe.colorTexture,h.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(S))}let Wt=b[It];Wt===void 0&&(Wt=new Te,Wt.layers.enable(It),Wt.viewport=new fe,b[It]=Wt),Wt.matrix.fromArray(zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),It===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Wt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let yt=0;yt<v.length;yt++){let lt=x[yt],At=v[yt];lt!==null&&At!==void 0&&At.update(lt,j,c||o)}gt&&gt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Bt=new a1;Bt.setAnimationLoop(Pt),this.setAnimationLoop=function(X){gt=X},this.dispose=function(){}}},vi=new Sn,i3=new re;function s3(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,o1(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),v=S.envMap,x=S.envMapRotation;v&&(m.envMap.value=v,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(i3.makeRotationFromEuler(vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r3(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function c(S,v){let x=s[S.id];x===void 0&&(g(S),x=u(S),s[S.id]=x,S.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(S,C);let T=t.render.frame;r[S.id]!==T&&(h(S),r[S.id]=T)}function u(S){let v=d();S.__bindingPointIndex=v;let x=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let v=s[S.id],x=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=x.length;T<E;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,y=R.length;b<y;b++){let I=R[b];if(f(I,T,b,C)===!0){let L=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],z=0;for(let q=0;q<U.length;q++){let G=U[q],Q=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,x,C){let T=S.value,E=v+"_"+x;if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:C[E]=T.clone(),!0;{let R=C[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(S){let v=S.uniforms,x=0,C=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,I=b.length;y<I;y++){let L=b[y],U=Array.isArray(L.value)?L.value:[L.value];for(let z=0,q=U.length;z<q;z++){let G=U[z],Q=_(G),H=x%C,it=H%Q.boundary,ot=H+it;x+=it,ot!==0&&C-ot<Q.storage&&(x+=C-ot),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=Q.storage}}}let T=x%C;return T>0&&(x+=C-T),S.__size=x,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var to=class{constructor(t={}){let{canvas:e=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=ei,this.toneMappingExposure=1;let x=this,C=!1,T=0,E=0,R=null,b=-1,y=null,I=new fe,L=new fe,U=null,z=new Nt(0),q=0,G=e.width,Q=e.height,H=1,it=null,ot=null,gt=new fe(0,0,G,Q),Pt=new fe(0,0,G,Q),Bt=!1,X=new qs,j=!1,yt=!1,lt=new re,At=new re,It=new P,zt=new fe,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function pe(){return R===null?H:1}let O=n;function Qe(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),O===null){let N="webgl2";if(O=Qe(N,w),O===null)throw Qe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Vt,Ht,Tt,ne,wt,A,M,B,Z,K,Y,Mt,ct,dt,Xt,tt,pt,Et,Ct,mt,Gt,Ft,te,D;function at(){Vt=new M0(O),Vt.init(),Ft=new j2(O,Vt),Ht=new m0(O,Vt,t,Ft),Tt=new J2(O,Vt),Ht.reverseDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),ne=new w0(O),wt=new O2,A=new Q2(O,Vt,Tt,wt,Ht,Ft,ne),M=new _0(x),B=new y0(x),Z=new Pf(O),te=new d0(O,Z),K=new S0(O,Z,ne,te),Y=new E0(O,K,Z,ne),Ct=new T0(O,Ht,A),tt=new g0(wt),Mt=new F2(x,M,B,Vt,Ht,te,tt),ct=new s3(x,wt),dt=new z2,Xt=new X2(Vt),Et=new f0(x,M,B,Tt,Y,f,l),pt=new Z2(x,Y,Ht),D=new r3(O,ne,Ht,Tt),mt=new p0(O,Vt,ne),Gt=new b0(O,Vt,ne),ne.programs=Mt.programs,x.capabilities=Ht,x.extensions=Vt,x.properties=wt,x.renderLists=dt,x.shadowMap=pt,x.state=Tt,x.info=ne}at();let W=new gl(x,O);this.xr=W,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(G,Q,!1))},this.getSize=function(w){return w.set(G,Q)},this.setSize=function(w,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,Q=N,e.width=Math.floor(w*H),e.height=Math.floor(N*H),k===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(G*H,Q*H).floor()},this.setDrawingBufferSize=function(w,N,k){G=w,Q=N,H=k,e.width=Math.floor(w*k),e.height=Math.floor(N*k),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,N,k,V){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,N,k,V),Tt.viewport(I.copy(gt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,N,k,V){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,N,k,V),Tt.scissor(L.copy(Pt).multiplyScalar(H).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(w){Tt.setScissorTest(Bt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(w=!0,N=!0,k=!0){let V=0;if(w){let F=!1;if(R!==null){let et=R.texture.format;F=et===Wl||et===Gl||et===Hl}if(F){let et=R.texture.type,ut=et===Bn||et===Ei||et===Xs||et===fs||et===zl||et===kl,_t=Et.getClearColor(),xt=Et.getClearAlpha(),Rt=_t.r,Dt=_t.g,vt=_t.b;ut?(g[0]=Rt,g[1]=Dt,g[2]=vt,g[3]=xt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Rt,_[1]=Dt,_[2]=vt,_[3]=xt,O.clearBufferiv(O.COLOR,0,_))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT),k&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),dt.dispose(),Xt.dispose(),wt.dispose(),M.dispose(),B.dispose(),Y.dispose(),te.dispose(),D.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Tc),W.removeEventListener("sessionend",Ec),di.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=ne.autoReset,N=pt.enabled,k=pt.autoUpdate,V=pt.needsUpdate,F=pt.type;at(),ne.autoReset=w,pt.enabled=N,pt.autoUpdate=k,pt.needsUpdate=V,pt.type=F}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let N=w.target;N.removeEventListener("dispose",Lt),ue(N)}function ue(w){Ce(w),wt.remove(w)}function Ce(w){let N=wt.get(w).programs;N!==void 0&&(N.forEach(function(k){Mt.releaseProgram(k)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,k,V,F,et){N===null&&(N=he);let ut=F.isMesh&&F.matrixWorld.determinant()<0,_t=gu(w,N,k,V,F);Tt.setMaterial(V,ut);let xt=k.index,Rt=1;if(V.wireframe===!0){if(xt=K.getWireframeAttribute(k),xt===void 0)return;Rt=2}let Dt=k.drawRange,vt=k.attributes.position,Yt=Dt.start*Rt,ee=(Dt.start+Dt.count)*Rt;et!==null&&(Yt=Math.max(Yt,et.start*Rt),ee=Math.min(ee,(et.start+et.count)*Rt)),xt!==null?(Yt=Math.max(Yt,0),ee=Math.min(ee,xt.count)):vt!=null&&(Yt=Math.max(Yt,0),ee=Math.min(ee,vt.count));let ie=ee-Yt;if(ie<0||ie===1/0)return;te.setup(F,V,_t,k,xt);let Oe,Zt=mt;if(xt!==null&&(Oe=Z.get(xt),Zt=Gt,Zt.setIndex(Oe)),F.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*pe()),Zt.setMode(O.LINES)):Zt.setMode(O.TRIANGLES);else if(F.isLine){let St=V.linewidth;St===void 0&&(St=1),Tt.setLineWidth(St*pe()),F.isLineSegments?Zt.setMode(O.LINES):F.isLineLoop?Zt.setMode(O.LINE_LOOP):Zt.setMode(O.LINE_STRIP)}else F.isPoints?Zt.setMode(O.POINTS):F.isSprite&&Zt.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let St=F._multiDrawStarts,An=F._multiDrawCounts,$t=F._multiDrawCount,ln=xt?Z.get(xt).bytesPerElement:1,Hi=wt.get(V).currentProgram.getUniforms();for(let qe=0;qe<$t;qe++)Hi.setValue(O,"_gl_DrawID",qe),Zt.render(St[qe]/ln,An[qe])}else if(F.isInstancedMesh)Zt.renderInstances(Yt,ie,F.count);else if(k.isInstancedBufferGeometry){let St=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,An=Math.min(k.instanceCount,St);Zt.renderInstances(Yt,ie,An)}else Zt.render(Yt,ie)};function Jt(w,N,k){w.transparent===!0&&w.side===ze&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,ur(w,N,k),w.side=ni,w.needsUpdate=!0,ur(w,N,k),w.side=ze):ur(w,N,k)}this.compile=function(w,N,k=null){k===null&&(k=w),p=Xt.get(k),p.init(N),v.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let _t=et[ut];Jt(_t,k,F),V.add(_t)}else Jt(et,k,F),V.add(et)}),v.pop(),p=null,V},this.compileAsync=function(w,N,k=null){let V=this.compile(w,N,k);return new Promise(F=>{function et(){if(V.forEach(function(ut){wt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){F(w);return}setTimeout(et,10)}Vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let an=null;function En(w){an&&an(w)}function Tc(){di.stop()}function Ec(){di.start()}let di=new a1;di.setAnimationLoop(En),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(w){an=w,W.setAnimationLoop(w),w===null?di.stop():di.start()},W.addEventListener("sessionstart",Tc),W.addEventListener("sessionend",Ec),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,R),p=Xt.get(w,v.length),p.init(N),v.push(p),At.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(At),yt=this.localClippingEnabled,j=tt.init(this.clippingPlanes,yt),m=dt.get(w,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&Po(et,N,-1/0,x.sortObjects)}Po(w,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,ot),Wt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Wt&&Et.addToRenderList(m,w),this.info.render.frame++,j===!0&&tt.beginShadows();let k=p.state.shadowsArray;pt.render(k,w,N),j===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let et=N.cameras;if(F.length>0)for(let ut=0,_t=et.length;ut<_t;ut++){let xt=et[ut];Cc(V,F,w,xt)}Wt&&Et.render(w);for(let ut=0,_t=et.length;ut<_t;ut++){let xt=et[ut];Ac(m,w,xt,xt.viewport)}}else F.length>0&&Cc(V,F,w,N),Wt&&Et.render(w),Ac(m,w,N);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,N),te.resetDefaultState(),b=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&tt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Po(w,N,k,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){V&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);let ut=Y.update(w),_t=w.material;_t.visible&&m.push(w,ut,_t,k,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let ut=Y.update(w),_t=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),zt.copy(ut.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(_t)){let xt=ut.groups;for(let Rt=0,Dt=xt.length;Rt<Dt;Rt++){let vt=xt[Rt],Yt=_t[vt.materialIndex];Yt&&Yt.visible&&m.push(w,ut,Yt,k,zt.z,vt)}}else _t.visible&&m.push(w,ut,_t,k,zt.z,null)}}let et=w.children;for(let ut=0,_t=et.length;ut<_t;ut++)Po(et[ut],N,k,V)}function Ac(w,N,k,V){let F=w.opaque,et=w.transmissive,ut=w.transparent;p.setupLightsView(k),j===!0&&tt.setGlobalState(x.clippingPlanes,k),V&&Tt.viewport(I.copy(V)),F.length>0&&hr(F,N,k),et.length>0&&hr(et,N,k),ut.length>0&&hr(ut,N,k),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Cc(w,N,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new dn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?$s:Bn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let et=p.state.transmissionRenderTarget[V.id],ut=V.viewport||I;et.setSize(ut.z,ut.w);let _t=x.getRenderTarget();x.setRenderTarget(et),x.getClearColor(z),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Wt&&Et.render(k);let xt=x.toneMapping;x.toneMapping=ei;let Rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),j===!0&&tt.setGlobalState(x.clippingPlanes,V),hr(w,k,V),A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let vt=0,Yt=N.length;vt<Yt;vt++){let ee=N[vt],ie=ee.object,Oe=ee.geometry,Zt=ee.material,St=ee.group;if(Zt.side===ze&&ie.layers.test(V.layers)){let An=Zt.side;Zt.side=ke,Zt.needsUpdate=!0,Rc(ie,k,V,Oe,Zt,St),Zt.side=An,Zt.needsUpdate=!0,Dt=!0}}Dt===!0&&(A.updateMultisampleRenderTarget(et),A.updateRenderTargetMipmap(et))}x.setRenderTarget(_t),x.setClearColor(z,q),Rt!==void 0&&(V.viewport=Rt),x.toneMapping=xt}function hr(w,N,k){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=w.length;F<et;F++){let ut=w[F],_t=ut.object,xt=ut.geometry,Rt=V===null?ut.material:V,Dt=ut.group;_t.layers.test(k.layers)&&Rc(_t,N,k,xt,Rt,Dt)}}function Rc(w,N,k,V,F,et){w.onBeforeRender(x,N,k,V,F,et),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,N,k,V,w,et),F.transparent===!0&&F.side===ze&&F.forceSinglePass===!1?(F.side=ke,F.needsUpdate=!0,x.renderBufferDirect(k,N,V,F,w,et),F.side=ni,F.needsUpdate=!0,x.renderBufferDirect(k,N,V,F,w,et),F.side=ze):x.renderBufferDirect(k,N,V,F,w,et),w.onAfterRender(x,N,k,V,F,et)}function ur(w,N,k){N.isScene!==!0&&(N=he);let V=wt.get(w),F=p.state.lights,et=p.state.shadowsArray,ut=F.state.version,_t=Mt.getParameters(w,F.state,et,N,k),xt=Mt.getProgramCacheKey(_t),Rt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",Lt),Rt=new Map,V.programs=Rt);let Dt=Rt.get(xt);if(Dt!==void 0){if(V.currentProgram===Dt&&V.lightsStateVersion===ut)return Pc(w,_t),Dt}else _t.uniforms=Mt.getUniforms(w),w.onBeforeCompile(_t,x),Dt=Mt.acquireProgram(_t,xt),Rt.set(xt,Dt),V.uniforms=_t.uniforms;let vt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(vt.clippingPlanes=tt.uniform),Pc(w,_t),V.needsLights=xu(w),V.lightsStateVersion=ut,V.needsLights&&(vt.ambientLightColor.value=F.state.ambient,vt.lightProbe.value=F.state.probe,vt.directionalLights.value=F.state.directional,vt.directionalLightShadows.value=F.state.directionalShadow,vt.spotLights.value=F.state.spot,vt.spotLightShadows.value=F.state.spotShadow,vt.rectAreaLights.value=F.state.rectArea,vt.ltc_1.value=F.state.rectAreaLTC1,vt.ltc_2.value=F.state.rectAreaLTC2,vt.pointLights.value=F.state.point,vt.pointLightShadows.value=F.state.pointShadow,vt.hemisphereLights.value=F.state.hemi,vt.directionalShadowMap.value=F.state.directionalShadowMap,vt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,vt.spotShadowMap.value=F.state.spotShadowMap,vt.spotLightMatrix.value=F.state.spotLightMatrix,vt.spotLightMap.value=F.state.spotLightMap,vt.pointShadowMap.value=F.state.pointShadowMap,vt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Dt,V.uniformsList=null,Dt}function Ic(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ls.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Pc(w,N){let k=wt.get(w);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function gu(w,N,k,V,F){N.isScene!==!0&&(N=he),A.resetTextureUnits();let et=N.fog,ut=V.isMeshStandardMaterial?N.environment:null,_t=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xs,xt=(V.isMeshStandardMaterial?B:M).get(V.envMap||ut),Rt=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Dt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),vt=!!k.morphAttributes.position,Yt=!!k.morphAttributes.normal,ee=!!k.morphAttributes.color,ie=ei;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ie=x.toneMapping);let Oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Zt=Oe!==void 0?Oe.length:0,St=wt.get(V),An=p.state.lights;if(j===!0&&(yt===!0||w!==y)){let je=w===y&&V.id===b;tt.setState(V,w,je)}let $t=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==An.state.version||St.outputColorSpace!==_t||F.isBatchedMesh&&St.batching===!1||!F.isBatchedMesh&&St.batching===!0||F.isBatchedMesh&&St.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&St.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&St.instancing===!1||!F.isInstancedMesh&&St.instancing===!0||F.isSkinnedMesh&&St.skinning===!1||!F.isSkinnedMesh&&St.skinning===!0||F.isInstancedMesh&&St.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&St.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&St.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&St.instancingMorph===!1&&F.morphTexture!==null||St.envMap!==xt||V.fog===!0&&St.fog!==et||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==tt.numPlanes||St.numIntersection!==tt.numIntersection)||St.vertexAlphas!==Rt||St.vertexTangents!==Dt||St.morphTargets!==vt||St.morphNormals!==Yt||St.morphColors!==ee||St.toneMapping!==ie||St.morphTargetsCount!==Zt)&&($t=!0):($t=!0,St.__version=V.version);let ln=St.currentProgram;$t===!0&&(ln=ur(V,N,F));let Hi=!1,qe=!1,Ps=!1,se=ln.getUniforms(),xn=St.uniforms;if(Tt.useProgram(ln.program)&&(Hi=!0,qe=!0,Ps=!0),V.id!==b&&(b=V.id,qe=!0),Hi||y!==w){Tt.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),uf(lt),ff(lt),se.setValue(O,"projectionMatrix",lt)):se.setValue(O,"projectionMatrix",w.projectionMatrix),se.setValue(O,"viewMatrix",w.matrixWorldInverse);let Xn=se.map.cameraPosition;Xn!==void 0&&Xn.setValue(O,It.setFromMatrixPosition(w.matrixWorld)),Ht.logarithmicDepthBuffer&&se.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,qe=!0,Ps=!0)}if(F.isSkinnedMesh){se.setOptional(O,F,"bindMatrix"),se.setOptional(O,F,"bindMatrixInverse");let je=F.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),se.setValue(O,"boneTexture",je.boneTexture,A))}F.isBatchedMesh&&(se.setOptional(O,F,"batchingTexture"),se.setValue(O,"batchingTexture",F._matricesTexture,A),se.setOptional(O,F,"batchingIdTexture"),se.setValue(O,"batchingIdTexture",F._indirectTexture,A),se.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&se.setValue(O,"batchingColorTexture",F._colorsTexture,A));let Ls=k.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Ct.update(F,k,ln),(qe||St.receiveShadow!==F.receiveShadow)&&(St.receiveShadow=F.receiveShadow,se.setValue(O,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(xn.envMap.value=xt,xn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(xn.envMapIntensity.value=N.environmentIntensity),qe&&(se.setValue(O,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&_u(xn,Ps),et&&V.fog===!0&&ct.refreshFogUniforms(xn,et),ct.refreshMaterialUniforms(xn,V,H,Q,p.state.transmissionRenderTarget[w.id]),ls.upload(O,Ic(St),xn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ls.upload(O,Ic(St),xn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(O,"center",F.center),se.setValue(O,"modelViewMatrix",F.modelViewMatrix),se.setValue(O,"normalMatrix",F.normalMatrix),se.setValue(O,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let je=V.uniformsGroups;for(let Xn=0,qn=je.length;Xn<qn;Xn++){let Lc=je[Xn];D.update(Lc,ln),D.bind(Lc,ln)}}return ln}function _u(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,N,k){wt.get(w.texture).__webglTexture=N,wt.get(w.depthTexture).__webglTexture=k;let V=wt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let k=wt.get(w);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,k=0){R=w,T=N,E=k;let V=!0,F=null,et=!1,ut=!1;if(w){let xt=wt.get(w);if(xt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(xt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(xt.__hasExternalTextures)A.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let vt=w.depthTexture;if(xt.__boundDepthTexture!==vt){if(vt!==null&&wt.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);let Dt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?F=Dt[N][k]:F=Dt[N],et=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[k]:F=Dt,I.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else I.copy(gt).multiplyScalar(H).floor(),L.copy(Pt).multiplyScalar(H).floor(),U=Bt;if(Tt.bindFramebuffer(O.FRAMEBUFFER,F)&&V&&Tt.drawBuffers(w,F),Tt.viewport(I),Tt.scissor(L),Tt.setScissorTest(U),et){let xt=wt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,k)}else if(ut){let xt=wt.get(w.texture),Rt=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,k||0,Rt)}b=-1},this.readRenderTargetPixels=function(w,N,k,V,F,et,ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){Tt.bindFramebuffer(O.FRAMEBUFFER,_t);try{let xt=w.texture,Rt=xt.format,Dt=xt.type;if(!Ht.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&k>=0&&k<=w.height-F&&O.readPixels(N,k,V,F,Ft.convert(Rt),Ft.convert(Dt),et)}finally{let xt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(w,N,k,V,F,et,ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){let xt=w.texture,Rt=xt.format,Dt=xt.type;if(!Ht.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&k>=0&&k<=w.height-F){Tt.bindFramebuffer(O.FRAMEBUFFER,_t);let vt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,vt),O.bufferData(O.PIXEL_PACK_BUFFER,et.byteLength,O.STREAM_READ),O.readPixels(N,k,V,F,Ft.convert(Rt),Ft.convert(Dt),0);let Yt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,Yt);let ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hf(O,ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,vt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,et),O.deleteBuffer(vt),O.deleteSync(ee),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,k=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-k),F=Math.floor(w.image.width*V),et=Math.floor(w.image.height*V),ut=N!==null?N.x:0,_t=N!==null?N.y:0;A.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,ut,_t,F,et),Tt.unbindTexture()},this.copyTextureToTexture=function(w,N,k=null,V=null,F=0){w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,k=null);let et,ut,_t,xt,Rt,Dt,vt,Yt,ee,ie=w.isCompressedTexture?w.mipmaps[F]:w.image;k!==null?(et=k.max.x-k.min.x,ut=k.max.y-k.min.y,_t=k.isBox3?k.max.z-k.min.z:1,xt=k.min.x,Rt=k.min.y,Dt=k.isBox3?k.min.z:0):(et=ie.width,ut=ie.height,_t=ie.depth||1,xt=0,Rt=0,Dt=0),V!==null?(vt=V.x,Yt=V.y,ee=V.z):(vt=0,Yt=0,ee=0);let Oe=Ft.convert(N.format),Zt=Ft.convert(N.type),St;N.isData3DTexture?(A.setTexture3D(N,0),St=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),St=O.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),St=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let An=O.getParameter(O.UNPACK_ROW_LENGTH),$t=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ln=O.getParameter(O.UNPACK_SKIP_PIXELS),Hi=O.getParameter(O.UNPACK_SKIP_ROWS),qe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ie.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Rt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt);let Ps=w.isDataArrayTexture||w.isData3DTexture,se=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let xn=wt.get(w),Ls=wt.get(N),je=wt.get(xn.__renderTarget),Xn=wt.get(Ls.__renderTarget);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,je.__webglFramebuffer),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<_t;qn++)Ps&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,F,Dt+qn),w.isDepthTexture?(se&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,F,ee+qn),O.blitFramebuffer(xt,Rt,et,ut,vt,Yt,et,ut,O.DEPTH_BUFFER_BIT,O.NEAREST)):se?O.copyTexSubImage3D(St,F,vt,Yt,ee+qn,xt,Rt,et,ut):O.copyTexSubImage2D(St,F,vt,Yt,ee+qn,xt,Rt,et,ut);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else se?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(St,F,vt,Yt,ee,et,ut,_t,Oe,Zt,ie.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(St,F,vt,Yt,ee,et,ut,_t,Oe,ie.data):O.texSubImage3D(St,F,vt,Yt,ee,et,ut,_t,Oe,Zt,ie):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,vt,Yt,et,ut,Oe,Zt,ie.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,vt,Yt,ie.width,ie.height,Oe,ie.data):O.texSubImage2D(O.TEXTURE_2D,F,vt,Yt,et,ut,Oe,Zt,ie);O.pixelStorei(O.UNPACK_ROW_LENGTH,An),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$t),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ln),O.pixelStorei(O.UNPACK_SKIP_ROWS,Hi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qe),F===0&&N.generateMipmaps&&O.generateMipmap(St),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,N,k=null,V=null,F=0){return w.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,k,V,F)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Tt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Ri=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _l=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,u=$e,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new re,Bh=new re,Dr=[],zh=new zn,o3=new re,Bs=new jt,zs=new Ai,no=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o3)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),zh.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),zs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),Bh.multiplyMatrices(n,is),Bs.matrixWorld=Bh,Bs.raycast(t,Dr);for(let o=0,a=Dr.length;o<a;o++){let l=Dr[o];l.instanceId=r,l.object=this,e.push(l)}Dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(s*this.count),s,this.count,Vl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ri=class extends Ve{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,l=new re;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ur=new P,ca=new ql,ha=new ql,ua=new ql,ms=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ur.subVectors(s[0],s[1]).add(s[0]),c=Ur);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ur),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ca.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),ha.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),ua.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ha.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ua.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ca.calc(l),ha.calc(l),ua.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function a3(i,t){let e=1-i;return e*e*t}function l3(i,t){return 2*(1-i)*i*t}function c3(i,t){return i*i*t}function Gs(i,t,e,n){return a3(i,t)+l3(i,e)+c3(i,n)}function h3(i,t){let e=1-i;return e*e*e*t}function u3(i,t){let e=1-i;return 3*e*e*i*t}function f3(i,t){return 3*(1-i)*i*i*t}function d3(i,t){return i*i*i*t}function Ws(i,t,e,n,s){return h3(i,t)+u3(i,e)+f3(i,n)+d3(i,s)}var vl=class extends pn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ws(t,s.x,r.x,o.x,a.x),Ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends pn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ws(t,s.x,r.x,o.x,a.x),Ws(t,s.y,r.y,o.y,a.y),Ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends pn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends pn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y),Gs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(kh(a,l.x,c.x,u.x,d.x),kh(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},p3=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:ms,CubicBezierCurve:vl,CubicBezierCurve3:yl,EllipseCurve:io,LineCurve:Ml,LineCurve3:Sl,QuadraticBezierCurve:bl,QuadraticBezierCurve3:so,SplineCurve:wl});var ro=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,u=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2));function S(){let x=new P,C=new P,T=0,E=(e-t)/n;for(let R=0;R<=r;R++){let b=[],y=R/r,I=y*(e-t)+t;for(let L=0;L<=s;L++){let U=L/s,z=U*l+a,q=Math.sin(z),G=Math.cos(z);C.x=I*q,C.y=-y*n+m,C.z=I*G,d.push(C.x,C.y,C.z),x.set(q,E,G).normalize(),h.push(x.x,x.y,x.z),f.push(U,1-y),b.push(g++)}_.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let y=_[b][R],I=_[b+1][R],L=_[b+1][R+1],U=_[b][R+1];(t>0||b!==0)&&(u.push(y,I,U),T+=3),(e>0||b!==r-1)&&(u.push(I,L,U),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){let C=g,T=new bt,E=new P,R=0,b=x===!0?t:e,y=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*y,0),h.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let z=L/s*l+a,q=Math.cos(z),G=Math.sin(z);E.x=b*G,E.y=m*y,E.z=b*q,d.push(E.x,E.y,E.z),h.push(0,y,0),T.x=q*.5+.5,T.y=G*.5*y+.5,f.push(T.x,T.y),g++}for(let L=0;L<s;L++){let U=C+L,z=I+L;x===!0?u.push(z,z+1,U):u.push(z+1,z,U),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},en=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new P,x=new P,C=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],x),f(e[T+2],C),l(v,x,C,S)}function l(S,v,x,C){let T=C+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let b=S.clone().lerp(x,R/T),y=v.clone().lerp(x,R/T),I=T-R;for(let L=0;L<=I;L++)L===0&&R===T?E[R][L]=b:E[R][L]=b.clone().lerp(y,L/I)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){let y=Math.floor(b/2);b%2===0?(h(E[R][y+1]),h(E[R+1][y]),h(E[R][y])):(h(E[R][y+1]),h(E[R+1][y+1]),h(E[R+1][y]))}}function c(S){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(S),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let S=new P;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let x=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(x,1-C)}g(),d()}function d(){for(let S=0;S<o.length;S+=6){let v=o[S+0],x=o[S+2],C=o[S+4],T=Math.max(v,x,C),E=Math.min(v,x,C);T>.9&&E<.1&&(v<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function f(S,v){let x=S*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let S=new P,v=new P,x=new P,C=new P,T=new bt,E=new bt,R=new bt;for(let b=0,y=0;b<r.length;b+=9,y+=6){S.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),T.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),C.copy(S).add(v).add(x).divideScalar(3);let I=m(C);_(T,y+0,S,I),_(E,y+2,v,I),_(R,y+4,x,I)}}function _(S,v,x,C){C<0&&S.x===1&&(o[v]=S.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var oo=class i extends Tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ii=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,h=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(T+x,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let v=u[p][S+1],x=u[p][S],C=u[p+1][S],T=u[p+1][S+1];(p!==0||o>0)&&f.push(v,x,T),(p!==n-1||l<Math.PI)&&f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ao=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new P,d=new P,h=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zs=class i extends de{constructor(t=new so(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new bt,u=new P,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),S(),p()}function m(v){u=t.getPointAt(v/e,u);let x=o.normals[v],C=o.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);l.x=b*x.x+R*C.x,l.y=b*x.y+R*C.y,l.z=b*x.z+R*C.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let C=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),E=(s+1)*v+x,R=(s+1)*(v-1)+x;g.push(C,T,R),g.push(T,E,R)}}function S(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new p3[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var gs=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=e1,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Nr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function m3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-n;break;case Wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*n-e;break;case Wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,S=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[c+C]+v*o[l+C]+x*o[d+C];return r}},Al=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Cl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&m3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[h+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Qa;var Pi=class extends gn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Vr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends gn{};Rl.prototype.ValueTypeName="color";var Il=class extends gn{};Il.prototype.ValueTypeName="number";var Pl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends gn{InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends gn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Vr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends gn{};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},g3=new Dl,Ul=class{constructor(t){this.manager=t!==void 0?t:g3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ho=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fa=new re,Vh=new P,Hh=new P,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fl=class extends Nl{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yl="\\[\\]\\.:\\/",_3=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",x3="[^"+Yl.replace("\\.","")+"]",v3=/((?:WC+[\/:])*)/.source.replace("WC",Zl),y3=/(WCOD+)?/.source.replace("WCOD",x3),M3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),S3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),b3=new RegExp("^"+v3+y3+M3+S3+"$"),w3=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_3,"")}static parseTrackName(t){let e=b3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Ol;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{sin:_o,cos:d1,PI:f1}=Math,kn=14948144,Di=16775922,T3=34896,Qs=1516338,go=8556701,E3=[T3,Di,kn],p1=[[610,"RETTIFILO",-1],[1820,"ROGGIA",1],[3630,"ASCARI",1],[4810,"PARABOLICA",-1]],$l=[[-205,180,-1,!0],[475,603,-1,!1],[625,700,1,!1],[1700,1820,1,!1],[1920,2e3,-1,!1],[3520,3620,1,!1],[3710,3835,-1,!1],[4660,4820,-1,!1],[4830,5190,-1,!1],[5220,5510,-1,!0]];function m1(i){return p1.some(([t])=>i>t-50&&i<t+(t===4810?410:t===3630?245:110))}function g1(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ri(n);return s.colorSpace=Se,s.anisotropy=4,new be({map:s,side:ze})}function A3(i){return g1(1024,512,(t,e,n)=>{t.fillStyle="#451821",t.fillRect(0,0,e,n);for(let s=0;s<14;s++){let r=s*36;for(let o=0;o<47;o++){let a=o*22+i()*5,l=r+i()*8,c=i()<.78?"#ec1429":["#fff4cd","#132649","#ffb614","#941422"][Math.floor(i()*4)];t.fillStyle=c,t.fillRect(a,l+14,19,23),i()<.36&&(t.fillRect(a-2,l+2,4,19),t.fillRect(a+17,l+2,4,19)),t.fillStyle=i()<.75?"#ffc591":"#995840",t.fillRect(a+4,l+4,11,11),t.fillStyle=i()<.65?"#ba001b":"#29151c",t.fillRect(a+3,l,14,6)}}for(let s of[70,670])for(let r=0;r<3;r++)t.fillStyle=["#009550","#fff","#ec1029"][r],t.fillRect(s+80*r,s===70?160:295,80,113)})}function _1({box:i,add:t,at:e,point:n,path:s,gradeAt:r,length:o}){let a=814,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=(v,x,C,T,E,R,b)=>{let y=e(v),I=n(y,x,C);i(I.x,I.y,I.z,T,E,R,b,-Math.atan(r(v)),y.h)},u=[],d=[],h=[],f=[],g=[],_=[];function m(v,x,C,T,E,R){c(v,x*C,T-1.6,.105,3.8,.105,go);let b=e(v),y=n(b,x*C,T),I=b.h+x*.78;for(let L=0;L<6;L++)for(let[U,z]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let q=(L+U)/6;h.push(y.x+q*E*Math.cos(I),y.y-E*.6*z,y.z-q*E*Math.sin(I)),f.push(...new Nt(R?E3[Math.floor(L/2)]:kn).toArray()),g.push(q,v*.18)}}for(let[v,x,C,T]of $l)for(let E=v;E<x;E+=12){let R=e(E),b=e(E+12),y=n(R,C*26);if(!s.some(I=>(I.x-y.x)**2+(I.z-y.z)**2<21**2)){c(E+6,C*25,-1,12.4,6,16,Qs),c(E+6,C*33,3,12.3,17,1.3,go),c(E+6,C*17,2,12.3,1.6,.8,kn);for(let[I,L]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let U=n(I?b:R,C*(17+16*L),2.6+10*L);u.push(U.x,U.y,U.z),d.push(I*.5+Math.floor((E-v)/12)%2*.5,L)}for(let I=0;I<9;I++){let L=(I+.5)/9,U=n(R,C*16.9),z=n(b,C*16.9),q=U.x+(z.x-U.x)*L,G=U.z+(z.z-U.z)*L,Q=U.y+(z.y-U.y)*L+3.1+l()*.28,H=[kn,kn,kn,Di,11077400,15938343,16502305][Math.floor(l()*7)],it=(ot,gt,Pt,Bt,X)=>i(q+ot*d1(R.h),Q+gt,G-ot*_o(R.h),Pt,Bt,.42,X,0,R.h);it(0,0,.72,1.12,H),it(0,.77,.39,.45,I%3?16760455:10378810),I%2===0&&(it(-.45,.64,.18,1.12,H),it(.45,.64,.18,1.12,H),it(0,1.26,1.12,.19,I%4?kn:Di))}T&&(c(E,C*31,9,.55,17,.55,Di),c(E+6,C*24,16,12.5,.7,21,Qs),c(E+6,C*13.6,15.85,12.5,.65,.3,kn)),m(E+3,C,18,6,3.9,l()<.52),m(E+8,C,27,12,4.7,l()<.34),T||m(E+1,C,32,16,5.6,!0)}}for(let v=-240;v<165;v+=12){c(v,25,3,12.3,14,16,Di),c(v,16.9,2,10.5,4,.45,Qs),c(v,16.6,4.6,12.4,.85,.55,kn);for(let x of[6.8,10.2])c(v,25,x,12,3,17,2314866),c(v,25,x+1.6,12.3,.52,19,Di)}let p=n(e(200),32);for(let v=0;v<5;v++)t(new mn(8,8,3.6,16),2446200,p.x,p.y+2+v*4,p.z),t(new mn(9,9,.6,16),Di,p.x,p.y+4+v*4,p.z);for(let[v,x,C]of p1){let T=v-215;c(T,0,8.5,1.4,2.6,26,Qs);for(let E of[-1,1])c(T,12*E,4,1,8,1,go);_.push([T,0,8.5,25,2.35,x]);for(let E of[150,100,50])c(v-E,C*12.3,1.7,.2,3.4,.2,go),_.push([v-E,C*12.3,3.35,3.7,2,String(E)])}_.push([0,0,8,22,2.4,"MONZA"],[5370,0,8.5,25,2.6,"FORZA TIFOSI!"]);for(let v of[-1,1])c(5370,12*v,4,.8,8,.8,Qs);let S=new oo(1,0);for(let v=0;v<o;v+=11)for(let x of[-1,1]){let C=20+l()*12;if($l.some(([y,I,L])=>L===x&&[v,v-o].some(U=>U>y-12&&U<I+22))||x===1&&(v<240||v>o-265))continue;let T=e(v),E=n(T,C*x);if(s.some(y=>(y.x-E.x)**2+(y.z-E.z)**2<21**2))continue;let R=7+l()*7,b=5+l()*4;i(E.x,E.y+2,E.z,1.1,R+6,1.1,6768690),t(S.clone().scale(b,b*1.25,b),[2121017,4228396,2126668,7379505][Math.floor(l()*4)],E.x,E.y+R,E.z,0,l()*3)}return v=>{let x=(L,U,z,q,G)=>{let Q=new de;Q.setAttribute("position",new kt(L,3)),Q.setAttribute(U,new kt(z,q));let H=new jt(Q,G);return v.add(H),Q};x(u,"uv",d,2,A3(l));let T=x(h,"color",f,3,new be({vertexColors:!0,side:ze})).attributes.position;T.setUsage(i1);let E=[],R=[],b=_.length,y=g1(1024,b*96,(L,U)=>{_.forEach(([z,q,G,Q,H,it],ot)=>{let gt=/^\d/.test(it);if(L.fillStyle=gt?"#fff":"#c70823",L.fillRect(0,ot*96,U,96),!gt)for(let Bt=0;Bt<3;Bt++)L.fillStyle=["#008a52","#fff","#ed1936"][Bt],L.fillRect(Bt*45,ot*96,45,96);L.fillStyle=gt?"#12162b":"#fff",L.textAlign="center",L.font="italic 900 79px sans-serif",L.save(),L.translate(U/2,ot*96+76),L.scale(gt?6:1.2,1),L.fillText(it,0,0,gt?150:590),L.restore();let Pt=e(z-.91);for(let[Bt,X]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let j=n(Pt,q+(Bt-.5)*Q,G+(X-.5)*H);E.push(j.x,j.y,j.z),R.push(.002+Bt*.996,1-(ot+.98-X*.96)/b)}})});x(E,"uv",R,2,y);let I=-1;return L=>{let U=Math.floor(L*24);if(U!==I){I=U;for(let z=0;z<T.count;z++){let q=g[z*2];T.setY(z,h[z*3+1]+q*.46*Math.sin(U*.28+g[z*2+1]-q*5))}T.needsUpdate=!0}}}}function x1(i){let n=i.createBuffer(1,132300,22050),s=n.getChannelData(0);for(let[a,l,c]of[[420,85,.28],[790,120,.37],[1240,210,.16],[2600,550,.13]]){let u=Math.exp(-Math.PI*l/22050),d=2*u*d1(2*f1*a/22050),h=u*u,f=0,g=0;for(let _=0;_<132300;_++){let m=d*f-h*g+(Math.random()-.5)*(1-u);g=f,f=m,s[_]+=m*c*(.8+.2*_o(_*2*f1*(a%13+3)/132300))}}for(let a=0;a<450;a++){let l=Math.floor(Math.random()*132300);for(let c=0;c<600;c++)s[(l+c)%132300]+=(Math.random()-.5)*.11*Math.exp(-c/120)}let r=i.createBufferSource(),o=i.createGain();return o.gain.value=0,r.buffer=n,r.loop=!0,r.connect(o).connect(i.destination),r.start(),{update(a,l){let c=1/0;for(let[d,h]of $l)c=Math.min(c,Math.max(0,d-a,a-h),Math.max(0,d-a+5793,a-5793-h));let u=Math.max(0,1-c/105)*(.26+.08*_o(l*2.7)+.035*_o(l*6));o.gain.setTargetAtTime(u,i.currentTime,.12)},mute(){o.gain.cancelScheduledValues(i.currentTime),o.gain.value=0},dispose(){r.stop(),r.disconnect(),o.disconnect()}}}var Jl=[[480,.1,-.05],[660,-12,-.077],[828,-24.6,-.068],[875,-26.6,0],[915,-23.8,.14],[980,-13.6,.17],[1080,2.9,.16],[1128,10.1,.135],[1175,13.4,.015],[1260,14.4,.014],[1430,17,.018],[1670,23,.038]];function M1(i,t){if(i<=480||i>=1670)return t;let e=Jl.findIndex(h=>h[0]>i),[n,s,r]=Jl[e-1],[o,a,l]=Jl[e],c=(i-n)/(o-n),u=s+(a-s)*c*c*(3-2*c)+(o-n)*c*(1-c)*(r*(1-c)-l*c),d=Math.min(1,(i-480)/150,(1670-i)/225);return t+(u-t)*d*d*(3-2*d)}var ys=16118503,Kl=14688306,v1=16763163,oi=1517110,y1=3298153,{cos:Ms,sin:Ss,atan:C3,PI:R3}=Math,S1=[[680,"EAU ROUGE"],[1470,"KEMMEL"],[2100,"LES COMBES"],[4130,"POUHON"],[6480,"SPA \u2022 FRANCORCHAMPS"]];function b1({at:i,point:t,path:e,box:n,add:s,gradeAt:r}){let o=27,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function l(g,_,m,p,S,v,x,C=!0){let T=i(g),E=t(T,_,m);n(E.x,E.y,E.z,p,S,v,x,C?-C3(r(g)):0,T.h)}function c(g,_,m){for(let p=g;p<_;p+=10){l(p,m*30,-1,10.3,12,9,oi);for(let S=0;S<5;S++){let v=m*(18+S*2.7);l(p,v,.7+S*1.35,10.25,3.6,3.1,8688537),l(p,v,2.5+S*1.35,10.3,.48,3.2,S%2?2967651:3364470);for(let x=0;x<6;x++)l(p-4+x*1.6,v,3.1+S*1.35,1.3,.82,1,[Kl,ys,v1,1136528,oi][Math.floor(a()*5)])}l(p,31*m,7,1,16,1,oi,!1),l(p,25*m,14,10.5,.75,20,2702675),l(p,15*m,13.8,10.5,.95,.45,ys)}}c(-135,65,-1),c(540,650,-1),c(975,1095,-1),c(6760,6810,1);for(let[g,_,m]of[[-160,105,3],[425,660,2]])for(let p=g;p<_;p+=12){l(p,25,2,12.4,11,16,ys),l(p,16.9,2,10,4,.4,oi),l(p,16.6,4.4,12.2,.65,.6,Kl);for(let S=1;S<m;S++)l(p,25,3+S*3.6,12.2,3.4,16.6,y1),l(p,25,4.8+S*3.6,12.5,.45,18.5,ys)}let u=i(968),d=t(u,35,3);n(d.x,d.y-3,d.z,20,16,13,10309680,0,u.h);for(let g of[-1,1]){let _=t(u,35+g*3.8,9.7);n(_.x,_.y,_.z,22,.55,9,2897218,0,u.h,g*.46)}for(let g=-2;g<=2;g++)n(d.x+g*3.7*Ms(u.h)+6.6*Ss(u.h),d.y+2,d.z-g*3.7*Ss(u.h)+6.6*Ms(u.h),2,2,.2,ys,0,u.h);for(let g of[-1,1]){for(let _=-1;_<=1;_++){let m=_*3.4;n(d.x+g*10.1*Ms(u.h)+m*Ss(u.h),d.y+2,d.z-g*10.1*Ss(u.h)+m*Ms(u.h),.2,2.6,1.9,y1,0,u.h)}n(d.x+g*10.15*Ms(u.h),d.y-1,d.z-g*10.15*Ss(u.h),.35,.4,13.2,ys,0,u.h)}for(let[g]of S1){for(let _ of[-1,1])l(g,12*_,4,1.15,8,1.15,oi,!1);l(g,0,8.35,1.6,2.9,26,oi,!1)}let h=[new en(1,1,5),new en(1,1,4)],f=[1460285,2122564,2846800,1392693,4423240];for(let g=0;g<7004;g+=g>650&&g<1600?5:12)for(let _ of[-1,1]){let m=i(g);for(let p=0;p<2;p++){let S=_*((p?51:20)+a()*(p?34:14));if(!p&&(g<200||g>6750||g>395&&g<690||g>930&&g<1110))continue;let v=t(m,S);if(e.some((E,R)=>R%3===0&&(E.x-v.x)**2+(E.z-v.z)**2<19**2))continue;let x=12+a()*12+(p?10:0),C=4+a()*4;if(!p&&(g>610&&g<1540||g%3===0)){let E=x*.85;n(v.x,v.y-.5,v.z,.75,12,.75,5650218);for(let R=0;R<3;R++){let b=C*(.96-R*.18),y=h[0].clone().scale(b,E*.53,b);s(y,f[(o>>>8)%3+R],v.x,v.y+E*(.32+.24*R),v.z,0,R*.55)}continue}let T=h[p].clone().scale(C,x+12,C);s(T,f[Math.floor(a()*f.length)],v.x,v.y+x/2-6,v.z,0,a()*R3)}}for(let g of[175,790,1195,2010,3350,4920,6570])for(let _=0;_<6;_++){let m=g+_*9;l(m,-14,4,.12,8,.12,oi,!1);for(let p=0;p<3;p++)l(m,-14.5-p,7,.1,2.3,1,[oi,v1,Kl][p],!1)}}function w1(i,t){for(let[e,n]of S1){let s=document.createElement("canvas");s.width=1024,s.height=112;let r=s.getContext("2d");r.fillStyle="#132136",r.fillRect(0,0,1024,112);for(let c of[0,906])for(let u=0;u<3;u++)r.fillStyle=["#050711","#ffd51a","#ef2330"][u],r.fillRect(c+39*u,0,39,112);r.font="italic 900 68px sans-serif",r.textAlign="center",r.fillStyle="white",r.fillText(n,512,81,750);let o=new ri(s);o.colorSpace=Se;let a=new jt(new Ue(.04,2.72,25.9),new be({map:o})),l=t(e);a.rotation.y=l.h,a.position.set(l.x+.85*Ms(l.h),l.y+8.35,l.z-.85*Ss(l.h)),i.add(a)}}var js=[[0,0],[150,1],[265,3],[340,9],[560,28],[790,39],[870,40],[990,37],[1130,26],[1200,22],[1310,16],[1380,13],[1500,6],[1550,5],[1790,5],[1920,4],[2070,0],[2160,-1],[2370,0],[2540,-1],[2880,-1],[3040,-1],[3200,0],[3337,0]];function E1(i){let t=(i-Math.floor(i))*3337,e=js.findIndex(([h])=>h>t),[n,s]=js[e-1],[r,o]=js[e],a=(t-n)/(r-n),[l,c]=js[e-2]??[n-100,s],[u,d]=js[e+1]??[r+100,o];return s+(o-s)*a*a*(3-2*a)+(r-n)*a*(1-a)*((1-a)*(o-c)/(r-l)-a*(d-s)/(u-n))}var xo=1518406,tr=16772819,Ql=15609925,T1=3371658,Vn=16777215,{cos:ai,sin:li,PI:jl}=Math;function A1({box:i,add:t,at:e,point:n,path:s,length:r}){let o=new wn(1100,1150);t(o,237241,270,-3.3,-475,0,0,-jl/2);function a(h,f,g,_){let m=(p,S,v,x,C,T,E)=>i(h+_*(p*ai(g)+v*li(g)),S,f+_*(v*ai(g)-p*li(g)),x*_,C,T*_,E,0,g);m(0,-1.7,0,23,3.8,6,Vn),m(0,.1,0,22,.55,6.1,xo),m(0,.6,0,23,.5,6.4,tr),m(1,1.8,0,15,2,5.5,Vn),m(1,2.5,0,15.2,.9,5.6,T1),m(1,3.2,0,16,.5,6,Vn),m(2,4.2,0,10,1.7,4.5,xo),m(2,5,0,11,.4,5,Vn),m(3,6.9,0,.2,4,.2,Vn),m(4,8.2,0,2,.8,.15,Ql),m(4,7.5,0,2,.6,.15,Vn),m(1,5.85,0,4,.85,2,Vn),m(1,6.6,0,1.3,1,1.3,Vn)}for(let h=0;h<16;h++)a(-184,-165-h*16,.14,.82+h%4*.14),a(-110+h*17,-117-Math.max(0,h-12)*4,jl/2,1+h%3*.14),h%2===0&&a(-55+h*20,-264,.55,1.5);for(let h=0;h<100;h++)i(-160+h*79%500,-3.23,-140-h*43%400,2+h%8,.025,.42,7728619);let l=[16766882,16182757,15243899,16303728,15780792];function c(h,f,g,_,m){let p=(v,x,C,T,E,R,b)=>i(h.x+v*ai(f)+C*li(f),h.y+x,h.z+C*ai(f)-v*li(f),T,E,R,b,0,f),S=l[g%5];p(0,m*1.65-6,0,_,m*3.3+12,15,S);for(let v=0;v<m;v++)p(0,v*3.3+1.6,0,_*.91,1.9,15.15,T1),p(0,v*3.3+2.9,0,_+.8,.4,17,tr);for(let v=-1;v<2;v++)p(v*_*.28,m*1.65,0,.61,m*3.3,15.4,S);p(0,3.25,0,_,1,18,g%2?Ql:1214865),p(0,m*3.3+.7,0,_*.64,1.4,10,tr)}let u=(h,f)=>!s.some(g=>(g.x-h.x)**2+(g.z-h.z)**2<f*f);for(let h=0;h<r/25;h++){let f=h*25,g=e(f);for(let _ of[-1,1]){if(f>1480&&f<3050&&_<0||f>1530&&f<1910)continue;let m=n(g,_*28);u(m,25)&&c(m,g.h,h+(_+1),22,4+h*7%6)}if(h%2===0){let _=n(g,-68);(f<1450||f>3100)&&u(_,40)&&c(_,g.h,h,36,9+h%8)}}let d=e(895);for(let h of[-1,1]){let f=n(d,h*37);if(u(f,26))for(let g of[-1,1]){let _=f.x+g*14*ai(d.h),m=f.z-g*14*li(d.h);i(_,f.y+9,m,10,27,10,tr,0,d.h),t(new mn(4,6,5,8),3503473,_,f.y+25,m),t(new en(4,8,8),2839390,_,f.y+31,m),i(_,f.y+36,m,.3,4,.3,16757760)}}for(let h of[2460,3050]){let f=e(h);for(let g of[-1,1]){let _=n(f,g*12);i(_.x+ai(f.h),_.y+4,_.z-li(f.h),.65,8,.65,xo,0,f.h)}}for(let h of[220,1070,1220,1920,2e3,2350,2890]){let f=e(h),g=n(f,-12.7);i(g.x,g.y+2,g.z,.2,4,.2,xo),i(g.x,g.y+3.6,g.z,.22,1.8,2.4,Ql,0,f.h),i(g.x,g.y+3.6,g.z,.26,.56,2.4,Vn,0,f.h)}for(let h=0;h<r;h+=36){if(h>1520&&h<1930)continue;let f=n(e(h),h>2450&&h<3e3?-16:16);if(u(f,14)){i(f.x,f.y+2,f.z,.47,10,.47,9198647);for(let g=0;g<7;g++){let _=g*2*jl/7;t(new en(.92,5,4),g%2?43127:27221,f.x+2*ai(_),f.y+6.6,f.z-2*li(_),-1.86,_)}}}for(let h=1540;h<1900;h+=5){let f=e(h);i(f.x,f.y+7.6,f.z,7,1.2,32,2503494,0,f.h);let g=n(f,13.7);i(g.x,f.y+3.4,g.z,7,7.4,1.2,6647944,0,f.h);for(let _ of[-1,1]){let m=n(f,_*7);i(m.x,f.y+6.92,m.z,4.7,.18,.55,16774834,0,f.h)}if(h%15===0){let _=n(f,-13.7);i(_.x,f.y+3.4,_.z,1.6,7.4,1.2,tr,0,f.h)}h%30===0&&c({...f,y:f.y+19},f.h,h,32,3)}}function C1(i,t){let e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");n.fillStyle="#d91136",n.fillRect(0,0,1024,96),n.fillStyle="white",n.font="italic 900 68px sans-serif",n.textAlign="center",n.fillText("M O N A C O    /    A P E X   G P",512,73);let s=new ri(e);s.colorSpace=Se;let r=new be({map:s});for(let o of[0,1540,2460,3050]){let a=t(o),l=new jt(new Ue(.8,2.1,25),r);l.rotation.y=a.h,l.position.set(a.x+ai(a.h),a.y+(o===1540?7:8),a.z-li(a.h)),i.add(l)}}var R1={"es-2026":[0,-1,-3,-5,-7,-8,-7,-6,-4,-2,-2,-3,-6,-9,-13,-16,-17,-17,-16,-13,-9,-6,-2,1,5,8,11,13,16,19,21,24,27,30,33,36,39,42,45,49,52,56,59,62,65,69,72,76,78,80,82,85,88,92,96,100,104,107,110,113,115,117,119,120,120,122,125,133,144,156,162,159,150,139,132,131,137,147,160,174,188,201,211,218,220,216,209,200,192,187,185,186,186,186,187,187,186,184,177,169,158,147,137,129,124,122,123,125,127,128,127,124,119,113,106,100,93,88,84,81,81,81,82,80,76,69,61,55,54,58,67,76,83,86,85,81,77,74,73,74,77,82,88,93,99,105,113,122,133,142,150,155,158,157,152,143,131,117,106,98,93,91,91,92,95,102,113,128,144,156,164,168,171,174,178,179,175,166,151,133,115,98,84,73,65,57,51,44,36,30,28,34,48,64,78,83,79,66,51,37,25,18,12,8,5,3,1,0,0,0,-1,-1,-2,-3,-4,-4,-3,-2,-1,-1,-3,-5,-7,-8,-8,-6,-5,-3,-2,-2,-2,-4,-5,-6,-6,-5,-3,-2,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,-1,-2,-3,-4,-4,-3,-2,-1,0,0,0],"it-1922":[0,0,0,-1,-1,-2,-2,-1,0,2,4,6,8,9,11,12,13,13,13,12,11,9,7,6,6,7,9,12,16,19,23,26,29,32,35,38,41,45,48,51,54,58,62,66,70,74,77,80,83,85,87,88,88,87,85,81,77,72,68,64,63,63,66,70,74,78,81,82,82,82,80,79,78,77,77,78,80,82,85,88,91,94,96,98,100,100,100,98,97,95,92,89,86,83,81,78,76,74,73,72,73,74,76,79,83,88,92,97,101,104,105,105,104,100,95,88,80,71,62,53,46,41,39,39,42,47,54,62,70,79,86,93,99,103,105,107,107,107,106,106,106,106,106,107,107,107,106,105,104,103,102,102,101,101,101,100,99,98,96,94,90,87,84,82,81,82,84,87,90,92,93,92,90,87,83,78,73,68,63,58,55,52,50,49,49,49,49,49,48,46,44,41,38,35,32,28,23,18,13,8,3,-1,-5,-9,-13,-17,-22,-26,-31,-36,-40,-43,-46,-47,-47,-45,-43,-39,-35,-31,-27,-23,-21,-19,-19,-20,-23,-27,-31,-36,-41,-45,-49,-52,-54,-56,-57,-58,-58,-58,-57,-56,-54,-52,-50,-49,-48,-48,-49,-52,-55,-58,-61,-64,-65,-65,-64,-63,-60,-57,-54,-51,-48,-45,-43,-41,-38,-36,-34,-32,-30,-29,-28,-26,-25,-23,-22,-20,-19,-17,-15,-13,-11,-9,-7,-6,-4,-2,-1],"be-1925":[0,6,13,21,29,37,45,53,60,66,70,72,73,72,69,65,60,55,48,41,34,27,20,12,4,-5,-15,-26,-38,-52,-66,-81,-97,-114,-131,-148,-164,-180,-194,-207,-218,-227,-234,-239,-241,-241,-238,-233,-226,-217,-205,-192,-177,-161,-143,-124,-105,-85,-64,-44,-24,-4,15,34,51,68,84,100,114,127,140,151,161,170,177,184,190,195,199,203,207,211,215,220,225,231,238,246,254,264,273,283,293,304,314,323,332,340,348,355,361,367,372,377,382,387,392,396,400,404,408,411,414,417,419,423,426,431,436,442,449,456,463,470,477,482,486,488,489,488,486,482,477,470,463,455,447,437,427,417,406,395,383,372,361,351,341,333,325,318,312,305,298,290,280,269,255,239,220,200,178,155,132,108,86,65,44,25,8,-8,-24,-38,-51,-64,-76,-89,-101,-113,-125,-137,-150,-163,-177,-191,-205,-220,-236,-251,-267,-282,-298,-312,-326,-339,-351,-362,-372,-381,-388,-395,-400,-405,-408,-411,-412,-412,-411,-409,-407,-403,-399,-396,-392,-389,-387,-386,-386,-387,-390,-394,-399,-405,-411,-416,-422,-426,-430,-433,-434,-435,-435,-435,-434,-434,-434,-434,-435,-438,-442,-447,-453,-460,-467,-475,-482,-488,-492,-495,-495,-494,-491,-486,-480,-473,-467,-460,-453,-447,-441,-435,-430,-424,-419,-413,-406,-399,-392,-385,-378,-371,-364,-357,-351,-345,-339,-333,-327,-322,-316,-310,-304,-297,-290,-284,-276,-269,-262,-255,-247,-240,-234,-228,-223,-218,-215,-213,-212,-212,-212,-213,-213,-213,-212,-210,-207,-202,-195,-188,-180,-171,-161,-151,-142,-132,-122,-113,-104,-96,-88,-82,-76,-72,-69,-67,-67,-68,-70,-74,-78,-82,-85,-88,-90,-90,-89,-86,-81,-75,-68,-61,-53,-46,-39,-32,-26,-21,-16,-11,-6],"jp-1962":[0,-5,-11,-17,-24,-31,-39,-47,-55,-63,-69,-75,-80,-85,-91,-96,-102,-108,-114,-119,-122,-124,-125,-124,-122,-120,-119,-118,-118,-120,-123,-127,-131,-134,-136,-136,-134,-132,-129,-125,-122,-118,-114,-109,-101,-91,-80,-67,-55,-45,-39,-34,-32,-29,-25,-20,-11,-1,11,23,36,48,59,68,76,81,83,83,82,81,80,80,80,82,84,88,95,105,118,131,144,153,159,160,157,152,147,143,140,139,139,139,138,136,133,129,125,122,120,120,119,120,120,120,120,119,117,115,114,112,112,113,115,119,124,128,131,133,133,131,129,128,128,131,137,146,158,173,189,204,218,230,238,243,245,246,245,244,242,239,236,234,232,231,232,235,240,246,251,255,256,254,250,244,238,232,227,222,218,216,214,213,214,217,222,229,237,247,256,264,270,274,275,274,273,272,273,274,277,280,282,284,285,285,284,283,281,277,271,262,251,237,221,206,191,179,169,161,156,153,152,152,153,155,157,158,159,159,159,159,158,157,157,158,160,164,169,175,183,190,195,199,200,197,191,183,173,162,152,144,138,136,137,140,146,152,158,163,168,171,173,174,174,174,175,175,177,179,181,185,188,191,194,197,199,200,202,203,204,205,205,206,206,206,205,204,201,196,187,175,160,143,125,107,91,76,64,54,46,41,37,35,33,32,30,27,23,19,15,10,5],"gb-1948":[0,-1,-1,-1,-1,-1,-1,-1,0,1,1,2,3,4,5,7,8,10,12,15,17,19,22,24,26,27,28,29,29,29,28,28,28,28,28,28,28,28,27,26,25,24,22,20,18,15,12,9,7,4,2,1,0,-1,-1,-1,-1,-1,-2,-2,-3,-5,-6,-8,-11,-14,-17,-20,-24,-27,-29,-30,-31,-31,-30,-29,-28,-27,-27,-26,-27,-28,-30,-31,-34,-36,-38,-40,-42,-44,-45,-46,-48,-50,-52,-55,-58,-60,-63,-64,-65,-64,-63,-60,-58,-54,-51,-47,-44,-41,-38,-36,-35,-34,-34,-35,-36,-38,-40,-43,-45,-48,-51,-54,-57,-61,-64,-68,-72,-75,-79,-81,-83,-84,-85,-85,-85,-84,-84,-84,-84,-84,-85,-86,-87,-89,-90,-91,-92,-92,-91,-90,-89,-87,-85,-82,-79,-76,-73,-70,-67,-63,-60,-57,-53,-49,-46,-42,-38,-34,-30,-27,-24,-22,-21,-20,-20,-19,-19,-19,-18,-17,-15,-14,-12,-10,-8,-6,-4,-2,0,2,3,4,5,5,5,5,6,6,7,9,10,12,14,15,16,16,16,15,13,12,11,10,10,10,11,12,13,14,15,16,18,19,20,22,23,23,24,24,23,23,22,21,20,20,19,18,17,16,14,12,10,8,5,2,0,-3,-5,-7,-9,-11,-12,-14,-14,-15,-15,-16,-16,-17,-17,-18,-18,-18,-18,-18,-17,-17,-17,-17,-18,-19,-20,-21,-22,-23,-24,-25,-25,-24,-23,-21,-19,-16,-14,-11,-8,-5,-3,-1,0,1,1,1],"br-1940":[0,2,2,1,1,1,3,5,7,8,9,8,6,2,-3,-10,-19,-28,-39,-49,-60,-71,-80,-90,-98,-105,-112,-118,-124,-130,-136,-143,-150,-157,-163,-169,-175,-181,-187,-195,-204,-214,-223,-232,-239,-245,-248,-250,-252,-254,-258,-264,-272,-280,-289,-296,-301,-304,-306,-307,-308,-310,-314,-319,-325,-332,-338,-345,-352,-360,-369,-378,-388,-397,-405,-411,-414,-415,-414,-413,-411,-410,-409,-408,-407,-405,-402,-395,-386,-375,-362,-348,-336,-325,-316,-307,-298,-287,-274,-259,-243,-228,-215,-203,-194,-185,-177,-170,-163,-158,-155,-155,-157,-162,-169,-177,-186,-196,-206,-217,-227,-235,-242,-245,-244,-240,-233,-223,-213,-201,-189,-176,-165,-154,-145,-140,-139,-143,-150,-162,-176,-192,-208,-225,-241,-256,-271,-284,-296,-307,-317,-326,-335,-342,-348,-351,-352,-350,-345,-338,-330,-322,-313,-304,-295,-286,-278,-268,-258,-246,-232,-216,-199,-180,-162,-143,-125,-108,-93,-81,-71,-63,-56,-51,-46,-40,-34,-28,-22,-17,-15,-16,-20,-27,-35,-42,-47,-50,-50,-47,-44,-40,-38,-37,-38,-40,-42,-44,-43,-40,-34,-27,-18,-10,-4],"bh-2002":[0,3,6,9,12,15,17,18,19,20,20,19,18,17,17,17,17,19,20,20,19,16,12,8,5,4,5,7,10,14,18,23,27,32,38,43,48,54,59,64,68,72,75,79,84,89,96,102,109,115,121,127,133,138,143,148,153,157,161,165,169,172,174,176,176,176,175,174,174,174,176,180,185,190,195,198,200,200,199,196,193,190,187,184,181,178,175,171,168,163,158,153,147,140,134,127,121,116,112,109,106,104,102,100,98,96,93,91,88,84,81,78,75,73,72,72,73,74,76,77,78,79,79,78,78,77,75,74,71,69,66,64,62,61,61,61,62,62,63,64,64,65,66,67,68,69,70,71,71,70,68,66,63,60,57,54,51,49,48,48,49,52,55,58,62,66,70,75,80,84,89,93,96,99,102,105,109,112,117,122,127,133,140,147,155,162,170,178,186,193,199,204,207,209,209,207,203,198,192,186,180,176,172,170,168,166,165,163,162,160,159,158,157,157,156,154,152,148,144,139,133,127,120,114,107,101,94,88,82,77,73,71,69,69,68,68,67,66,65,63,61,59,57,55,52,50,48,46,43,41,38,34,31,28,27,27,27,28,28,27,25,21,16,11,6,2,0,-2,-3,-3,-2],"at-1969":[0,1,3,5,9,14,20,27,36,45,56,67,81,95,109,124,139,151,162,172,179,184,187,189,189,189,189,188,188,188,189,191,194,197,201,205,209,214,219,224,229,235,242,249,257,266,276,288,301,315,330,347,364,383,404,425,447,470,493,516,539,560,580,597,611,621,628,631,632,630,626,620,613,605,596,588,579,570,562,554,547,541,536,530,526,521,515,510,504,498,491,484,476,468,460,452,443,434,424,414,404,393,382,371,360,349,339,329,320,312,306,301,298,296,296,297,298,300,302,305,308,311,314,316,318,319,319,317,314,308,301,291,280,268,254,239,223,208,194,180,168,157,149,142,137,134,133,133,134,136,139,142,145,148,151,154,157,160,163,168,173,179,186,193,200,206,212,217,222,225,228,231,233,234,234,234,232,229,225,220,214,207,198,189,179,168,157,145,132,119,106,93,81,71,61,53,46,40,35,31,27,23,20,16,13,11,8,6,4,3,2,1,0,0,0],"hu-1986":[0,-11,-22,-32,-41,-48,-53,-56,-58,-59,-60,-61,-64,-69,-75,-83,-91,-100,-108,-115,-120,-124,-126,-128,-130,-131,-133,-134,-136,-137,-137,-137,-138,-139,-140,-141,-143,-146,-149,-154,-160,-167,-177,-187,-199,-210,-221,-232,-240,-248,-255,-263,-270,-279,-288,-298,-308,-316,-324,-330,-335,-339,-341,-343,-343,-342,-339,-335,-329,-322,-313,-304,-295,-286,-278,-271,-266,-263,-260,-259,-258,-258,-257,-257,-256,-254,-251,-247,-241,-233,-224,-214,-203,-192,-181,-170,-160,-150,-141,-131,-122,-114,-108,-103,-100,-100,-103,-107,-112,-118,-122,-125,-127,-128,-126,-123,-118,-113,-106,-100,-94,-89,-86,-85,-85,-87,-89,-90,-91,-90,-88,-86,-81,-77,-71,-66,-60,-55,-50,-46,-43,-41,-39,-39,-39,-40,-40,-42,-43,-44,-45,-46,-48,-49,-50,-52,-53,-55,-57,-59,-62,-66,-70,-76,-82,-89,-96,-103,-110,-116,-122,-126,-129,-130,-129,-127,-122,-117,-111,-105,-99,-93,-88,-84,-78,-72,-64,-55,-44,-33,-21,-9,1,9,15,18,18,16,14,11,9,9,9,11,15,18,22,26,29,32,35,37,39,39,38,35,29,21,11],"nl-1948":[0,2,3,4,6,7,8,8,8,8,8,7,6,6,7,8,9,11,14,16,17,17,17,15,13,10,7,4,1,-1,-2,-3,-3,-2,-1,0,1,1,2,2,2,1,1,0,-2,-3,-5,-7,-8,-8,-8,-8,-7,-6,-4,-3,-2,-1,-1,-2,-3,-5,-7,-10,-13,-15,-17,-18,-19,-20,-20,-19,-18,-16,-14,-11,-8,-5,-1,2,5,8,10,11,12,11,11,10,9,8,8,8,8,7,7,7,6,5,4,4,2,1,-1,-4,-7,-10,-14,-17,-19,-21,-22,-23,-23,-22,-22,-21,-21,-21,-21,-21,-22,-23,-23,-23,-23,-22,-20,-18,-15,-13,-11,-9,-8,-8,-9,-10,-12,-14,-16,-18,-19,-20,-21,-21,-20,-19,-17,-16,-14,-12,-10,-9,-9,-9,-9,-11,-12,-13,-15,-16,-18,-19,-21,-22,-23,-24,-25,-26,-27,-27,-27,-26,-25,-24,-22,-21,-19,-17,-16,-14,-13,-12,-11,-10,-9,-7,-6,-5,-3,-2,-1,0,2,3,4,4,5,4,4,3,2,1,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-1],"us-2012":[0,7,14,20,27,34,42,53,66,83,102,122,144,164,183,198,207,211,209,201,189,174,157,140,124,108,94,82,72,66,62,62,64,67,71,75,76,76,75,73,71,69,68,67,66,64,62,60,57,54,52,50,49,49,49,49,50,50,51,52,53,55,56,58,60,61,61,61,60,58,57,56,56,57,59,62,67,73,80,89,100,112,125,138,151,163,173,180,183,182,177,168,156,141,125,107,90,74,60,50,43,41,43,47,54,62,70,78,86,93,100,105,108,108,105,98,88,75,61,47,34,22,12,5,1,0,1,5,10,17,23,30,36,42,48,52,56,58,58,56,52,48,42,36,30,25,20,17,15,15,15,16,16,15,14,11,7,2,-2,-7,-11,-13,-15,-14,-13,-11,-9,-8,-10,-13,-18,-23,-28,-32,-34,-33,-29,-24,-17,-10,-3,3,8,12,14,15,14,13,11,9,9,8,9,10,13,16,20,26,32,38,44,49,52,55,56,57,57,58,59,61,65,69,75,80,85,89,91,89,85,77,67,56,43,30,18,6,-5,-15,-23,-28,-32,-34,-34,-33,-34,-35,-38,-43,-49,-56,-64,-72,-79,-86,-92,-97,-100,-102,-101,-99,-94,-88,-81,-75,-69,-65,-62,-59,-57,-56,-54,-53,-51,-49,-46,-43,-39,-36,-33,-30,-27,-25,-23,-19,-14,-7],"it-1953":[0,3,6,9,12,14,17,18,19,18,16,14,11,9,9,9,12,16,21,26,31,34,36,35,34,32,29,27,25,24,24,24,25,26,28,30,31,33,34,34,33,32,29,27,24,21,18,16,15,14,15,17,19,22,24,25,26,26,26,25,25,24,24,25,26,28,30,33,36,39,42,45,47,49,51,53,55,57,60,63,68,74,82,91,101,112,123,134,144,154,162,170,178,185,193,201,208,216,224,232,239,247,254,261,268,276,283,290,297,303,308,311,314,316,316,316,314,310,305,299,291,282,272,262,251,241,231,221,210,200,190,180,172,165,159,155,151,147,144,142,139,138,138,139,142,146,152,159,166,174,181,188,195,202,208,213,218,223,227,232,237,242,249,257,265,273,280,286,291,293,294,294,292,290,288,286,284,282,279,275,271,265,259,254,248,243,238,234,230,226,222,218,213,207,201,193,183,171,156,139,120,101,82,64,49,36,25,17,11,6,3,0,-3,-5,-8,-10,-12,-14,-15,-16,-16,-15,-14,-12,-10,-8,-7,-6,-6,-6,-8,-10,-12,-14,-16,-17,-17,-16,-16,-14,-12,-10,-8,-5,-3],"de-1932":[0,-6,-12,-18,-23,-26,-28,-27,-25,-22,-17,-12,-7,-2,2,5,7,9,10,11,12,13,14,16,18,20,24,28,34,41,48,56,63,69,74,77,79,81,81,82,82,83,84,86,87,89,91,93,95,97,98,98,97,96,94,94,94,95,97,101,104,108,111,113,115,116,116,117,119,121,124,127,131,135,138,141,144,145,145,145,144,143,142,141,140,138,136,134,130,127,122,118,112,107,101,96,91,86,83,81,80,80,81,81,81,80,78,75,72,69,68,67,68,70,74,79,83,88,92,95,98,99,101,102,102,103,103,103,104,105,107,110,114,119,123,126,128,128,127,125,123,119,116,112,109,104,100,96,92,89,86,84,82,80,79,79,78,77,76,74,72,68,63,56,49,41,32,24,17,11,6,2,0,-2,-3,-4,-5,-5,-6,-6,-6,-5,-5,-3,-2,0,1,1,-1,-4,-8,-13,-17,-21,-24,-24,-24,-23,-22,-21,-21,-22,-23,-23,-24,-23,-21,-18,-14,-9,-4,1,5,7,9,9,8,7,6,5,6,6,8,9,10,10,8,5],"de-1927":[0,-2,-5,-7,-9,-11,-13,-14,-16,-17,-19,-21,-24,-27,-32,-37,-42,-47,-52,-57,-61,-65,-69,-73,-78,-83,-89,-94,-99,-104,-107,-111,-113,-115,-116,-117,-118,-120,-122,-125,-129,-136,-144,-154,-166,-177,-189,-199,-207,-213,-217,-219,-219,-217,-214,-210,-205,-199,-191,-183,-174,-164,-155,-147,-141,-136,-133,-132,-132,-132,-134,-137,-141,-146,-152,-158,-165,-173,-182,-191,-201,-212,-223,-234,-245,-255,-264,-271,-278,-283,-287,-291,-295,-298,-302,-305,-308,-313,-317,-323,-330,-337,-346,-356,-366,-378,-390,-402,-415,-428,-440,-452,-464,-475,-486,-496,-506,-515,-522,-529,-534,-538,-540,-540,-540,-538,-535,-531,-526,-519,-511,-502,-492,-481,-470,-459,-448,-437,-426,-417,-408,-399,-391,-382,-373,-363,-351,-339,-325,-311,-296,-281,-266,-250,-235,-221,-210,-200,-193,-188,-184,-182,-180,-179,-177,-175,-173,-171,-168,-167,-166,-166,-168,-171,-174,-179,-185,-190,-196,-201,-204,-205,-204,-200,-196,-192,-190,-190,-194,-201,-212,-224,-239,-253,-266,-279,-290,-300,-309,-317,-323,-328,-332,-333,-333,-330,-327,-323,-317,-312,-306,-301,-295,-290,-284,-278,-271,-263,-255,-245,-233,-220,-206,-192,-178,-165,-153,-142,-131,-120,-109,-97,-86,-74,-64,-53,-44,-36,-28,-22,-17,-14,-13,-12,-12,-13,-13,-12,-11,-9,-6,-3,0,2,3,3,2],"pt-2008":[0,-3,-5,-6,-7,-7,-8,-8,-9,-9,-10,-11,-12,-12,-12,-11,-9,-5,1,9,17,25,33,39,43,46,46,45,44,44,44,46,49,51,54,55,55,53,50,46,41,38,36,37,41,47,54,63,72,81,88,94,99,104,109,115,122,129,138,146,154,159,161,159,155,147,138,126,114,102,90,81,74,71,71,75,84,95,109,124,139,152,164,173,179,183,185,185,185,185,184,183,181,178,175,170,165,160,154,148,143,138,136,136,139,146,156,168,181,192,200,205,207,205,201,196,190,183,177,170,164,158,154,152,154,158,166,177,190,203,217,229,241,250,257,262,263,261,254,243,229,213,195,178,162,148,138,131,129,130,134,141,147,153,156,157,156,154,152,154,158,166,176,187,196,203,206,206,203,199,193,187,180,173,165,158,152,147,142,139,136,134,132,129,127,125,123,121,118,113,107,98,87,74,60,46,31,17,4,-7,-17,-24,-29,-32,-32,-29,-25,-20,-14,-9,-4,1,4,7,10,14,17,22,27,32,37,41,45,47,48,47,44,39,32,25,17,10,4],"my-1999":[0,-6,-11,-16,-19,-21,-22,-21,-20,-19,-17,-15,-12,-8,-3,2,7,10,11,8,1,-8,-20,-31,-42,-50,-57,-62,-67,-72,-78,-86,-95,-104,-113,-121,-130,-138,-147,-155,-163,-169,-173,-176,-176,-176,-173,-170,-166,-162,-157,-152,-147,-143,-139,-134,-129,-123,-115,-104,-92,-78,-63,-49,-36,-26,-20,-16,-16,-17,-19,-21,-23,-24,-25,-27,-28,-30,-31,-32,-31,-30,-27,-23,-19,-15,-11,-8,-7,-7,-9,-11,-14,-17,-19,-20,-19,-18,-15,-13,-10,-9,-7,-7,-7,-8,-11,-14,-17,-20,-22,-23,-23,-22,-21,-19,-18,-18,-17,-17,-18,-19,-21,-25,-29,-35,-41,-47,-52,-55,-55,-52,-46,-40,-33,-28,-25,-25,-25,-27,-29,-30,-30,-27,-23,-16,-7,4,16,29,40,50,58,64,70,75,80,86,91,94,96,94,88,80,69,57,46,35,27,20,16,12,10,6,1,-6,-14,-25,-35,-45,-53,-60,-64,-66,-67,-67,-66,-65,-63,-61,-59,-58,-57,-58,-60,-61,-63,-63,-64,-64,-64,-65,-66,-66,-64,-59,-50,-38,-24,-9,5,17,26,31,32,31,28,25,23,23,25,30,35,41,46,50,53,55,55,54,52,49,46,42,39,37,36,36,38,38,38,35,30,25,20,17,15,16,17,17,16,12,7,2,-3,-6,-6,-3,2,9,16,23,27,29,27,24,19,14,9,7,7,8,10,11,12,12,9,5],"tr-2005":[0,5,10,15,19,22,23,22,19,14,7,-2,-13,-26,-41,-55,-69,-83,-95,-105,-112,-118,-121,-121,-119,-115,-108,-99,-88,-76,-62,-47,-31,-16,0,16,31,46,61,75,89,102,115,128,140,152,163,172,179,184,185,182,177,169,159,148,139,131,126,123,121,120,119,117,114,110,104,97,89,81,72,62,52,41,30,19,8,-3,-14,-23,-32,-40,-47,-54,-60,-66,-73,-80,-87,-93,-100,-106,-111,-115,-116,-115,-111,-104,-95,-85,-73,-61,-49,-37,-26,-16,-6,3,11,19,28,36,45,54,63,71,78,83,87,90,92,93,94,94,96,97,98,99,100,101,101,100,98,96,92,88,82,74,66,57,46,35,23,9,-5,-20,-36,-52,-69,-85,-100,-115,-128,-141,-153,-164,-174,-183,-191,-198,-204,-209,-213,-215,-216,-215,-212,-208,-203,-196,-188,-179,-170,-162,-155,-150,-147,-147,-148,-151,-154,-158,-162,-165,-168,-170,-171,-172,-172,-172,-171,-170,-167,-163,-157,-150,-141,-131,-121,-111,-100,-89,-78,-68,-57,-47,-38,-29,-23,-18,-15,-14,-16,-20,-26,-33,-43,-54,-65,-77,-88,-97,-105,-111,-116,-120,-122,-124,-124,-124,-123,-120,-116,-110,-103,-96,-88,-81,-73,-66,-59,-51,-44,-36,-28,-21,-14,-8,-4,-1,0,0,-2,-5,-9,-13,-15,-17,-18,-17,-16,-14,-12,-10,-7,-4],"fr-1969":[0,1,3,5,8,10,13,15,16,17,17,17,16,14,11,9,6,5,5,7,10,13,17,21,24,26,27,27,27,26,26,25,25,25,25,25,24,23,22,22,22,23,26,29,33,38,43,48,53,59,66,72,79,86,93,99,103,106,106,104,99,93,86,79,71,64,57,51,46,41,36,31,26,22,19,17,17,18,21,25,30,37,45,54,63,72,81,89,96,103,109,115,121,127,132,137,141,145,148,150,151,152,153,152,151,150,147,144,140,135,129,124,119,114,111,109,108,107,107,106,104,100,96,90,83,76,69,63,56,51,46,42,39,38,37,38,39,40,41,42,43,44,45,45,45,43,41,37,32,27,21,16,11,6,2,-1,-4,-7,-10,-12,-15,-19,-23,-27,-31,-35,-39,-42,-46,-49,-52,-55,-57,-59,-61,-63,-65,-66,-67,-67,-67,-66,-64,-62,-61,-60,-59,-60,-62,-66,-70,-74,-79,-84,-88,-91,-95,-98,-101,-103,-106,-109,-112,-115,-118,-120,-122,-123,-124,-124,-123,-123,-122,-121,-121,-120,-120,-120,-120,-120,-120,-121,-122,-122,-123,-124,-124,-124,-123,-121,-119,-117,-114,-111,-108,-106,-104,-102,-100,-98,-96,-94,-92,-90,-88,-86,-84,-83,-82,-80,-79,-77,-75,-73,-69,-65,-60,-54,-49,-45,-41,-39,-38,-39,-41,-43,-45,-48,-49,-50,-50,-50,-48,-46,-43,-39,-35,-31,-26,-21,-17,-12,-8,-5,-2,-1,0,0,0,-1,-1],"fr-1960":[0,-4,-7,-11,-15,-19,-23,-27,-30,-34,-38,-42,-46,-52,-58,-65,-71,-78,-84,-90,-95,-99,-102,-104,-104,-103,-101,-98,-95,-92,-89,-86,-84,-81,-79,-76,-73,-69,-65,-61,-57,-52,-47,-42,-37,-32,-28,-23,-19,-14,-10,-5,0,5,10,14,18,23,27,31,35,40,45,50,56,62,68,74,81,87,92,98,103,107,112,117,123,129,136,143,149,154,156,156,153,149,143,136,129,122,116,110,105,100,95,90,86,81,77,73,68,63,57,51,45,38,32,26,21,16,11,7,3,-2,-7,-12,-17,-23,-29,-35,-40,-46,-51,-56,-61,-65,-67,-69,-69,-68,-65,-61,-56,-50,-45,-39,-33,-27,-22,-16,-10,-4,1,7,13,19,25,31,38,44,51,58,64,70,75,81,86,92,98,104,111,118,125,132,139,145,151,156,161,165,169,173,175,177,178,178,177,175,172,169,165,161,156,151,145,138,131,123,114,105,95,84,74,64,54,45,37,29,21,14,7,0,-6,-12,-16,-19,-21,-20,-18,-14,-9,-3,4,10,14,18,19,19,17,15,11,7,4],"it-1914":[0,5,11,18,26,33,40,45,49,51,50,46,39,29,16,2,-14,-30,-46,-59,-70,-77,-80,-78,-70,-58,-41,-21,1,23,44,63,79,92,103,112,119,126,133,141,149,159,169,179,190,201,213,224,236,248,259,269,277,282,286,286,284,280,273,266,257,247,237,227,217,207,198,190,184,180,178,179,181,186,192,199,206,213,218,222,223,222,218,213,205,197,188,180,171,163,156,148,139,129,118,105,90,73,56,37,18,0,-18,-34,-50,-63,-75,-86,-95,-103,-109,-114,-119,-122,-125,-127,-129,-130,-130,-129,-127,-124,-120,-114,-107,-99,-88,-77,-63,-48,-32,-14,4,23,42,61,78,93,106,116,124,129,132,134,135,135,136,136,136,137,138,138,138,137,136,135,134,132,131,131,132,133,136,139,142,146,149,153,156,158,160,160,160,159,158,155,152,148,143,137,130,121,113,103,93,84,75,67,61,55,51,48,45,43,41,39,38,36,34,33,33,33,34,35,37,38,39,38,37,36,34,33,33,34,37,41,46,52,57,60,61,60,55,48,38,26,13,-1,-15,-28,-40,-51,-60,-68,-73,-77,-78,-79,-77,-75,-72,-68,-64,-60,-56,-53,-49,-46,-43,-40,-36,-33,-30,-27,-24,-22,-19,-17,-14,-11,-8,-4],"pt-1972":[0,-3,-5,-6,-7,-7,-8,-9,-10,-11,-12,-12,-13,-15,-18,-24,-31,-40,-50,-59,-68,-76,-83,-88,-93,-97,-101,-105,-109,-114,-119,-124,-128,-130,-130,-128,-122,-116,-110,-105,-104,-107,-114,-123,-133,-142,-149,-153,-154,-152,-148,-142,-134,-125,-116,-107,-100,-93,-88,-84,-80,-78,-76,-75,-75,-76,-77,-79,-82,-84,-85,-85,-83,-80,-75,-68,-60,-52,-43,-35,-28,-22,-17,-15,-15,-16,-18,-21,-23,-25,-26,-25,-24,-22,-19,-16,-13,-11,-9,-9,-10,-11,-12,-13,-12,-10,-8,-4,-1,1,2,3,2,0,-3,-6,-11,-17,-24,-32,-42,-53,-66,-80,-95,-109,-123,-136,-147,-155,-159,-160,-159,-155,-149,-143,-135,-127,-117,-106,-93,-78,-62,-46,-30,-17,-7,1,5,7,8,9,10,11,14,19,24,31,38,45,52,59,64,68,71,72,70,66,61,54,47,42,37,35,34,34,36,39,41,43,46,48,51,54,57,60,62,62,60,56,49,41,33,25,19,15,13,12,14,15,17,18,18,17,15,12,8,4],"za-1961":[0,-2,-2,0,2,4,6,6,4,-2,-10,-22,-35,-49,-62,-74,-82,-88,-91,-91,-90,-89,-87,-86,-85,-83,-81,-78,-74,-69,-63,-56,-49,-42,-37,-32,-29,-27,-25,-22,-17,-11,-3,8,20,34,48,63,77,91,105,117,127,137,144,150,154,156,156,155,153,151,148,146,145,145,145,146,148,150,151,153,153,153,150,146,140,133,124,115,106,98,92,88,87,88,91,95,100,105,111,116,122,128,136,144,153,161,168,172,174,173,170,165,159,153,147,143,139,135,131,126,120,112,103,93,83,75,70,66,66,67,72,78,86,97,110,124,140,157,174,192,211,228,246,263,279,294,307,319,328,336,340,341,338,330,317,300,280,259,238,219,202,189,177,166,156,144,132,118,103,87,72,57,44,33,25,19,17,16,18,22,26,30,34,37,39,39,38,37,36,36,36,37,39,40,41,41,40,37,33,27,21,14,8,2,-2,-6,-8,-9,-10,-11,-12,-14,-17,-19,-21,-23,-24,-24,-24,-23,-21,-17,-13,-8,-2,4,9,12,14,14,13,10,6,3],"us-1956":[0,-3,-6,-10,-14,-18,-23,-28,-34,-39,-46,-53,-60,-67,-75,-83,-91,-100,-109,-118,-128,-137,-147,-156,-166,-175,-184,-192,-201,-209,-216,-224,-230,-235,-239,-241,-242,-240,-236,-229,-219,-207,-192,-176,-159,-142,-126,-110,-97,-84,-74,-65,-58,-53,-48,-45,-42,-40,-39,-38,-37,-36,-36,-35,-33,-31,-28,-25,-21,-17,-12,-7,-1,4,10,15,20,25,31,36,41,46,51,56,62,67,73,78,83,89,94,99,103,108,113,117,122,127,132,136,141,146,150,154,157,159,161,161,161,159,157,154,151,146,140,133,125,115,105,94,83,73,64,56,50,44,39,33,27,20,13,5,-4,-13,-23,-34,-45,-56,-68,-81,-93,-106,-118,-129,-141,-151,-162,-171,-181,-190,-200,-209,-218,-228,-237,-245,-252,-258,-262,-264,-264,-260,-254,-245,-234,-221,-206,-190,-174,-159,-144,-129,-116,-104,-92,-81,-72,-63,-54,-47,-40,-34,-28,-23,-19,-15,-12,-9,-7,-5,-4,-3,-3,-4,-5,-7,-9,-12,-16,-20,-25,-30,-36,-41,-45,-49,-51,-50,-47,-42,-34,-25,-15,-4,6,15,22,27,30,32,32,32,31,29,28,28,28,29,31,33,36,39,41,43,45,47,48,49,50,51,52,52,53,53,54,54,54,54,54,53,52,51,49,48,46,44,41,39,37,34,32,29,27,24,21,19,16,13,11,8,5,3],"au-1953":[0,-1,-3,-5,-6,-8,-10,-12,-13,-15,-16,-18,-19,-20,-21,-21,-22,-22,-22,-22,-22,-21,-21,-20,-19,-18,-17,-16,-15,-13,-11,-10,-8,-6,-4,-2,0,2,3,5,6,8,9,9,9,9,9,8,7,5,3,1,-1,-3,-5,-7,-9,-11,-12,-13,-13,-13,-12,-11,-9,-6,-4,-1,3,6,10,13,17,20,23,26,28,30,31,32,33,33,33,32,31,30,29,27,25,23,21,19,17,15,13,10,7,5,2,0,-3,-6,-8,-11,-13,-15,-16,-17,-18,-19,-19,-18,-18,-16,-15,-13,-11,-9,-7,-5,-4,-2,0,1,1,2,2,2,2,2,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,4,5,7,10,12,15,18,21,23,26,28,30,32,34,35,36,36,37,37,36,35,35,33,32,31,30,28,27,25,24,22,20,19,17,15,14,12,10,9,7,6,4,3,3,2,2,2,3,3,4,5,6,7,7,8,8,8,8,8,7,6,5,4,2,1,0,-2,-4,-5,-7,-8,-9,-11,-12,-13,-14,-15,-16,-16,-17,-17,-18,-18,-17,-17,-17,-16,-15,-14,-12,-11,-9,-8,-6,-4,-2,-1,0,2,2,3,3,4,3,3,2,1],"cn-2004":[0,-1,-1,-2,-2,-2,-2,-3,-3,-3,-3,-4,-4,-5,-5,-6,-7,-8,-8,-9,-10,-10,-11,-11,-11,-11,-10,-10,-9,-8,-7,-6,-5,-4,-3,-1,0,1,2,3,4,4,5,6,7,8,8,9,9,10,10,10,11,11,11,11,11,10,10,10,9,9,8,7,6,5,4,4,3,2,1,0,0,-1,-1,-1,-2,-2,-2,-1,-1,-1,0,1,1,2,3,4,6,7,8,9,10,10,11,12,12,12,12,12,12,12,11,11,11,10,10,9,9,9,8,8,8,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,2,2,1,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-1,0,0,1,2,2,3,4,4,5,5,6,6,6,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,7,7,7,7,7,7,8,8,9,9,10,11,12,13,14,14,15,16,16,16,16,16,16,16,15,15,14,14,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,10,10,10,9,9,8,8,8,8,8,9,9,9,10,10,11,11,11,12,12,13,13,14,14,15,15,16,16,17,18,18,19,19,20,20,20,20,19,19,18,17,17,15,14,13,12,11,10,9,7,6,5,4,3,2,1,1],"sa-2021":[0,0,0,0,-1,-2,-2,-3,-4,-5,-6,-7,-8,-9,-10,-11,-11,-12,-12,-12,-12,-12,-12,-11,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,-1,0,0,0,0,0,-1,-1,-2,-3,-4,-4,-5,-6,-7,-8,-9,-10,-11,-12,-13,-14,-15,-16,-16,-17,-18,-19,-20,-21,-21,-22,-23,-24,-25,-26,-27,-28,-29,-31,-32,-34,-35,-37,-39,-40,-42,-43,-44,-45,-45,-45,-44,-43,-41,-38,-35,-32,-28,-24,-20,-16,-12,-9,-5,-2,1,4,6,8,10,12,13,14,15,15,16,16,16,16,16,15,15,14,13,12,11,10,9,8,7,5,4,3,2,2,1,1,0,0,0,0,0,0,1,1,0,0,0,-1,-1,-2,-3,-4,-5,-7,-8,-9,-10,-11,-12,-13,-14,-14,-15,-15,-15,-15,-15,-14,-13,-12,-11,-9,-8,-6,-4,-2,0,1,2,3,4,4,4,4,3,2,0,-1,-3,-4,-6,-8,-9,-10,-11,-12,-13,-14,-14,-14,-14,-14,-15,-15,-15,-15,-15,-16,-16,-17,-17,-18,-19,-19,-20,-20,-20,-20,-19,-18,-17,-16,-14,-13,-11,-8,-6,-4,-3,-1,1,2,3,4,5,6,6,6,6,6,6,6,6,6,5,5,4,4,3,3,2,1,1,0,0,0,0,0,0,1,1,2,3,4,5,5,6,7,8,8,9,9,10,10,11,11,11,12,12,12,13,13,13,13,14,14,13,13,13,12,12,11,10,9,8,7,6,5,4,3,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,0,0],"us-2022":[0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-3,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0],"ca-1978":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,1,1,2,2,3,4,5,6,7,9,10,11,13,14,15,16,16,16,16,16,15,15,14,12,11,10,9,8,8,7,7,6,6,7,7,7,7,8,8,8,8,8,8,7,7,6,6,5,4,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"az-2016":[0,-1,-1,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,2,4,6,8,11,13,16,19,22,25,28,31,35,38,42,46,50,54,58,63,67,71,74,78,81,84,86,87,89,89,89,89,88,87,85,83,81,79,76,73,70,68,65,62,60,57,55,53,51,49,47,46,45,44,44,44,44,44,44,45,46,48,49,51,52,54,56,58,59,61,62,64,65,66,67,68,69,69,70,70,70,70,69,69,68,66,64,62,60,57,55,52,49,46,43,41,39,37,36,36,36,37,39,41,44,47,51,55,60,64,69,74,79,83,88,93,97,102,107,113,118,124,131,139,147,155,164,174,184,194,204,215,225,235,244,253,261,268,275,281,286,291,295,298,300,301,302,302,302,300,298,295,291,286,280,273,265,256,247,236,224,211,198,185,171,157,144,130,117,105,93,83,73,64,57,50,44,39,35,31,28,26,24,22,21,20,19,19,18,18,18,18,18,18,18,18,19,19,19,20,20,20,20,20,21,21,21,21,21,22,22,23,24,25,26,28,30,32,34,36,38,40,42,44,45,46,47,47,47,47,46,46,45,44,44,44,44,44,45,46,47,48,50,52,54,56,57,59,60,61,61,62,62,61,61,60,59,58,56,54,52,50,48,45,43,40,36,33,30,26,23,20,17,14,11,9,7,5,4,3,2,1],"sg-2008":[0,-1,-3,-5,-7,-9,-11,-13,-16,-18,-21,-23,-25,-27,-29,-30,-31,-32,-32,-31,-30,-29,-27,-24,-20,-16,-10,-4,2,10,18,26,35,44,52,60,68,74,80,84,87,89,89,87,84,81,76,70,63,57,50,43,36,30,24,19,15,11,9,6,5,4,3,3,2,2,2,1,1,0,-1,-2,-4,-6,-7,-9,-11,-13,-14,-16,-17,-18,-19,-19,-20,-20,-20,-21,-21,-21,-22,-23,-24,-25,-27,-29,-31,-34,-36,-39,-42,-45,-47,-48,-49,-50,-49,-48,-45,-42,-37,-32,-26,-19,-13,-5,2,9,16,23,29,35,41,45,49,53,56,58,60,62,64,65,67,68,70,72,74,76,78,81,84,87,90,93,97,100,102,105,108,110,112,113,114,115,115,115,114,113,111,109,106,104,100,97,94,90,87,84,82,80,79,78,78,78,79,81,83,85,88,90,93,96,99,101,103,105,106,107,108,108,107,106,105,103,101,99,96,94,92,90,88,87,87,87,87,88,89,91,93,95,97,99,101,102,104,105,105,105,105,104,103,101,98,95,91,87,82,76,70,64,57,51,44,38,32,27,22,18,14,11,9,7,6,4,3,2,1],"mx-1962":[0,-1,-2,-3,-3,-4,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-6,-8,-10,-12,-14,-16,-19,-22,-24,-27,-29,-32,-34,-35,-36,-37,-37,-37,-36,-35,-34,-32,-31,-29,-28,-27,-26,-26,-26,-26,-28,-29,-31,-33,-35,-38,-40,-41,-43,-44,-44,-44,-44,-43,-42,-40,-39,-37,-35,-33,-32,-30,-29,-27,-26,-26,-25,-25,-25,-25,-26,-26,-27,-28,-29,-30,-31,-32,-33,-34,-34,-35,-35,-36,-36,-36,-36,-35,-35,-34,-33,-32,-32,-30,-29,-28,-27,-26,-25,-24,-24,-23,-24,-24,-25,-27,-30,-33,-37,-41,-46,-51,-56,-61,-66,-70,-74,-77,-80,-81,-82,-81,-79,-77,-74,-70,-66,-61,-57,-52,-47,-43,-39,-35,-32,-29,-27,-25,-23,-22,-21,-21,-20,-20,-20,-21,-21,-22,-22,-23,-24,-24,-25,-25,-26,-26,-26,-26,-26,-25,-25,-24,-24,-23,-23,-23,-22,-23,-23,-24,-25,-26,-27,-29,-30,-32,-33,-34,-34,-35,-34,-33,-32,-29,-27,-23,-20,-16,-12,-8,-4,0,3,5,7,9,10,10,10,9,8,7,6,4,3,1],"us-2023":[0,-2,-4,-5,-7,-8,-8,-9,-9,-9,-8,-8,-7,-6,-5,-4,-3,-2,0,1,2,3,3,4,5,5,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,8,8,8,8,7,7,6,5,5,4,3,2,0,-1,-2,-4,-5,-7,-8,-10,-12,-13,-15,-16,-17,-19,-20,-21,-22,-23,-24,-24,-25,-26,-26,-26,-27,-27,-27,-27,-27,-27,-26,-26,-25,-24,-23,-22,-21,-20,-18,-17,-15,-14,-12,-10,-8,-7,-5,-3,-2,-1,1,2,2,3,3,4,4,3,3,2,2,1,0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-2,-1,0,1,2,3,4,6,7,9,11,13,15,17,19,22,24,27,29,32,35,38,40,43,46,48,51,53,56,58,60,62,64,66,68,70,71,73,74,75,76,77,78,79,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,95,96,96,97,97,98,98,98,99,99,99,100,100,101,101,102,103,103,104,105,106,107,107,108,109,110,111,112,113,114,115,115,116,117,117,118,118,119,119,119,119,118,118,117,116,115,114,113,112,111,109,108,107,105,104,102,101,99,98,96,94,93,91,89,87,85,83,80,78,76,73,71,68,65,63,60,58,55,52,49,47,44,41,38,35,32,29,25,22,19,16,13,10,7,5,2],"qa-2004":[0,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-5,-5,-5,-4,-3,-3,-2,-1,0,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-2,-3,-4,-5,-6,-6,-7,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-14,-15,-16,-17,-19,-20,-21,-23,-24,-25,-26,-28,-28,-29,-30,-30,-30,-30,-30,-29,-28,-27,-26,-24,-22,-20,-18,-16,-14,-12,-10,-7,-5,-3,-1,1,3,4,5,6,7,7,8,8,7,7,6,6,5,4,3,2,1,0,-1,-2,-2,-3,-4,-4,-5,-5,-5,-5,-4,-4,-3,-2,-1,0,1,1,2,2,2,1,1,0,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-2,0,1,3,4,6,7,8,9,10,10,11,11,11,11,10,10,10,10,9,9,9,8,7,7,6,5,4,2,1,0,-2,-3,-4,-6,-7,-8,-9,-10,-10,-10,-9,-9,-7,-6,-4,-1,1,4,7,10,13,16,18,20,22,24,25,25,26,26,25,25,24,24,23,22,21,21,20,20,20,19,19,19,19,19,19,19,18,18,17,17,16,15,14,13,13,12,11,11,10,10,10,10,11,11,11,12,12,13,13,13,13,14,14,13,13,13,13,12,12,11,11,10,10,9,9,8,8,7,6,6,5,4,3,2,1],"ae-2009":[0,0,-1,-1,0,0,1,2,3,5,6,7,7,8,8,7,7,6,4,3,1,0,-2,-3,-4,-5,-5,-5,-5,-5,-4,-3,-1,0,1,3,4,5,6,6,6,6,6,6,5,5,4,3,2,1,0,-1,-2,-3,-3,-4,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,3,4,4,5,5,5,6,5,5,4,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,1,1,2,3,4,4,5,5,6,6,7,8,8,9,10,12,13,14,16,17,19,21,22,24,25,26,27,28,28,28,28,28,27,27,26,25,24,22,21,19,18,16,15,13,11,9,8,6,4,1,-1,-3,-5,-7,-10,-12,-14,-16,-17,-19,-20,-21,-21,-22,-22,-22,-21,-20,-20,-18,-17,-16,-15,-13,-12,-11,-9,-8,-7,-6,-4,-3,-2,-1,0,2,3,4,5,6,7,8,9,10,10,11,11,12,12,12,12,12,12,12,11,11,10,9,9,8,7,6,5,4,3,2,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,1,2,3,4,4,5,5,5,5,4,4,3,2,1,1],"ar-1952":[0,-3,-6,-9,-12,-15,-18,-20,-23,-25,-27,-29,-31,-33,-35,-36,-38,-39,-41,-42,-43,-43,-44,-44,-44,-44,-44,-43,-42,-41,-40,-39,-38,-37,-36,-35,-33,-32,-30,-29,-27,-25,-22,-20,-17,-14,-11,-8,-5,-2,0,2,4,4,4,4,2,0,-3,-6,-10,-14,-19,-23,-28,-32,-36,-40,-44,-47,-49,-51,-52,-53,-54,-54,-53,-53,-52,-50,-48,-46,-44,-42,-40,-38,-36,-33,-32,-30,-28,-27,-26,-25,-25,-25,-25,-25,-25,-26,-26,-26,-26,-25,-24,-23,-21,-19,-16,-13,-9,-6,-2,2,6,10,14,17,20,23,25,28,29,31,32,33,34,35,35,36,37,37,38,39,41,42,44,46,48,50,52,55,57,60,62,64,66,67,68,69,69,69,68,67,65,63,60,58,54,51,47,43,38,33,28,22,16,10,3,-5,-13,-21,-30,-39,-49,-58,-68,-77,-86,-94,-102,-109,-115,-119,-122,-124,-125,-123,-121,-116,-111,-103,-95,-86,-76,-66,-55,-45,-34,-25,-16,-8,-1,4,9,12,14,15,15,15,13,11,9,6,3],"us-1909":[0,1,1,2,2,3,3,4,5,5,6,6,7,8,8,9,9,10,11,11,12,12,13,13,14,14,15,15,15,15,15,16,16,16,16,15,15,15,15,15,15,15,14,14,14,14,14,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,10,10,9,9,9,9,9,8,8,8,8,8,7,7,7,7,6,6,6,6,5,5,5,5,4,4,4,3,3,3,2,2,2,1,1,0,0,0,-1,-1,-1,-2,-2,-3,-3,-4,-4,-4,-5,-5,-6,-6,-7,-7,-8,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-13,-14,-14,-14,-14,-14,-14,-13,-13,-13,-13,-12,-12,-12,-11,-11,-10,-10,-9,-9,-8,-8,-7,-6,-5,-5,-4,-3,-2,-1,-1,0,0,1,1,2,2,2,1,1,1,1,0,0,-1,-1,-2,-2,-2,-2,-3,-3,-2,-2,-2,-2,-1,-1,-1],"br-1977":[0,1,1,2,2,2,2,3,3,3,3,3,2,2,2,2,2,1,1,1,0,0,-1,-1,-2,-2,-3,-3,-3,-3,-3,-3,-2,-2,-1,0,1,2,3,4,4,5,5,5,5,5,5,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-3,-2,-2,-1,0,1,2,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,6,7,8,9,11,13,15,17,20,23,26,29,32,35,38,40,43,45,46,48,49,49,50,50,49,49,48,48,47,46,45,43,42,41,40,38,37,36,35,34,32,31,30,30,29,28,27,26,25,24,23,21,20,18,16,14,12,10,7,5,3,1,-1,-2,-4,-5,-6,-6,-6,-6,-6,-6,-5,-4,-4,-3,-2,-1,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-6,-5,-5,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-3,-3,-2,-1,-1],"ru-2014":[0,-1,-3,-4,-6,-8,-9,-11,-13,-15,-16,-18,-19,-21,-22,-23,-24,-24,-25,-25,-25,-26,-26,-26,-26,-26,-26,-27,-27,-28,-28,-29,-29,-30,-31,-31,-32,-32,-33,-33,-33,-33,-33,-32,-32,-32,-31,-31,-30,-29,-29,-29,-28,-28,-28,-28,-28,-28,-27,-27,-27,-27,-26,-26,-25,-25,-24,-23,-23,-22,-22,-21,-20,-20,-19,-19,-18,-17,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-8,-7,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-8,-8,-8,-9,-9,-9,-10,-10,-10,-10,-11,-11,-11,-12,-12,-12,-12,-12,-12,-12,-12,-11,-11,-11,-10,-9,-9,-8,-7,-7,-6,-6,-5,-5,-5,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-9,-9,-9,-10,-10,-10,-10,-10,-9,-9,-9,-9,-8,-8,-8,-8,-7,-7,-7,-7,-7,-8,-8,-8,-9,-9,-10,-10,-11,-12,-12,-13,-14,-15,-16,-16,-17,-18,-18,-19,-19,-19,-19,-19,-19,-19,-19,-19,-18,-18,-17,-17,-16,-15,-15,-14,-14,-13,-13,-12,-12,-12,-13,-13,-14,-14,-15,-16,-18,-19,-21,-22,-24,-26,-27,-29,-30,-32,-33,-34,-36,-36,-37,-38,-38,-38,-38,-38,-38,-37,-37,-36,-35,-34,-33,-32,-30,-29,-28,-26,-25,-24,-22,-21,-20,-18,-17,-15,-14,-12,-11,-9,-7,-6,-4,-2,0,2,4,6,7,9,10,11,12,13,13,13,13,13,13,12,11,10,9,8,7,6,5,4,3,1]};var I3=new Int8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-8,-8,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-7,-8,-7,-7,-7,-7,-7,-7,-7,-7,-7,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,0,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,9,9,9,9,9,9,8,8,8,8,8,7,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,3,2,2,1,1,1,1,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,0,1,1,1,2,2,2,3,3,3,3,4,4,4,5,5,5,6,6,6,6,7,7,7,8,8,8,8,9,9,9,10,10,10,11,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,16,16,16,16,16,16,16,16,16,16,16,16,16,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,13,13,13,13,13,14,14,14,14,15,15,15,15,15,15,16,16,16,16,17,17,17,17,18,18,18,18,18,19,19,19,19,19,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,21,21,21,21,21,21,21,21,21,21,20,20,20,20,20,19,19,19,19,19,18,18,18,18,17,17,17,17,17,16,16,16,16,15,15,15,14,14,14,14,14,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9,9,8,8,8,8,8,7,7,7,7,7,6,6,6,6,6,6,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,2,3,2,2,2,2,2,2,2,2,2,2,2,2,1,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]);function I1(i){return Float32Array.from(i,(t,e)=>{let n=0;for(let s=-4;s<=4;s++)n+=i[(e+s+i.length)%i.length];return n/9})}var er=I1(I1(I3));function P1(i){let t=(i-Math.floor(i))*er.length,e=Math.floor(t),n=t-e;return er[e]*(1-n)+er[(e+1)%er.length]*n-er[0]}var bs=[{name:"Madrid",id:"es-2026",points:[[0,0],[-191.08,.16],[-203.33,4.94],[-212.46,46.77],[-219.17,52.52],[-250.07,52.78],[-285.83,52.09],[-316.05,44.99],[-351.2,22.51],[-373.64,-7.83],[-476.17,-260.5],[-532.28,-393.47],[-547.16,-444.84],[-555.62,-479.54],[-558.9,-500.3],[-564.3,-563.39],[-560.28,-629.37],[-549.33,-677.69],[-533.44,-729.01],[-506.43,-775.2],[-482.81,-802.49],[-473.62,-811.54],[-472.14,-820.01],[-481.47,-828],[-488.54,-837.96],[-485.45,-848.2],[-476.35,-857.27],[-469.93,-868.73],[-468.11,-893.48],[-473.16,-940.29],[-478.82,-972.69],[-490.39,-1000.45],[-500.61,-1021.07],[-504.18,-1043.69],[-509.69,-1123.92],[-515.09,-1154.35],[-525.48,-1170.57],[-524.35,-1180.47],[-511.87,-1187.13],[-489.72,-1198.57],[-476.32,-1213.92],[-473.34,-1230.97],[-476.43,-1252.83],[-497.24,-1314.31],[-496.96,-1330.25],[-479.58,-1436.53],[-469.31,-1477.49],[-454.02,-1492.73],[-423.56,-1508.73],[-389.35,-1527.92],[-373.63,-1549.1],[-369.39,-1577.28],[-370.07,-1594.63],[-391.28,-1689.41],[-389.86,-1719.32],[-382.19,-1748.83],[-364.66,-1773.43],[-341.08,-1793.12],[-309.16,-1802.63],[-276.52,-1801.91],[-242.6,-1794.16],[-212.03,-1771.24],[-184.67,-1736.86],[-170.88,-1700.54],[-172.06,-1661.17],[-180.57,-1626.82],[-200.38,-1592.64],[-226.73,-1561.07],[-240.12,-1545.83],[-362.9,-1437.9],[-426.43,-1369.74],[-433.05,-1357.06],[-432.65,-1337.6],[-414.78,-1313.72],[-351.52,-1250.84],[-326.64,-1220.07],[-317.54,-1196.47],[-315.24,-1173.51],[-334.29,-1064.57],[-334.42,-1042.59],[-327.12,-1015.57],[-314.53,-986.72],[-299.77,-963.38],[-277.36,-943.7],[-249.69,-928.89],[-114.64,-905.27],[-89.68,-911.57],[-63.51,-920.83],[-51.31,-921.87],[-42.52,-910.81],[-15.45,-849.6],[16.33,-761.37],[21.95,-739.64],[30.63,-720.54],[49.67,-703.38],[69.76,-696.12],[151,-692.58],[188.8,-685.29],[224.98,-665.24],[246.22,-635.45],[254.41,-610.09],[255.44,-356.9],[254.45,-326],[257.42,-310.4],[272.95,-305.76],[299.19,-318.86],[313.83,-320.04],[409.97,-315.14],[416.93,-304.51],[424.53,-239.68],[429.95,-155.49],[429.48,-45],[426.42,-16.62],[408.05,-1.57],[383.27,-.24]]},{name:"M\xF3naco",id:"mc-1929",points:[[0,0],[-10.06,-1.34],[-18.05,-6.1],[-28.21,-15.21],[-34.95,-22.96],[-50.72,-45.54],[-138.43,-162.54],[-144.79,-170.77],[-144.67,-180.07],[-138.55,-189.6],[-130.4,-195.06],[-119.44,-197.49],[-108.56,-195.39],[-99.75,-193],[-92.35,-191.7],[-82.52,-193.46],[-74.51,-196.52],[-58.59,-201.92],[-45.06,-204.75],[-37.28,-205.11],[-32.17,-207.02],[-29.28,-211.62],[-29.24,-217.92],[-32.42,-223.59],[-38.43,-226.83],[-44.72,-225.61],[-52.26,-219.88],[-86.28,-206.46],[-93.82,-205.36],[-100.24,-207.2],[-104.64,-210.37],[-108.53,-214.07],[-110.69,-225.83],[-110.01,-242.79],[-110.63,-252.32],[-111.5,-262.17],[-112.1,-275.65],[-109.07,-289.22],[-103.44,-295.18],[-91.78,-294.54],[-28.98,-272.97],[33.44,-243.52],[71.96,-220.83],[98.19,-200.58],[126.25,-170.94],[148.2,-139.93],[173.75,-96.91],[188.17,-41.99],[193.4,-10.29],[202.24,50.44],[203.84,89.97],[200.42,146.59],[195.52,182.23],[193.5,201.32],[197.8,205.97],[202.32,207.58],[207.32,210.27],[211.85,214.15],[212.22,222.6],[210.78,233.95],[200.36,243.86],[197.97,250.29],[181.81,349.29],[174.41,398.65],[168.15,444.24],[166.35,456.82],[165.32,465.27],[169.55,472.85],[184.72,487.34],[199.78,500.28],[215.31,511.68],[226.86,518.1],[247.54,527.43],[284.36,538.75],[293.65,541.12],[300.75,540.31],[308.45,536.73],[320.79,527.4],[330.56,521.58],[339.5,520.48],[351.32,522.52],[433.88,532.52],[448.68,533.18],[453.37,533.42],[459.14,535.49],[462.79,540.37],[465.83,549.62],[467.26,558.38],[472.06,561.76],[483.69,563.66],[511.8,562.59],[533.38,560.41],[550.96,556.86],[574.96,548.92],[597.8,536.77],[609.01,526.17],[620.04,513.83],[625.4,507.61],[630.54,505.2],[644.27,504.78],[650.27,508.78],[652.16,516.42],[651.08,547.48],[648.81,564.3],[645.85,574.94],[641.63,583.94],[635.37,588.54],[630.54,591.05],[621.75,588.57],[614.3,587.85],[604.83,588.03],[580.02,598.25],[557.36,604.4],[540.29,609.36],[510.26,611.03],[428.36,610.06],[402.26,608.69],[375,605.04],[335.41,599.04],[284.77,588.44],[252.57,578.77],[228.36,569.97],[203.58,559.58],[187.22,549.44],[172.85,539.23],[163.83,533.66],[155.59,529.75],[142.29,526.43],[134.11,524.22],[130.1,520.16],[128.92,512.48],[129.9,494.93],[133.64,480.15],[137.2,459.42],[142.06,430.5],[145.11,404.49],[145.55,336.12],[146.51,298.11],[150.96,264.35],[155.78,241.74],[154.77,222.66],[146.17,165.8],[143.78,141.26],[146.22,107.24],[150.49,79.49],[153.86,52.81],[153.14,37.02],[147.48,16.39],[136.33,-3.37],[125.66,-15.84],[112.94,-23.79],[98.25,-27.53],[83.86,-29.16],[67.21,-28.27],[50.76,-25.39],[38.63,-16.75],[25.25,-8.99],[19.09,-5.12],[12.73,-1.73]]},{name:"Monza",id:"it-1922",points:[[0,0],[-430.4,7.82],[-610.97,9.83],[-618.45,8.8],[-623.19,4.12],[-624.84,-2.13],[-624.66,-10.07],[-624.87,-17.49],[-626.13,-24.25],[-630.26,-28.53],[-635.83,-31.63],[-640.58,-32.08],[-645.77,-31.54],[-740.67,4.3],[-766.84,10.69],[-790.7,14.57],[-817,15.41],[-945.2,18.97],[-966.38,17.4],[-986.21,14.83],[-1007.72,10.09],[-1031.12,3.27],[-1054.11,-5.01],[-1080.28,-18.05],[-1102.18,-32],[-1127.43,-51.24],[-1150.21,-72.55],[-1171.61,-96.74],[-1190.65,-123.05],[-1209.64,-153.05],[-1223.87,-183.62],[-1237.33,-217.48],[-1248.27,-256.23],[-1256.1,-296.24],[-1285.89,-452.21],[-1317.35,-643.73],[-1319.53,-655.1],[-1323.36,-660.73],[-1329.08,-665.23],[-1352.19,-669.27],[-1358.67,-671.42],[-1363.35,-675.55],[-1366.7,-683.12],[-1374.17,-708.75],[-1383.31,-736.56],[-1400.54,-775.6],[-1479.72,-949.64],[-1484.98,-964.84],[-1486.5,-979.57],[-1485.32,-994.03],[-1482.27,-1004.53],[-1477.52,-1014.82],[-1472.16,-1024.62],[-1460.85,-1037.39],[-1451.67,-1044.84],[-1440.09,-1050.66],[-1426.84,-1054.38],[-1342.13,-1070.99],[-1197.65,-1100.84],[-1184.55,-1101.72],[-1175.9,-1100.27],[-1168.22,-1097.38],[-1162.41,-1091.95],[-1153.97,-1081.7],[-1078.16,-970.38],[-1014.58,-880.04],[-975.55,-823.75],[-955.85,-796.57],[-929.58,-766.38],[-909.35,-744.81],[-889.57,-726.49],[-789.02,-631.13],[-714.08,-563.83],[-560.22,-421.1],[-467.48,-335.2],[-453.1,-323.68],[-444.28,-319.5],[-435.89,-319.43],[-425.93,-320.46],[-404.37,-325.98],[-392.52,-328.15],[-375.26,-329.94],[-365.71,-329.52],[-353.38,-327.03],[-338.77,-322.98],[-323.66,-315.3],[-307.77,-304.41],[-294.36,-291.46],[-284.32,-280.9],[-276.85,-275.65],[-267.08,-272.03],[-249.39,-269.63],[-169.64,-268.18],[-84.64,-266.79],[676.26,-266.76],[703.7,-266.31],[716.64,-264.44],[730.25,-259.34],[741.66,-251.67],[752.11,-242.57],[762.87,-229.34],[770.23,-214.36],[775.3,-196.78],[775.76,-181.47],[774.14,-166.97],[769.54,-149.8],[763.9,-133],[756.84,-120.2],[747.37,-104.81],[731.77,-86.97],[717.32,-74.35],[701.61,-63.01],[682.67,-52.67],[661.57,-42.65],[639.73,-34.35],[620.78,-29.57],[591.9,-23.37],[562.75,-19.88],[535.14,-16.55],[480.54,-9.48],[432.63,-3.58],[380.43,.88],[311.56,1.98],[93.32,1.85]]},{name:"Spa-Francorchamps",id:"be-1925",points:[[0,0],[-228.91,.01],[-237.25,-3.38],[-241.6,-11.69],[-239.56,-22.65],[-230.92,-31.22],[-195.94,-54.37],[-112.91,-111.61],[-67.86,-136.19],[-16.02,-158.94],[33.86,-177.39],[80.5,-187.95],[346.52,-235.87],[362.66,-240.72],[384.4,-252.43],[424.02,-272.92],[446.3,-279.08],[472.34,-280.14],[494.17,-277.87],[516.63,-271.8],[555.21,-255.5],[569.42,-250.72],[583.73,-248.34],[604.01,-247.86],[765.75,-254.16],[868.55,-258.26],[904.32,-255.22],[930.11,-251.58],[969.51,-242.11],[1211.03,-182.77],[1578.27,-93.56],[1666.11,-71.33],[1679.03,-65.4],[1691.38,-55.36],[1698.14,-41.82],[1701.24,-25.94],[1700.75,-8.27],[1703.88,4.18],[1709.82,14.88],[1721.04,27.13],[1735.1,34.2],[1827.17,62.72],[1841.08,71.18],[1852.18,81.4],[1860.63,99.36],[1863.49,116.57],[1887.78,406.97],[1885.76,423.27],[1878.61,436.63],[1866.59,448.18],[1851.87,454.82],[1835.48,456.08],[1821.71,452.54],[1808.52,445.96],[1798.93,435.13],[1790.82,420.81],[1788.3,405.27],[1784.35,282.19],[1779.95,266.55],[1773.01,255.36],[1762.49,246.38],[1747.25,239.12],[1615.36,213.51],[1563.62,199.35],[1409.31,146.3],[1322.01,113.72],[1306.71,108.8],[1288.33,107.04],[1271.42,108.98],[1251.12,114.8],[1233.17,123.94],[1217.59,136.32],[1205.23,151.61],[1170.36,203.92],[1160.77,226.04],[1155.29,248.15],[1152.44,272.17],[1153.96,293.94],[1160.31,321.85],[1170.45,343.15],[1187.3,369.78],[1286.37,495],[1374.36,606.59],[1386.5,626.66],[1392.09,645.36],[1391.98,666.61],[1387.3,685.32],[1379.22,700.53],[1367.44,713.69],[1354.22,723.08],[1328.33,736.43],[1314.47,746.93],[1302.15,762.16],[1294.36,779.99],[1290.49,798.18],[1292.14,816.59],[1297.77,830.97],[1306.02,849.3],[1389.84,1009.4],[1392.77,1022.22],[1392.41,1035.62],[1388.01,1049.57],[1379.18,1062.96],[1366.77,1071.83],[1292.62,1105.06],[1248.82,1124.54],[1233.09,1126.67],[1214.82,1127.84],[1199.12,1125.64],[1181.95,1120.64],[1166.06,1112.51],[1148.85,1099.28],[1136.25,1084.28],[1120.14,1064.88],[1095.61,1035.73],[1071.8,995.94],[1053.62,956.83],[1035.6,902.89],[1013.63,817.51],[1007.02,771.02],[1006.76,734.48],[1014.19,551.44],[1013.13,523.7],[1009.15,495.69],[1002.59,468.15],[993.08,442.38],[982.11,417.15],[958,378.09],[933.06,343.38],[875.22,263.67],[861.84,247.8],[845.78,233.68],[823.35,219.92],[800.77,211.81],[735.48,202.01],[663.72,190.95],[574.63,176.28],[543.37,167.62],[507.23,155.59],[474.86,142.37],[447.85,130.33],[325.2,70.68],[318.31,64.76],[315.53,56.85],[317.86,48.52],[326.81,37.17],[334.16,24.34],[337.35,14.53],[334.29,5.07],[327.89,-.57],[316.23,-2.42],[217.1,.43]]},{name:"Suzuka",id:"jp-1962",points:[[0,0],[-189,.65],[-412.44,-.54],[-434.79,-2.22],[-454.08,-8.82],[-469.71,-16.89],[-482.52,-27.83],[-491.19,-37.72],[-519.9,-82.86],[-525.16,-97.39],[-525.68,-112.6],[-523.77,-123.44],[-516.04,-139.41],[-505.62,-151.15],[-490.19,-160.76],[-470.22,-165.07],[-440.85,-161.97],[-289.15,-144.83],[-268.75,-148.44],[-256.77,-156.16],[-240.96,-169.71],[-213.22,-202.74],[-194.61,-215.51],[-176.56,-220.47],[-158.33,-220.42],[-144.24,-215.88],[-75.12,-183.94],[-55.42,-178.19],[-34.69,-177.85],[-16.64,-182.46],[2.28,-191.43],[17.47,-204.06],[50.02,-242.23],[68.2,-257.25],[84.12,-264.68],[104.32,-269.28],[125.58,-267.32],[144.13,-261.57],[159.36,-253.36],[171.72,-242.91],[180.34,-231.76],[216.45,-169.97],[224.58,-158.4],[238.02,-146.46],[248.85,-140.94],[266.22,-134.98],[283.66,-133.11],[305.54,-139.04],[329.29,-148.63],[356.65,-160.67],[378.91,-172.8],[393.82,-183.19],[412.67,-199.55],[430.79,-220.78],[444.11,-238.28],[452.02,-255.52],[456.62,-271],[463.77,-295.14],[468.77,-322.59],[469,-358.72],[465.08,-390.36],[437.88,-532.2],[435.95,-539.96],[442.65,-553.46],[518.97,-664.76],[525.34,-670.73],[535.99,-673.87],[546.5,-670.05],[554.38,-665.66],[632.01,-627.99],[770.74,-548.69],[796.36,-534.26],[808.46,-525.92],[819.15,-515.19],[829.34,-502.98],[837.87,-487.88],[845.79,-472.23],[870.26,-423.85],[874.7,-417.22],[881.13,-414.03],[888.7,-413.1],[896.85,-415.47],[903.99,-420.1],[908.56,-426.5],[909.63,-437.2],[906.13,-449.68],[884.24,-508.83],[868.92,-554.86],[860.8,-583.33],[857.24,-604.26],[856.99,-619.96],[857.58,-646.09],[862.46,-670.1],[871.65,-691.84],[892.31,-725.87],[914.87,-755.61],[934.39,-775.92],[961.35,-797.05],[992.65,-818.73],[1030.59,-840.61],[1056.32,-852.94],[1081.3,-861.75],[1106.71,-867.96],[1136.13,-872.39],[1170.19,-873.93],[1196.85,-871.54],[1224.13,-866.61],[1314.23,-835.67],[1355.76,-824.65],[1373.62,-821.72],[1390.41,-823.93],[1406.39,-831.78],[1421.59,-844.42],[1435.97,-862.69],[1447.29,-881.26],[1457.12,-900.46],[1463.7,-921.65],[1464.56,-942.7],[1458.53,-960.82],[1448.8,-973.94],[1432.66,-985.75],[1418.31,-991.7],[1402.53,-996.1],[1385.61,-995.3],[1355.02,-991.36],[1319.03,-984.55],[1282.94,-978.66],[1240.35,-968.55],[1193.96,-955.07],[1148.28,-939.83],[1102.42,-918.47],[1060.33,-900.26],[1021.3,-878.1],[959.78,-840.58],[889.55,-801.38],[807.3,-751.65],[728.08,-700.37],[671.82,-666.07],[596.85,-623.58],[581.52,-612.34],[569.42,-598.57],[559.87,-581.27],[551.86,-563.4],[540.27,-528.85],[532.4,-494.78],[528.14,-464.22],[527.07,-429.85],[531.29,-360.47],[536.88,-265.58],[536.87,-240.51],[535.54,-223.75],[533.93,-208.75],[532.34,-198.48],[529.6,-194.47],[523.48,-191.24],[502.72,-188.06],[488.25,-185.35],[480.33,-179.94],[476.1,-172.21],[474.8,-160.02],[475.82,-137.41],[474.23,-114.25],[467.64,-92.36],[452.97,-71.12],[436.67,-53.49],[416.5,-37.27],[392.74,-24.02],[371.08,-14],[339.78,-4.85],[306.98,-.5],[269.75,1.03]]},{name:"Silverstone",id:"gb-1948",points:[[0,0],[-187.64,-.54],[-220.55,-5.51],[-245.24,-16.21],[-260.83,-28.67],[-278.56,-53.38],[-288.7,-80.65],[-295.84,-114.46],[-305.02,-171.57],[-314.62,-227.72],[-317.64,-289.08],[-317.83,-327.52],[-314.38,-420.36],[-309.34,-499.42],[-309.79,-530.51],[-318.93,-560.37],[-337.49,-602.58],[-344.78,-626.35],[-342.82,-643.6],[-336.91,-663.51],[-297.99,-743.78],[-292.94,-777.05],[-295.64,-801.42],[-305.13,-822.82],[-332.35,-868.93],[-337.79,-889.53],[-336.5,-913.09],[-329.33,-934],[-308.25,-955.78],[-282.48,-970.89],[-247.59,-987.19],[-220.44,-1000.05],[-200.63,-1016.15],[-176.55,-1049.27],[-128.4,-1122.8],[135.55,-1518.69],[220.21,-1627.47],[243.76,-1653.83],[262.04,-1667.38],[282.72,-1675.58],[303.79,-1678.93],[322.62,-1675.68],[343.2,-1669.03],[360.24,-1659.68],[374.88,-1645.74],[386.46,-1624.6],[389.79,-1616.48],[406.04,-1570.8],[425.1,-1529.55],[446.42,-1495.02],[461.22,-1473.7],[477.94,-1451.65],[507.69,-1415.25],[572.93,-1321.5],[579.81,-1316.19],[589.81,-1314.17],[600.26,-1318.04],[633.45,-1342.98],[644.29,-1345.69],[654.69,-1343.64],[663.23,-1339.19],[674.71,-1326.09],[686.79,-1311.27],[701.4,-1287.85],[711.37,-1263.27],[717.74,-1238.47],[722.53,-1210.67],[722.37,-1199.63],[719.33,-1188.85],[712.4,-1178.97],[695.79,-1157.23],[446.77,-886.98],[390.92,-827.22],[379.4,-816.08],[360.11,-805.75],[337.88,-802.49],[320.02,-803.54],[295.58,-807.86],[227.88,-824.43],[205.47,-829.13],[182.16,-832.23],[155.15,-830.96],[130.38,-826.94],[107.53,-816.81],[-44.78,-716.79],[-54.62,-711.42],[-66.46,-706.68],[-78.22,-706.62],[-86.8,-710.63],[-94.27,-718.67],[-98.36,-727.41],[-114.98,-814.23],[-121.21,-826.86],[-130.58,-835.07],[-142.27,-836.68],[-155.75,-832.08],[-164.73,-822.39],[-170.97,-811.89],[-183.56,-785.1],[-193.71,-762.33],[-201.86,-739.83],[-207.07,-717.74],[-211.24,-694.33],[-211.8,-669.7],[-207.94,-658.29],[-196.72,-643.1],[226.37,-181.82],[238.14,-172.84],[254.75,-162.41],[275.82,-157.39],[298.29,-157.94],[321.86,-166.88],[330.87,-176.12],[337.85,-190.24],[353.97,-265.63],[360.63,-280.78],[373.02,-292.4],[390.75,-299.18],[409.55,-300.18],[429.68,-293.01],[443.32,-281.84],[451.16,-269.52],[456.83,-255.39],[456.75,-240.65],[452.47,-225.18],[438.92,-200.6],[369.01,-88.49],[347.96,-67.71],[327.71,-50.54],[298.98,-30],[275.85,-16.78],[247.32,-7.72],[222.81,-2.11],[171.76,-.32]]},{name:"Interlagos",id:"br-1940",points:[[0,0],[-234.71,1.2],[-259.44,1.36],[-274.36,4.01],[-298.11,12.53],[-305.61,18.11],[-312.27,27.17],[-314.91,37.14],[-315.43,48.71],[-313.86,55.21],[-301.98,77.19],[-287.16,99.39],[-283.82,107.51],[-282.95,117.21],[-284.69,126.36],[-292.21,138.36],[-316.18,161.79],[-330.82,181.47],[-339.17,196.74],[-344.9,211.2],[-349.12,224.67],[-351.84,245.37],[-352.38,261.56],[-350.38,282.2],[-344.62,302.52],[-335.35,323.51],[-324.05,341.45],[-311.02,356.66],[-298.24,368.75],[-283.27,379.92],[-200.68,429.72],[-158.7,452.58],[-87.48,491.5],[3.79,540.13],[152.63,622.63],[206.31,652.36],[243.96,673.28],[261.48,682.99],[272.87,687.88],[284.29,689.51],[292.55,688.65],[303.03,684.88],[313.35,675.91],[321.85,664.57],[330.27,647.22],[354.94,595.2],[362.73,574.42],[365.12,560.9],[366.97,544.09],[366.33,527.6],[361.78,512.01],[357.49,497.22],[350.18,481.67],[339.61,465.82],[322.42,443.45],[261.52,368.8],[223.62,324.42],[191.17,286.58],[158.97,245.97],[140.81,224.3],[127.22,207.68],[119.9,196.66],[116.4,185.55],[115.01,170.66],[116.88,155.12],[123.14,132.68],[129.44,118.26],[136.25,107.24],[143.82,97.77],[158.39,81.97],[168.79,74.92],[178.31,70.9],[191.33,67.99],[208.11,67.5],[232.61,67.81],[254.92,68.61],[295.32,72.32],[311.7,75.21],[327.92,79.64],[339.35,86.64],[344.03,94.47],[345.19,99.4],[345.65,105.31],[344.63,112.95],[340.7,120.28],[335.38,127.68],[312.93,145.59],[305.38,153.16],[300.71,159.35],[297.32,166.39],[295.05,173.09],[294.11,180.86],[295.28,192.11],[302.23,206.84],[310.64,216.24],[320.83,222.72],[330.17,225.72],[341.56,227.02],[351.25,225.05],[367.58,219.08],[378.39,212.65],[415.77,189.78],[437.65,178.68],[456.36,171.93],[479.71,169.53],[507.79,170.22],[524.57,171.52],[539.41,173.7],[551.03,177.7],[557.94,184.4],[561.82,189.49],[562.29,196.25],[562.28,201.73],[559.52,208.09],[554.43,215.02],[502.82,241.45],[459.3,264.56],[453.36,268.95],[442.01,278.83],[434.37,288.59],[429.37,297.01],[424.7,307.73],[420.87,317.83],[417.73,329.78],[415.66,349.28],[416.66,364.81],[421.54,382.27],[430.14,400.89],[439.29,412.38],[449.69,424.81],[482.18,459.28],[520.82,498.05],[562.77,541.45],[568.09,544.91],[574.87,547.16],[582.15,547],[590.39,545.29],[598.49,540.08],[611,526.07],[625.47,504.77],[655.46,461.69],[660.3,453.01],[665.14,441.59],[668.62,416.98],[670.38,395.08],[672.21,346.65],[670.89,330.09],[665.94,296.6],[663.15,279.98],[652.97,239.47],[646.96,222.88],[639.23,208.06],[631.01,192.91],[621.78,179.93],[610.23,167.52],[594.69,154.94],[577.57,143.65],[541.87,123.64],[496.47,100.23],[452.92,81.29],[407.7,56.23],[373.31,38.77],[349.86,25.24],[332.12,18.22],[307.32,11.4],[277.4,5.3],[254.44,2.96],[227.25,1.96],[187.69,2.16],[62.96,.36]]},{name:"Melbourne",id:"au-1953",points:[[0,0],[-125.54,1.01],[-314.5,-.53],[-325.41,-.62],[-335.26,-5.85],[-338.19,-9.52],[-339.7,-14.14],[-344.24,-25.01],[-348.32,-39.64],[-356.98,-54.88],[-369.82,-71.43],[-380.22,-82.56],[-404.51,-100.23],[-419.31,-106.8],[-436.87,-111.54],[-453.35,-112.96],[-486.6,-112.86],[-524.44,-111.13],[-579.17,-110.11],[-649.26,-112.26],[-677.42,-113.16],[-758.95,-122.25],[-800.89,-128.22],[-848.64,-138.75],[-946.89,-165.4],[-973.24,-174.07],[-991.72,-181.84],[-998.35,-189.82],[-1000.5,-198.05],[-996.75,-209.35],[-975.94,-239.01],[-937.97,-296.53],[-934.65,-304.27],[-933.45,-310.03],[-934.39,-315.69],[-941.21,-329.46],[-951.38,-340.98],[-1047.73,-430.72],[-1082.97,-463.68],[-1085.08,-467.39],[-1086.75,-489.31],[-1084.49,-505.57],[-1064.74,-627.74],[-1058.06,-652.52],[-1014.7,-755.71],[-997.04,-793.37],[-987.1,-833.52],[-979.65,-864.1],[-972.64,-874.12],[-965.94,-880.98],[-955.97,-883.57],[-937.96,-882.11],[-919.15,-883.34],[-895.81,-887.37],[-871.89,-898.27],[-846.58,-918.11],[-825.26,-937.57],[-805.4,-952.28],[-779.45,-964.89],[-754.33,-973.85],[-721.65,-978.75],[-697.65,-980.13],[-668.6,-976.35],[-636.35,-967.76],[-608.86,-953.61],[-588.58,-941.68],[-572.94,-930.29],[-462.13,-853.94],[-450.29,-842.37],[-438.08,-826.44],[-428.28,-807.47],[-421.42,-789.81],[-417.37,-766.5],[-415.4,-746.77],[-411.94,-723.81],[-407.25,-709.31],[-400.69,-694.18],[-391.57,-678.62],[-307.92,-556.2],[-296.83,-542.14],[-282.69,-526.42],[-269.01,-512.75],[-242.98,-489.12],[-220.85,-472.75],[-193.47,-455.97],[-165.56,-441.15],[-138.71,-431.23],[-112.82,-423.03],[-75.2,-414.78],[-50.91,-410.17],[-10.44,-409.02],[112.21,-416.41],[130.4,-418.74],[145.3,-423.12],[155.76,-426.84],[173.66,-436.43],[187.93,-448.52],[203.33,-465.2],[217.73,-479.78],[231.22,-494.39],[243.54,-505.94],[256.24,-513.63],[271.39,-518.89],[282.28,-521.93],[305.65,-523.32],[438.51,-534.18],[487.56,-538.63],[516.25,-536.07],[537.19,-534.55],[564.5,-528.4],[600.04,-514.29],[641.87,-493.9],[768.18,-424.43],[847.43,-379.23],[867.96,-365.19],[878.49,-358.28],[884.03,-353.12],[881.91,-346.29],[873.73,-327.87],[835.66,-238.15],[796.05,-146.11],[792.38,-139.6],[785.04,-130.52],[774.33,-121.21],[759.77,-115.12],[742.33,-111.66],[730.52,-111.15],[715.42,-114.43],[604.45,-147.2],[542.62,-161.72],[534.34,-163.65],[528.06,-163.33],[523.51,-161.29],[517.62,-155.87],[515.92,-149.61],[521.52,-59.27],[521.52,-47.47],[518.88,-37.44],[514.07,-26.33],[508.64,-17.59],[502.23,-11.32],[493.15,-5.22],[478.96,1.6],[465.69,3.88],[459.65,3.95]]},{name:"Shangh\xE1i",id:"cn-2004",points:[[0,0],[-95.09,.54],[-111.8,-1.94],[-131.46,-6.75],[-147.62,-16.64],[-158.38,-24.64],[-171.78,-38.65],[-180.72,-51.69],[-186.64,-65.48],[-189.85,-80.78],[-191.92,-95.91],[-188.89,-110.71],[-184.23,-127.4],[-178.91,-139.58],[-172.14,-150.84],[-162.43,-159.78],[-150.32,-166.54],[-126.1,-170.79],[-105.89,-165.85],[-91.58,-155.96],[-86.77,-147.24],[-84.21,-138.5],[-86.35,-127.71],[-93.3,-113.3],[-105.44,-92.04],[-109.47,-82.74],[-107.96,-72.09],[-101.21,-59.69],[-86.81,-49.78],[-68.5,-49.07],[-57.7,-52.84],[-49.23,-61.51],[-41.28,-70.42],[-32.49,-82.79],[-25.45,-97.18],[-20.1,-114.27],[-19.29,-129.61],[-24.08,-148.04],[-27.6,-159.64],[-40.25,-185.93],[-75.79,-249.01],[-101.09,-306.38],[-123.67,-346.87],[-151.31,-399.45],[-158.33,-422.76],[-160.29,-438.78],[-171.41,-563.77],[-175.51,-601.45],[-178.07,-638.19],[-176.52,-646.95],[-169.89,-652.88],[-159.01,-654.56],[-142.89,-647.31],[-128.2,-631.38],[-116.5,-615.61],[-105.58,-596.25],[-90.03,-569.83],[-78.49,-539.01],[-60.28,-475.83],[-35.99,-390.7],[-27.42,-366.55],[-17.74,-346.93],[-6.03,-328.41],[9.6,-314.31],[27.06,-302.5],[45.74,-293.71],[68.63,-288.12],[89.81,-287.17],[111.21,-289.49],[133.87,-296.98],[156.23,-307.63],[175.12,-321.3],[199.32,-351.5],[236.54,-397.37],[250.81,-410.57],[264.31,-418.59],[279.95,-423.34],[302.29,-427.13],[321.76,-423.98],[337.82,-418.45],[351.22,-409.24],[362.22,-397.41],[369.58,-387.5],[375.55,-376.33],[396.85,-288.16],[404.11,-275.07],[415.24,-268.58],[427.19,-267.83],[438.62,-269.38],[492.08,-312.89],[500.13,-322.24],[502.48,-331.83],[501.53,-342.35],[443.65,-534.19],[406.25,-648.91],[365.83,-777.29],[357.34,-782.57],[347.41,-782.36],[336.77,-776.85],[323.59,-767.73],[310.74,-757.95],[300.01,-754.06],[287.6,-753.32],[276.1,-758.3],[266.72,-771.91],[256.35,-791.12],[252.35,-805.59],[250.86,-818.29],[252.89,-836.2],[257.84,-851.67],[264.32,-866.2],[272.69,-879.24],[290.01,-893.29],[304.93,-899.93],[324.25,-903.33],[343.87,-902.76],[359,-900.66],[376.76,-895.3],[398.83,-883.96],[412.55,-873.64],[426.31,-861.14],[443.11,-835.43],[455.72,-803.78],[585.8,-435.92],[667.6,-209.1],[709.95,-90.99],[746.45,15.4],[796.1,150.83],[849.9,293.33],[852.18,305.2],[849.15,315.21],[840.3,320.59],[829.1,316.82],[808.3,299.86],[797.01,286.81],[784.5,271.99],[677.76,14.73],[671.63,9.01],[658.79,4.73],[446.68,3.07]]},{name:"Bar\xE9in",id:"bh-2002",points:[[0,0],[-336.04,6.58],[-556.24,8.16],[-566.29,4.44],[-568.26,-4.26],[-566.16,-13.85],[-561.29,-21.17],[-517.5,-68.81],[-513.44,-81.4],[-515.08,-94.91],[-544.42,-172.74],[-547.42,-191.58],[-547.13,-208.78],[-471.58,-732.1],[-467.22,-750.09],[-457.82,-760.03],[-445.3,-762.92],[-433.26,-761.69],[-419.47,-756.45],[-405.32,-745.94],[-393.75,-733.5],[-379.28,-716.4],[-329.92,-656.11],[-275.38,-608.34],[-262.73,-596.56],[-245.09,-587.41],[-193.32,-567.39],[-181.99,-560.23],[-173.68,-548.74],[-166.81,-537.28],[-163.81,-518.54],[-170.52,-461.37],[-169.24,-446.04],[-165.38,-430.34],[-158.01,-417.6],[-142.64,-402.45],[8.43,-294.23],[18.92,-283.54],[22.23,-267.71],[14.95,-257.38],[-.6,-253.04],[-24.54,-252.5],[-190.83,-272.37],[-294.89,-283.41],[-315.38,-284.84],[-334.06,-280.95],[-347.93,-276.19],[-361.59,-267.25],[-400.09,-218.07],[-402.88,-211.44],[-400.55,-204.46],[-393.05,-200.72],[-264.8,-189.63],[-179.54,-188.99],[-26.25,-187.98],[133.8,-189.69],[279.68,-190.63],[303.48,-194.16],[317.2,-204.31],[324.25,-219.43],[327.48,-240.26],[324.92,-261.42],[318.46,-287.69],[304.1,-314.28],[286.84,-336.44],[262.86,-357.78],[239.73,-370.37],[172.76,-392.56],[144.41,-405.4],[127.6,-418.19],[112.14,-435.24],[98.07,-455.85],[89.36,-485.01],[87.26,-517.38],[91.48,-540.66],[104.64,-572.06],[140.87,-654.81],[152.16,-671.93],[165.54,-686.75],[178.27,-694.45],[192.47,-703.92],[205.54,-704.54],[219.38,-698.11],[233.67,-684.6],[249.21,-665.85],[620.67,-69.67],[626.96,-58.78],[628.36,-41.06],[621.41,-33.04],[565.24,-3.19],[542.43,.29],[499.11,1.75],[261.26,5.36]]},{name:"Yeda",id:"sa-2021",points:[[0,0],[-432.47,2.53],[-441.64,7.92],[-444.68,14.19],[-445.03,47.87],[-449.79,55.41],[-455.92,61.5],[-465.48,64.59],[-477.23,64.12],[-505.41,48.66],[-567.62,2.85],[-577,-2.92],[-596.97,-10.18],[-655.08,-19.93],[-839.17,-48.68],[-875.36,-58.02],[-889.1,-55.69],[-911.64,-28.91],[-925.66,-17.43],[-939.36,-9.32],[-969.22,-2.08],[-996.66,-2.06],[-1027.11,-10.78],[-1048.97,-22.81],[-1060.3,-33.9],[-1085.43,-66.05],[-1100.46,-79.69],[-1117.59,-89.47],[-1146.34,-96.64],[-1197.35,-101.51],[-1222.82,-95.18],[-1232.81,-89.08],[-1253.83,-73.43],[-1264.93,-65.75],[-1275.99,-60.99],[-1299.39,-62.55],[-1389.74,-94.78],[-1408.51,-104.57],[-1427.07,-132.67],[-1432.65,-151.83],[-1433.34,-192.83],[-1435.45,-205.28],[-1451.53,-224.82],[-1489.49,-245.19],[-1519.37,-262.2],[-1560.22,-291.7],[-1584.99,-311.77],[-1629.4,-335.19],[-1660.32,-348.41],[-1696.54,-359.07],[-1839.19,-401.71],[-2025.04,-452.25],[-2038.2,-452],[-2056.53,-446.42],[-2070.29,-436.05],[-2084.49,-417.78],[-2088.24,-395.88],[-2085.74,-379.71],[-2080.92,-362.44],[-2062.92,-343.44],[-2034.76,-327.56],[-2007.25,-319.83],[-1983.63,-317.87],[-1918.73,-330.72],[-1887.42,-338.79],[-1845.32,-340.07],[-1819.92,-337.5],[-1785.58,-330.3],[-1760.36,-320.63],[-1731.63,-307.49],[-1703.86,-286.62],[-1681.37,-265.69],[-1655.12,-238.6],[-1629.1,-214.96],[-1597.62,-197.85],[-1574.63,-190.55],[-1557.01,-184.63],[-1545.83,-173.8],[-1537.62,-160.38],[-1534.19,-142.49],[-1535.55,-106.85],[-1523.94,-77.51],[-1510.11,-61.01],[-1496.64,-52.13],[-1468.95,-36.95],[-1435.75,-24.26],[-1412.89,-16.58],[-1386.58,-10.12],[-1357.94,-5.06],[-1320.05,-4.92],[-1247.39,-13.1],[-1192.59,-16.74],[-1148.21,-13.34],[-1110.21,-5.57],[-1075.57,7.71],[-1054.77,16.99],[-1008.5,32.12],[-994.5,33.89],[-972.3,37.98],[-930.14,38.25],[-902.35,35.09],[-871.54,28.49],[-823.77,16.94],[-788.27,10.29],[-752.26,8.38],[-699.9,11.31],[-663.05,19.02],[-622.51,30.37],[-586.38,43.72],[-554.55,59.1],[-512.83,81.83],[-499.02,91.79],[-486.45,100.91],[-473.43,104.2],[-459.32,104.93],[-441.91,100.02],[-429.06,92.71],[-400.62,74.77],[-381.52,67.6],[-357.05,63.22],[-275.59,72.24],[-255.91,78.64],[-235.76,93.68],[-211.15,119.78],[-125.85,207.28],[-98.38,230.76],[-65.02,253.4],[-40.3,265.95],[-17.33,275.41],[38,288.91],[96.11,293.12],[131.75,295.1],[166.15,296.56],[209.03,297.83],[256.45,293.55],[314.28,283.32],[347.36,273.47],[386.14,260.2],[435.34,239.89],[487.82,209.81],[528.4,178.67],[615.44,114.23],[632.9,94.23],[633.79,77.35],[629.76,60.88],[617.76,47.28],[601.77,42.77],[496.09,31.8],[278.86,5.83],[193.67,1.64],[122.52,.43]]},{name:"Miami",id:"us-2022",points:[[0,0],[-241.2,-.44],[-249.13,-6.59],[-252.47,-14.81],[-253.43,-27.9],[-233.45,-78.37],[-229.63,-97.94],[-239.71,-122.7],[-258.24,-144.04],[-272.76,-175.56],[-275.48,-199.81],[-258.55,-247.46],[-228.5,-284.36],[-207.11,-305.32],[-171.02,-328.9],[-139.08,-341.56],[-96.08,-347.39],[138.04,-351.16],[171.71,-351.59],[185.6,-357.21],[200.71,-365.03],[213.95,-375.85],[228.69,-392.96],[238.75,-411.19],[246.63,-433.67],[256.3,-454.79],[275.61,-471.73],[296.13,-481.99],[323.23,-484.87],[353.67,-479.52],[382.39,-472.97],[408.53,-475.51],[431.69,-484.15],[453.84,-503.89],[472.2,-525.2],[485.75,-546.12],[491.79,-567.98],[492.19,-597.42],[483.55,-623.07],[471.33,-641.43],[459.35,-651.46],[447.12,-655.85],[428.4,-654.79],[411.53,-644.33],[393.54,-626.77],[370.18,-612.4],[315.81,-592.73],[216.79,-555.91],[127.48,-496.83],[-7.8,-404.92],[-53.73,-393.22],[-111.71,-380.7],[-158.29,-370.43],[-219.75,-354.82],[-278.7,-330.62],[-332.76,-297.98],[-383.41,-253.77],[-423.64,-203.77],[-514.64,-88],[-566.75,-19.68],[-590.59,15.32],[-646.99,112.1],[-674.33,169.08],[-675.81,186.94],[-666.53,195.26],[-653.41,198.06],[-624.87,197.68],[-603.66,199.51],[-585.97,210.42],[-574.06,225.83],[-566.28,248.77],[-570.52,266.91],[-580.39,280.33],[-620.75,302.12],[-638.53,316.81],[-643.64,327.67],[-648.81,348.47],[-646.65,397.18],[-640.39,404.24],[-628.1,402.09],[-615.11,403.15],[-606.42,416.39],[-590.35,478.23],[-583.59,486.29],[-572.62,487.69],[-529.83,466.21],[68.12,123.76],[547.73,-144.72],[559.16,-156.76],[555.38,-169.28],[542.43,-179.75],[517.36,-184],[480.33,-187.47],[444.3,-185.18],[418.82,-177.05],[400.4,-163.41],[381.98,-140.12],[342.75,-79.79],[316.87,-52.26],[280.77,-25.29],[239.86,-7.2],[195.18,.07]]},{name:"Montreal",id:"ca-1978",points:[[0,0],[-111.78,.49],[-194.21,1.03],[-254.52,-1.72],[-302.88,-10.56],[-428.72,-52.61],[-444.71,-53.11],[-456.56,-44.78],[-481.58,-10],[-488.83,-3.57],[-500.78,-2.26],[-511.78,-6.02],[-521.93,-13.81],[-528.43,-26.01],[-530.77,-40.19],[-527.16,-57.35],[-519.05,-75.39],[-496.83,-117.84],[-480.04,-146.39],[-458.02,-172.33],[-433.67,-196.42],[-364.81,-249.35],[-320.9,-280.15],[-308.19,-285.03],[-298.6,-284.84],[-289.46,-282.44],[-270.36,-271.41],[-258.14,-266.44],[-247.54,-265.64],[-237.91,-268.31],[-132.84,-323.01],[-118.91,-333.69],[-96.2,-354.86],[-80.79,-367.14],[-55.88,-378.85],[-30.95,-383.07],[-6.06,-384.43],[13.3,-382.66],[152.92,-352.76],[164.64,-350.29],[174.91,-353.3],[183.99,-360.86],[190.9,-375.89],[190.26,-398.16],[191.31,-410.68],[198.57,-424.67],[209.38,-435.61],[219.96,-442.78],[232.43,-448.67],[243.24,-451.57],[264.1,-454.26],[289.33,-455.07],[320.49,-455.51],[345.76,-451.14],[454.51,-437.22],[512.18,-424.11],[558.46,-412.93],[608.74,-398.11],[647.99,-384.19],[678.65,-372.07],[823.09,-302.06],[835.65,-292.8],[839.27,-282.56],[839.34,-272.67],[837.49,-258.49],[838.79,-246.91],[842.67,-235.19],[852.12,-221.41],[864.11,-209.97],[881.38,-198.29],[1025.47,-128.82],[1104.73,-96.59],[1161.55,-79.44],[1220.45,-64.64],[1239.98,-61],[1260.87,-58.99],[1401.83,-58.03],[1410.16,-57.23],[1417.14,-54.8],[1422.97,-46.96],[1422.46,-34.33],[1418.23,-27.18],[1411.01,-23.05],[1405.54,-22.37],[1374.69,-25.53],[1327.6,-30.75],[1311.91,-32.15],[1293.73,-29.85],[1249.17,-18.54],[1209.64,-8.47],[961.62,32.1],[929.8,36.22],[272.61,35.32],[245.41,35.24],[237,32.11],[231.51,24.82],[229.69,13.53],[224.38,5.4],[217.36,1.06],[207.49,-.54],[93.45,.42]]},{name:"Red Bull Ring",id:"at-1969",points:[[0,0],[-89.52,-.28],[-311.65,.38],[-326.21,-2.37],[-333.42,-13.53],[-341.13,-48.8],[-373.48,-130.81],[-407.56,-223.65],[-432.31,-304.2],[-453.51,-382.75],[-480.35,-540.52],[-488.09,-582.72],[-503.55,-634.14],[-531.79,-696.71],[-582.77,-785.33],[-630.02,-867.07],[-631.59,-876.71],[-628.7,-885.74],[-620.1,-888.27],[-602.38,-886.74],[-547.9,-878.69],[-494.51,-866.55],[-440.06,-851.36],[-389.46,-832.35],[-331.83,-806.51],[-157.3,-721.61],[-76.26,-687.98],[103.18,-631.63],[116.61,-622.6],[122.97,-610.06],[123.4,-597.95],[119.38,-586.47],[111.65,-576.67],[86.54,-555.62],[67.58,-542.27],[34.9,-526.02],[1.7,-518.1],[-36.54,-515.92],[-76.32,-520.02],[-115.43,-533.29],[-263.4,-599.64],[-284.88,-602.64],[-303.4,-601.16],[-320.85,-594.89],[-337.54,-584.73],[-350.1,-570.69],[-359.25,-554.13],[-364.42,-538.1],[-366.62,-519.67],[-365.38,-505.28],[-325.55,-354.39],[-316.66,-337.25],[-300.13,-319.33],[-278.53,-307.99],[-255.88,-304.11],[-229.94,-307.52],[-212.48,-315.28],[-192.86,-329.61],[-174.27,-343.64],[-155.41,-354.84],[-134.44,-362.24],[-110.37,-368.92],[-78.46,-371.76],[-46.4,-370.19],[194.92,-310.83],[380.7,-265.8],[400.05,-260.14],[417.29,-248.37],[429.84,-232.55],[438.14,-213.49],[442.08,-190.18],[445.73,-53.28],[444.81,-41.07],[440.3,-33.06],[434.2,-27.55],[416.37,-19.89],[393.79,-13.5],[365.2,-7.57],[333.4,-3.08],[296.59,-.97]]},{name:"Hungaroring",id:"hu-1986",points:[[0,0],[-255.83,-.44],[-330.81,.26],[-340.52,-3.38],[-348.52,-8.38],[-354.04,-16.77],[-355.77,-25.33],[-354.49,-33.02],[-350.84,-40.61],[-343.17,-48.84],[-330.3,-59.08],[-293.75,-86.73],[-266.51,-101.72],[-239.39,-112.63],[-209.21,-121.87],[-183.99,-125.88],[-163.63,-127.31],[44.37,-128.01],[57.59,-130.57],[68.3,-135.68],[77.35,-142.88],[82.7,-151.25],[88.41,-160.48],[90.77,-170.31],[91.43,-180.21],[90.68,-188.27],[87.92,-198.14],[80.82,-209.25],[75.9,-214.71],[66.91,-220.34],[58.34,-226.16],[-27.48,-259.01],[-40.43,-267.46],[-48.33,-275.94],[-52.37,-285.37],[-57.43,-297.39],[-61.15,-309.2],[-84.68,-421.69],[-128.12,-623.42],[-133.51,-656.62],[-134.5,-688.64],[-133.04,-725.3],[-134.06,-734.42],[-136.15,-742.84],[-141.04,-750.32],[-149.32,-756.51],[-279.82,-853.5],[-288,-862.34],[-294.19,-872.18],[-298.92,-883.19],[-301.94,-894.84],[-300.54,-907.31],[-297.1,-920.13],[-291.93,-931.49],[-284.54,-940.06],[-273.45,-948.31],[-261.04,-954.07],[-244.24,-958.77],[-222.82,-961.03],[-207.17,-962.12],[-188.5,-962.9],[-168.17,-963.03],[-139.46,-959.16],[-15.26,-940.08],[-6.61,-935.6],[-1.27,-931.05],[2.95,-925.03],[3.35,-917.4],[1.99,-907.65],[1.06,-899.53],[2.6,-894.09],[8.84,-886.97],[17.04,-880.15],[114.16,-808.01],[129.14,-799.9],[136.91,-797.98],[144.25,-796.59],[152.81,-796.57],[160.69,-799.58],[174.44,-806.54],[230.76,-839.26],[244.48,-843.49],[254.66,-844.21],[263.84,-844.13],[274.95,-840.18],[282.19,-834.58],[290.81,-828.08],[298,-819.04],[304.05,-807.81],[361.61,-709.73],[373.71,-693.8],[382.58,-684.81],[393.44,-676.83],[405.2,-670],[517.19,-630.56],[531.48,-622.61],[539.11,-615.19],[545.62,-607.73],[551.06,-598.71],[555.87,-589.04],[558.28,-578.89],[558.51,-567.14],[549.29,-404.47],[543.26,-257.11],[540.33,-207.92],[536.95,-199.27],[531.76,-193.72],[525.49,-190.15],[518.32,-189.14],[509.92,-189.7],[412.07,-207.02],[397.22,-208.55],[332.43,-209.28],[322.59,-207.42],[313.37,-204.77],[303.99,-199.31],[297.33,-192.72],[291.16,-180.44],[290.47,-169.24],[291.9,-158.88],[294.27,-150.82],[300.2,-142.05],[307.7,-134.66],[317.33,-129.68],[326.76,-127.11],[453.97,-126.46],[478.63,-124.77],[488.41,-121.05],[499.34,-113.69],[509.88,-103.34],[517.26,-91.88],[520.99,-80.08],[523.66,-68.15],[522.96,-55.52],[517.67,-39.96],[510.16,-26.6],[499.3,-15.26],[485.11,-6.68],[469.99,-2.04],[453.36,-.87]]},{name:"Zandvoort",id:"nl-1948",points:[[0,0],[-284.47,1.72],[-389.41,1.04],[-402.87,-3.45],[-413.32,-12.82],[-420.33,-24.89],[-422.86,-37.74],[-419.99,-52.06],[-413.75,-63.83],[-403.62,-72.95],[-390.56,-78.83],[-360.23,-78.58],[-269.5,-79.34],[-229.18,-84.26],[-189.91,-95.96],[-155.66,-112.97],[-139.94,-115.7],[-127.04,-111.93],[-107.77,-101.64],[-94.03,-87.62],[-56.34,-48.79],[-42.3,-40.64],[-27.64,-42.99],[-15.49,-47.6],[-5.35,-57.55],[-.46,-70.22],[-.6,-83.41],[-8.28,-100.5],[-71.26,-174.18],[-95.29,-210.6],[-110.78,-244.21],[-121.24,-275.3],[-128.45,-305.84],[-130.78,-328.79],[-137.75,-365.04],[-148.04,-396.86],[-161.71,-416.73],[-179.61,-440.04],[-208.75,-464.87],[-248.49,-491.72],[-270.92,-511.79],[-286.77,-531.4],[-302.46,-559.48],[-311.73,-582.89],[-346.58,-682.13],[-350.88,-706.61],[-349.28,-731.67],[-342.9,-751.67],[-333.48,-766.76],[-322.02,-782.41],[-306.38,-794.75],[-288.33,-804.2],[-269.29,-810.17],[-248.41,-812.64],[-223.26,-809.54],[-143.97,-790.6],[-110.17,-785.56],[-14.44,-782.17],[-.69,-766.97],[11.15,-746.04],[19.01,-724.53],[25.28,-697.94],[27.35,-668.47],[25.78,-635.33],[17.87,-599.81],[6.28,-575.04],[-3.88,-567.15],[-17.08,-564.75],[-36.65,-568.87],[-52.59,-579.83],[-69.97,-598.5],[-91.8,-633.71],[-116.22,-666.2],[-142.87,-694],[-163.48,-706.89],[-181.85,-707.32],[-199.12,-701.14],[-213.38,-688.13],[-222.16,-666.39],[-221.17,-650.61],[-199.73,-575.47],[-169.18,-503.57],[-127.73,-430.98],[-84.22,-373.17],[-54.76,-338.45],[-19.79,-301.2],[15.9,-266.53],[50.75,-240.72],[61.49,-230.37],[63.55,-220.63],[55.45,-207.28],[42.27,-191.12],[39.82,-175.5],[45.91,-159.36],[59.71,-146.91],[74.33,-143.36],[87.9,-144.58],[110.63,-158.66],[297.89,-278.4],[311.08,-284.85],[326.49,-286.85],[340.73,-285.64],[350.7,-282.84],[366.81,-272.33],[377.01,-258.14],[406.19,-192.08],[411.19,-178.21],[416.45,-157.15],[418.43,-133.9],[417.85,-113.85],[409.7,-84.05],[396.41,-61.29],[383.93,-44.32],[364.49,-27.58],[345.73,-16.94],[312.65,-5.43],[287.16,-1.9],[14.25,.1]]},{name:"Bak\xFA",id:"az-2016",points:[[0,0],[-163.99,.79],[-173.81,3.52],[-182.13,10.15],[-186.58,18.05],[-189.29,31.03],[-185.89,124.69],[-183.11,228.35],[-181.49,334.3],[-176.81,341.35],[-169.13,346.28],[-13.84,349.31],[175.2,355.11],[438.92,349.23],[666.97,342.52],[687.33,340.13],[699.09,321.44],[701.21,118.2],[706.76,107.03],[764.6,105.36],[877.74,104.96],[959.42,93.33],[1006.27,85.58],[1030.49,72.75],[1038.83,51.89],[1039.64,23.14],[1047.77,13.05],[1065.19,6.04],[1229.87,-36.11],[1345.76,-66.37],[1393.94,-77.9],[1410.17,-82.28],[1421.84,-77.84],[1426.45,-62.37],[1416.54,94.49],[1415.09,119.1],[1421.81,125.44],[1435.39,126.46],[1447.24,141.61],[1457.32,152.87],[1481.19,161.37],[1494.41,169.13],[1498.88,177.53],[1496.56,192.85],[1493.86,223.7],[1497.47,240.92],[1511.48,245.26],[1574.97,248.77],[1633.03,249.62],[1764.72,244.37],[1865.82,229.95],[1892.24,223.23],[1913.87,204.96],[1966.01,141.26],[2028.6,63.51],[2036.82,47.3],[2103.23,-140.14],[2111.64,-156.99],[2111.07,-168.1],[1966.76,-343.58],[1940.67,-372.58],[1912.07,-405.9],[1891.51,-426.41],[1877.27,-428.92],[1857.65,-415.84],[1814.72,-381.81],[1768.12,-343.9],[1724.08,-307.68],[1713.67,-301.58],[1527.87,-236.24],[1501.1,-226.53],[1478.23,-204.44],[1424.74,-118.98],[1411.45,-101.05],[1394.17,-90],[1364.07,-82.67],[1121.25,-18.7],[1077.33,-8.52],[1052.07,-5.66],[980.48,-3.29],[827.38,-2.97],[679.22,-1.05],[533.42,-.56],[420.46,.04],[166.04,.68]]},{name:"Singapur",id:"sg-2008",points:[[0,0],[-218.09,-.79],[-246.19,-1.79],[-259.52,-6.38],[-270.45,-15.57],[-318.81,-57.53],[-326.63,-64.96],[-328.92,-71.98],[-328.78,-80.46],[-325.21,-99.43],[-308.5,-186.95],[-275.69,-320.94],[-268.87,-337.57],[-260.83,-347.56],[-250.36,-354.86],[-230.76,-359.49],[-212.21,-357.99],[-201.33,-355.96],[-195.15,-358.71],[-191.27,-377.53],[-188.18,-397.12],[-168.96,-496.61],[-115.87,-776.89],[-107.21,-810.49],[-97.51,-833.56],[-82.03,-856.51],[19.28,-944.81],[61.56,-982.71],[68.22,-989.08],[71.24,-999.07],[70.66,-1012.12],[65.59,-1022.53],[60.3,-1029.62],[7.71,-1055.16],[-32.21,-1070.27],[-153.73,-1111.03],[-398.1,-1194.19],[-402.99,-1197.64],[-407.1,-1201.89],[-411.12,-1209.36],[-411.89,-1217.74],[-410.32,-1227.7],[-407.83,-1232.06],[-391.7,-1241.62],[-373.81,-1250.95],[-354.13,-1257.02],[-343.79,-1265.01],[-303.18,-1303.81],[-280.31,-1322.75],[-265.44,-1334.5],[-252.59,-1341.26],[-222.84,-1345.86],[-209.63,-1342.84],[-199.76,-1339.05],[-188.72,-1331.53],[-180.85,-1333.6],[-175.65,-1344.07],[-166.01,-1363.35],[-152.6,-1379.2],[-134.82,-1398.49],[-118.13,-1413.01],[-105.16,-1417.3],[-87.69,-1417.74],[-72.59,-1416.37],[-46.45,-1395.85],[64.72,-1312.33],[208.36,-1204.74],[234.35,-1185.58],[245.67,-1169.41],[249.7,-1162.83],[250.98,-1142.53],[237.88,-1126.52],[219.56,-1106.52],[112.27,-1028.53],[107.01,-1020.97],[107.75,-1014.05],[118.75,-1006.19],[183.85,-960.96],[258.29,-902.18],[270.15,-891.63],[272.08,-882.76],[263.23,-868.42],[256.89,-860.33],[75.43,-625.42],[53.92,-585.95],[44.65,-557.8],[-24.96,-201.37],[-24.1,-187.05],[-18.11,-167.8],[-9.6,-151.44],[6.54,-139.54],[22.77,-134.89],[62.49,-132.33],[117.38,-135.44],[207.96,-154.97],[227.52,-160.94],[243.52,-164.6],[262.57,-165.16],[286.47,-161.94],[338.92,-149.49],[358.63,-137.56],[369.55,-123.34],[369.11,-112.66],[365.3,-103.45],[351.71,-94.55],[343.49,-89.85],[335.18,-85.38],[325.52,-76.62],[311.27,-55.4],[303.43,-37],[302.51,-12.75],[295.92,-1.12],[286.3,3.96],[271.78,5.69],[152.53,-.56]]},{name:"Austin",id:"us-2012",points:[[0,0],[-210.66,-.87],[-266.12,2.35],[-306.78,7.74],[-320.89,10.95],[-325.84,12.89],[-329.68,17.18],[-331.75,22.77],[-331.24,29.01],[-329.65,33.82],[-325.62,37.99],[-233.77,96.57],[-191.79,124.04],[-180.54,133.8],[-172.33,143.28],[-163.72,155.13],[-157.46,167.56],[-150.82,184.2],[-148.02,200.63],[-146.63,216.2],[-147.54,234.28],[-151.96,249.77],[-159.04,269.34],[-197.6,375.58],[-213.21,419.24],[-214.7,431],[-214.33,443.42],[-214.08,453.81],[-211.01,466.08],[-207.99,476.27],[-198.28,505.18],[-197.8,516.8],[-197.72,530.71],[-202.09,543.48],[-206.3,552.87],[-218.61,573.88],[-227,591.79],[-230.12,604.28],[-230.29,614.3],[-228.22,626.08],[-222.19,637.28],[-211.66,656.22],[-204.57,668],[-197.87,681.92],[-194.69,693.39],[-192.62,705.17],[-191.98,717.94],[-192.4,730.27],[-195.3,745.83],[-199.83,762.12],[-206.3,777.81],[-214.56,792.94],[-223.35,803.97],[-231.98,811.34],[-239.42,816.64],[-253.64,822.5],[-354.56,846.89],[-363.99,849.67],[-371.54,855.62],[-375.42,862.64],[-383.07,883.36],[-389.43,910.97],[-391.93,933.55],[-391.2,960.23],[-391.83,978.66],[-395.14,992],[-401.26,1003.47],[-407.12,1010.78],[-417.38,1018.87],[-431.61,1024.72],[-444.35,1026.87],[-457.08,1025.47],[-464.92,1023.75],[-473.8,1020.72],[-482.91,1016.62],[-492.8,1015.1],[-500.98,1017.6],[-507.16,1022.48],[-617.4,1157.3],[-623.66,1166.89],[-626.75,1173.99],[-627.79,1180.89],[-631.24,1337.23],[-634.52,1474.39],[-634.34,1528.75],[-629.61,1556.93],[-626.53,1562.55],[-621.67,1566.06],[-616.58,1566],[-610.32,1565.72],[-604.91,1563.43],[-600.28,1559.21],[-594.87,1552.26],[-487.99,1393.96],[-410.39,1287.57],[-321.57,1174.3],[-211.06,1044.48],[-139.63,966.11],[-72.39,895.14],[131.83,694.09],[153.23,669.87],[154.82,665.37],[152.95,660.2],[149.89,657.25],[143.15,655.23],[115.53,650.46],[9.55,620.82],[-41.27,602.31],[-46.82,598.07],[-51.57,589.25],[-52.66,581.36],[-50.08,572.68],[-46.14,567.6],[-37.74,559],[6.35,529.58],[12,528.37],[18.16,528.88],[24.93,530.18],[32.63,533.42],[59.2,549.74],[69.97,555.94],[82.23,559.54],[131.43,565.91],[138.04,566.06],[144.59,564.29],[150.11,561.2],[178.81,542.52],[183.89,537.94],[185.41,533.36],[185.62,527.26],[183.06,521.23],[176.72,516.91],[54.74,468.68],[2.73,445.88],[-7.52,436.6],[-15.45,425.63],[-20.51,415.64],[-25.04,405.24],[-31.87,384.64],[-37.74,360.6],[-37.87,349.42],[-34.12,335.87],[-27.78,322.81],[-.56,270.14],[6.32,261.33],[14.42,254.23],[31,243.13],[47.43,233.56],[65.25,226.84],[85.74,220.7],[106.08,217.93],[120.92,217.52],[135.56,223.2],[237.97,252.98],[313.47,270.66],[322.22,271.67],[330.02,269.61],[338.87,265.17],[345.31,259.53],[352.67,249.62],[360.95,237.16],[367.42,226.13],[470.06,33.9],[474.16,20.78],[473.17,12.24],[470.11,4.63],[464.73,1.54],[457.95,.24],[450.28,-.34],[316.02,-1.61]]},{name:"Ciudad de M\xE9xico",id:"mx-1962",points:[[0,0],[-361.47,1.62],[-478.58,3.02],[-601.23,9.48],[-660.63,10.58],[-814.24,10.93],[-1082.24,9.59],[-1137.9,6.46],[-1147.66,4.16],[-1153.14,.68],[-1156.59,-5.66],[-1158.1,-11.73],[-1157.51,-77.97],[-1159.58,-83.51],[-1163.43,-88.23],[-1193.19,-99.22],[-1201.79,-102.25],[-1207,-108.34],[-1207.9,-114.61],[-1208.19,-155.83],[-1204.76,-193.33],[-1196.29,-230.43],[-1185.45,-264.27],[-1094.2,-485.58],[-982.15,-732.62],[-975.13,-749.44],[-975.22,-758.96],[-978.2,-766.49],[-983.38,-771.58],[-1030.15,-791.8],[-1035.01,-795.37],[-1036.59,-801.98],[-1034.4,-808.12],[-1027.98,-815.88],[-956.08,-888.08],[-948.6,-892.85],[-941.99,-894.8],[-935.57,-893.59],[-919.49,-886.36],[-916.11,-880.57],[-914.33,-868.15],[-910.11,-575.85],[-908.33,-567.13],[-903.42,-559.43],[-896.94,-553.4],[-887.44,-548.48],[-840.65,-528.15],[-823.28,-516.4],[-812.71,-508.38],[-800.95,-492.12],[-787.37,-467.6],[-775.39,-453.5],[-762.72,-444.22],[-749.35,-438.17],[-731.69,-433.29],[-595.98,-432.09],[-580.57,-429.58],[-570.31,-423.09],[-565.21,-418.55],[-560.54,-411.82],[-535.67,-360.99],[-528.67,-351.34],[-518.65,-342.79],[-495.3,-332.91],[-389.39,-294.13],[-359.34,-286.32],[-316.8,-282.32],[19.54,-281.8],[26.65,-280.24],[30.88,-276.58],[34.96,-270.32],[36.84,-261.62],[54.44,-177.91],[69.56,-120.41],[73.01,-114.07],[78.57,-110.04],[85.76,-107.93],[94.23,-110.15],[102.28,-119.83],[111.5,-139.09],[117.51,-145.22],[125.07,-149.44],[134.27,-150.31],[145.43,-147.09],[158.51,-143.13],[170.76,-141.18],[227.51,-143.03],[237.19,-141.27],[242.07,-138.27],[246.68,-131.98],[248.27,-125.36],[246.93,-108.8],[241.97,-86.45],[234.01,-67.25],[221.68,-43.85],[205.89,-26.78],[184.79,-12.1],[164.72,-3.51],[144.54,-.06],[114.53,.54]]},{name:"Las Vegas",id:"us-2023",points:[[0,0],[-82.51,-.1],[-99.91,-.2],[-115.94,2.91],[-130.27,11.93],[-136.81,27.21],[-136.33,42.23],[-128.41,62.97],[-117.66,79.89],[-104.16,93.41],[-88.36,103.2],[-44.9,116.8],[5.77,120.04],[21.85,124.32],[47.06,142.52],[57.69,154.99],[69.94,183.75],[74.04,202.02],[74.48,222],[65.79,263.5],[50.99,290.3],[-583.58,863.62],[-596.76,868.27],[-608.48,864.91],[-723.41,730.6],[-758.87,691.21],[-782.04,674.79],[-796.67,672.82],[-840.16,669.67],[-864.29,672.31],[-887.39,678.46],[-906.53,685.06],[-927.81,697.74],[-951.61,714.58],[-963.75,726.57],[-961.87,737.83],[-947.01,758.88],[-945.28,769.32],[-949.01,782.94],[-960.8,797.49],[-971.83,805.38],[-1020.3,815.28],[-1031.67,819.63],[-1053.29,824.95],[-1066.25,841.5],[-1062.79,865.37],[-1041.07,896.14],[-860.2,1110.3],[-802.69,1197.66],[-792.29,1234.17],[-796.2,1288.2],[-823.04,1355.41],[-877.06,1469.78],[-880.93,1515.86],[-875.94,1555.62],[-862.89,1588.94],[-840.63,1639.47],[-809.94,1691.97],[-803.04,1696.74],[-793.41,1698.6],[-774.15,1689.63],[-759.63,1684.99],[-628.34,1651.07],[-549.11,1632.16],[-508.59,1622.98],[-468.7,1615.08],[-399.04,1600.72],[-312.85,1573],[-253.21,1545.86],[-185.3,1513.89],[-137.32,1490.29],[-91.88,1464.17],[-47.37,1435.99],[15.6,1392.13],[50.32,1364.26],[91.46,1330.81],[198.03,1234.78],[258.94,1179.93],[305.22,1138.44],[555.94,931.55],[682.9,823.5],[745.13,768.31],[822.17,704.15],[824.46,694.58],[821.33,687.06],[808.83,673.49],[803.67,659.87],[806.23,616.63],[799.86,586.48],[781.39,555.21],[680.8,437.03],[544.15,286.94],[433.97,161.47],[378.96,101.24],[327.65,57.49],[271.34,14.1],[253.06,6.03],[236.45,1.15],[220.39,-.27]]},{name:"Lusail",id:"qa-2004",points:[[0,0],[-319.85,-.56],[-444.31,-.21],[-464.08,-6.53],[-481.36,-18.98],[-492.05,-33.6],[-496.76,-49.95],[-497.39,-71.43],[-490.07,-91.61],[-477.24,-107.4],[-322.07,-197.02],[-311.45,-207.88],[-301.56,-224.5],[-296.56,-247.09],[-302.59,-270.86],[-313.67,-288.66],[-328.68,-299.75],[-447.22,-360.92],[-462.09,-371.6],[-473.15,-383.93],[-482.73,-397.6],[-488.45,-412.79],[-595.07,-720.84],[-597.85,-736.12],[-593.42,-754.94],[-586.03,-771.34],[-573.11,-785.03],[-558.91,-793.48],[-473.4,-820.58],[-458.42,-820.64],[-441.11,-814.87],[-427.74,-806.73],[-416.44,-795.52],[-408.93,-780.59],[-340.89,-581.14],[-333.92,-570.26],[-323.31,-563.97],[-312.17,-561.6],[-301.77,-563.84],[-291.13,-569.7],[-282.68,-581.19],[-280.44,-591.21],[-279.37,-605.28],[-246.72,-870.43],[-240.45,-885.51],[-228.29,-901.67],[-213.53,-912.76],[-195.62,-917.92],[-177.06,-916.93],[-161.05,-911.76],[-148.46,-904.5],[-138.6,-893.63],[-129.41,-876.98],[-126.54,-865.74],[-122.04,-841.23],[-110.79,-810.49],[-97.71,-782.85],[-81.75,-757.03],[-60.44,-731.57],[-45.22,-715.36],[-16.25,-691.03],[-5.33,-677.98],[1.36,-662.26],[3.32,-648.22],[1.97,-631.58],[-35.95,-491.5],[-35.53,-477.17],[-32.75,-464.85],[-23.23,-453.37],[-12.51,-444.98],[6.44,-437.4],[31.39,-441.19],[67.31,-451.45],[113.86,-472.12],[155.28,-497.65],[189.42,-527.98],[218.15,-561.29],[241.58,-596.37],[259.84,-638.73],[340.88,-834.65],[353.76,-849.62],[373.77,-864.08],[393.5,-872.78],[420.33,-876.33],[523.4,-875.48],[539.02,-871.44],[551.47,-864.6],[563.45,-855.52],[575.15,-837.5],[645.71,-712.12],[649.12,-699.34],[648,-683.81],[644.81,-668.86],[634.63,-651.95],[475.17,-463.1],[466.87,-448],[463.06,-430.55],[464.74,-413.03],[470.9,-397.94],[676.62,-92.35],[683.8,-72.95],[684.71,-54.95],[677.2,-33.74],[667.45,-19.89],[653.46,-8.83],[632.66,-1.17]]},{name:"Yas Marina",id:"ae-2009",points:[[0,0],[-241.28,-.81],[-254.36,1.62],[-265.12,10.08],[-273.5,22.67],[-276.56,35.89],[-275,50.42],[-259.39,216.52],[-255.32,234.98],[-248.21,249.16],[-235.12,263.61],[-223.57,271.48],[-159.32,301.63],[-138.57,316.03],[-123.53,329.63],[-110.49,345.87],[-101.02,360.71],[-94.15,372.96],[-87.33,398.73],[-86.2,417.78],[-88.7,438.01],[-96.12,461.36],[-107.2,485.43],[-132.79,547.08],[-145.26,593.65],[-150.54,627.25],[-151.58,656.85],[-153.89,809.51],[-154.7,905.79],[-153.82,917.09],[-152.75,926.3],[-146.91,936.39],[-136.19,948.05],[-129.23,951.59],[-120.95,953.63],[-112.76,953.43],[-103.69,951.22],[-96.38,945.64],[-91.65,940.14],[-85.34,930.73],[-64.58,889.1],[-41.8,827.85],[125.56,491.77],[190.71,361.7],[226.89,289.11],[254.29,232.75],[284.46,162.24],[345.5,33.16],[402.69,-82.81],[409.03,-94.01],[411.47,-102.73],[410.98,-108.05],[407.19,-113.83],[397.03,-115.57],[358.69,-116.31],[350.38,-117.46],[344.79,-126.4],[334.64,-210.56],[332.35,-226.42],[323.52,-261.97],[314.56,-287.82],[293.38,-330],[268.04,-369.3],[234.53,-407.16],[90.95,-556.46],[58.35,-591.28],[32.3,-615.92],[-2.87,-646.18],[-33.34,-669.87],[-83.3,-703.07],[-129.18,-731.8],[-197.16,-776.23],[-226.54,-793.06],[-244.04,-795.59],[-263.06,-794.43],[-281.33,-787.01],[-291.54,-779.59],[-298.73,-771.87],[-306.48,-760.08],[-311.59,-748.27],[-315.17,-737.14],[-316.19,-718.04],[-314.29,-703.8],[-310.72,-689.78],[-304.46,-676.83],[-294.75,-664.53],[-282.13,-653.27],[-268.32,-644.76],[-247.34,-638.72],[-79.53,-601.57],[-59,-595.93],[-50.26,-592.71],[-41.23,-587.99],[42.04,-518.51],[50.28,-510.32],[55.39,-501.56],[59.65,-483.75],[67.12,-381.74],[64.64,-374.14],[59.01,-369.56],[51.32,-368.5],[-25.89,-367.69],[-35.32,-365.2],[-41.43,-363.02],[-48.29,-357.71],[-55.86,-347.25],[-59.19,-333.51],[-68.9,-264.96],[-65.03,-252.46],[-59.2,-244.5],[-49.44,-239.12],[-35.76,-234.09],[-23.68,-230.73],[-7.35,-227.91],[9.03,-226.87],[170.28,-229.22],[184.03,-228.32],[201.25,-225.26],[217.75,-219.95],[228.82,-214.5],[235.55,-206.41],[242.37,-196.74],[274.8,-112.18],[292.2,-72.97],[295.43,-61.68],[296.77,-47.07],[296.19,-34.85],[294.39,-20.34],[290.61,-10.8],[283.82,-4.47],[276.12,-1.85],[259.2,-1.17]]},{name:"Imola",id:"it-1953",points:[[0,0],[-32.67,-.21],[-236.78,-42.42],[-309.57,-49.56],[-351.96,-49.7],[-564.45,-29.14],[-668.72,-3.7],[-681.64,4.95],[-687.8,12.67],[-689.58,19.8],[-696.99,53.09],[-702.57,63.7],[-715.49,72.8],[-811.21,122.3],[-825.44,138.42],[-977.68,523.11],[-979.44,533.35],[-979.11,545.8],[-962.27,605.28],[-962.2,614.73],[-967.45,626.33],[-973.37,634.27],[-1155.79,792.36],[-1160.98,801.41],[-1162.82,812.09],[-1160.42,823.53],[-1153.55,837.15],[-1144.73,844.54],[-1134.75,847.47],[-1119.46,847.14],[-823.77,806.63],[-790.09,804.05],[-740.27,806.47],[-704.15,811.43],[-654.92,820.41],[-604.43,829.27],[-578.26,834.2],[-561.79,830.74],[-549.33,824.43],[-533.27,808.63],[-517.23,779.16],[-492.75,716.83],[-487.13,689.55],[-485.52,658.63],[-490.61,627.2],[-527.94,456.92],[-527.54,446.24],[-522.53,433.97],[-501.73,400.8],[-474.56,357.91],[-466.54,353.73],[-455.87,352.54],[-448.44,355.71],[-407.61,371.76],[-395.09,373.34],[31.67,367.46],[37.18,369.76],[42.61,382.39],[46.68,393.48],[51.32,396.23],[60.32,396.38],[230.22,325.1],[251.65,312.94],[322.28,263.5],[362.64,226.3],[401.71,186.54],[497.11,91.79],[516.44,77.86],[537.48,67.37],[662.79,10.75],[672.21,1.46],[673.45,-13.12],[670.82,-24.66],[632.32,-104.44],[623.42,-111.93],[613.68,-114.86],[600.05,-115.32],[589.16,-112.46],[420.65,-47.2],[360.82,-23.63],[328.25,-11.61],[299.85,-4.96],[280.68,-1.37]]},{name:"Hockenheim",id:"de-1932",points:[[0,0],[-135.18,.87],[-257.95,6.05],[-266.02,3.52],[-272.53,-2.47],[-314.96,-52.21],[-333.68,-75.19],[-350.05,-97.91],[-363.2,-120.13],[-373.57,-140.92],[-389.61,-177.89],[-417.3,-254.47],[-505.93,-492.23],[-506.04,-500.45],[-503.13,-510.04],[-496.23,-515.84],[-485.36,-520.12],[-467.59,-522.03],[-447.52,-520],[-432.3,-514.08],[-412.13,-503.83],[-400.56,-500.09],[-389.99,-497.88],[-373.54,-498.09],[-360.45,-500.81],[-344.83,-509.02],[-304.14,-535.25],[-262.7,-564.04],[-221.82,-595.53],[-184.42,-625.7],[-157.8,-649.21],[-127.23,-679.87],[-99.62,-711.55],[-76.71,-739.69],[-48.43,-778.65],[-30.45,-806.33],[-11.01,-839.06],[3.29,-867.57],[19.5,-905.66],[33.36,-944],[44.07,-984.27],[53.31,-1030.99],[64.6,-1120.81],[91.49,-1420.88],[93.91,-1429.74],[99.22,-1435.82],[107,-1437.31],[113.69,-1435.53],[118.46,-1430.79],[120.92,-1423.86],[137.59,-1295.6],[173.06,-1027.61],[171.83,-1010.49],[165.52,-993.89],[29.29,-783.64],[24.59,-773.94],[27.01,-764.6],[37.48,-754.76],[56.8,-744.03],[82.81,-733.78],[106.09,-730.2],[130.13,-731.5],[153.96,-736.21],[166.34,-736.45],[177.69,-733.3],[187.13,-728.73],[195.76,-721.23],[206.3,-707.96],[213.7,-694.35],[218.75,-679.45],[224.82,-652.08],[244.48,-509.51],[265.79,-341.23],[266.27,-326.6],[264.3,-311.78],[259.65,-299.64],[251.87,-287.15],[244.01,-277.04],[233.86,-268.12],[221.47,-260.7],[205.49,-254.04],[180.99,-248.19],[-9.85,-198.88],[-21.1,-193.82],[-30.51,-186.4],[-36.49,-176.36],[-40.63,-165.5],[-40.66,-154.44],[-37,-144.09],[-31.29,-134.13],[-22.85,-126.24],[-12.61,-120.79],[.15,-116.96],[66.89,-107.7],[78.57,-107.79],[91.87,-109.92],[105.28,-115.88],[115.77,-124.23],[135.96,-143.17],[147.6,-151.36],[159.79,-156.06],[175.63,-159.87],[230.85,-169.04],[244.63,-168.6],[253.58,-166.61],[261.73,-161.7],[269.65,-155.03],[275.18,-143.7],[279,-127.53],[288.96,-69.57],[289.85,-50.94],[286.87,-39.93],[281.41,-28.66],[272.22,-16.85],[258.79,-8.55],[242.69,-2.92],[224.25,.12],[204.98,1.3]]},{name:"N\xFCrburgring",id:"de-1927",points:[[0,0],[-397.29,1.48],[-478.24,.31],[-513.06,-4.37],[-546.43,-9.48],[-618.31,-23.32],[-628.4,-31.15],[-630.97,-39.91],[-626.7,-49.83],[-614.6,-58],[-586.21,-74.38],[-557.12,-84.34],[-504.22,-99.35],[-494.58,-105.89],[-484.75,-116.51],[-477.02,-131.16],[-474.19,-149.17],[-475.06,-163.81],[-479.59,-178.04],[-488.13,-191.1],[-495.85,-198.27],[-547.55,-237.09],[-573.62,-252.22],[-597.63,-264.79],[-619.29,-270.08],[-633.44,-270.78],[-643.63,-267.01],[-654.3,-256.76],[-662.34,-244.49],[-661.96,-226.87],[-653.46,-211.16],[-630.85,-190.51],[-619.47,-178.05],[-615.88,-167.79],[-616.92,-153.66],[-624.48,-143.58],[-648.13,-123.69],[-684.38,-95.33],[-746.25,-52.24],[-777.96,-30.68],[-805.42,-12.42],[-825.12,-1.34],[-896.63,34.07],[-964.16,69.55],[-985.46,80.12],[-994.48,87.14],[-1002.75,94.12],[-1010.54,106.33],[-1015.48,118.41],[-1018.77,132.48],[-1018.54,148.06],[-1016.57,157.32],[-1004.3,192.5],[-989.16,234.06],[-987.13,248.45],[-989.79,259.99],[-994.02,268.37],[-1001.34,276.31],[-1006.31,279.83],[-1018.5,286.48],[-1036.1,286.08],[-1090.36,269.02],[-1163.73,248.15],[-1200.7,240.19],[-1238.93,233.49],[-1304.9,229.9],[-1341.26,229.36],[-1379.33,233.1],[-1417.25,237.78],[-1454.45,244.77],[-1527.85,263.24],[-1545.31,263.3],[-1558.57,257.01],[-1567.13,248.67],[-1573.54,236.5],[-1575.46,222.7],[-1572.88,209.34],[-1565.42,198.06],[-1556.13,189.26],[-1543.53,183.81],[-1514.6,183.8],[-1282.49,185.33],[-1255.13,185.48],[-1241.91,182.71],[-1226.12,176.69],[-1209.83,167.38],[-1191.81,150.96],[-1179.09,132.98],[-1163.01,101.16],[-1152.68,86.94],[-1132.27,66.76],[-1112.2,54],[-900.97,-53.18],[-808.96,-99.97],[-774.09,-119.45],[-766.4,-129.86],[-761.31,-145.9],[-760.8,-154.41],[-763.13,-162.61],[-811.44,-289.42],[-812.74,-308.13],[-809.53,-322.12],[-802.3,-335.37],[-788.77,-350.16],[-777.28,-357.22],[-761.82,-362.3],[-734.37,-365.55],[-569.52,-380.13],[-405.61,-395.19],[-391.25,-393.49],[-373.66,-390.57],[-353.39,-383.21],[-285.13,-344.88],[10.39,-169.95],[16.13,-169.84],[21.07,-174.02],[26.56,-183.65],[33.78,-194.7],[41.87,-199.49],[57.75,-195.29],[115.51,-173.28],[147.25,-155.26],[251.92,-89.3],[264.22,-76.86],[269.86,-59.93],[268.97,-42.33],[264.71,-29.72],[258.29,-20.07],[246.25,-8.36],[231.19,-.97],[3.62,.02],[3.62,.02]]},{name:"Portim\xE3o",id:"pt-2008",points:[[0,0],[-317.59,.65],[-392.9,-.33],[-401.84,-2.18],[-408.64,-9.04],[-415.01,-20.57],[-418.88,-33.95],[-443.43,-99.62],[-458.9,-145.14],[-458.91,-159.07],[-455.37,-168.92],[-390.42,-282.15],[-382.42,-287.03],[-374.92,-287.8],[-368.4,-286.74],[-361.32,-282.48],[-356.05,-273.12],[-335.33,-191.86],[-329.64,-178.78],[-319.49,-166.34],[-312.62,-161.31],[-300.81,-154.2],[-279.94,-149.63],[222.9,-148.15],[245.69,-149.01],[255.56,-155.56],[258.51,-164.94],[256.05,-175.61],[248.78,-183.62],[231.28,-190.26],[99.19,-244.21],[72.57,-254.04],[40.08,-259.58],[16.34,-259.45],[-5.92,-256.41],[-153.43,-226.02],[-168.63,-226.65],[-183.62,-232.74],[-195.76,-241.51],[-208.56,-257.95],[-254.97,-327.56],[-255.85,-336.11],[-254.72,-345.19],[-248.37,-357.55],[-238.06,-365.99],[-227.6,-368.59],[65.01,-328.07],[78.33,-326.97],[95.9,-328.98],[110.1,-331.69],[130.07,-341.58],[150.32,-358.03],[260.77,-475.13],[275.11,-483.52],[298.07,-491.34],[333.87,-494.43],[347.63,-492.47],[357.66,-487.17],[363.58,-480.48],[368.87,-469.63],[371.1,-309.37],[373.45,-298.35],[380.71,-281.5],[392.49,-262.32],[409.13,-245.97],[430.37,-234.28],[542.86,-182.51],[554.26,-180.77],[564.17,-184.26],[576.34,-191.16],[582.27,-204.84],[583.28,-217.09],[580.73,-223.45],[496.67,-347.03],[493.77,-362.16],[494.86,-377.06],[504.3,-393.69],[521.55,-404.55],[539.21,-410.87],[550.9,-412.09],[573.59,-410.22],[585.73,-406.24],[599.12,-399.41],[611.38,-388.67],[631.43,-362.94],[715.75,-238.27],[726.81,-213.4],[733.5,-192.19],[736.2,-176],[737.58,-151.63],[735.49,-129.64],[727.98,-103.33],[718.81,-83.67],[707.25,-64.52],[691.71,-46.79],[673.94,-29.72],[652.85,-17.58],[632.57,-8.24],[606.27,.37],[10.28,.03]]},{name:"Sepang",id:"my-1999",points:[[0,0],[-300.09,.74],[-313.7,-1.46],[-325.58,-8.62],[-333.38,-18.24],[-337.05,-30.75],[-336.51,-44.48],[-330.39,-58.43],[-317.93,-68.33],[-301.85,-72.04],[-283.81,-66.94],[-250.75,-52.09],[-239.22,-53.06],[-228.86,-61.78],[-224.84,-73.12],[-226.72,-88.6],[-235.65,-104.86],[-256.59,-135.08],[-265.04,-153.19],[-269.81,-174.23],[-271.25,-195.12],[-269.39,-218.52],[-259.16,-275.68],[-247.95,-302],[-231.5,-328.46],[-215.73,-345.09],[-192.04,-363.3],[-167.63,-376.68],[-142.61,-383.69],[-2.54,-417.29],[102.84,-449.32],[173.58,-473.45],[219.25,-489.91],[234.98,-494.88],[246.33,-493.53],[255.66,-486.57],[258.21,-473.92],[268.78,-366.56],[276.03,-311.11],[287.11,-243.7],[297.01,-217.25],[308.92,-197.97],[330.44,-177.82],[352.23,-163.86],[374.42,-156.43],[396.55,-153.67],[422.15,-155.51],[448.8,-163.5],[468.18,-175.17],[507.03,-210.62],[525.43,-219.81],[553.81,-227.1],[577.4,-226],[600.35,-221.06],[618.51,-211.84],[634.24,-197.15],[816.54,47.09],[816.75,58.32],[811.1,70.64],[770.87,144.41],[760.03,150.77],[747.65,152.67],[563.76,148.68],[390.28,155.07],[294.82,163.01],[285.3,169.58],[281.47,181.38],[288.35,195.48],[352.55,237.92],[366.06,253.88],[374.6,276.55],[377.98,299.7],[374.62,332.09],[368.02,359],[359.83,385.12],[341.1,417.84],[314.36,450.69],[300.56,457.92],[287.8,459.02],[273.76,455.23],[262.97,446.93],[66.74,257.46],[52.48,250.88],[33.68,248.27],[12.61,251.81],[-67.06,284.89],[-88.01,289.67],[-112.57,291.04],[-133.88,289.12],[-173.07,278.78],[-199.25,265.47],[-215.7,250.16],[-236.77,217.38],[-243.2,193.55],[-243.29,179.32],[-232.19,164.21],[-210.4,157.17],[634.57,70.68],[647.33,61.15],[657.66,41.75],[654.58,24.63],[640.69,7.75],[616.15,1.9]]},{name:"Estambul",id:"tr-2005",points:[[0,0],[-232.23,3.18],[-251.31,7.54],[-262.66,21.59],[-263.1,34.93],[-261.01,97.3],[-258.96,130.28],[-263.77,153.53],[-276.52,185.61],[-304.07,217.14],[-343.77,242.06],[-418.86,267.73],[-460.85,275.78],[-512.33,281.86],[-603.94,280.33],[-660.82,271.29],[-692.37,265.11],[-735.81,249.4],[-755.87,248.1],[-778.99,253.22],[-803.3,269.13],[-818.42,290.59],[-827.65,312.71],[-833.15,387.61],[-838.6,401.86],[-850.81,409.24],[-866.51,405.99],[-912.81,390.37],[-954.86,381.67],[-978.61,382.79],[-990.92,392.31],[-996.02,405.72],[-997.65,472.32],[-993.09,488.18],[-980.71,502.46],[-657.16,760.77],[-637.87,782.87],[-633.08,800.93],[-637.06,816.84],[-644.39,829.79],[-656.89,838.58],[-691.11,850.74],[-718.4,851.47],[-740.83,848.31],[-847.03,805.28],[-933.89,764.99],[-977.23,742.14],[-998.79,732.67],[-1013.94,733.41],[-1094.18,758.13],[-1105.63,768.51],[-1143.06,833.28],[-1146.33,850.71],[-1143.05,867.78],[-1125.09,920.45],[-1106.4,953.8],[-1076.33,997.93],[-1060.53,1009.4],[-1034.93,1016.86],[-998.48,1019.73],[-512.35,978.58],[-482.64,969.47],[-470.98,959.36],[-469.01,943.14],[-480.2,912.71],[-486.71,887.57],[-481.41,861.91],[-242.09,440.57],[-219.21,421.17],[-185.22,400.54],[472.07,202.97],[485.45,193.68],[491.1,178.45],[491.4,163.26],[482.27,145.32],[470.3,137.83],[430.32,132.86],[420.41,125.8],[416.56,116.47],[421.79,98.31],[447.09,32.62],[448.13,19.29],[440.71,8.53],[427.4,5.78]]},{name:"Paul Ricard",id:"fr-1969",points:[[0,0],[-303.67,.01],[-459.31,-1.01],[-467.07,1.54],[-472.5,6.37],[-475.2,12.35],[-474.95,18.18],[-472.34,24.04],[-434.74,76.66],[-428,88.61],[-425.87,96.24],[-425.29,105.74],[-425.75,118.7],[-428.93,133.58],[-435.16,147.57],[-444.11,159.7],[-455.35,169.52],[-469.42,178.97],[-484.83,184.11],[-498.86,185.54],[-512.62,184.11],[-540.72,179.03],[-566.13,176.66],[-593.21,176.81],[-619.55,180.34],[-643.62,186.05],[-666.9,195.22],[-688.84,205.34],[-711.61,220.01],[-734.2,237.2],[-750.3,253.38],[-764.73,271.08],[-777.88,290.33],[-790.09,310.83],[-798.69,330.54],[-803.82,343.69],[-809.06,354.26],[-815.2,362.85],[-822.95,369.45],[-832.65,374.17],[-844.18,375.67],[-855.83,374.73],[-865.22,371.93],[-872.67,367.65],[-880.73,361.89],[-890.12,352.64],[-900.04,339.61],[-905.07,328.3],[-908.66,316.47],[-910.96,303.1],[-911.5,292.86],[-911.25,216.76],[-912.05,190.33],[-914.51,162.52],[-919.48,131.28],[-923.96,114.24],[-927.7,104.63],[-932.28,96.2],[-939.18,89.55],[-946.96,84.83],[-955.84,81.08],[-968.46,78.08],[-982.27,77.39],[-999.8,78.26],[-1016.1,81.42],[-1030.57,87.12],[-1042.2,94],[-1052.6,102.62],[-1061.85,113.58],[-1069.37,125.18],[-1076.15,137.63],[-1080,148.55],[-1082.75,159.18],[-1083.44,170.21],[-1083.86,182.43],[-1081.48,195.89],[-1079.29,206.69],[-1074.88,217.2],[-1069.36,226.86],[-1063.67,235.14],[-929.58,409.71],[-920.34,421.86],[-912.61,430.41],[-904.71,437.7],[-892.05,446.41],[-878.53,455.31],[-866.59,460.79],[-852.76,465.39],[-836.99,468.66],[-819.78,471.39],[-803.08,471.84],[-789.1,471.14],[-776.79,469.06],[-765.47,466.33],[-676.15,440.65],[-570.59,409.19],[-469.42,378.41],[-349.17,341.66],[-241.51,309.87],[-227.65,306.6],[-213.95,304.72],[-107.27,299.44],[-87.9,298.56],[-76.69,300.67],[-33.53,316.01],[-24.38,316.89],[-13.23,315.69],[-4.59,311.07],[1.11,306.73],[5.03,299.12],[7.18,291.61],[14.87,246.11],[17.46,237.56],[23.05,231.34],[30.86,227.36],[128.7,197.72],[438.12,104.25],[563.48,66.97],[936.64,-46.02],[1023.84,-72.19],[1033.27,-74.04],[1042.54,-73.81],[1048.75,-71.96],[1056.03,-69.65],[1064.64,-66.26],[1072.08,-61.98],[1115.1,-37.3],[1124.7,-33.4],[1134.99,-28.62],[1147.87,-25.26],[1160.97,-20.67],[1172.18,-18.7],[1192.4,-16.85],[1210.8,-16.43],[1225.95,-18.02],[1241.71,-22.03],[1254.62,-27.23],[1262.15,-31.7],[1268.84,-38.76],[1274.65,-47.1],[1277.84,-55.55],[1279.87,-65.64],[1280.13,-72.41],[1278.27,-79.69],[1255.9,-146.42],[1252.44,-154.99],[1249.88,-158.36],[1244.81,-161.79],[1238.82,-162.55],[1232.23,-160.06],[1222.14,-151.82],[1190.61,-118.58],[1180.26,-110.7],[1168.96,-104.06],[1157.32,-101.08],[1147.32,-101.46],[1137.5,-103.22],[1130.34,-106.32],[1121.89,-111.1],[1116.27,-116.06],[1112.04,-120.82],[1107.75,-128.07],[1095.59,-151.17],[1091.74,-156.22],[1086.46,-160.74],[1080.35,-164.08],[1072.58,-164.75],[1061.2,-165.33],[1001.08,-158.51],[953.04,-151.64],[912.57,-141.29],[877.14,-132.11],[857.89,-128.81],[836.93,-125.32],[812.57,-124.01],[780.67,-122.14],[735.57,-123.39],[700.95,-122.81],[676.63,-126.16],[642.94,-131.47],[630.4,-131.17],[614.54,-129.04],[555.63,-120.48],[539.16,-115.93],[528.59,-109.15],[520.34,-100.91],[513.65,-90.63],[509.42,-78.73],[508.11,-68.49],[508.31,-55.48],[508.07,-44.79],[505.32,-34.02],[500.35,-26.31],[493.6,-19.21],[483.63,-11.62],[472.67,-4.54],[461.25,-.47],[452.65,.05],[387.06,-.17],[300.17,-.71],[203.41,.94],[108.37,.02]]},{name:"Magny-Cours",id:"fr-1960",points:[[0,0],[-196.55,.67],[-218.62,9.11],[-233.28,18.31],[-269.81,61.36],[-314.67,117.99],[-318.81,131.15],[-324.99,161.85],[-339.94,191.54],[-354.94,208.36],[-363.8,215.04],[-385.85,228.01],[-408.38,233.55],[-429.74,234.52],[-446.93,233.08],[-469.58,225.82],[-489.88,213.13],[-505.52,199.69],[-519.57,178.64],[-526.13,158.96],[-528.18,141.37],[-526.04,115.46],[-507.44,38.08],[-493.67,-5.39],[-479.57,-36.19],[-466.94,-58.45],[-320.87,-264.64],[-304.34,-285.16],[-270.28,-321.31],[-239.66,-348.39],[37.03,-548.6],[46.93,-552.61],[55.58,-547.89],[58.17,-540.31],[55.42,-530.54],[6.82,-447.58],[-89.52,-358.12],[-102.8,-346.68],[-263.55,-137.37],[-270.02,-131.86],[-280.67,-129.31],[-307.35,-127.26],[-322.83,-122.67],[-341.88,-110.66],[-356.36,-96.53],[-380.95,-64.45],[-408.24,-16.93],[-429.58,33.29],[-432.72,56.84],[-429.48,78.35],[-419.27,95.18],[-399.35,105.59],[-384.09,103.79],[-372.86,99.44],[-363.67,87.81],[-358.72,75.3],[-355.14,38.14],[-351.44,25.04],[-341.72,4.82],[-325.86,-16.53],[-305.93,-32.76],[-242.78,-74.8],[-225.98,-88.33],[-210.84,-102.08],[-13.76,-351.92],[-3.31,-357.32],[55.18,-366.73],[64.7,-372.31],[85.08,-395.09],[96.57,-409.94],[117.02,-441.55],[126.63,-461.87],[162.87,-550.83],[169.39,-553.76],[188.06,-546.61],[201.41,-532.61],[211.3,-514.91],[220.2,-482.92],[225.76,-450.37],[226.29,-408.35],[232.07,-257.88],[235.99,-225.11],[248.03,-178.18],[265.53,-141.52],[351.69,-8.2],[351.58,-1.24],[346.35,5.97],[314.19,19.39],[263.12,28.58],[249.67,27.05],[246.44,17.39],[244.59,7.58],[239.38,1.69],[210.29,.39]]},{name:"Mugello",id:"it-1914",points:[[0,0],[-83.25,-.18],[-155.52,-2.23],[-281.06,-16.07],[-384.06,-26.34],[-494,-25.77],[-661.26,-17.55],[-679.22,-19.84],[-691.26,-24.97],[-702.41,-31.63],[-713.98,-49.26],[-718.35,-66.6],[-716.29,-83.15],[-708.96,-98.03],[-698.47,-110.99],[-671.5,-123.89],[-640.76,-132.69],[-554.08,-153.88],[-543.58,-157.89],[-535.68,-164.16],[-527.64,-174.18],[-522.96,-186.28],[-519.62,-214.64],[-512.07,-262.35],[-504.36,-275.82],[-492.1,-286.76],[-480.66,-293.83],[-467.84,-298.89],[-451.55,-300.58],[-432.28,-298.62],[-113.1,-247.01],[-102.07,-247.92],[-92.73,-250.71],[-85.22,-254.61],[-78.07,-259.84],[-67.13,-270.72],[-38.97,-303.73],[-28.49,-312.38],[-18.15,-317.02],[-6.62,-320.09],[4.95,-320.9],[14.95,-320.04],[37.45,-315.22],[294.52,-245.46],[303.85,-241.23],[314.04,-235.09],[321.99,-227.69],[327.63,-221.1],[331.97,-212.51],[368.22,-130.14],[374.8,-120.37],[389.76,-105.23],[404.71,-95.53],[418.65,-89.16],[434.54,-85.76],[452.77,-83.94],[469.65,-84.58],[591.8,-94.85],[609.86,-96.38],[628.21,-96.45],[648.95,-93.12],[664.56,-88.72],[681.8,-79.88],[695.72,-70.59],[709.16,-55.3],[719.13,-39.33],[726.12,-21.58],[731.45,4.11],[733.74,16.25],[734.52,30.47],[729.09,119.53],[726.86,135.45],[719.16,154.36],[710.34,168.06],[698.18,182.21],[680.81,193.96],[667.03,200.15],[639.47,209.27],[390.17,268.02],[380.28,269.04],[365.78,267.66],[354.02,261.26],[344.49,253.87],[334.91,239.04],[310.03,185],[303.22,175.24],[294.6,167.44],[283.14,161.18],[264.11,155.68],[244.1,156.94],[-60.28,200.93],[-75.25,202.03],[-93.6,199.13],[-109.12,193.02],[-120.6,184.83],[-130.04,173.01],[-135.91,159.67],[-139.24,141.95],[-136.33,122.12],[-128.56,105.82],[-117.98,94.93],[-101.46,84],[-84.43,79.07],[-61.23,77.87],[-17.71,84.75],[63.75,106.45],[74.33,106.43],[85.71,104.92],[98.77,100.38],[156.66,74.47],[167.07,72.69],[188.75,75.16],[568.1,159.08],[580.34,158.68],[596.51,158.35],[608.27,155.26],[629.73,145.28],[640.45,136.08],[652.63,119.28],[658.64,102.02],[660.01,78.23],[655.38,63.02],[643.74,42.53],[628.12,26.72],[608.59,14.96],[583.06,5.27],[547.56,-.29],[379.18,-.78]]},{name:"Estoril",id:"pt-1972",points:[[0,0],[-431.76,-.28],[-441.47,-4.02],[-449.38,-14.45],[-451.66,-25.64],[-448.51,-38.6],[-409.75,-95.86],[-384.16,-179.64],[-367.44,-245.38],[-359.7,-260.83],[-349.98,-269.41],[-333.38,-275.16],[-241.44,-287.86],[-138.63,-297.04],[-124.91,-293.72],[-113.77,-283.77],[-108.47,-267.59],[-110.21,-250.69],[-119.38,-235.3],[-134.53,-224.94],[-165.94,-214.56],[-276.87,-193.25],[-289.11,-186.3],[-298.93,-179.36],[-307.13,-165.19],[-308.12,-149.44],[-305.48,-137.72],[-296.21,-122.63],[-282.19,-113.89],[-265.56,-110.6],[-251.28,-112.21],[-13.47,-166.46],[-2.04,-166.78],[11.64,-163.54],[475.4,-48.46],[490.99,-48.87],[501.43,-53.61],[511.41,-61.62],[520.21,-76.15],[523.21,-88.04],[522.33,-106.24],[517.92,-123.52],[510.55,-139.76],[501.64,-151.82],[488.11,-163.97],[473.97,-171.87],[135.8,-258.56],[125.51,-265.82],[115.99,-278.4],[111.97,-289.5],[110.03,-303.03],[112.43,-314.55],[118.28,-328.84],[129.39,-341.93],[143.01,-353.68],[330.41,-467.16],[343.01,-472.48],[356.29,-475.73],[371.51,-476.67],[390.27,-470.08],[410.93,-457.09],[456.04,-412.35],[505.06,-353.68],[517.94,-323.04],[526.5,-259.33],[533.41,-242.98],[545.59,-232.4],[566.85,-228.73],[635.32,-234.26],[658.53,-229.38],[683.9,-216.64],[703.28,-201.68],[721.24,-174.44],[728.41,-148.57],[730.35,-116.54],[724.33,-87.47],[712.18,-60.98],[698.25,-40.94],[674.71,-21.91],[653.98,-10.41],[627.03,-1.96],[598.55,.04]]},{name:"Buenos Aires",id:"ar-1952",points:[[0,0],[-276.07,-.97],[-346.41,-5.96],[-362.02,-14.1],[-371.09,-33.12],[-369.15,-56.94],[-358.87,-79.92],[-345.92,-92.86],[-265.12,-146.95],[-245.56,-153.81],[-216.6,-153.58],[-27.15,-120.91],[-11.4,-125.23],[-1.2,-130.04],[6.97,-139.69],[12.23,-151.7],[11.34,-170.53],[6.48,-182.64],[-3.29,-193.46],[-173.78,-287.36],[-193.29,-288.48],[-206.51,-286.18],[-227.41,-277.33],[-246.78,-260.76],[-264.25,-231.67],[-277.65,-217],[-290.02,-206.21],[-363.36,-167.46],[-387.41,-161.91],[-417.53,-166.89],[-440.52,-183.48],[-455.68,-206.82],[-460.52,-232.97],[-456.55,-259.57],[-438.33,-285.52],[-423.72,-294.16],[-36.09,-495.32],[-5.91,-502.31],[28.18,-504.06],[56.11,-500.16],[87.85,-489.74],[124.25,-468.31],[255.33,-322.18],[263.3,-302.99],[262.61,-290.16],[253.56,-275.4],[235.8,-267.86],[219.92,-268.76],[206.3,-278.34],[160.33,-331.6],[147.26,-338.13],[124.23,-342.31],[109.51,-348.51],[97.25,-362.08],[67.19,-400.12],[50,-409.63],[30.62,-410.95],[12.51,-407.16],[-57.55,-366.3],[-69.15,-353.15],[-74.25,-338.48],[-74.45,-324.11],[-68.44,-309.67],[-59.58,-296.38],[222.72,-143.76],[237.43,-143.41],[249.21,-149.06],[254.66,-159.98],[257.69,-176.13],[257.55,-197.46],[264.08,-208.77],[282.58,-212.38],[335.3,-205.47],[356.08,-200.44],[376.47,-185.33],[566.71,30.43],[573.43,43.73],[568.25,59.88],[554.04,73.33],[536.76,77.57],[521.15,74.06],[494.7,61.33],[486.9,50.63],[487.79,33.48],[483.07,23.38],[471.18,13.19],[454.88,6.62],[429.5,2.34],[351.45,-1.15]]},{name:"Kyalami",id:"za-1961",points:[[0,0],[-249.52,-.01],[-277.07,-5.35],[-600.84,-91.72],[-641.79,-97.64],[-654.96,-93.18],[-664.21,-79.71],[-664.52,-64.62],[-663.44,-56.29],[-611.68,29.99],[-607.35,46.57],[-607.12,64.41],[-634.2,136.25],[-633.67,165.54],[-620.37,230.74],[-614.54,240.84],[-603.28,249.69],[-590.72,251.83],[-452.94,235.92],[-132.51,201.77],[-105.8,203.69],[-78.19,212.75],[-51.34,227.6],[-32.17,245.21],[-16.95,267.73],[-5.86,293.97],[-2.22,318.58],[-2.73,342.74],[-43.82,526.62],[-41.1,541.42],[-35.02,555.47],[-23.7,568.02],[-7.98,575.67],[8.61,576.48],[228.78,553.24],[243.17,548.62],[254.76,541.41],[266.81,530.54],[277.22,518.87],[283.99,506.3],[292.7,477.97],[301.22,463.69],[312.84,451.86],[325.97,442.86],[342.22,434.67],[359.83,429.98],[376.76,428.18],[390.66,428.18],[414.79,433.37],[426.33,437.38],[553.25,500.5],[563.81,509.57],[622.4,562.77],[722.12,622.94],[737.35,625.9],[751.83,620.39],[761.6,610.65],[766.25,594.73],[755.94,548.79],[744.35,526.64],[728.71,512.45],[439.96,385.62],[415.76,378.2],[383.42,374.35],[351.58,376.53],[317.82,387.03],[294.75,398.94],[210.67,457.49],[171.39,477.14],[98.39,501.19],[79.08,495.7],[67.52,479.72],[66.45,456.97],[88.09,405.81],[97.02,368.93],[99.97,335.7],[99.16,279.71],[93.45,229.09],[99.82,216.74],[108.94,206.77],[260.65,41.57],[266.8,26.32],[260.81,13.54],[249.39,3.36],[225.13,.18]]},{name:"Watkins Glen",id:"us-1956",points:[[0,0],[-330.18,.7],[-344.39,-4.32],[-356.93,-17.6],[-361.63,-37.73],[-362.16,-56.91],[-334.58,-292.02],[-323.17,-323.11],[-308.26,-350.15],[-284.05,-375.62],[-255.69,-395.7],[-229.73,-408.55],[-203.41,-417.65],[-183.95,-421.85],[-122.69,-432.51],[-99.03,-441.76],[-76.13,-453.83],[-48.92,-474.4],[-26.28,-498.61],[29.8,-577.24],[62.34,-609.19],[91.9,-632.72],[122.59,-650.98],[175.6,-673.81],[219.62,-683.62],[259.38,-689.2],[1030.16,-767.69],[1049.93,-767.31],[1070.86,-762.82],[1088.63,-755.82],[1106.92,-744.58],[1122.62,-730.62],[1138.5,-709.03],[1148.58,-684.83],[1152.69,-661.87],[1153.35,-635.8],[1147.7,-611.35],[1135.51,-586.7],[1118.59,-564.86],[929.68,-386.52],[919.77,-366.05],[916.35,-349.39],[918.21,-325.37],[930.25,-298.43],[944.32,-283.87],[962.59,-272.87],[976.44,-268.15],[1007.65,-267.48],[1314.33,-303.87],[1330.8,-301.38],[1348.25,-294.35],[1358.47,-285.93],[1368.7,-272.5],[1375.43,-253.42],[1375.93,-233],[1369.38,-213.58],[1358.26,-197.8],[1341.62,-184.76],[1325.33,-174.86],[1304.99,-170.68],[776.79,-89.65],[759.08,-92.39],[745.69,-101.74],[734.13,-116.81],[730.5,-132.74],[731.28,-155.46],[737.41,-181.09],[811.4,-369.68],[811.55,-388.74],[807.77,-403.43],[794.99,-420.14],[778.84,-432.67],[757.44,-440.82],[739.07,-440.15],[459.98,-355.13],[442.51,-342.93],[428.18,-328.65],[416.17,-309.69],[411.31,-289.81],[409.05,-277.42],[410.23,-59.62],[399.77,-35.66],[383.1,-18.35],[360.56,-4.09],[334.08,1.08]]},{name:"Indian\xE1polis",id:"us-1909",points:[[0,0],[-662.65,.12],[-672.77,-2.71],[-677.85,-7.76],[-680.27,-16.04],[-680.53,-35.26],[-680.11,-64.92],[-681.58,-76.61],[-685.58,-87.36],[-690.39,-96.09],[-700.33,-105.06],[-712.81,-110.89],[-724.65,-112.42],[-737.42,-111.85],[-773.82,-108.89],[-786.47,-109.02],[-798.65,-110.55],[-820.36,-116.56],[-844.41,-128.39],[-862.5,-142.1],[-872.31,-152.47],[-884.34,-168.91],[-899.53,-199.87],[-916.13,-237.26],[-918.54,-246.5],[-917.74,-258.34],[-914.22,-267.43],[-902.42,-284.42],[-886.79,-296.81],[-879.45,-300.68],[-866.98,-305.12],[-855.91,-306.32],[-824.1,-306.87],[-777.25,-306.56],[-741.68,-307.16],[-732.23,-306.1],[-719.84,-302.29],[-706.69,-295.39],[-695.85,-285.1],[-608,-159.93],[-594.56,-147.41],[-577.08,-140.04],[-567.74,-139.24],[-552.22,-141.19],[-541.58,-144.59],[-527.34,-155.24],[-518.12,-164.97],[-511.74,-175.17],[-506.47,-188.81],[-504.86,-202.04],[-505.28,-215.92],[-510.12,-233.52],[-538.52,-275.94],[-543.44,-285.64],[-545.05,-294.87],[-544.39,-303.99],[-537.75,-317.62],[-526.35,-329.17],[-506.51,-339.94],[-495.19,-343.59],[-484.35,-344.62],[49.15,-344.93],[62.16,-346.64],[65.25,-348.01],[75.21,-352.38],[86.47,-360.78],[97.2,-372.69],[100.91,-378.97],[106.87,-393.74],[109.27,-405.13],[110.51,-414.51],[108.72,-451.3],[108.32,-467.71],[110.15,-479.98],[116.34,-493.61],[121.54,-501.19],[129.37,-508.66],[136.37,-512.88],[146.67,-516.82],[157.41,-519.6],[167.61,-524.15],[175.18,-529.07],[181.41,-536.56],[185.84,-545.29],[188.66,-553.77],[189.88,-562.01],[190.26,-576.13],[185.9,-651.13],[188.73,-660.93],[195.33,-670.07],[201.98,-674.48],[210,-678.44],[236.87,-686.15],[262.56,-689.74],[277.15,-689.42],[290.58,-688.14],[349.31,-678.58],[425.9,-666.39],[442.6,-661.04],[461.11,-654.35],[485.35,-638.57],[507.51,-621.31],[523.3,-604.39],[542.15,-575.32],[555.84,-543.24],[562.21,-519.47],[566.46,-489.15],[572,-407.74],[575.6,-303.27],[576.46,-242.26],[573.59,-218.77],[568.21,-194.16],[562.67,-176.67],[558.11,-165.83],[543.68,-136.32],[532.31,-117.83],[508.63,-87.36],[488.73,-69.48],[478.25,-59.67],[460.67,-46.25],[424.2,-24.42],[387.46,-10.58],[350.11,-3.59],[329.12,-1.62],[297.41,.34]]},{name:"Jacarepagu\xE1",id:"br-1977",points:[[0,0],[-240.25,-.54],[-273.24,-4.32],[-298.38,-16.11],[-320.9,-40.17],[-334.17,-62.92],[-340.93,-89.19],[-341.07,-118.64],[-335.51,-147.22],[-317.57,-170.12],[-299.62,-189.09],[-274.99,-198.42],[-261.83,-199.83],[-129.41,-196.87],[-106.53,-205.52],[-93.01,-218.84],[-82.92,-233.73],[-78.66,-252.63],[-79,-411.56],[-85.21,-430.64],[-94.92,-444.64],[-107.32,-456.84],[-128.94,-468.2],[-148.35,-472.49],[-171.16,-473.73],[-187.95,-472.3],[-215.15,-457.22],[-366.34,-350.73],[-427.83,-287.39],[-441.45,-273.27],[-443.58,-261.8],[-442.33,-88.15],[-450.13,-70.13],[-472.47,-58.67],[-501.49,-55.38],[-535.87,-69.38],[-558.41,-77.25],[-582.16,-78.83],[-600.96,-63.79],[-614.52,-36.52],[-613.45,-8.88],[-598.41,14.77],[-577.18,31.75],[-558.69,39.19],[-384.32,74.78],[93.81,81.27],[395.49,71.06],[424.06,60.81],[447.73,44.85],[464.32,23.3],[473.95,-1.36],[480.36,-26.34],[479.84,-47.47],[477.55,-72.07],[473.51,-93.97],[462.83,-114.15],[448.22,-134.65],[429.68,-152.1],[408.04,-166.49],[375.85,-176.46],[334.44,-185.93],[302.36,-194.99],[291.73,-205.73],[279.3,-225],[277.25,-241.97],[279.84,-263.45],[306.4,-411.6],[307.57,-426.89],[307.07,-446.22],[303.06,-460.7],[295.51,-477.3],[286.22,-491.31],[274.67,-500.47],[148.23,-596.42],[133.27,-601.96],[116.99,-602.34],[97.63,-597.41],[81.4,-586.88],[65.63,-567.02],[60.94,-549.92],[57.26,-212.48],[63.87,-196.33],[75.43,-185.37],[93,-175.78],[371.09,-110.91],[387.01,-97.38],[396.74,-79],[400.88,-59.68],[394.35,-38.18],[385.2,-21.39],[368.98,-8.17],[344.86,-.63]]},{name:"Sochi",id:"ru-2014",points:[[0,0],[-199.87,-.21],[-234.25,-7.09],[-274.03,-21.28],[-310.79,-41.46],[-353.14,-76.83],[-460.08,-173.78],[-619.2,-317.4],[-788.7,-471.35],[-795.22,-484.3],[-794.53,-491.01],[-784.85,-501.23],[-771.72,-516.56],[-764.83,-531.92],[-737.31,-668.97],[-734.79,-713.41],[-744.03,-760.46],[-769.26,-808.06],[-806.4,-846.23],[-849.69,-870.77],[-895.31,-882.34],[-933.17,-882.92],[-974.44,-876.28],[-1012.57,-859.04],[-1049.74,-831.53],[-1076.2,-800.15],[-1150.72,-677.81],[-1162.25,-668.61],[-1175.09,-667.16],[-1191.65,-673.51],[-1536.57,-844.75],[-1545.52,-851.01],[-1554.56,-863.96],[-1555.11,-877.3],[-1550.88,-889.19],[-1441.75,-1057.34],[-1419.97,-1080.59],[-1399.87,-1095.81],[-1375.25,-1108.93],[-1274.4,-1149],[-1264.87,-1150.63],[-1256.88,-1146.06],[-1248.55,-1138.92],[-1068.16,-934.35],[-1062.27,-930.15],[-1054.49,-927.76],[-1046.2,-927.43],[-981.16,-949.54],[-972.06,-953.69],[-960.98,-959.7],[-952.53,-966.91],[-800.33,-1165.13],[-792.39,-1170.26],[-783.59,-1172],[-773.2,-1171.3],[-762.95,-1167.13],[-688.56,-1114.78],[-659.94,-1087.11],[-634.46,-1060.21],[-604.29,-1020.33],[-580.84,-983.05],[-557.89,-937.93],[-539.59,-893.26],[-505.8,-815.82],[-491.23,-772.21],[-480.21,-725.06],[-470.15,-672.85],[-442.76,-488.59],[-431.12,-440.68],[-415.73,-400.5],[-393.77,-358.78],[-365.71,-319.28],[-334.12,-286.01],[-279.95,-238.9],[-275.53,-226.34],[-279.77,-217.33],[-329.71,-159.38],[-332.99,-145.21],[-328.95,-127.29],[-317.9,-112.26],[-298.08,-93.07],[-268.89,-75.99],[-234.07,-66.6],[-196.1,-64.83],[-110.57,-62.01],[-102.25,-64.5],[-97.08,-69],[-95.84,-80.6],[-92.33,-136],[-87.06,-149.14],[-74.96,-160.34],[-59.78,-163.9],[70.72,-163.84],[191.81,-166.87],[284.98,-166.58],[297.39,-160.91],[301.71,-146.65],[321.09,-23.91],[321.48,-11.63],[315.75,-3.3],[305.3,-.01]]}];var P3=i=>R1[bs[i-5]?.id];function L1(i,t){if(i<4){let h=2*Math.PI*t,[f,g,_]=[[4,1,3],[8,2,4],[25,4,2],[16,3,4]][i];return f*(1-Math.cos(h))+g*(1-Math.cos(h*_))}if(i===6)return E1(t);if(i===4)return P1(t);let e=P3(i);if(!e)return 0;let n=e.length,s=(t-Math.floor(t))*n,r=Math.floor(s),o=s-r,a=e[(r+n-1)%n],l=e[r],c=e[(r+1)%n],u=e[(r+2)%n],d=(2*l+o*(c-a+o*(2*a-5*l+4*c-u+o*(3*(l-c)+u-a))))/20;return i===8?M1((t-Math.floor(t))*7004,d):d}function D1(i){let n=i.map(u=>u.x),s=i.map(u=>u.z),r=Math.min(...n)-240,o=Math.min(...s)-240,a=Math.ceil((Math.max(...n)+240-r)/18),l=Math.ceil((Math.max(...s)+240-o)/18),c=new Float32Array((a+1)*(l+1)).fill(1/0);for(let u of i){let d=(u.x-r)/18,h=(u.z-o)/18;for(let f=Math.floor(h)-2;f<=Math.ceil(h)+2;f++)for(let g=Math.floor(d)-2;g<=Math.ceil(d)+2;g++){let _=f*(a+1)+g,m=Math.hypot(g-d,f-h)*18;c[_]=Math.min(c[_],u.y-1.1-15*Math.abs(u.bank||0)+Math.max(0,m-39)*.3)}}for(let u=0;u<2;u++)for(let d=0;d<c.length;d++){let h=u?c.length-1-d:d;if(Number.isFinite(c[h]))continue;let f=u?1:-1,g=h%(a+1)===(u?a:0)?1/0:c[h+f];c[h]=Math.min(g,c[h+f*(a+1)]??1/0)}return{ys:c,step:18,left:r,top:o,cols:a,rows:l}}var ci=[[[0,0],[-240,0],[-355,105],[-290,215],[-60,180],[80,295],[290,290],[370,75],[245,0]],[[0,0],[-210,0],[-335,-95],[-460,40],[-345,215],[-110,315],[55,204],[245,308],[352,208],[292,0]],[[0,0],[-195,0],[-285,120],[-450,85],[-490,284],[-275,410],[-75,262],[60,364],[238,358],[373,110],[210,0]],[[0,0],[-180,0],[-300,0],[-350,0],[-370,5],[-385,20],[-390,40],[-385,60],[-370,75],[-350,80],[-260,80],[-225,80],[-195,95],[-165,128],[-135,143],[-95,143],[5,143],[40,149],[65,170],[72,200],[65,230],[40,251],[5,257],[-100,257],[-145,253],[-190,225],[-235,221],[-282,243],[-301,288],[-285,341],[-234,373],[-140,380],[80,380],[145,377],[193,340],[211,277],[240,248],[293,235],[330,210],[352,143],[344,75],[297,25],[225,0],[120,0]]];ci.push([[0,0],[-232.57,0],[-362.44,0],[-495.64,0],[-636.8,0],[-684.61,1.74],[-696.64,-.29],[-705.99,-3.04],[-711.8,-6.84],[-719.06,-15.62],[-724.02,-24.69],[-726.42,-32.22],[-727.01,-40.61],[-726.94,-71.16],[-728.21,-80],[-733.32,-94.08],[-739.63,-104.06],[-751.75,-116.37],[-761.92,-121.25],[-845.18,-153.19],[-854.73,-158.95],[-863.42,-165.65],[-874.74,-174.83],[-883.4,-184.79],[-889.49,-194.42],[-895.56,-205.25],[-901.44,-217.86],[-904.95,-231.48],[-906.84,-249.38],[-906.13,-259.66],[-904.61,-269.68],[-903.06,-278.83],[-892.62,-307.08],[-881.79,-324.56],[-867.85,-341.06],[-856.48,-350.22],[-842.77,-360.87],[-827.1,-370.29],[-809.25,-378.34],[-779.09,-388.27],[-753.59,-394.37],[-732.23,-397.07],[-713.97,-397.01],[-481.11,-397.35],[-471.22,-394.76],[-460.51,-389.23],[-446.12,-375.41],[-440.76,-364.24],[-437.95,-354.21],[-437.24,-341.08],[-439.11,-324.55],[-442.62,-312.49],[-454.13,-293.39],[-464.95,-282.32],[-484.16,-268.97],[-496.4,-262.21],[-511.56,-256.75],[-528.17,-254.21],[-554.97,-252.02],[-721.99,-253.09],[-731.38,-250.1],[-738.49,-245.8],[-745.71,-238.57],[-749.29,-231.38],[-751.71,-224.44],[-752.1,-215.73],[-749.96,-206.56],[-747.26,-200],[-739.29,-191.56],[-734.71,-188.26],[-610.52,-106.35],[-590.65,-96.69],[-568.57,-88.52],[-543.54,-82.12],[-522.85,-79.47],[-422.67,-79],[-408.89,-80.84],[-400.16,-83.41],[-389.66,-92.71],[-382.87,-105.18],[-380.23,-119.44],[-381.13,-148],[-379.11,-165.12],[-376.05,-175.81],[-370.98,-187.68],[-367.07,-194.98],[-317.07,-266.76],[-260.91,-347.87],[-249.35,-358.82],[-235.87,-367.35],[-224.64,-372.59],[-213.29,-376.82],[-197.64,-377.77],[-186.66,-377.83],[-168.48,-374.57],[-153.71,-369.26],[263.52,-122.58],[278.82,-114.35],[290.16,-112.18],[299.03,-113.27],[307.8,-117.64],[315.33,-126.04],[319.92,-134.95],[322,-144.92],[323.14,-158.24],[320.3,-176.81],[316.76,-187.17],[310.58,-200.67],[304.29,-211.65],[296.83,-221.98],[286.41,-231.82],[268.23,-243.15],[254.7,-250.23],[231.16,-257.18],[210.34,-265.65],[198.8,-273.31],[187.14,-289.05],[183.06,-300.25],[181.63,-315.78],[183.53,-330.17],[189.02,-341.81],[196.33,-353.03],[206.73,-361.67],[211.79,-365.47],[228.82,-371.72],[243.13,-372.71],[257.53,-369.22],[383.86,-327.44],[396.49,-323.43],[409.7,-316.64],[419.39,-308.99],[430.21,-296.65],[439.12,-283.4],[444.42,-269.43],[446.52,-256.59],[446.49,-227.84],[446.29,-195.63],[445.17,-167.17],[445.86,-149.7],[445.88,-89.19],[445.16,-74.17],[442.41,-63.18],[438.14,-52.12],[431.94,-41.41],[422.12,-29.58],[412.03,-20.05],[395.55,-9.42],[379.16,-2.39],[347.87,0]]);ci.push(...bs.map(i=>i.points));var Ui=ci[6],[U1,N1]=Ui[117],vo=Math.atan2(Ui[116][1]-Ui[118][1],Ui[116][0]-Ui[118][0]);ci[6]=[...Ui.slice(117),...Ui.slice(0,117)].map(([i,t])=>[(i-U1)*Math.cos(vo)+(t-N1)*Math.sin(vo),(t-N1)*Math.cos(vo)-(i-U1)*Math.sin(vo)]);ci[6].splice(48,31,[-608,-675],[-618,-686],[-620,-695],[-616,-703],[-607,-709],[-595,-710],[-581,-710],[-570,-712],[-555,-719],[-537,-727],[-518.25,-734],[-510.25,-739],[-505.25,-747],[-505.25,-756],[-510.25,-764],[-518.25,-769],[-529,-769],[-548,-760],[-564,-751],[-575,-746],[-585,-745],[-594,-749],[-599,-758],[-602,-771],[-605,-787],[-608,-802]);function F1(i,t,e,n,s,r){let o=e/n,a=Array.from({length:n},(S,v)=>i(v*o)),l=S=>(S+n)%n,c=Math.round(15/o),u=Math.round(62/o),d=a.map((S,v)=>{let x=a[l(v+c)].h-a[l(v-c)].h;return Math.atan2(Math.sin(x),Math.cos(x))/(2*c*o)}),h=d.map((S,v)=>4.8*Math.tanh(90*(d[l(v+u)]*.48+d[l(v-u)]*.48-S)));for(let S=0;S<4;S++)h=h.map((v,x)=>{let C=0;for(let T=-4;T<=4;T++)C+=h[l(x+T)];return C/9});let f=d.map((S,v)=>{let x=0;for(let C=-c;C<=c;C++)x+=Math.abs(d[l(v+C)]);return x/=c*2+1,Math.min(s*s,(r+Math.abs(a[v].bank)*9.81)/Math.max(1e-4,x))}),g=f.slice();for(let S=2*n-1;S>=0;S--){let v=S%n;g[v]=Math.min(g[v],g[l(v+1)]+2*o*r)}let _=[],m=[];for(let S=0;S<n;S++){let v=l(S+1),x=new Nt(g[S]>g[v]+o*r*.7?16724041:g[S]<s*s*.98&&f[S]<s*s*.98?16763428:2555794);for(let[C,T]of[[S,-1],[v,1],[v,-1],[S,-1],[S,1],[v,1]]){let E=t(a[C],h[C]+T*.57,a[C].bank?.09:.055);_.push(E.x,E.y,E.z),m.push(x.r,x.g,x.b)}}let p=new de;return p.setAttribute("position",new kt(_,3)),p.setAttribute("color",new kt(m,3)),new jt(p,new be({vertexColors:!0,transparent:!0,opacity:.77,depthWrite:!1,side:ze,forceSinglePass:!0}))}function O1(i,t){if(!t.length)return;let e=new no(new Ue(.36,.86,3.8),new be({color:16775647}),t.length),n=new Ee;t.forEach(({p:s,h:r},o)=>{n.position.copy(s),n.rotation.y=r,n.updateMatrix(),e.setMatrixAt(o,n.matrix)}),i.add(e)}function B1(i,t){let e=new Fn;i.add(e);let n=new dn(448,96),s=new Te(26,448/96,.3,210),r=new P,o=[];for(let l of[-1,1]){let u=function(m,p,S,v,x,C,T,E){let R=new jt(new Ue(x,C,T),new gs({color:E}));return R.position.set(p,S,v),m.add(R),R},c=new Fn;c.position.set(-.56,.915,.69*l),c.rotation.y=-l*.22,e.add(c);let d=1053988,h=u(e,-.52,.796,.505*l,.045,.032,.31,d);o.push({housing:c,arm:h,side:l}),u(c,0,-.08,-l*.088,.05,.075,.042,d),u(c,0,0,0,.098,.161,.395,d),u(c,-.008,.079,0,.116,.026,.394,t),u(c,-.007,0,l*.195,.096,.148,.017,t);let f=new wn(.365,.132),g=f.attributes.uv;for(let m=0;m<g.count;m++)g.setX(m,(l>0?1:.59)-.59*g.getX(m));let _=new jt(f,new be({map:n.texture,fog:!1}));_.rotation.y=Math.PI/2,_.position.x=.051,c.add(_)}let a=-1/0;return{pair:e,dispose:()=>n.dispose(),update(l,c,u,d){let h=innerWidth/innerHeight<1.78?.245:.03;for(let{housing:m,arm:p,side:S}of o)m.position.y=.915+h,p.position.y=.796+h/2,p.rotation.x=-S*Math.atan2(.11+h,.29),p.scale.z=Math.hypot(.11+h,.29)/.31;let f=performance.now();if(f-a<80)return;a=f,s.position.set(1.7,1.52,0).applyQuaternion(u.quaternion).add(u.position),r.set(14,.35,0).applyQuaternion(u.quaternion).add(u.position),s.up.set(0,1,0).applyQuaternion(u.quaternion),s.lookAt(r);let g=c.background,_=d.visible;i.visible=d.visible=!1,c.background=c.fog.color,l.setRenderTarget(n),l.render(c,s),l.setRenderTarget(null),c.background=g,d.visible=_,i.visible=!0}}}function z1(i,t,e){let n=i.getContext("2d");n.clearRect(0,0,640,360),n.strokeStyle="#ddf6ff66",n.lineWidth=.85,n.beginPath();for(let s=1;s<=145;s++){let r=(s*173.7+t*23)%640,o=(s*93.1+t*(330+s%7*39))%380-10;n.moveTo(r,o),n.lineTo(r+1.5+(r-320)*e*38e-5,o+5+s%6)}n.stroke()}function V1(i,t,e,n,s){if(!Number.isFinite(i?.x)||!Number.isFinite(i?.y))return;let r=Math.PI/180,o=t*r,a=i.x*Math.cos(o)-i.y*Math.sin(o),l=i.x*Math.sin(o)+i.y*Math.cos(o);if(Math.hypot(a,l)<1.3)return;(!e||e.rotation!==t)&&(e={rotation:t,sign:Math.sign(l)||1,angle:Math.atan2(-a*(Math.sign(l)||1),Math.abs(l))});let c=Math.atan2(-a*e.sign,l*e.sign)-e.angle,u=Math.atan2(Math.sin(c),Math.cos(c))/r,d=Math.min(1,Math.max(0,Math.abs(u)-1.5)/([42,30,21][n]-1.5)),h=Math.sign(u)*d*(.62+.38*d);return{center:e,value:s?-h:h}}function H1(i,t,e,n,s=1,r=0){let o=i.speed,a=(Math.abs(t)<Math.abs(i.wheel)?18:10)*[.65,1,1.8][i.profile??1];i.wheel+=(t-i.wheel)*(1-Math.exp(-a*n)),Math.abs(i.wheel)<.001&&(i.wheel=0);let l=[34,31,28][e]*s-Math.sign(i.wheel)*9.81*r,c=i.wheel*Math.sign(o)*Math.min(Math.abs(o)/12,1.65,l/Math.max(Math.abs(o),1))*n;i.x-=Math.cos(i.h-c/2)*o*n,i.z+=Math.sin(i.h-c/2)*o*n,i.h-=c}function G1(i,t){for(let e=0;e<5;e++){let n=t(i.d),s=i.x-n.x,r=i.z-n.z;i.l=-s*Math.sin(n.h)-r*Math.cos(n.h);let o=-s*Math.cos(n.h)+r*Math.sin(n.h);if(Math.abs(o)<.001||e===4)return n;i.d+=o}}function tc(i,t,e,n,s,r=1,o=1){if(t.brake)return i>0?Math.max(0,i-42*s*o):Math.max(e?-6:-10,i-8*s);if(t.gas||t.boost){let a=e?14:n;return i>a?Math.max(a,i-(e?32:15)*s):Math.min(a,i+s*(i<0?32:e?8:t.boost?32*o:16*r*o))}return Math.sign(i)*Math.max(0,Math.abs(i)-(e?24:7)*s)}var yo=9.45;function W1(i,t,e){let n=[];for(let s=0;s<e;s++){let r=i(s*t/e),o=Math.sin(r.h)*yo,a=Math.cos(r.h)*yo;n.push([{x:r.x+o,z:r.z+a},{x:r.x-o,z:r.z-a}])}return{sections:n,step:t/e}}function k1(i,t,e,n){if(Math.min(i.x,t.x,e.x)>.1||Math.max(i.x,t.x,e.x)<-.1||Math.min(i.z,t.z,e.z)>n+.195||Math.max(i.z,t.z,e.z)<n-.195)return!1;function o(a,l,c){let u=l.z-a.z,d=a.x-l.x,h=.1*Math.abs(u)+.195*Math.abs(d),f=a.x*u+(a.z-n)*d,g=c.x*u+(c.z-n)*d;return Math.min(f,g)>h||Math.max(f,g)<-h}return!o(i,t,e)&&!o(t,e,i)&&!o(e,i,t)}function ec(i,{sections:t,step:e}){let n=Math.cos(i.h),s=Math.sin(i.h),r=c=>({x:(c.x-i.x)*n-(c.z-i.z)*s+1.59,z:(c.x-i.x)*s+(c.z-i.z)*n}),o=t.length,a=Math.floor(i.d/e),l=c=>t[(c%o+o)%o];for(let c of[0,1,-1,2,-2]){let u=l(a+c),d=l(a+c+1),h=r(u[0]),f=r(u[1]),g=r(d[0]),_=r(d[1]);for(let m of[-.87,.87])if(k1(h,_,g,m)||k1(h,f,_,m))return!1}return!0}function Mo(i){return 78+i*5}var L3={gas:!0},D3=[3.5,2.5,1.7];function X1(i,t){return i===1?1:i===2?.995:i===3?.985:.985-.085*(i-3)/(t-3)}function q1(i,t,e,n,s,r,o=1,a=1,l=0){let c=Mo(t)*o,u=c/(1+n*D3[e]*[.87,1,1.15][t]/(a+Math.abs(l)*.32)),d=i>u?Math.max(u,i-42*r*a):Math.min(u,tc(i,L3,!1,c,r,o,a));return Math.max(0,d-9.81*s*r)}function nc(i,t,e,n,s,r,o=3){let a=(i.length+1)*n;if(t>=a||e<a||i.length>=o)return;let l=s-r*(e-a)/(e-t);i.push({end:l,duration:l-(i.at(-1)?.end??0)})}function Y1(i,t,e){let n=t.d-i.d,s=i.l-t.l;if((Math.abs(n)>5.3||Math.abs(s)>2.6)&&(t.touching=!1),Math.abs(n)>=4.85||Math.abs(s)>=2.13)return;!t.touching&&n>2&&i.speed>t.speed&&e>=(i.nextImpact??0)&&(i.speed-=Math.min(i.speed*.025,(i.speed-t.speed)*.15),i.nextImpact=e+.8),t.touching=!0;let r=i.l+(s>0?-2.25:2.25);Math.abs(r)>9&&(r=i.l-Math.sign(i.l)*2.25),t.l=r}function Z1(i){function t(e,n,s){let r=Math.max(0,Math.min(1,(Math.abs(i-e)-n)/s));return(1+Math.cos(Math.PI*r))/2}return Math.tan(Math.PI/10*(t(918,34,75)-t(3850,67,105)))}function J1(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de,c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=$1(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][h]);let g=$1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function $1(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new De(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<e;g++){let _=u.getComponent(h,g);a.setComponent(h+d,g,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var rt=i=>document.querySelector(i),fc=rt("#sky"),ki=rt("aside"),xe=rt("dialog"),dc=rt("section"),U3=rt("center"),sr=["#ff2537","#ff891d","#ffe125","#00e6af","#2483ff","#ac59ff","#ffffff"],pc=["F\xE1cil","Intermedio","Profesional"],hi=["Costa Solar","Dunas Rojas","Valle Alpino","Sierra Brava","Montmel\xF3",...bs.map(i=>i.name)],sn,fi,J={pilots:6,rounds:3,color:0,setup:1,level:0,sound:!0,sens:2,cockpit:!0,night:!1,rain:!1,line:!1,mirror:!1,seasons:{},best:{}};try{Object.assign(J,JSON.parse(localStorage.apex1||"{}"))}catch{}delete J.hills;J.sideMirrors||(J.mirror=!0,J.sideMirrors=!0,rn());function rn(){try{localStorage.apex1=JSON.stringify(J)}catch{rt("footer").textContent="Almacenamiento no disponible"}}var{sin:Fe,cos:We,PI:nn}=Math,j1=(i,t,e)=>Math.max(t,Math.min(i,e));function So(i,t,e){let n="";for(let s=0;s<10;s++)n+='<path transform="rotate('+(-92+s*21)+')" d="M0 0 Q38 -50 102 2 L66 -8 57 -19 61 -7 33 -10 26 -18 28 -8Z"/>';return'<g fill="#282047" transform="translate('+i+" "+t+") scale("+e+')"><path d="M-11 0 Q18 -112 0 -208 Q35 -110 9 0Z"/><g transform="translate(0 -201)">'+n+"</g></g>"}fc.innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none">
<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#148cdf"/><stop offset=".43" stop-color="#55d5fa"/><stop offset=".78" stop-color="#ffb799"/><stop offset="1" stop-color="#ff7768"/></linearGradient>
<linearGradient id="b" x2="0" y2="1"><stop stop-color="#636182"/><stop offset="1" stop-color="#1b1b38"/></linearGradient>
<radialGradient id="c"><stop stop-color="#ffed96"/><stop offset="1" stop-color="#ffae72" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#a)" d="M0 0H1440V500H0Z"/><circle fill="url(#c)" cx="546" cy="342" r="248"/><circle fill="#fff5c3" cx="546" cy="342" r="95"/>
<path fill="#fff1df" opacity=".8" d="M0 205L156 179 220 189 370 193 236 207 0 212ZM630 167L806 146 890 151 988 168ZM220 269L342 251 464 265ZM569 312L826 282 930 317Z"/>
<path fill="#99679b" d="M0 419V274L171 323 230 304 378 379 447 358 555 395 762 302 847 336 1100 206 1440 322V435Z"/>
<path fill="#ff9877" d="M230 304L378 379 267 349 285 355ZM762 302L707 363 731 325 555 395Z"/>
<path fill="#53477c" d="M0 425V252L80 294 175 360 258 363 405 425ZM580 424L755 370 848 300 1100 403V429Z"/>
<path fill="#29bed6" d="M0 421H1440V490H0Z"/><path fill="#ffe397" d="M418 423H634L514 430 618 435 408 442 580 434Z"/>
${So(45,458,1.11)+So(186,451,.79)+So(788,453,.98)+So(850,454,.64)}
<path fill="url(#b)" d="M0 462H1440V900H0Z"/>
<path stroke="#262241" stroke-width="12" d="M0 448H1440M0 463H1440"/><path stroke="#fff1dc" stroke-width="5" d="M0 441H1440M0 452H1440"/>
<path fill="#db455a" d="M0 493L1440 461V470L0 518Z"/><path stroke="white" stroke-width="13" stroke-dasharray="75" d="M0 500L1440 463"/>
<path fill="#ffffff38" d="M0 740L970 529 0 765ZM397 900L1440 568 473 900Z"/></svg>`;var wo=new to({canvas:rt("#view"),alpha:!0,antialias:!0}),on=new eo,_e=new Te(36,1,.1,600),As=new uo(16772566,2.25);As.position.set(-5,9,4);var mc=new ho(16775935,9733069,1.7);on.add(As,mc);var le=1316391,ic=3158853,Ke=16448255;function gc(){let i=[];function t(e,n,s,r,o,a=0,l=0,c=0){e.rotateX(c),e.rotateZ(a),e.rotateY(l),e.translate(s,r,o),e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv");let u=[],d=new Nt(n);for(let h=0;h<e.attributes.position.count;h++)u.push(d.r,d.g,d.b);e.setAttribute("color",new kt(u,3)),i.push(e)}return{add:t,box:(e,n,s,r,o,a,l,...c)=>t(new Ue(r,o,a),l,e,n,s,...c),finish:()=>new jt(J1(i),new gs({vertexColors:!0,flatShading:!0,roughness:.65}))}}function rc(i,t=!0,e=!1){let{add:n,box:s,finish:r}=gc();function o(c,u){let d=[],h=c.map(([g,_,m,p])=>[[-m,0],[m,0],[m,p*.64],[m*.67,p],[-m*.67,p],[-m,p*.64]].map(([S,v])=>[g,_+v,S]));for(let g=1;g<h.length;g++)for(let _=0;_<6;_++){let m=h[g-1],p=h[g],S=(_+1)%6;d.push(...m[_],...p[_],...p[S],...m[_],...p[S],...m[S])}for(let g of[h[0].slice().reverse(),h.at(-1)])for(let _=1;_<5;_++)d.push(...g[0],...g[_+1],...g[_]);let f=new de;f.setAttribute("position",new kt(d,3)),f.computeVertexNormals(),n(f,u,0,0,0)}if(s(.55,.14,0,2.9,.09,1.74,le),o([[-2.65,.18,.12,.12],[-1.42,.34,.21,.23],[-.65,.18,.31,.52],[.45,.16,.39,.55],[2.12,.18,.22,.24]],i),e){let c=[];for(let d=0;d<=24;d++){let h=d*nn/24;c.push(new P(.26-.83*Fe(h),.78+.22*Fe(h),.425*We(h)))}let u=new ms(c);n(new Zs(u,28,.044,8,!1),1120298,0,0,0),n(new Zs(u,28,.011,5,!1),i,0,.039,0),s(-.56,.84,0,.063,.33,.041,le,-.17),s(-.09,.701,0,.95,.05,.6,le),s(-1.28,.65,0,.014,.3,.014,le);for(let d of[-1,1])s(.13,.655,.36*d,1.32,.19,.175,i),s(.13,.735,.285*d,1.2,.09,.062,ic),s(-.93,.63,.17*d,.49,.018,.033,Ke,.16)}else o([[.32,.56,.27,.54],[.68,.46,.32,.61],[1.94,.34,.18,.12]],i),s(.31,.951,0,.08,.2,.29,le),s(.02,.71,0,.7,.07,.53,le),n(new Ii(.215,12,8),16764696,.075,.795,0),n(new Ii(.222,12,8,0,nn*2,1.08,.72),le,.075,.795,0),s(-.38,.783,0,.07,.24,.055,le,-.23),n(new ao(.36,.036,6,16),le,-.016,.9,0,0,0,nn/2);s(-2.39,.104,0,.59,.075,2.03,le),s(-2.25,.182,0,.29,.06,2,i,.21),s(2.22,.93,0,.4,.13,1.85,le,.19),s(2.24,1.057,0,.36,.065,1.86,i,.14),s(2.19,.67,0,.1,.57,.13,le),s(2.29,.34,0,.09,.13,.17,16722234);for(let c of[-1,1]){s(-2.38,.195,c,.65,.27,.055,i),s(2.21,.91,.92*c,.52,.45,.06,i),s(-2.44,.247,.59*c,.22,.04,.79,Ke,.21),s(-2.15,.269,.61*c,.22,.06,.75,le,.34),s(.42,.397,.55*c,1.69,.41,.54,i),s(-.437,.42,.55*c,.03,.24,.42,le),s(.47,.35,.825*c,1.58,.11,.015,Ke,.075),s(-.41,.7,.505*c,.2,.093,.19,i),s(-.41,.663,.38*c,.045,.04,.26,le),s(-1.61,.451,.183*c,1.53,.042,.024,Ke,.155,-c*.057);for(let u of[-1.59,1.61]){let h=function(f,g,_,m){n(new mn(f,f,g,t?24:12),m,u,.39,_*c,0,0,nn/2)},d=u<0?.39:.49;for(let f of[-1,1])s(u+f*.23,.34,.54*c,.065,.069,.89,le,0,f*c*.59);if(h(.39,d,.87,1447460),h(.323,d+.008,.87,16762666),h(.301,d+.013,.87,le),h(.228,d+.018,.87,ic),h(.197,d+.022,.87,592661),t)for(let f=0;f<6;f++)s(u,.39,(.884+d/2)*c,.395,.026,.014,ic,f*nn/6);h(.073,d+.065,.87,10923450)}}let a=r(),l=new jt(new ro(1,24),new be({color:1052450,transparent:!0,opacity:.66}));return l.scale.set(3.12,1.28,1),l.rotation.x=-nn/2,l.position.y=.036,a.add(l),a}function N3(){let{box:i,add:t,finish:e}=gc();i(0,0,0,.062,.17,.35,1053476),i(.033,.014,0,.012,.099,.156,3754342),i(.041,.014,0,.008,.084,.144,529190);for(let r=-6;r<=6;r++)i(.036,.077,r*.02,.009,.012,.012,r<0?65433:r<4?16730411:5685247);for(let r of[-1,1]){i(.047,.021,r*.05,.01,.006,.029,63231),i(.047,-.006,r*.05,.01,.005,.033,16765227),i(0,0,r*.175,.079,.193,.05,le);for(let a=0;a<3;a++)t(new mn(.013,.013,.012,8),[16724273,55290,16770867][a],.039,.042-a*.044,r*.119,nn/2);i(.092,-.102,r*.191,.27,.078,.09,le,-.61),i(.061,-.075,r*.19,.053,.085,.098,15790329,-.61);let o=new Ii(1,10,7).scale(.06,.085,.052);t(o,15199231,.034,-.012,r*.184),i(.086,-.015,r*.185,.018,.072,.062,2700618),i(.098,-.01,r*.185,.01,.012,.054,16337458),t(new Ii(1,8,6).scale(.031,.047,.021),Ke,.065,.028,r*.155,.36)}let n=e(),s=new be({color:16777215});for(let[r,o]of[[1,0],[.5,-1],[-.5,-1],[-1,0],[-.5,1],[.5,1],[0,0]]){let a=new jt(new Ue(.004,o?.004:.021,o?.022:.004),s);a.position.set(.049,.014+r*.027,o*.012),n.add(a)}return n.position.set(-.238,.803,0),n}var F3=new P,He,To,zi;function tu(){Ne.visible=!J.cockpit,He.visible=J.cockpit,rt("#mirrorToggle").hidden=!J.cockpit,_e.fov=J.cockpit?62:65,_e.updateProjectionMatrix()}var Ne,oc=.66,Xe=!1,_n=!1;function lr(){if(!Xe){let i=innerWidth<=innerHeight;_e.fov=32,_e.setViewOffset(innerWidth,innerHeight,i?0:innerWidth*.176,innerHeight*(i?.207:-.105),innerWidth,innerHeight);let t=Math.max(7.5,(i?11:17.5)/_e.aspect);_e.position.set(-Fe(oc)*t,.31*t,We(oc)*t),_e.lookAt(0,.45,0)}wo.render(on,_e)}function _c(){wo.setPixelRatio(Math.min(1,Math.sqrt(105e4/(innerWidth*innerHeight)))),wo.setSize(innerWidth,innerHeight),_e.aspect=innerWidth/innerHeight,_e.updateProjectionMatrix(),lr()}window.onresize=_c;var nr;rt("#view").onpointerdown=i=>{nr=i.clientX,rt("#view").setPointerCapture(i.pointerId)};rt("#view").onpointermove=i=>{nr!=null&&!Xe&&(oc+=(i.clientX-nr)*.009,nr=i.clientX,lr())};window.addEventListener("pointerup",()=>nr=null);function bo(i){i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry?.dispose(),t.material?.map?.dispose(),t.material?.dispose()}),on.remove(i)}function eu(){Ne&&bo(Ne),Ne=rc(sr[J.color]),on.add(Ne),lr()}var ac=(i,t)=>"<div class=row>"+t.map((e,n)=>`<button data-${i}="${n}" class="${J[i]===n?"on":""}">${e}</button>`).join("")+"</div>",Ae=(i,t,e="go")=>`<button id="${i}" class="${e}">${t}</button>`;function Ro(){ki.innerHTML=`<h1>Tu monoplaza</h1><label>Color</label><div class="row colors">${sr.map((i,t)=>`<button aria-label="${["Rojo","Naranja","Amarillo","Verde","Azul","Violeta","Blanco"][t]}" style="background:${i}" data-color="${t}" class="${J.color===t?"on":""}">${J.color===t?"\u2714":""}</button>`).join("")}</div>
<label>Configuraci\xF3n</label>${ac("setup",["Agarre","Equilibrado","Velocidad"])}
<label>Dificultad</label>${ac("level",pc)}${Ae("next","Continuar")}`,rt("#next").onclick=Io}ki.onclick=i=>{for(let t of["setup","color","level"])i.target.dataset[t]!=null&&(J[t]=+i.target.dataset[t],rn(),Ro(),t==="color"&&eu())};var Tn,ce,Hn=0,Eo;function O3(i){let t=ci[i],e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.min(...n),o=Math.max(...e)-s,a=Math.max(...n)-r,l=Math.max(o,a)*.08;return`<svg viewBox="${s-l} ${r-l} ${o+2*l} ${a+2*l}"><polygon points="${t.join(" ")}" fill="none" stroke="#ffdf32" stroke-linejoin="round" stroke-width="${l*.65}"/></svg>`}function Ao(){Tn=!1;let i=9,t=Hn===8?[3,0,1,2]:Array.from({length:5},(e,n)=>4+Hn*5+n);ki.innerHTML='<h1>Circuitos</h1><div class="row pagination"><button id="prev">\u276E</button><span>'+(Hn===8?"Originales":"F1 \xB7 "+(1+5*Hn)+"\u2013"+(5+5*Hn)+" de 40")+'</span><button id="more">\u276F</button></div>'+t.map(e=>`<button id="t${e}" class="track">${O3(e)}<span>${hi[e]}</span><small>${Cs(J.best[nu(e)])}</small></button>`).join("")+Ae("back","\u2039 Volver","wide"),t.forEach(e=>rt("#t"+e).onclick=()=>iu(e)),rt("#prev").onclick=()=>{Hn=(Hn+i-1)%i,Ao()},rt("#more").onclick=()=>{Hn=(Hn+1)%i,Ao()},rt("#back").onclick=Io}function Io(){let i=J.seasons[J.level];ki.innerHTML=`<h1>Modo de juego</h1><label>${pc[J.level]}</label>${Ae("quick","Carrera r\xE1pida")}${Ae("season",i?"Continuar temporada":"Temporada","wide")}<p>${i?"GP "+(i.round+1)+"/5 \xB7 "+i.points[0]+" puntos":"5 grandes premios por temporada"}</p>${Ae("back","\u2039 Garaje","wide")}`,rt("#back").onclick=Ro,rt("#quick").onclick=Ao,rt("#season").onclick=()=>{Tn=!0,J.series??={},Eo=i?i.calendar??[0,1,2,3,4]:Array.from({length:5},(t,e)=>4+5*(J.series[J.level]||0)+e),iu(Eo[i?.round||0])}}function Cs(i){if(i==null)return"--:--";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")}function nu(i){let t=Tn?3:J.rounds;return J.level+"-"+i+"-hills"+(t===3?"":"-"+t)}function K1(i,t,e,n){return`<label>${t}<select id="${i}">${Array.from({length:n-e+1},(s,r)=>`<option ${J[i]===e+r?"selected":""}>${e+r}</option>`).join("")}</select></label>`}function Oi(i,t=4){return(Kt(i+t).y-Kt(i-t).y)/(t*2)}function iu(i){ce=i,ki.innerHTML=`<h1>${hi[i]}</h1><label>${Tn?"GP "+(Eo.indexOf(i)+1)+"/5":"Carrera r\xE1pida"} \xB7 ${pc[J.level]}</label><p>${i===7?"5.793 m \xB7 Rettifilo, Roggia, Ascari y Parab\xF3lica. ":i===8?"7.004 m \xB7 Eau Rouge, Raidillon y Kemmel. ":i===6?"3.337 m \xB7 Casino, t\xFAnel y puerto. ":i===4?"4.657 m \xB7 14 curvas. ":i===3?"Dos horquillas, chicanes y una recta larga. ":""}</p><button id="gridPreview">Pole \xB7 Fernando Alonso <span>Ver parrilla \u203A</span></button><div class="conditions"><button id="night">\u263E Noche</button><button id="wet">\u2602 Lluvia</button></div>${Tn?"<label>6 pilotos \xB7 3 vueltas</label>":`<div class="gridOptions">${K1("pilots","Pilotos",2,22)}${K1("rounds","Vueltas",1,99)}</div>`}${Ae("start","A pista")}${Ae("back","\u2039 Volver","wide")}`;for(let[e,n]of[["night","#night"],["rain","#wet"]]){let s=rt(n);s.setAttribute("aria-pressed",J[e]),s.onclick=()=>{J[e]=!J[e],s.setAttribute("aria-pressed",J[e]),rn()}}if(rt("#back").onclick=Tn?Io:Ao,!Tn)for(let e of["pilots","rounds"])rt("#"+e).onchange=n=>{J[e]=Number(n.target.value),rn()};let t=()=>Oc(Tn?6:J.pilots,sr[J.color],J.alternate);rt("#gridPreview").onclick=()=>{let[e,...n]=t();xe.innerHTML='<h2>Parrilla de salida</h2><div class="gridList">'+[...n,e].map((s,r)=>`<div style="border-color:${s.color}"><b>${r+1}</b>${s.name}<small>${s.team}</small></div>`).join("")+"</div>"+Ae("closeGrid","Volver"),rt("#closeGrid").onclick=()=>xe.close(),xe.showModal()},rt("#start").onclick=()=>{fi=Tn?3:J.rounds,sn=t(),sn.length===22&&(J.alternate=!J.alternate,rn()),rt("#fieldSize").textContent=sn.length,H3()}}function su(){rt("#sound").innerHTML=`<svg width="25" height="25" viewBox="0 0 24 24" fill="white"><path d="M2 9H6L12 4V20L6 15H2Z"/><path fill="none" stroke="white" stroke-width="2" d="${J.sound?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M15 16L22 9"}"/></svg>`}rt("#sound").onclick=()=>{J.sound=!J.sound,rn(),su()};var B3=["Suave","Normal","Directo"];J.directDefault||(J.sens=2,J.directDefault=!0,rn());document.querySelectorAll(".reload").forEach(i=>i.onclick=()=>location.reload());rt("#settings").onclick=()=>{xe.innerHTML="<h2>Ajustes</h2><label>Sensibilidad de giro</label>"+ac("sens",B3)+"<p>Suave 42\xB0 \xB7 Normal 30\xB0 \xB7 Directo 21\xB0</p><p>"+V3()+"</p>"+Ae("ok","Listo"),xe.querySelectorAll("[data-sens]").forEach(i=>i.onclick=()=>{J.sens=+i.dataset.sens,rn(),xe.close(),rt("#settings").click()}),rt("#ok").onclick=()=>xe.close(),xe.showModal()};su();_c();eu();Ro();var Gn,Wn=[],ae,Je,nt,ge,Ts,rr,Ge={},Vi=0,or=null,Rs=!1,ws,Ni,Es;function Kt(i){let t=(i/ae%1+1)%1*2048,e=Math.floor(t),n=Je[e],s=Je[e+1],r=t-e;return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r,bank:n.bank+(s.bank-n.bank)*r,y:n.y+(s.y-n.y)*r,h:n.h+xc(s.h-n.h)*r}}function xc(i){return Math.atan2(Fe(i),We(i))}function we(i,t,e=0){return new P(i.x-Fe(i.h)*t,e+i.y+(i.bank||0)*j1(t,-15,15),i.z-We(i.h)*t)}var vc,yc,lc;function z3(){let i=rt("#map"),t=Je.filter((d,h)=>h%4===0),e=t.map(d=>d.x),n=t.map(d=>d.z),s=Math.min(...e),r=Math.min(...n),o=Math.max(...e)-s,a=Math.max(...n)-r,l=Math.max(o/180,a/105),c=l*9;i.setAttribute("viewBox",[s-c,r-c,o+2*c,a+2*c].join(" "));let u=t.map(d=>d.x+","+d.z).join(" ");i.innerHTML=[["#10152b",6],["white",2.5]].map(([d,h])=>`<polyline points="${u}" fill="none" stroke="${d}" stroke-width="${h*l}" stroke-linejoin="round"/>`).join("")+sn.map((d,h)=>`<circle stroke="#10152b" stroke-width="${l*1.6}" fill="${h===sn.length-1?"#ffdf32":"#ff655f"}" r="${l*(h===sn.length-1?6:3.6)}"/>`).join(""),lc=Array.from(i.querySelectorAll("circle")).reverse()}var Mc,ar,Co,ir;function ru(){Co.visible=J.line,zi&&(zi.pair.visible=J.mirror);for(let i of["line","mirror"]){let t=rt("#"+i+"Toggle");t.setAttribute("aria-pressed",J[i]),t.onclick=()=>{J[i]=!J[i],ru(),rn()}}}rt("#aids").onpointerdown=i=>i.stopPropagation();var Q1=0;function k3(){let i=ce===7,t=ce===8,e=ce===6,n=ce>=3?2:ce,s=new ms(ci[ce].map(([h,f])=>new P(h,0,f)),!0);s.arcLengthDivisions=3e3,ae=s.getLength(),Je=s.getSpacedPoints(2048).map((h,f)=>{let g=s.getTangentAt(f/2048);return h.h=Math.atan2(g.z,-g.x),h}),Je.forEach((h,f)=>{h.y=L1(ce,f/2048),h.bank=hi[ce]==="Zandvoort"?Z1(ae*f/2048):0}),z3(),hi[ce]==="Suzuka"&&Je.forEach((h,f)=>{f>1350&&(h.y+=4.5*(1+We(nn*Math.min(1,Math.hypot(h.x-610,h.z+633)/150))))});let{add:r,box:o,finish:a}=gc(),l=Math.ceil(ae/(i?3.5:hi[ce]==="Zandvoort"?2.5:5)),c=i?6658375:t?5804869:e?11577755:[3650960,15898709,6863698][n];vc=W1(Kt,ae,l),ir=J.rain?.78:1;let u=[];if(Co=F1(Kt,we,ae,l,Mo(J.setup),[34,31,28][J.setup]*ir),ru(),e)A1({box:o,add:r,at:Kt,point:we,path:Je,length:ae});else{let{ys:h,step:f,left:g,top:_,cols:m,rows:p}=D1(Je),S=new wn(m*f,p*f,m,p);S.rotateX(-nn/2).translate(g+m*f/2,0,_+p*f/2);let v=S.attributes.position;for(let x=0;x<h.length;x++)v.setY(x,h[x]);S.computeVertexNormals(),r(S,c,0,0,0)}let d=i?_1({box:o,add:r,at:Kt,point:we,path:Je,gradeAt:Oi,length:ae}):null;if(t&&b1({at:Kt,point:we,path:Je,box:o,add:r,gradeAt:Oi}),ce===4){o(-60,0,-22,380,.03,18,5593195),o(-60,5,-36,360,10,14,13883884);for(let h=0;h<36;h++){let f=115-h*10;o(f,2,-28.9,8,4,.2,2567234),o(f,7,-28.9,9.7,3,.2,2115691),o(f,5,-28,10,1,2,15940917),o(f,9,38,.7,18,.7,4412534)}for(let h=0;h<12;h++)o(-60,1+h*.97,17+h*1.9,360,1.1,2,[15020611,15838754,2442649][Math.floor(h/4)]);o(-60,18,28,370,.6,28,Ke),o(-60,17.4,14,370,1,.5,14889272)}for(let h=0;h<l;h++){let _=function(x,C,T,E=0,R=0,b=0){let y=new de().setFromPoints([we(f,x,-R),we(g,C,-b),we(g,x,-R),we(f,x,-R),we(f,C,-b),we(g,C,-b)]);y.computeVertexNormals(),r(y,T,0,E,0)},f=Kt(ae*h/l),g=Kt(ae*(h+1)/l);if(J.night&&h%10===0&&!(e&&h*ae/l>1540&&h*ae/l<1900)){let x=h%20?1:-1,C=we(f,x*12.6);o(C.x,C.y+4.4,C.z,.21,8.8,.21,6649482);let T=we(f,x*11,8.9+f.bank*x*1.6);u.push({p:T,h:f.h})}let m=i&&m1(h*ae/l);{let x=m?13020545:t&&(h*ae/l>850&&h*ae/l<1210||h*ae/l>6450)?2454881:c;m?(_(-15,-10.65,x),_(10.65,15,x),_(-10.65,-9.45,35154),_(9.45,10.65,35154)):(_(-15,-9.45,x),_(9.45,15,x)),e?(_(-15,-15,9010546,0,58,0),_(15,15,9010546,0,0,58)):hi[ce]==="Suzuka"&&h/l>.66&&Math.hypot(f.x-610,f.z+633)<85?(_(15,-15,3487818,-.55),_(-15,-15,3487818,0,.55,0),_(15,15,3487818,0,0,.55)):(_(-25,-15,c,0,12,0),_(15,25,c,0,0,12))}let p=J.night?[6910605,6581896,5529208,4674668,4279140,3950174][Math.min(h%10,10-h%10)]:0,S=e&&h*ae/l>1540&&h*ae/l<1900?2434873:J.night?p:J.rain?3358289:4277336,v=!i&&!t&&h%3===0?11250619:S;if(f.bank||g.bank)for(let x=0;x<4;x++)_(-3.93+x*1.965,-3.93+(x+1)*1.965,S);else _(-3.93,3.93,S);for(let x of[-1,1]){let C=function(L,U,z){x<0?_(-U,-L,z):_(L,U,z)};C(3.93,4.07,v),m?(C(4.07,8.05,S),C(8.05,8.34,35154)):C(4.07,8.34,S),C(8.34,8.52,Ke),C(8.52,yo,h%2?t?16763928:Ke:16004164);let T=we(f,x*13);if(ce>=5&&Je.some(L=>(L.x-T.x)**2+(L.z-T.z)**2<121&&Math.abs(L.y-T.y)<4))continue;let E=we(g,x*13),R=E.x-T.x,b=E.z-T.z,y=E.y-T.y;if(o((T.x+E.x)/2,(T.y+E.y)/2+.39,(T.z+E.z)/2,Math.hypot(R,y,b)+.12,1.08,.45,i?[35154,Ke,14095918][Math.floor(h/4)%3]:t?h%10<5?14953776:16763670:h%6<3?Ke:e?14229562:2503767,Math.atan2(y,Math.hypot(R,b)),Math.atan2(-b,R)),e){h%2===0&&o(T.x,T.y+2.35,T.z,.15,3,.15,3950166);for(let L of[1.35,3.8])o((T.x+E.x)/2,(T.y+E.y)/2+L,(T.z+E.z)/2,Math.hypot(R,y,b)+.12,.08,.08,5594992,Math.atan2(y,Math.hypot(R,b)),Math.atan2(-b,R));continue}if(hi[ce]==="Suzuka"&&h/l>.66&&Math.hypot(f.x-610,f.z+633)<150)continue;let I=xc(Kt(ae*h/l+18).h-f.h);if(h%2===0&&I*x>.21){o(T.x,T.y+1.85,T.z,.18,2,2.7,le,0,f.h);for(let L of[-1,1])o(T.x+.14*We(f.h),T.y+1.85+L*.39,T.z-.14*Fe(f.h),.12,.32,1.45,16767764,0,f.h,L*x*.68)}else!i&&h%15===0&&(o(T.x,T.y+2.4,T.z,.14,4.8,.14,le),o(T.x,T.y+3.8,T.z,.28,2.4,1.15,h%2?16722005:16768039,0,f.h),o(T.x,T.y+4,T.z,.31,.48,1.17,Ke,0,f.h));if(!i&&!t&&h%7===0&&!(ce===4&&f.x<140&&f.x>-260&&Math.abs(f.z)<1)){if(T=we(f,x*(19+8*Fe(h))),Je.some(U=>(U.x-T.x)**2+(U.z-T.z)**2<225))continue;let L=5+3*We(h);if(o(T.x,T.y+L/2,T.z,.52,L,.52,7684149),ce===0)for(let U=0;U<6;U++)r(new en(1,5,4),U%2?33633:44146,T.x+1.9*We(U*nn/3),T.y+L,T.z-1.9*Fe(U*nn/3),-1.75,U*nn/3);else r(new en(2.6,L+3,6),ce===1?13129008:25158,T.x,T.y+L*.84,T.z)}}if(!i&&!t&&!e&&h%16===0){let x=we(f,-70),C=25+24*Fe(h);if(Je.some(T=>Math.hypot(T.x-x.x,T.z-x.z)<48))continue;r(new en(31,C+20,7),[6579105,12011314,5470112][n],x.x,x.y+C/2,x.z)}}for(let h=0;h<24;h++)for(let f=0;f<2;f++)o(f*.75,Kt(-f*.75).y+.025,h*.75-8.625,.75,.02,.75,(h+f)%2?Ke:le,-Math.atan(Oi(0)));for(let h of[-1,1])o(0,4,11*h,1,8,1,le);o(0,8,0,1,2.4,23,le);for(let h=-9;h<=9;h++)o(0,8,h,1.04,1,1,h%2?Ke:16759332);Gn=a(),Mc=d?.(Gn),t&&w1(Gn,Kt),e&&C1(Gn,Kt),Gn.add(Co),O1(Gn,u),on.add(Gn),on.fog=i?new Ri(13821685,90,430):t?new Ri(11392238,105,535):new Ri([16764609,16767892,12381439][n],55,265),document.body.style.background="linear-gradient("+["#218ff5,#83e6ff 20%,#ffcec1","#ff8542,#ffbe55 20%,#ffdb94","#288af0,#7fceff 20%,#bcecff"][n]+" 36%)",rt("#rain").hidden=!J.rain,(J.night||J.rain)&&(on.fog=new Ri(J.night?1120561:9676988,35,J.rain?182:290),document.body.style.background=J.night?"linear-gradient(#05071b,#18294e 33%,#111931 55%)":"linear-gradient(#40546c,#93a8bc 40%)",As.intensity=J.night?.78:1.15,As.color.set(J.night?11389695:14740991),mc.intensity=J.night?1.12:1.65,Gn.material.roughness=J.rain?.28:.65)}var ou=0,cc=!1,Sc=!1;function V3(){return window.isSecureContext?cc?"Sensor \xB7 Permiso denegado":window.DeviceMotionEvent?Rs&&Xe?"Sensor activo \xB7 "+Math.round(Vi*100)+" %":Sc?"Levanta la tablet como un volante":Xe?"Sin lecturas \xB7 Revisa permisos":"Conexi\xF3n segura \xB7 Prueba el sensor en pista":"Sensor no disponible":""}function au(i){if(!Xe||_n)return;let t=V1(i.accelerationIncludingGravity,screen.orientation?.angle??window.orientation??0,or,J.sens,J.reverse);Sc=!t&&Number.isFinite(i.accelerationIncludingGravity?.x),t&&(or=t.center,Vi=t.value,ou=performance.now(),Rs||(Rs=!0))}window.addEventListener("devicemotion",au);async function H3(){rt("#start").disabled=!0;try{ws??=new AudioContext,ws.resume(),ce===7&&J.sound&&(ar=x1(ws)),Ni||(Ni=ws.createOscillator(),Es=ws.createGain(),Es.gain.value=0,Ni.type="triangle",Ni.connect(Es).connect(ws.destination),Ni.start())}catch{}try{window.DeviceMotionEvent?.requestPermission&&(cc=await DeviceMotionEvent.requestPermission()!=="granted")}catch{cc=!0}Sc=!1,Xe=!0,_n=!1,Ge={},or=null,Rs=!1,Vi=0;for(let i of[ki,fc,rt("header"),rt("footer")])i.hidden=!0;dc.hidden=!1,_e.clearViewOffset(),_e.fov=65,_e.updateProjectionMatrix(),k3(),He=rc(sr[J.color],!0,!0),To=N3(),He.add(To),zi=B1(He,sr[J.color]),zi.pair.visible=J.mirror,on.add(He),tu(),Wn=sn.slice(1).map((i,t)=>{let e=rc(i.color,!1);return on.add(e),{id:t+1,m:e,power:X1(t+1,sn.length-1)}}),cu()}var hc;function lu(){return[nt,...Wn].sort((i,t)=>(i.finish??1/0)-(t.finish??1/0)||t.d-i.d)}function G3(){if(ge<hc)return;hc=ge+.15;let i=lu(),t=i.indexOf(nt);rt("#rank").textContent=t+1+"\xBA",rt("#tower").innerHTML=i.map((e,n)=>{if(n&&Math.abs(n-t)>1)return"";let s=e.laps.at(-1),r=n?Nc(Uc(i[n-1],e,ge)):s?Cs(s.duration):"L\xEDder";return`<div class="${e===nt?"mine":""}"><b>${n+1}</b><strong style="border-color:${sn[e.id].color}">${sn[e.id].code}</strong><span>${r}</span></div>`}).join("")}function cu(){hc=0,cancelAnimationFrame(yc),Ge={},or=null,Vi=0,_n=!1,nt={d:-6-4*Wn.length,k:100,m:Ne,id:0},uu(Wn.length%2?2.6:-2.6),Wn.forEach((i,t)=>Object.assign(i,{d:-5-t*4,l:t%2?2.6:-2.6,speed:0,touching:!1}));for(let i of[nt,...Wn])Dc(i,fi*ae);rt("#recover").hidden=!0,rt("#split").textContent="",ge=0,Ts=3,rr=performance.now(),bc(rr)}var hu={ArrowUp:"gas",ArrowDown:"brake",ArrowLeft:"left",ArrowRight:"right",Space:"boost"};window.onkeydown=i=>{Xe&&(Ge[hu[i.code]]=!0,i.code==="Escape"&&!_n&&cr())};window.onkeyup=i=>Ge[hu[i.code]]=!1;for(let i of["gas","brake","boost"]){let t=rt("#"+i);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),Ge[i]=!0},t.onlostpointercapture=()=>Ge[i]=!1}function uu(i){let t=Kt(nt.d),e=we(t,i);Object.assign(nt,{x:e.x,z:e.z,h:t.h,l:i,wheel:0,speed:0,blocked:!1})}function fu(){!Xe||_n||rt("#recover").hidden||(uu(0),rt("#recover").hidden=!0)}dc.addEventListener("pointerdown",fu);rt("#recover").onclick=fu;function W3(i){ge+=i;let t=ce===20?Kt(nt.d).bank:0,e=Ge.left?-1:Ge.right?1:Vi,n=Ge.boost&&nt.k>0&&!Ge.brake&&nt.speed>=0;nt.k=j1(nt.k+i*(n?-27:Ge.brake&&nt.speed>0?13:1.6),0,100);let s=Mo(J.setup)+(n?22:0);if(nt.speed=tc(nt.speed,{gas:Ge.gas,brake:Ge.brake,boost:n},ec(nt,vc),s,i,1,ir),nt.speed!==0){let d=9.81*Oi(nt.d)*We(nt.h-Kt(nt.d).h);nt.speed=Math.sign(nt.speed)*Math.max(0,Math.abs(nt.speed)-Math.sign(nt.speed)*d*i)}nt.profile=J.sens;let{x:r,z:o,h:a,l,d:c}=nt;H1(nt,e,J.setup,i,ir,t);let u=G1(nt,Kt);Math.abs(nt.l)>11.5-1.6*Math.abs(Fe(nt.h-u.h))?Object.assign(nt,{x:r,z:o,h:a,l,d:c,speed:0,blocked:!0}):nt.speed!==0&&(nt.blocked=!1),Lo(nt,c,ge,i),nc(nt.laps,c,nt.d,ae,ge,i,fi);for(let d of Wn){let h=0;for(let g=0;g<95;g+=18)h=Math.max(h,Math.abs(xc(Kt(d.d+g+21).h-Kt(d.d+g).h))*(1-g/150));d.speed=q1(d.speed,J.setup,J.level,h,Oi(d.d),i,d.power,ir,ce===20?Kt(d.d).bank:0);let f=d.d;d.d+=i*d.speed,Lo(d,f,ge,i),d.l+=(3.6*Fe(ge*.45+d.id*4)-d.l)*i*.6,Y1(nt,d,ge),d.finish||(nc(d.laps,f,d.d,ae,ge,i,fi),d.laps.length===fi&&(d.finish=d.laps.at(-1).end))}}function bc(i){if(_n||!Xe)return;Rs&&i-ou>650&&(Rs=!1,Vi=0);let t=Math.min(.15,(i-rr)/1e3);if(rr=i,Ts>0)Ts-=t;else for(;t>0;)W3(Math.min(t,.016)),t-=.016;for(let n of[nt,...Wn]){let s=Kt(n.d),r=n===nt?nt.h-s.h:0,o=Oi(n.d)+(s.bank?n.l*(Kt(n.d+4).bank-Kt(n.d-4).bank)/8:0);n.m.rotation.order="YXZ",n.m.rotation.x=Math.atan(s.bank*We(r)+o*Fe(r)*(s.bank?1:0)),n.m.rotation.z=-Math.atan(o*We(r)-s.bank*Fe(r)),lc[n.id].setAttribute("cx",s.x),lc[n.id].setAttribute("cy",s.z),n===nt?(Ne.position.set(nt.x,s.y+s.bank*nt.l,nt.z),Ne.rotation.y=nt.h):(n.m.position.copy(we(s,n.l)),n.m.rotation.y=s.h)}if(J.cockpit){He.position.copy(Ne.position),He.rotation.copy(Ne.rotation),To.rotation.x=-nt.wheel*1.05;let n=Math.min(8,1+Math.floor(Math.abs(nt.speed)/11)),s=[0,6,91,79,102,109,125,7,127][n];To.children.forEach((a,l)=>a.visible=!!(s&1<<l));let r=Oi(nt.d,8)*We(nt.h-Kt(nt.d).h);(ce!==20||!Kt(nt.d).bank)&&(He.rotation.z=-Math.atan(r)),_e.position.set(.74,1.47,0).applyQuaternion(He.quaternion).add(He.position);let o=F3.set(-9.26,-.55,0).applyQuaternion(He.quaternion).add(He.position);_e.up.set(0,1,0).applyQuaternion(He.quaternion),_e.lookAt(o)}else _e.up.set(0,1,0),_e.position.set(nt.x+9*We(nt.h),4.2+Kt(nt.d-9).y+Kt(nt.d-9).bank*nt.l,nt.z-9*Fe(nt.h)),_e.lookAt(nt.x-10*We(nt.h),.53+Kt(nt.d+10).y+Kt(nt.d+10).bank*nt.l,nt.z+10*Fe(nt.h));rt("#recover").hidden=!ec(nt,vc),Mc?.(ge-Ts),ar?.update(nt.d%ae,ge),rt("#lap").textContent=Math.min(fi,nt.laps.length+1)+"/"+fi;let e=nt.laps.at(-1);rt("#timer").textContent=Cs(ge-(e?.end??0)),rt("#split").hidden=!e||ge-e.end>6,e&&(rt("#split").textContent="V"+nt.laps.length+" \xB7 "+Cs(e.duration)),G3(),rt("#speed").textContent=(nt.speed<0?"R ":"")+Math.round(Math.abs(nt.speed)*3.6),U3.textContent=Ts>0?Math.ceil(Ts):ge<.8?"\xA1YA!":"",rt("#boost").style.setProperty("--k",nt.k+"%"),Ni&&(Ni.frequency.value=64+Math.abs(nt.speed)%23*5+Math.abs(nt.speed)*1.7,Es.gain.value=J.sound?.055:0),J.mirror&&J.cockpit&&zi.update(wo,on,Ne,Co),J.rain&&i-Q1>33&&(z1(rt("#rain"),i/1e3,Math.abs(nt.speed)),Q1=i),lr(),nt.d>=ae*fi?X3():yc=requestAnimationFrame(bc)}function du(){_n=!0,Ge={},Es&&(Es.gain.value=0),ar?.mute()}function cr(){du(),xe.innerHTML="<h2>Pausa</h2><p>Centra la tablet para recalibrar.</p>"+Ae("resume","Reanudar")+Ae("restart","Reiniciar carrera","wide")+Ae("pauseFull","Pantalla completa","wide")+Ae("camera",J.cockpit?"Ver desde atr\xE1s":"Ver desde el cockpit","wide")+Ae("reverse",J.reverse?"Giro invertido":"Giro normal","wide")+Ae("exit","Salir al garaje","wide"),rt("#pauseFull").onclick=()=>Bi(!0),Is(),rt("#restart").onclick=()=>{xe.close(),Bi(),cu()},rt("#resume").onclick=()=>{xe.close(),Bi(),or=null,Vi=0,_n=!1,rr=performance.now(),yc=requestAnimationFrame(bc)},rt("#camera").onclick=()=>{J.cockpit=!J.cockpit,rn(),tu(),rt("#resume").click()},rt("#reverse").onclick=()=>{J.reverse=!J.reverse,rn(),rt("#reverse").textContent=J.reverse?"Giro invertido":"Giro normal"},rt("#exit").onclick=pu,xe.showModal()}rt("#pause").onclick=cr;xe.oncancel=i=>{Xe&&i.preventDefault()};document.onvisibilitychange=()=>{document.hidden&&Xe&&!_n&&cr(),document.hidden||Is()};function X3(){du(),ge=nt.laps.at(-1).end,nt.finish=ge;let i=lu(),t=i.indexOf(nt)+1,e=nu(ce);J.best[e]=Math.min(J.best[e]||1/0,ge);let n=t+"\xBA puesto",s=hi[ce]+" \xB7 "+Cs(ge)+'<div class="splits">'+nt.laps.map((r,o)=>"<span>V"+(o+1)+" <em>"+Cs(r.duration)+"</em></span>").join("")+"</div>";if(Tn){let r=J.seasons[J.level]??={round:0,calendar:Eo,points:sn.map(()=>0)};i.forEach((a,l)=>r.points[a.id]+=[25,18,15,12,10,8][l]),r.round++;let o=sn.map(({name:a},l)=>({name:a,p:r.points[l]})).sort((a,l)=>l.p-a.p);s+="<label>Temporada \xB7 "+r.round+"/5</label>"+o.map(a=>"<div class=row><span>"+a.name+"</span><em>"+a.p+" pts</em></div>").join(""),r.round===5&&(J.series[J.level]=((J.series[J.level]||0)+1)%8,n=o.findIndex(a=>a.name==="T\xFA")+1+"\xBA en temporada",s=t+"\xBA \xB7 "+s,delete J.seasons[J.level])}rn(),xe.innerHTML="<h2>"+n+"</h2>"+s+Ae("exit","Continuar"),rt("#exit").onclick=()=>{pu(),Io()},xe.showModal()}function pu(){xe.close(),Xe=!1,window.addEventListener("devicemotion",au),zi.dispose(),zi=null,bo(He),Ne.visible=!0,Ne.rotation.set(0,0,0,"XYZ"),_e.up.set(0,1,0),As.intensity=2.25,As.color.set(16772566),mc.intensity=1.7,ar?.dispose(),ar=null,Mc=null,bo(Gn),Wn.forEach(i=>bo(i.m)),Ne.position.set(0,0,0),Ne.rotation.y=0,on.fog=on.background=null,dc.hidden=!0;for(let i of[ki,fc,rt("header"),rt("footer")])i.hidden=!1;Ro(),lr()}var sc=document.documentElement,ui=rt("#fullscreen"),wc=rt("#restoreFull");wc.innerHTML=ui.innerHTML;wc.onclick=()=>Bi(!0);window.addEventListener("pageshow",Is);window.addEventListener("focus",Is);var Fi=()=>document.fullscreenElement||document.webkitFullscreenElement,uc=navigator.standalone||matchMedia("(display-mode: standalone)").matches;async function mu(){try{await screen.orientation?.lock?.("landscape")}catch{}}rt("#rotate").onclick=()=>Fi()||uc?mu():Bi();matchMedia("(orientation: portrait)").addEventListener("change",i=>{i.matches&&Xe&&!_n&&cr()});function Is(){(Fi()||uc)&&mu();let i=!!Fi()||matchMedia("(display-mode: fullscreen)").matches;wc.hidden=i,rt("#pauseFull")&&(rt("#pauseFull").hidden=i),ui.hidden=!!uc,ui.title=Fi()?"Salir de pantalla completa":"Pantalla completa",ui.setAttribute("aria-label",ui.title),ui.setAttribute("aria-pressed",String(!!Fi())),requestAnimationFrame(_c)}async function Bi(i=!1){if(!(Fi()||matchMedia("(display-mode: fullscreen)").matches))try{await(sc.requestFullscreen||sc.webkitRequestFullscreen).call(sc,{navigationUI:"hide"})}catch{if(i){if(xe.open&&rt("#pauseFull")){rt("#pauseFull").textContent="El navegador no lo permite";return}if(Xe&&!_n){cr(),rt("#pauseFull").textContent="El navegador no lo permite";return}xe.innerHTML="<h2>Pantalla completa</h2><p>El navegador no ha permitido la pantalla completa. Prueba a a\xF1adir el juego a la pantalla de inicio y abrirlo desde su icono.</p>"+Ae("closeFull","Volver"),rt("#closeFull").onclick=()=>xe.close(),xe.showModal()}}}document.addEventListener("click",i=>{ui.contains(i.target)||Bi()},{capture:!0,once:!0});ui.onclick=()=>{Fi()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):Bi(!0)};for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,Is);Is();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
