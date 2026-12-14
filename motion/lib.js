// Fitloop exercise motion library. Each entry: name, cues, form, mus, keys/tl (or pose), props, guides.
import {V,DIM,LEN,SIDES} from './engine.js';
const {PY,AY,HX}=DIM;const PI=Math.PI;export const d=x=>x*PI/180;
const L0=LEN.th+LEN.sh;

// ---- muscle helpers ----
const GN={quads:'Quadriceps',glutes:'Glutes',hamstrings:'Hamstrings',adductors:'Adductors','glute med':'Glute medius',calves:'Calves',shin:'Shin',abs:'Abs',obliques:'Obliques','lower back':'Lower back',chest:'Chest','front delt':'Front deltoid',delts:'Deltoids',biceps:'Biceps',triceps:'Triceps',forearm:'Forearm',traps:'Traps','upper back':'Lats & upper back',neck:'Neck'};
const GW={quads:'Straightens the knee',glutes:'Extends the hip',hamstrings:'Extend the hip and bend the knee',adductors:'Inner thigh — pulls the legs together',
 'glute med':'Keeps the pelvis level',calves:'Point the foot and steady the ankle',shin:'Lifts the foot and steadies the ankle',abs:'Brace and bend the trunk forward',obliques:'Twist and side-bend; brace the trunk',
 'lower back':'Keeps the spine straight',chest:'Brings the arms forward and across',"front delt":'Lifts the arm forward',delts:'Lift the arm out to the side',biceps:'Bend the elbow',triceps:'Straighten the elbow',
 forearm:'Grip and wrist control',traps:'Lift and squeeze the shoulder blades','upper back':'Pull the arms down and back',neck:'Hold the head steady'};
const ALIAS={core:['abs','obliques','lower back'],quad:['quads'],gmed:['glute med'],lats:['upper back'],back:['upper back'],delt:['delts'],fdelt:['front delt'],grip:['forearm'],calf:['calves']};
// mus('quads 95 | glutes 80 Drives the hip up | core 30s')  — 'p'/'s' suffix forces Primary/Stabilizer
export function mus(str){return str.split('|').map(x=>x.trim()).filter(Boolean).map(it=>{
 const m=it.match(/^([a-z +]+?)(?:\s*=\s*([^0-9]+?))?\s+(\d+)([ps2]?)\s*(.*)$/i);if(!m)throw Error('mus '+it);
 const key=m[1].trim(),list=ALIAS[key]||key.split('+').map(s=>s.trim()),pct=+m[3];
 const role=m[4]==='p'?'Primary':m[4]==='s'?'Stabilizer':m[4]==='2'?'Secondary':pct>=70?'Primary':pct>=40?'Secondary':'Stabilizer';
 const n=m[2]?.trim()||(key==='core'?'Core':GN[list[0]]||key);
 return {n,list,pct,role,why:m[5]||(key==='core'?'Brace the trunk':GW[list[0]]||'')}})}

// ---- pose helpers ----
export const stance=(w=.12,z=0,tout=.2,kd)=>({legL:{a:[w,AY,z],tout,kd},legR:{a:[-w,AY,z],tout,kd:kd&&[-kd[0],kd[1],kd[2]]}});
const armsDown={arm:{sh:[0,.07,0],el:.12,pr:1}};
export const stand=(o={})=>({root:[0,PY,0],hlv:.6,...stance(HX+.03,0,.12),...armsDown,...o});
// tl helper: rep(down, hold, up, rest) for keys a (start) / b (end)
export const rep=(dn,hb,up,ht,cues=[0,1,2,3])=>[[ht/2,'a','a',cues[3]??0],[dn,'a','b',cues[0]],[hb,'b','b',cues[1]],[up,'b','a',cues[2]],[ht/2,'a','a',cues[3]??0]];
// hold-style (stretch): ease in, hold, ease out
export const hold=(inn=1.6,h=4,out=1.2,cues=[0,1,2])=>[[.4,'a','a',cues[0]],[inn,'a','b',cues[0]],[h,'b','b',cues[1]],[out,'b','a',cues[2]]];
const ln=(J,a,b)=>V().subVectors(J[b],J[a]).normalize();

