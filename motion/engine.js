// Fitloop motion engine: one skinned anatomy mesh, poses from compact keyframe specs, props, guides.
import * as THREE from 'three';
import {OrbitControls} from './lib/OrbitControls.js';
const {META,BIN}=await import('./final.js');
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const PI=Math.PI;
export const SIDES=[['L',1],['R',-1]];

// ---------- rest skeleton ----------
const RJ={};for(const k in META.joints)RJ[k]=V(...META.joints[k]);
const R=RJ;
export const LEN={th:R.HL.distanceTo(R.KL),sh:R.KL.distanceTo(R.AL),ua:R.SL.distanceTo(R.EL),fa:R.EL.distanceTo(R.WL),hd:R.WL.distanceTo(R.HEL)};
const SP=[V().subVectors(R.W1,R.P),V().subVectors(R.C1,R.W1),V().subVectors(R.N,R.C1)];
const HIP=V().subVectors(R.HL,R.P),SHO=V().subVectors(R.SL,R.N),NK=V().subVectors(R.NK,R.N),HT=V().subVectors(R.HT,R.NK);
const TOF=V().subVectors(R.TL,R.AL);
export const DIM={PY:R.P.y,AY:R.AL.y,HX:R.HL.x,SX:R.SL.x,HIPY:HIP.y,TOF,legLen:LEN.th+LEN.sh,armLen:LEN.ua+LEN.fa};

// ---------- math helpers ----------
const qx=a=>new THREE.Quaternion().setFromAxisAngle(V(1,0,0),a),qy=a=>new THREE.Quaternion().setFromAxisAngle(V(0,1,0),a),qz=a=>new THREE.Quaternion().setFromAxisAngle(V(0,0,1),a);
const qa=(ax,a)=>new THREE.Quaternion().setFromAxisAngle(ax.clone().normalize(),a);
export const ease=x=>x*x*(3-2*x);
export const lerp=(a,b,k)=>a+(b-a)*k;
export function ik(a,b,l1,l2,bend){const d=Math.min(a.distanceTo(b),l1+l2-1e-4);const u=V().subVectors(b,a).normalize();let w=bend.clone().addScaledVector(u,-bend.dot(u));if(w.lengthSq()<1e-8)w=V(0,0,1).addScaledVector(u,-u.z);w.normalize();
 const ca=Math.min(1,Math.max(-1,(l1*l1+d*d-l2*l2)/(2*l1*d))),sa=Math.sqrt(Math.max(0,1-ca*ca));return a.clone().addScaledVector(u,l1*ca).addScaledVector(w,l1*sa)}
const vv=a=>a instanceof THREE.Vector3?a.clone():V(...a);

// Interpolate pose params (numbers, arrays, nested objects). Missing keys fall back to the other side.
export function mix(a,b,k){if(a===undefined)return b;if(b===undefined)return a;
 if(typeof a==='number')return a+(b-a)*k;
 if(Array.isArray(a))return a.map((x,i)=>mix(x,b[i],k));
 if(typeof a==='object'&&a){const o={};for(const key of new Set([...Object.keys(a),...Object.keys(b)]))o[key]=mix(a[key],b[key],k);return o}
 return k<.5?a:b}