// ------------------------------------------------------------------
export const LIB={};
export const add=(id,spec)=>{LIB[id]=spec;return spec};
export const AY_=AY,PY_=PY,HX_=HX;

// ---------- SQUAT ----------
add('Barbell_Squat',{wide:.95,name:'Barbell Back Squat',tempo:'3 · 1 · 2',
 cues:['Brace, then <b>sit hips back</b>','<b>✓ Depth</b> — hips at knee height','<b>Drive</b> through mid-foot','Stand tall, <b>squeeze glutes</b>'],
 mus:mus('quads 95 Straighten the knees — the main mover|glutes 80 Extend the hips, strongest near the bottom|adductors 55 2 A strong hip extender in deep squats|lower back 50s Keeps the spine neutral under the bar|hamstrings 35 2 Assist the hips|abs+obliques=Core 35s Bracing protects the spine|calves+shin=Calves & shin 30s Ankle stability|traps+upper back=Upper back 30s Holds the bar tight'),
 form:[['Bar over mid-foot','The bar moves in a straight vertical line.'],['Depth','Sit down until your hip crease reaches knee height.'],['Knees over toes','Push the knees out in line with your toes. Heels stay down.'],['Flat back','The torso leans forward naturally, but the back stays flat.']],
 keys:{a:{...stand(),root:[0,PY-.01,.01],pitch:.06,...stance(HX+.06,-.02,.3,[.35,0,1]),arm:{c:[.38,-.02,-.075],edc:[.3,-1,-.5],pr:2}},
       b:{root:[0,.44,-.3],pitch:.82,hp:-.25,hlv:.3}},
 tl:rep(1.6,.35,1.1,.6),
 props(J,P){const c=J.WL.clone().lerp(J.WR,.5).addScaledVector(J.up,.012);P.bar('b',c,V().subVectors(J.WL,J.WR))},
 hit:J=>J.HL.y<=J.KL.y+.03,
 guides(J,G){const hit=J.HL.y<=J.KL.y+.03;G.plane('depth',V(0,Math.max(J.KL.y,.3),-.15),.6,.6,hit);if(J.k>.4)G.label('depth',J.HL,'Depth',hit?'✓ parallel':'hips → knees',hit)}});

add('Pushups',{name:'Push-up',tempo:'2 · 1 · 2',view:'tqh',
 cues:['Lower with <b>control</b>','<b>✓ Chest</b> a fist off the floor','<b>Push</b> the floor away','Lock out — <b>body straight</b>'],
 mus:mus('chest 95 Pushes you up — hardest at the bottom|triceps 80 Straighten the elbows to lock out|front delt 65 Helps the chest move the arm|obliques=Serratus & obliques 45s Keep the shoulder blades flat|abs 40s Stops the hips from sagging|glutes+quads=Glutes & quads 20s Keep the legs locked'),
 form:[['Straight line','Head, hips and heels stay in one line. No sagging hips.'],['Elbows at 45°','Elbows angle back, not flared out to the sides.'],['Depth','Lower until your chest is about a fist from the floor.'],['Hands under shoulders','Wrists sit under or just outside the shoulders.']],
 keys:(()=>{const plank=(phi)=>{const th=PI/2-phi,up=[0,Math.cos(th),Math.sin(th)],A=[0,.1,-.85];const r=L0+.03;return {root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:-.35,leg:{hip:[0,.03,0],knee:0,ank:.25}}};
  const a=plank(d(21)),b=plank(d(8.5));const sz=a.root[2]+Math.sin(a.pitch)*.53;const hand=s=>({w:[s*.24,.06,sz+.02],ed:[s*.5,.3,-1],pr:1.2,hd:[0,-.25,1]});
  a.armL=hand(1);a.armR=hand(-1);b.armL=hand(1);b.armR=hand(-1);return {a,b}})(),
 tl:rep(1.3,.3,1,.6),
 props(J,P){P.mat('m',[0,0,-.1],0,1.9)},
 guides(J,G){const e=V().subVectors(J.N,J.AL).normalize();G.line('body',J.AL.clone().addScaledVector(e,-.05).add(V(0,.05,0)),J.N.clone().addScaledVector(e,.15).add(V(0,.05,0)))}});