// ---------- pose solver ----------
// p = {root:[x,y,z], yaw, pitch, roll, flex, bend, twist, hp (head pitch, + = chin down), hturn, hlv (0..1 keep head level),
//      sh:{elev, pro}, sL/sR overrides,
//      leg / legL / legR: FK {hip:[flex,abd,rot], knee, ank} or IK {a:[ankle], kd:[knee dir], toe:[dir], pf}
//      arm / armL / armR: FK {sh:[flex,abd,ir], el, pr} or IK {w:[wrist], ed:[elbow dir], pr, hd:[hand dir]} }
export function solve(p){
 const J={p};
 const Rp=new THREE.Quaternion().multiply(qy(p.yaw||0)).multiply(qx(p.pitch||0)).multiply(qz(p.roll||0)).multiply(qy(p.spin||0));
 J.Rp=Rp;J.P=vv(p.root||[0,DIM.PY,0]);
 const fl=p.flex||0,bd=p.bend||0,tw=p.twist||0;
 const segR=f=>Rp.clone().multiply(qx(fl*f)).multiply(qz(-bd*f)).multiply(qy(tw*f));
 const R1=segR(.34),R2=segR(.7),Rc=segR(1);J.Rc=Rc;
 J.W1=J.P.clone().add(SP[0].clone().applyQuaternion(R1));J.C1=J.W1.clone().add(SP[1].clone().applyQuaternion(R2));J.N=J.C1.clone().add(SP[2].clone().applyQuaternion(Rc));
 J.up=V(0,1,0).applyQuaternion(Rc);J.ant=V(0,0,1).applyQuaternion(Rc);J.lat=V(1,0,0).applyQuaternion(Rc);
 J.pup=V(0,1,0).applyQuaternion(Rp);J.pant=V(0,0,1).applyQuaternion(Rp);J.plat=V(1,0,0).applyQuaternion(Rp);
 // head
 let Rh=Rc.clone().multiply(qx(p.hp||0)).multiply(qy(p.hturn||0)).multiply(qz(p.hroll||0));
 if(p.hlv){const fw=V(0,0,1).applyQuaternion(Rh);const want=V(fw.x,0,fw.z);if(want.lengthSq()>1e-4){want.normalize();const target=new THREE.Quaternion().setFromUnitVectors(fw,want).multiply(Rh);Rh=Rh.slerp(target,p.hlv)}}
 J.NK=J.N.clone().add(NK.clone().applyQuaternion(Rc.clone().slerp(Rh,.5)));J.Hd=J.NK.clone().add(HT.clone().applyQuaternion(Rh));
 // legs
 for(const [s,sg] of SIDES){
  const H=J.P.clone().add(V(sg*HIP.x,HIP.y,HIP.z).applyQuaternion(Rp));J['H'+s]=H;
  const L=Object.assign({},p.leg,p['leg'+s]);
  if(L.ball){const b=vv(L.ball),ph=L.ph||0,yw=(p.yaw||0)+sg*(L.tout||0);const fd=V(0,-Math.sin(ph+.22),Math.cos(ph+.22)).applyQuaternion(qy(yw));L.a=b.clone().addScaledVector(fd,-TOF.length()).toArray();L.toe=fd.toArray();L.tout=0;L.pf=0}
  if(L.a){const A=vv(L.a);
   const kd=L.kd?vv(L.kd):V(sg*.15,0,1).applyQuaternion(Rp);
   J['K'+s]=ik(H,A,LEN.th,LEN.sh,kd);J['A'+s]=A;
   let td=L.toe?vv(L.toe).normalize():V(0,-.22,1).normalize().applyQuaternion(qy(p.yaw||0));
   if(L.pf){const ax=V().crossVectors(td,V(0,1,0)).normalize();td.applyQuaternion(qa(ax,-L.pf))}
   if(L.tout)td.applyQuaternion(qy(sg*L.tout));
   J['T'+s]=A.clone().addScaledVector(td,TOF.length())
  }else{
   const [hf=0,ha=0,hr=0]=L.hip||[];
   const q=Rp.clone().multiply(qz(sg*ha)).multiply(qx(-hf)).multiply(qy(-sg*hr));
   const td=V(0,-1,0).applyQuaternion(q);const K=H.clone().addScaledVector(td,LEN.th);
   const kq=q.clone().multiply(qx(L.knee||0));const sd=V(0,-1,0).applyQuaternion(kq);const A=K.clone().addScaledVector(sd,LEN.sh);
   const fq=kq.clone().multiply(qx(L.ank||0));const fd=V(0,-.15,1).normalize().applyQuaternion(fq);
   J['K'+s]=K;J['A'+s]=A;J['T'+s]=A.clone().addScaledVector(fd,TOF.length())}
 }
 // shoulder girdle + arms
 for(const [s,sg] of SIDES){
  const g=Object.assign({},p.sh,p['s'+s]);
  const S=J.N.clone().add(V(sg*SHO.x,SHO.y+(g.elev||0),SHO.z+(g.pro||0)).applyQuaternion(Rc));J['S'+s]=S;
  const A=Object.assign({},p.arm,p['arm'+s]);
  if(A.w||A.c||A.pc){const W=A.w?vv(A.w):A.c?J.N.clone().add(V(sg*A.c[0],A.c[1],A.c[2]).applyQuaternion(Rc)):J.P.clone().add(V(sg*A.pc[0],A.pc[1],A.pc[2]).applyQuaternion(Rp));const ed=A.edc?V(sg*A.edc[0],A.edc[1],A.edc[2]).applyQuaternion(Rc):A.ed?vv(A.ed):V(sg*.4,-.6,-.3).applyQuaternion(Rc);J['E'+s]=ik(S,W,LEN.ua,LEN.fa,ed);J['W'+s]=W}
  else if(A.dv){const dl=V(sg*A.dv[0],A.dv[1],A.dv[2]).normalize();const dw=dl.clone().applyQuaternion(Rc);const E=S.clone().addScaledVector(dw,LEN.ua);
   let bl=A.bd?V(sg*A.bd[0],A.bd[1],A.bd[2]).normalize():V(0,0,1);if(Math.abs(bl.dot(dl))>.97)bl=V(0,1,0);let ax=V().crossVectors(dl,bl).normalize();
   const fl=dl.clone().applyAxisAngle(ax,A.el||0).applyQuaternion(Rc);J['E'+s]=E;J['W'+s]=E.clone().addScaledVector(fl,LEN.fa)}
  else{const [f=0,ab=0,ir=0]=A.sh||[];
   const q=Rc.clone().multiply(qz(sg*ab)).multiply(qx(-f)).multiply(qy(-sg*ir));
   const E=S.clone().addScaledVector(V(0,-1,0).applyQuaternion(q),LEN.ua);
   const W=E.clone().addScaledVector(V(0,-1,0).applyQuaternion(q.clone().multiply(qx(-(A.el||0)))),LEN.fa);J['E'+s]=E;J['W'+s]=W}
  J['pr'+s]=A.pr||0;
  J['hd'+s]=A.hd?vv(A.hd).normalize():V().subVectors(J['W'+s],J['E'+s]).normalize().applyQuaternion(qa(V().crossVectors(V().subVectors(J['W'+s],J['E'+s]),J.lat).lengthSq()>1e-6?V().crossVectors(V().subVectors(J['W'+s],J['E'+s]),J.lat):V(1,0,0),A.wf||0));
 }
 return J}

// ---------- timeline ----------
// spec.keys {name:pose}, spec.tl [[dur, from, to, cue]], or spec.pose(t) returning params.
export function sample(spec,t){
 if(spec.pose)return spec.pose(t,spec);
 const tl=spec.tl,tot=tl.reduce((s,x)=>s+x[0],0);let x=((t%tot)+tot)%tot,i=0;
 for(const seg of tl){if(x<=seg[0]||i===tl.length-1){const k=seg[0]?Math.min(1,x/seg[0]):1;const e=seg[4]?seg[4](k):ease(k);const K=spec._K||(spec._K={});const full=n=>K[n]||(K[n]=n==='a'?spec.keys.a:{...spec.keys.a,...spec.keys[n]});const a=full(seg[1]),b=full(seg[2]);const o=mix(a,b,e);if(spec.stepLift)for(const sd of ['legL','legR']){const A=a[sd]?.a,B=b[sd]?.a;if(A&&B&&o[sd]?.a){const dh=Math.hypot(A[0]-B[0],A[2]-B[2]);if(dh>.06){const lift=Math.sin(PI*e)*Math.min(spec.stepLift,dh*.35);o[sd]={...o[sd],a:[o[sd].a[0],o[sd].a[1]+lift,o[sd].a[2]]}}}}o._seg=i;o._cue=seg[3]??i;o._k=e;o._from=seg[1];o._to=seg[2];return o}x-=seg[0];i++}}
export const dur=spec=>spec.dur||spec.tl.reduce((s,x)=>s+x[0],0);