add('Dumbbell_Bicep_Curl',{name:'Dumbbell Biceps Curl',tempo:'2 · 1 · 3',
 cues:['Curl up — <b>elbows pinned</b>','<b>✓ Squeeze</b> at the top','Lower <b>slowly</b> · 3 s','<b>Full stretch</b> at the bottom'],
 mus:mus('biceps=Biceps & brachialis 95 Bend the elbow — the main movers|forearm 55 Brachioradialis helps; flexors hold the grip|front delt 15s Keeps the upper arm still|abs+obliques=Core 15s Stops you swinging'),
 form:[['Elbows pinned','Upper arms stay at your sides — only the forearms move.'],['Full range','Start with arms straight and curl until the dumbbell is near your shoulder.'],['No swinging','The torso stays still.'],['Slow lowering','Take about 3 seconds to lower the weight.']],
 keys:{a:stand({arm:{sh:[.04,.07,0],el:.12,pr:0}}),b:{arm:{sh:[.1,.07,0],el:2.35,pr:0}}},
 tl:rep(1,.35,1.6,.45),
 props(J,P){P.db('L','L',J);P.db('R','R',J)}});

add('Barbell_Bench_Press_-_Medium_Grip',{wide:.95,name:'Barbell Bench Press',tempo:'2 · 1 · 1',view:'tqh',
 cues:['Lower to the <b>lower chest</b>','<b>✓ Touch</b> — stay tight','<b>Press</b> up and slightly back','Lock out over the <b>shoulders</b>'],
 mus:mus('chest 95 Main mover — presses the bar up|triceps 70 Lock the elbows out|front delt 60 Helps the chest|upper back 30s Keeps the shoulder blades pinned|forearm 20s Grip'),
 form:[['Shoulder blades back','Squeeze them together and down into the bench.'],['Feet planted','Feet flat on the floor, a slight arch in the back.'],['Bar path','Touch the lower chest, press back up over the shoulders.'],['Elbows ~45–70°','Not flared straight out to the sides.']],
 keys:(()=>{const base={root:[0,.57,.16],pitch:-PI/2,hp:.05,legL:{a:[.25,AY,.5],tout:.35,kd:[.3,.4,1]},legR:{a:[-.25,AY,.5],tout:.35,kd:[-.3,.4,1]}};
  const sz=.16-.53+.0;return {a:{...base,armL:{w:[.27,1.08,sz+.05],ed:[.5,-.3,.2],pr:2},armR:{w:[-.27,1.08,sz+.05],ed:[-.5,-.3,.2],pr:2}},
   b:{...base,armL:{w:[.27,.72,sz+.16],ed:[.7,-.6,.3],pr:2},armR:{w:[-.27,.72,sz+.16],ed:[-.7,-.6,.3],pr:2}}}})(),
 tl:rep(1.4,.3,1,.6),
 props(J,P){P.bench('b',[0,0,-.05],{len:1.25});P.bar('b',J.WL.clone().lerp(J.WR,.5).add(V(0,.03,0)),V().subVectors(J.WL,J.WR))}});