// ---------- viewer ----------
export async function createViewer(stage,opt={}){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!opt.capture});
 renderer.setPixelRatio(opt.dpr||Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=opt.shadows!==false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.outputColorSpace=THREE.SRGBColorSpace;stage.prepend(renderer.domElement);
 const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,1,.1,60);
 const ctl=new OrbitControls(cam,renderer.domElement);ctl.enablePan=false;ctl.enableZoom=false;ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.rotateSpeed=.8;ctl.minPolarAngle=.15;ctl.maxPolarAngle=1.62;ctl.enabled=opt.interactive!==false;
 scene.add(new THREE.HemisphereLight(0xffffff,0x3a3a36,1.15));
 const key=new THREE.DirectionalLight(0xfff6ec,2.1);key.position.set(2,4,3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
 Object.assign(key.shadow.camera,{left:-1.8,right:1.8,top:2.4,bottom:-1.2,near:.5,far:12});key.shadow.radius=5;key.shadow.bias=-.0004;key.shadow.normalBias=.01;scene.add(key);scene.add(key.target);
 const fill=new THREE.DirectionalLight(0xe8eeff,.7);fill.position.set(-3,1.5,1.2);scene.add(fill);
 const rim=new THREE.DirectionalLight(0xffffff,1.4);rim.position.set(-.8,2.6,-3);scene.add(rim);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(3,64),new THREE.ShadowMaterial({opacity:.42}));floor.rotation.x=-PI/2;floor.receiveShadow=true;scene.add(floor);

 // anatomy mesh
 const bin=Uint8Array.from(atob(BIN),c=>c.charCodeAt(0)).buffer;const nv=META.nv,nf=META.nf,o=META.off;
 const qq=new Uint16Array(bin,o[0],nv*3),lo=META.lo,hi=META.hi,pos=new Float32Array(nv*3);
 for(let i=0;i<nv*3;i++){const a=i%3;pos[i]=lo[a]+(hi[a]-lo[a])*qq[i]/65535}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 geo.setIndex(new THREE.BufferAttribute(META.u32?new Uint32Array(bin,o[1],nf*3):new Uint16Array(bin,o[1],nf*3),1));
 geo.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(bin,o[2],nv*4),4));
 geo.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(bin,o[3],nv*4),4,true));
 const MID=new Uint16Array(bin,o[4],nv);const ACT=new Float32Array(nv);geo.setAttribute('act',new THREE.BufferAttribute(ACT,1));geo.setAttribute('seam',new THREE.BufferAttribute(new Uint8Array(bin,o[5],nv),1,true));
 geo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color:0xf1ebe3,roughness:.6,metalness:0,side:THREE.DoubleSide});
 const uEff={value:1};
 const DQ_COMMON=`
vec4 m2q(mat3 m){float t=m[0][0]+m[1][1]+m[2][2];vec4 q;
 if(t>0.){float s=sqrt(t+1.)*2.;q=vec4((m[1][2]-m[2][1])/s,(m[2][0]-m[0][2])/s,(m[0][1]-m[1][0])/s,.25*s);}
 else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){float s=sqrt(1.+m[0][0]-m[1][1]-m[2][2])*2.;q=vec4(.25*s,(m[1][0]+m[0][1])/s,(m[2][0]+m[0][2])/s,(m[1][2]-m[2][1])/s);}
 else if(m[1][1]>m[2][2]){float s=sqrt(1.+m[1][1]-m[0][0]-m[2][2])*2.;q=vec4((m[1][0]+m[0][1])/s,.25*s,(m[2][1]+m[1][2])/s,(m[2][0]-m[0][2])/s);}
 else{float s=sqrt(1.+m[2][2]-m[0][0]-m[1][1])*2.;q=vec4((m[2][0]+m[0][2])/s,(m[2][1]+m[1][2])/s,.25*s,(m[0][1]-m[1][0])/s);}
 return q;}
vec4 qmul(vec4 a,vec4 b){return vec4(a.w*b.xyz+b.w*a.xyz+cross(a.xyz,b.xyz),a.w*b.w-dot(a.xyz,b.xyz));}
void dqOf(mat4 M,out vec4 r,out vec4 d){r=m2q(mat3(M));d=.5*qmul(vec4(M[3].xyz,0.),r);}
`;
 const DQ_NORMAL=`
#ifdef USE_SKINNING
 vec4 r0,d0,r1,d1,r2,d2,r3,d3;dqOf(boneMatX,r0,d0);dqOf(boneMatY,r1,d1);dqOf(boneMatZ,r2,d2);dqOf(boneMatW,r3,d3);
 if(dot(r0,r1)<0.){r1=-r1;d1=-d1;} if(dot(r0,r2)<0.){r2=-r2;d2=-d2;} if(dot(r0,r3)<0.){r3=-r3;d3=-d3;}
 vec4 bR=r0*skinWeight.x+r1*skinWeight.y+r2*skinWeight.z+r3*skinWeight.w;
 vec4 bD=d0*skinWeight.x+d1*skinWeight.y+d2*skinWeight.z+d3*skinWeight.w;
 float bl=length(bR);bR/=bl;bD/=bl;
 objectNormal=objectNormal+2.*cross(bR.xyz,cross(bR.xyz,objectNormal)+bR.w*objectNormal);
#endif`;
 const DQ_VERTEX=`
#ifdef USE_SKINNING
 transformed=transformed+2.*cross(bR.xyz,cross(bR.xyz,transformed)+bR.w*transformed)+2.*(bR.w*bD.xyz-bD.w*bR.xyz+cross(bR.xyz,bD.xyz));
#endif`;
 mat.onBeforeCompile=sh=>{sh.uniforms.uEff=uEff;
  sh.vertexShader=sh.vertexShader.replace('#include <skinnormal_vertex>',DQ_NORMAL).replace('#include <skinning_vertex>',DQ_VERTEX).replace('void main() {',DQ_COMMON+'\nvoid main() {');
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float act;attribute float seam;varying float vAct;varying float vSeam;').replace('#include <begin_vertex>','#include <begin_vertex>\nvAct=act;vSeam=seam;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vAct;varying float vSeam;uniform float uEff;
vec3 ramp(float x){vec3 a=vec3(.965,.89,.65),b=vec3(.96,.69,.31),c=vec3(.93,.42,.23),d=vec3(.79,.18,.15);
 return x<.33?mix(a,b,x/.33):x<.66?mix(b,c,(x-.33)/.33):mix(c,d,(x-.66)/.34);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
 if(vAct>.01){float x=clamp(vAct*(.72+.28*uEff),0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,ramp(x),mix(.22,1.,smoothstep(.3,.42,vAct)));}
 `)};
 const FRONT=n=>n.startsWith('ft')?V(0,1,0):V(0,0,1);
 function basis(a,b,front){const y=V().subVectors(a,b).normalize();const z=front.clone().addScaledVector(y,-front.dot(y)).normalize();const x=V().crossVectors(y,z).normalize();return new THREE.Matrix4().makeBasis(x,y,z).setPosition(a)}
 const bones=[],inv=[],BN={};
 for(const [n,a,b] of META.bones){const bo=new THREE.Bone();bo.matrixAutoUpdate=false;scene.add(bo);bones.push(bo);BN[n]=bo;inv.push(basis(RJ[a],RJ[b],FRONT(n)).invert())}
 const body=new THREE.SkinnedMesh(geo,mat);body.castShadow=true;body.receiveShadow=true;body.frustumCulled=false;body.bind(new THREE.Skeleton(bones,inv),new THREE.Matrix4());scene.add(body);
 const REST={};for(const [n,a,b] of META.bones){const y0=V().subVectors(RJ[a],RJ[b]).normalize();REST[n]={y0,rot:new THREE.Matrix4().extractRotation(basis(RJ[a],RJ[b],FRONT(n)))}}
 const _q=new THREE.Quaternion(),_r=new THREE.Matrix4(),_q2=new THREE.Quaternion();
 function setBone(n,a,b,twist=0,scl=1){const Rr=REST[n],y1=V().subVectors(a,b).normalize();_q.setFromUnitVectors(Rr.y0,y1);if(twist){_q2.setFromAxisAngle(y1,twist);_q.premultiply(_q2)}
  _r.makeRotationFromQuaternion(_q).multiply(Rr.rot);if(scl!==1)_r.scale(V(scl,1,scl));_r.setPosition(a);BN[n].matrix.copy(_r);BN[n].matrixWorldNeedsUpdate=true}

 // ---------- props ----------
 const M={
  metal:new THREE.MeshStandardMaterial({color:0x2b2e2b,roughness:.35,metalness:.7}),
  chrome:new THREE.MeshStandardMaterial({color:0x8a8f88,roughness:.25,metalness:.9}),
  plate:new THREE.MeshStandardMaterial({color:0x1b1d1b,roughness:.5,metalness:.25}),
  pad:new THREE.MeshStandardMaterial({color:0x2a2d2a,roughness:.8,metalness:0}),
  frame:new THREE.MeshStandardMaterial({color:0x3b3f3a,roughness:.45,metalness:.5}),
  mat:new THREE.MeshStandardMaterial({color:0x232622,roughness:.95,metalness:0}),
  wall:new THREE.MeshStandardMaterial({color:0x2a2e29,roughness:.95,metalness:0,transparent:true,opacity:.35,depthWrite:false}),
  band:new THREE.MeshStandardMaterial({color:0xC8F031,roughness:.6,metalness:0}),
  ball:new THREE.MeshStandardMaterial({color:0x3a3e39,roughness:.7,metalness:0}),
  cable:new THREE.LineBasicMaterial({color:0x9aa096})};
 const PR=new THREE.Group();scene.add(PR);const pool={},used=new Set();
 const unitBox=new THREE.BoxGeometry(1,1,1),unitCyl=new THREE.CylinderGeometry(1,1,1,24);
 function get(k,make){let o=pool[k];if(!o){o=pool[k]=make();o.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});PR.add(o)}used.add(k);o.visible=true;return o}
 const P={};
 // box centred at c, size s, rotation euler r (or quaternion via q)
 P.box=(k,c,s,m='pad',r=[0,0,0])=>{const o=get('b'+k,()=>new THREE.Mesh(unitBox,M[m]));o.material=M[m];o.position.copy(vv(c));o.scale.set(...s);o.rotation.set(...r);return o};
 P.rbox=(k,c,s,m='pad',r=[0,0,0])=>{const o=get('rb'+k,()=>{const g=new THREE.Mesh(new RoundedBox(1,1,1),M[m]);return g});o.material=M[m];o.position.copy(vv(c));o.scale.set(...s);o.rotation.set(...r);return o};
 P.cyl=(k,a,b,rad,m='frame')=>{a=vv(a);b=vv(b);const o=get('c'+k,()=>new THREE.Mesh(unitCyl,M[m]));o.material=M[m];const d=V().subVectors(b,a),L=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.set(rad,L,rad);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
 P.line=(k,a,b,m='cable')=>{const o=get('l'+k,()=>new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),V(0,1,0)]),M[m]));o.geometry.setFromPoints([vv(a),vv(b)]);return o};
 P.band=(k,pts,rad=.009)=>{pts=pts.map(vv);const o=get('bd'+k,()=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),M.band);return m});o.geometry.dispose();o.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.length>1?pts:[pts[0],pts[0].clone().add(V(0,.001,0))]),Math.max(8,pts.length*8),rad,6,false);return o};
 // barbell between two points (bar runs a→b, centred at their midpoint)
 const barMake=(len,plates)=>()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,len,16),M.chrome);b.rotation.z=PI/2;g.add(b);
  for(const s of [-1,1])for(const [x,r,w,m] of plates){const p=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,48),M[m]);p.rotation.z=PI/2;p.position.x=s*x;g.add(p)}return g};
 const BARS={bar:[1.9,[[.66,.225,.05,'plate'],[.72,.2,.05,'plate'],[.79,.03,.07,'chrome']]],light:[1.9,[[.66,.16,.03,'plate'],[.7,.03,.06,'chrome']]],
  ez:[1.2,[[.42,.15,.03,'plate'],[.46,.03,.06,'chrome']]],smith:[1.9,[[.66,.2,.05,'plate'],[.79,.03,.07,'chrome']]],pole:[1.4,[]],stick:[1.4,[]]};
 P.bar=(k,c,dir,type='bar')=>{const o=get('bar'+k+type,barMake(...BARS[type]));o.position.copy(vv(c));o.quaternion.setFromUnitVectors(V(1,0,0),vv(dir).normalize());return o};
 const dbMake=(r=.05,w=.06,hl=.13)=>()=>{const g=new THREE.Group();const h=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,hl,12),M.metal);h.rotation.z=PI/2;g.add(h);
  for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,6),M.plate);p.rotation.z=PI/2;p.position.x=s*(hl/2+w/2-.005);g.add(p)}return g};
 const kbMake=()=>()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.085,28,20),M.plate);b.position.y=-.12;b.scale.y=.92;g.add(b);
  const h=new THREE.Mesh(new THREE.TorusGeometry(.055,.012,10,28,PI),M.metal);h.position.y=-.06;g.add(h);
  for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.05,8),M.metal);l.position.set(s*.055,-.085,0);g.add(l)}return g};
 // object held in a hand: orient with the hand bone (x across palm, y along hand)
 function inHand(o,s,J,dy=-.04,dz=.006){const m=BN['hand'+s].matrix,xa=V(),ya=V(),za=V();m.extractBasis(xa,ya,za);o.position.copy(J['W'+s]).addScaledVector(ya,dy).addScaledVector(za,dz);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa,ya,za))}
 P.db=(k,s,J,size=1)=>{const o=get('db'+k,dbMake());o.scale.setScalar(size);inHand(o,s,J);return o};
 P.dbAt=(k,c,dir,size=1)=>{const o=get('db'+k,dbMake());o.scale.setScalar(size);o.position.copy(vv(c));o.quaternion.setFromUnitVectors(V(1,0,0),vv(dir).normalize());return o};
 P.kb=(k,c,up=[0,1,0],yaw=0,size=1)=>{const o=get('kb'+k,kbMake());o.scale.setScalar(size);o.position.copy(vv(c));o.quaternion.setFromUnitVectors(V(0,1,0),vv(up).normalize());o.rotateY(yaw);return o};
 P.handle=(k,s,J)=>{const o=get('h'+k,()=>{const g=new THREE.Group();const h=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.12,12),M.metal);h.rotation.z=PI/2;g.add(h);return g});inHand(o,s,J,-.04,.006);return o};
 P.sphere=(k,c,r,m='ball')=>{const o=get('s'+k,()=>new THREE.Mesh(new THREE.SphereGeometry(1,32,20),M[m]));o.material=M[m];o.position.copy(vv(c));o.scale.setScalar(r);return o};
 P.disc=(k,c,r,w,axis,m='plate')=>{const o=get('d'+k,()=>new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,40),M[m]));o.position.copy(vv(c));o.scale.set(r,w,r);o.quaternion.setFromUnitVectors(V(0,1,0),vv(axis).normalize());return o};
 P.hand=s=>s; // marker
 // composite gym furniture (static, call each frame)
 P.bench=(k,c,{yaw=0,len=1.2,h=.44,incline=0,back=.7,seat=.38,w=.28}={})=>{c=vv(c);const q=qy(yaw);const g=get('bench'+k,()=>new THREE.Group());
  // pad: if incline, seat part toward +z of bench, back pad rises toward -z
  const put=(name,cc,s,r=[0,0,0],m='pad')=>{const o=get('bench'+k+name,()=>new THREE.Mesh(unitBox,M[m]));o.position.copy(c).add(vv(cc).applyQuaternion(q));o.scale.set(...s);o.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)))};
  if(!incline){put('pad',[0,h-.03,0],[w,.06,len]);put('legA',[0,h/2-.03,len/2-.12],[.06,h-.06,.06],[0,0,0],'frame');put('legB',[0,h/2-.03,-len/2+.12],[.06,h-.06,.06],[0,0,0],'frame');put('footA',[0,.02,len/2-.12],[.42,.04,.06],[0,0,0],'frame');put('footB',[0,.02,-len/2+.12],[.42,.04,.06],[0,0,0],'frame')}
  else{put('pad',[0,h-.03,seat/2],[w,.06,seat]);const a=incline;put('back',[0,h-.03+Math.sin(a)*back/2,-Math.cos(a)*back/2],[w,.06,back],[-a,0,0]);
   put('legA',[0,h/2-.03,seat/2],[.06,h-.06,.06],[0,0,0],'frame');put('legB',[0,h/2-.03,-Math.cos(a)*back*.6],[.06,h-.06,.06],[0,0,0],'frame');put('strut',[0,h/2+Math.sin(a)*back*.25,-Math.cos(a)*back*.45],[.05,Math.max(.05,Math.sin(a)*back*.6),.05],[0,0,0],'frame');
   put('footA',[0,.02,seat/2],[.42,.04,.06],[0,0,0],'frame');put('footB',[0,.02,-Math.cos(a)*back*.6],[.42,.04,.06],[0,0,0],'frame')}
  return g};
 P.mat=(k,c,yaw=0,len=1.8,w=.62)=>{const o=P.box('mat'+k,vv(c).setY(.006),[w,.012,len],'mat',[0,yaw,0]);o.castShadow=false;return o};
 P.pullbar=(k,y,x=.62,z=0,yaw=0)=>{const q=qy(yaw),a=V(-x,y,z).applyQuaternion(q),b=V(x,y,z).applyQuaternion(q);P.cyl(k+'bar',a,b,.016,'chrome');for(const [n,pt] of [['a',a],['b',b]]){P.cyl(k+n,V(pt.x,0,pt.z),V(pt.x,y+.06,pt.z),.03,'frame')}};
 P.dips=(k,y,gap=.27,z=0,len=.55)=>{for(const s of [-1,1]){P.cyl(k+'r'+s,V(s*gap,y,z-len/2),V(s*gap,y,z+len/2),.02,'chrome');P.cyl(k+'p'+s,V(s*gap,0,z+len/2-.04),V(s*gap,y,z+len/2-.04),.025,'frame');P.cyl(k+'q'+s,V(s*gap,0,z-len/2+.04),V(s*gap,y,z-len/2+.04),.025,'frame')}};
 // cable tower at point (x,z) with pulley height y; returns pulley point
 P.tower=(k,x,z,y,yaw=0)=>{const base=V(x,0,z);P.box(k+'col',[x,1.1,z],[.09,2.2,.09],'frame',[0,yaw,0]);P.box(k+'stack',V(.0,.45,-.12).applyQuaternion(qy(yaw)).add(base),[.16,.6,.1],'plate',[0,yaw,0]);P.box(k+'foot',[x,.02,z],[.5,.04,.5],'frame',[0,yaw,0]);
  P.cyl(k+'pul',V(x,y-.03,z),V(x,y+.03,z),.04,'metal');return V(x,y,z)};
 P.cable=(k,from,to)=>P.line(k,from,to);
 P.wall=(k,z,yaw=0,w=2.4,h=2.4)=>{const o=P.box('wall'+k,V(0,h/2,z).applyQuaternion(qy(yaw)),[w,h,.04],'wall',[0,yaw,0]);o.castShadow=false;return o};
 P.step=(k,c,s=[.5,.3,.36],yaw=0)=>P.box('step'+k,vv(c).setY(s[1]/2),s,'pad',[0,yaw,0]);
 P.seat=(k,c,{h=.48,w=.38,d=.4,yaw=0,back=null}={})=>{c=vv(c);const q=qy(yaw);P.box(k+'s',V(0,h-.04,0).applyQuaternion(q).add(c),[w,.08,d],'pad',[0,yaw,0]);P.box(k+'p',V(0,(h-.08)/2,0).applyQuaternion(q).add(c),[.07,h-.08,.07],'frame',[0,yaw,0]);P.box(k+'f',V(0,.02,0).applyQuaternion(q).add(c),[.46,.04,.46],'frame',[0,yaw,0]);
  if(back!==null){const a=back;P.box(k+'b',V(0,h+.3*Math.cos(a),-d/2-.03-.3*Math.sin(a)).applyQuaternion(q).add(c),[w,.6,.07],'pad',[-a,yaw,0])}};

 // ---------- guides ----------
 const GU=new THREE.Group();scene.add(GU);const G={pool:{},used:new Set(),labs:{}};
 const labs=opt.labs,lines=opt.lines;
 function gobj(k,make){if(!G.pool[k]){G.pool[k]=make();GU.add(G.pool[k])}G.used.add(k);G.pool[k].visible=true;return G.pool[k]}
 G.line=(k,a,b)=>{const l=gobj('l'+k,()=>{const x=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),V(0,1,0)]),new THREE.LineDashedMaterial({color:0xFFB25B,dashSize:.035,gapSize:.025,transparent:true,opacity:.9,depthTest:false}));x.renderOrder=10;return x});l.geometry.setFromPoints([vv(a),vv(b)]);l.computeLineDistances()};
 G.plane=(k,c,w,d,hit)=>{const p=gobj('p'+k,()=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xFFB25B,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;g.add(m);
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1,1)),new THREE.LineBasicMaterial({color:0xFFB25B,transparent:true,opacity:.5}));ed.rotation.x=-PI/2;g.add(ed);g.userData={m,ed};return g});
  p.position.copy(vv(c));p.scale.set(w,1,d);p.userData.m.material.opacity=hit?.22:.06;p.userData.ed.material.opacity=hit?1:.35};
 G.label=(k,p,small,big,ok)=>{if(!labs)return;let el=G.labs[k];if(!el){el=document.createElement('div');el.className='lab';labs.appendChild(el);G.labs[k]=el;
   const ln=document.createElementNS('http://www.w3.org/2000/svg','g');ln.innerHTML='<line stroke="#FFB25B" stroke-width="1.3" stroke-dasharray="3 3"/><circle r="3.5" fill="#FFB25B" stroke="#0b0c0b" stroke-width="1.5"/>';lines.appendChild(ln);el._ln=ln}
  G.used.add('lab'+k);el.style.display='';el._ln.style.display='';el.innerHTML=`<small>${small}</small><b>${big}</b>`;
  const q=vv(p).project(cam),r=stage.getBoundingClientRect(),px=(q.x+1)/2*r.width,py=Math.min(r.height-60,Math.max(90,(1-q.y)/2*r.height));
  const left=px<=r.width/2;const w=el.offsetWidth||90;const lx=left?14:r.width-14-w;let ty=py;const col=G.cols[left?0:1];while(col.some(y=>Math.abs(y-ty)<46))ty+=48;col.push(ty);el.style.left=lx+'px';el.style.top=ty+'px';
  const ex=left?lx+w:lx;const [line,dot]=el._ln.children;line.setAttribute('x1',ex);line.setAttribute('y1',ty);line.setAttribute('x2',px);line.setAttribute('y2',(1-q.y)/2*r.height);dot.setAttribute('cx',px);dot.setAttribute('cy',(1-q.y)/2*r.height)};

 // ---------- muscles ----------
 const meshKey=META.meshes.map(m=>m.n);
 const LEGG=new Set(['quads','adductors','hamstrings','glutes','glute med','calves','shin']);
 const ARMG=new Set(['biceps','triceps','forearm','front delt','delts','chest','upper back']);
 function paint(spec){const lev={};for(const m of spec.mus)for(const g of m.list)lev[g]=Math.max(lev[g]||0,m.pct/100);
  for(let v=0;v<nv;v++){const g=meshKey[MID[v]];let a=lev[g]||0;const sd=pos[v*3]>0?'L':'R';
   if(a&&spec.side&&LEGG.has(g))a*=spec.side[sd]??1;if(a&&spec.aside&&ARMG.has(g))a*=spec.aside[sd]??1;ACT[v]=a}
  geo.attributes.act.needsUpdate=true}

 // ---------- apply pose ----------
 function applyPose(J,breath=1){
  setBone('pelvis',J.P,J.W1);setBone('spine',J.W1,J.C1,0,breath);setBone('chest',J.C1,J.N);
  setBone('neck',J.N,J.NK);const hu=V().subVectors(J.Hd,J.NK).normalize();setBone('head',J.NK,J.Hd.clone().addScaledVector(hu,0));
  for(const [s,sg] of SIDES){const tw=-(J['pr'+s]||0)*PI/2*sg;
   setBone('clav'+s,J.N,J['S'+s]);setBone('ua'+s,J['S'+s],J['E'+s]);setBone('fa'+s,J['E'+s],J['W'+s],tw*.85);
   setBone('hand'+s,J['W'+s],J['W'+s].clone().addScaledVector(J['hd'+s],LEN.hd),tw);
   setBone('th'+s,J['H'+s],J['K'+s]);setBone('sh'+s,J['K'+s],J['A'+s]);setBone('ft'+s,J['A'+s],J['T'+s])}}

 // ---------- camera ----------
 let spec=null,T0=performance.now(),fixedT,anim=null,lastUser=-1e9,frame={tg:V(0,.9,0),r:4.2},guidesOn=true,cueEl=opt.cue,onCue=opt.onCue,lastCue=-1;
 ctl.addEventListener('start',()=>lastUser=performance.now());
 const VIEWS={front:[0,.12],side:[PI/2,.12],back:[PI,.12],tq:[.75,.14],tqh:[.85,.3],top:[.75,.7],lside:[-PI/2,.12],tql:[-.75,.14]};
 function fit(){const pts=[];for(let i=0;i<8;i++){const J=solve(sample(spec,i/8*dur(spec)));for(const k of ['Hd','HL','HR','KL','KR','AL','AR','TL','TR','WL','WR','EL','ER','P','N'])pts.push(J[k])}
  for(const e of spec.extent||[])pts.push(vv(e));if(spec.wide){const m=pts.reduce((a,p)=>a.add(p),V()).multiplyScalar(1/pts.length);pts.push(m.clone().add(V(spec.wide,0,0)),m.clone().add(V(-spec.wide,0,0)))}
  const b=new THREE.Box3().setFromPoints(pts);const c=b.getCenter(V()),sz=b.getSize(V());
  const rad=Math.max(sz.y*.6,Math.hypot(sz.x,sz.z)*.5,.55)+.16;const r=Math.max(2.6,rad/Math.tan(cam.fov*PI/360)*1.08)*(spec.zoom||1)*(opt.zoom||1);c.y+=r*(opt.zoom?0:.035);frame={tg:c,r};if(spec.target)frame.tg=vv(spec.target)}
 function view(n,instant){const [az,el]=Array.isArray(n)?n:(VIEWS[n]||VIEWS.tq);const tg=frame.tg,Rr=frame.r;const to=V(tg.x+Rr*Math.sin(az)*Math.cos(el),tg.y+Rr*Math.sin(el),tg.z+Rr*Math.cos(az)*Math.cos(el));
  if(instant){cam.position.copy(to);ctl.target.copy(tg);ctl.update();return}anim={from:cam.position.clone(),to,ft:ctl.target.clone(),tt:tg.clone(),t0:performance.now()}}

 function render(t){const p=sample(spec,t);const J=solve(p);J.k=p.k??(p._from===undefined?(p._k??1):p._from===p._to?(p._from==='a'?0:1):p._from==='a'?p._k:p._to==='a'?1-p._k:1);J.t=t;J.seg=p._seg;J.from=p._from;J.to=p._to;J.cue=p._cue;
  const br=1+.012*Math.sin(t*PI*2/(spec.breathT||4));applyPose(J,br);
  used.clear();if(spec.props)spec.props(J,P,inHand);for(const k in pool)if(!used.has(k))pool[k].visible=false;
  G.used.clear();G.cols=[[],[]];if(guidesOn&&spec.guides)spec.guides(J,G);for(const k in G.pool)if(!G.used.has(k))G.pool[k].visible=false;for(const k in G.labs)if(!G.used.has('lab'+k)){G.labs[k].style.display='none';G.labs[k]._ln.style.display='none'}
  uEff.value=spec.eff?spec.eff(J):(J.k??1);
  const ci=typeof J.cue==='number'?J.cue:0;if(ci!==lastCue){lastCue=ci;const c=spec.cues?.[ci];if(cueEl){cueEl.innerHTML=c||'';cueEl.style.display=c?'':'none'}onCue&&onCue(ci,c)}
  if(cueEl)cueEl.classList.toggle('hit',spec.hit?spec.hit(J):false);
  // keep shadow camera on the figure
  key.position.set(frame.tg.x+2,4,frame.tg.z+3);key.target.position.copy(frame.tg);return J}
 function resize(){const r=stage.getBoundingClientRect();if(!r.width)return;renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(stage);resize();
 let running=true,raf=0;
 function loop(now){raf=requestAnimationFrame(loop);if(!spec||!running)return;
  if(opt.drift!==false&&fixedT===undefined&&!anim&&now-lastUser>3500){const tg=ctl.target;const off=V().subVectors(cam.position,tg);const r=Math.hypot(off.x,off.z);const a=Math.atan2(off.x,off.z);const base=(VIEWS[spec.view]||VIEWS.tq)[0];const want=base-.2+.5*(.5-.5*Math.cos((now-T0)/1000/14*PI*2));const na=a+(want-a)*.01;cam.position.set(tg.x+r*Math.sin(na),cam.position.y,tg.z+r*Math.cos(na))}
  const t=fixedT!==undefined?fixedT:(now-T0)/1000*(spec.speed||1);
  if(anim){const k=Math.min(1,(now-anim.t0)/700),q=1-Math.pow(1-k,3);cam.position.lerpVectors(anim.from,anim.to,q);ctl.target.lerpVectors(anim.ft,anim.tt,q);if(k>=1)anim=null}
  ctl.update();cam.updateMatrixWorld();render(t);renderer.render(scene,cam)}
 raf=requestAnimationFrame(loop);
 const api={THREE,scene,cam,renderer,
  load(s,{v,instant=true}={}){spec=s;T0=performance.now();lastCue=-1;paint(s);fit();view(v||s.view||'tq',instant);return api},
  view,setGuides(on){guidesOn=on},
  // render one still at time t (seconds) for thumbnails / tests
  still(t,v){fixedT=t;if(v)view(v,true);ctl.update();cam.updateMatrixWorld();render(t);renderer.render(scene,cam)},
  free(){fixedT=undefined},pause(){running=false},resume(){running=true},
  destroy(){cancelAnimationFrame(raf);renderer.dispose();renderer.domElement.remove()}};
 return api}

// Rounded box geometry (small, for pads)
class RoundedBox extends THREE.BoxGeometry{}