add('Barbell_Deadlift',{wide:.95,name:'Barbell Deadlift',tempo:'1 · 0 · 2',
 cues:['Bar over <b>mid-foot</b>, brace','<b>Push the floor</b> away','<b>✓ Lockout</b> — hips through','Lower: <b>hips back</b> first'],
 mus:mus('glutes 90 Drive the hips forward to stand|hamstrings 70 Extend the hip|lower back 75 Keeps the spine locked straight|quads 60 2 Push the floor away off the ground|adductors 45 2 Assist hip extension|traps+upper back=Lats & traps 50s Keep the bar close|forearm 55s Grip'),
 form:[['Bar close','The bar stays against your legs the whole way.'],['Flat back','Chest up, back flat — never round the lower back.'],['Hips and shoulders rise together','Don’t shoot the hips up first.'],['Finish tall','Stand straight, no leaning back.']],
 keys:{a:{root:[0,.6,-.36],pitch:1.0,hp:-.55,hlv:.2,...stance(.13,-.02,.2,[.3,0,1]),armL:{w:[.24,.32,.06],ed:[.3,0,-1],pr:2},armR:{w:[-.24,.32,.06],ed:[-.3,0,-1],pr:2}},
       b:{root:[0,PY-.01,0],pitch:-.02,hp:0,hlv:.6,...stance(.13,-.02,.2,[.3,0,1]),armL:{w:[.22,.84,.1],ed:[.3,0,-1],pr:2},armR:{w:[-.22,.84,.1],ed:[-.3,0,-1],pr:2}}},
 tl:[[.5,'a','a',0],[1.3,'a','b',1],[.5,'b','b',2],[1.6,'b','a',3],[.3,'a','a',0]],
 props(J,P){P.bar('d',J.WL.clone().lerp(J.WR,.5).add(V(0,-.07,0)),V(1,0,0))}});

add('Wide-Grip_Lat_Pulldown',{name:'Lat Pulldown',tempo:'2 · 1 · 2',
 cues:['Pull the bar to the <b>upper chest</b>','<b>✓ Squeeze</b> the shoulder blades','Control it <b>back up</b>','Full stretch <b>overhead</b>'],
 mus:mus('upper back 95 Pull the elbows down|biceps 55 Bend the elbows|traps=Middle traps & rhomboids 50 2 Squeeze the shoulder blades|delts=Rear deltoid 40 2 Assist the pull|forearm 35s Grip|abs 15s Keep you still'),
 form:[['Chest up','Lean back only slightly — no swinging.'],['Elbows down','Drive the elbows down and back toward your hips.'],['Full range','Let the arms straighten at the top.'],['Bar to chest','Not behind the neck.']],
 keys:{a:{root:[0,.52,0],pitch:-.1,hp:-.15,leg:{hip:[1.5,.15,0],knee:1.5,ank:0},armL:{w:[.4,1.72,.08],ed:[1,0,-.2],pr:2},armR:{w:[-.4,1.72,.08],ed:[-1,0,-.2],pr:2}},
       b:{root:[0,.52,0],pitch:-.24,hp:-.25,leg:{hip:[1.5,.15,0],knee:1.5,ank:0},armL:{w:[.4,1.2,.22],ed:[.6,-1,-.4],pr:2},armR:{w:[-.4,1.2,.22],ed:[-.6,-1,-.4],pr:2},sh:{elev:-.015}}},
 tl:rep(1.2,.35,1.5,.5),
 props(J,P){P.seat('s',[0,0,-.05],{h:.4});const c=J.WL.clone().lerp(J.WR,.5).add(V(0,.05,0));P.bar('p',c,V().subVectors(J.WL,J.WR),'pole');P.cable('c',c,V(0,2.2,c.z));P.box('top',[0,2.25,-.05],[.5,.1,.5],'frame');P.box('col',[0,1.1,-.35],[.1,2.2,.1],'frame');P.box('pad',[0,.66,.25],[.4,.07,.09])}});

// torso landmarks for a root/pitch (yaw 0): N (neck base), point along torso f (0=pelvis,.53=neck) and a (front +, back -)
export function tp(root,pitch,f=.53,a=0){const up=[0,Math.cos(pitch),Math.sin(pitch)],an=[0,-Math.sin(pitch),Math.cos(pitch)];return [root[0],root[1]+up[1]*f+an[1]*a,root[2]+up[2]*f+an[2]*a]}
