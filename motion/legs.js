// Legs: squats, lunges, hinges, glutes, machines, calves, hips.
import {V,DIM,LEN} from './engine.js';
import {add,mus,stance,stand,rep,hold,d,LIB} from './lib.js';
const {PY,AY,HX}=DIM;const PI=Math.PI;
const mid=J=>J.WL.clone().lerp(J.WR,.5),across=J=>V().subVectors(J.WL,J.WR);
const dbs=(J,P)=>{P.db('L','L',J);P.db('R','R',J)};
export const LOAD={
 back:{arm:{c:[.38,-.02,-.075],edc:[.3,-1,-.5],pr:2},props:(J,P)=>P.bar('b',mid(J).addScaledVector(J.up,.012),across(J)),wide:.95},
 smith:{arm:{c:[.38,-.02,-.075],edc:[.3,-1,-.5],pr:2},props:(J,P)=>{const c=mid(J).addScaledVector(J.up,.012);P.bar('b',c,V(1,0,0),'smith');for(const s of [-1,1])P.cyl('rail'+s,V(s*.62,0,c.z),V(s*.62,2.1,c.z),.025,'chrome')},wide:.95},
 front:{arm:{c:[.17,-.02,.12],edc:[.25,.7,1],pr:0},props:(J,P)=>P.bar('b',mid(J).addScaledVector(J.ant,-.035).addScaledVector(J.up,.035),across(J)),wide:.95},
 goblet:{arm:{c:[.055,-.21,.19],edc:[.5,-1,.1],pr:1},props:(J,P)=>P.dbAt('g',mid(J).addScaledVector(J.up,.03).addScaledVector(J.ant,.02),J.up,1.15)},
 sides:{arm:{sh:[0,.08,0],el:.1,pr:1},props:dbs},
 kb2:{arm:{c:[.12,-.14,.17],edc:[.25,-1,.25],pr:1},props:(J,P)=>{for(const s of 'LR')P.kb(s,J['W'+s].clone().addScaledVector(J.ant,.05).addScaledVector(J.up,.12),J.up)}},
 band:{arm:{c:[.19,-.02,.09],edc:[.2,-1,.4],pr:1},props:(J,P)=>{for(const s of 'LR')P.band(s,[J['W'+s],J['W'+s].clone().lerp(J['A'+s],.5).addScaledVector(J.pant,.04),J['A'+s].clone().add(V(0,-.045,.03))])}},
 none:{arm:{sh:[.25,.08,0],el:.15,pr:1},b:{arm:{sh:[1.5,.1,0],el:.05,pr:2}}},
 bar_hang:{armL:{w:[.24,.8,.1],ed:[.3,0,-1],pr:2},armR:{w:[-.24,.8,.1],ed:[-.3,0,-1],pr:2}},
};
const SQ_M='quads 95 Straighten the knees — the main mover|glutes 80 Extend the hips, hardest near the bottom|adductors 55 2 Help extend the hip in deep squats|hamstrings 30 2 Assist the hips|abs+obliques=Core 35s Bracing protects the spine|lower back 40s Keeps the spine neutral|calves+shin=Calves & shin 25s Ankle stability';
const SQ_F=[['Depth','Sit down until your hip crease reaches knee height — or as low as you can with a flat back.'],['Knees over toes','Knees track the same way as your toes. Heels stay down.'],['Brace','Breathe in and tighten your belly before each rep.'],['Stand tall','Finish with hips and knees fully straight.']];
const SQ_C=['Brace, then <b>sit down</b>','<b>✓ Depth</b> — hips to knee height','<b>Drive</b> through mid-foot','Stand tall, <b>squeeze glutes</b>'];
function squat(id,name,o){const Ld=LOAD[o.load];
 const a={...stand(),root:[0,PY-.01,.01],pitch:.05,...stance(o.w||HX+.06,-.02,o.tout??.3,[o.kx??.35,0,1]),...(Ld.arm?{arm:Ld.arm}:{armL:Ld.armL,armR:Ld.armR})};
 const b={root:[0,o.y??.45,o.z??-.25],pitch:o.p??.6,hp:-.25,hlv:.3,...(Ld.b||{})};
 return add(id,{name,tempo:o.tempo||'3 · 1 · 2',wide:Ld.wide,cues:o.cues||SQ_C,mus:mus(o.mus||SQ_M),form:o.form||SQ_F,keys:{a,b},tl:o.tl||rep(1.6,.35,1.1,.6),
  props(J,P){Ld.props&&Ld.props(J,P);o.props&&o.props(J,P)},hit:J=>J.HL.y<=J.KL.y+.04,
  guides(J,G){if(o.noDepth)return;const hit=J.HL.y<=J.KL.y+.04;if(J.k>.4)G.label('depth',J.HL,'Depth',hit?'✓ hips at knees':'lower',hit)}})}
LIB.Barbell_Squat.keys.b.pitch=.78;
squat('Front_Barbell_Squat','Front Squat',{load:'front',p:.32,z:-.2,y:.44,mus:'quads 95 Main mover — the upright torso shifts work to the knees|glutes 70 Extend the hips|adductors 50 2 Help in the bottom|traps+upper back=Upper back 45s Keeps the elbows high and the bar in place|abs+obliques=Core 45s Holds the torso upright|lower back 35s Spine stays straight',
 form:[['Elbows high','Upper arms point forward, the bar rests on your front shoulders.'],['Upright torso','Stay much more upright than in a back squat.'],['Depth','Hips to knee height or lower.'],['Knees out','Knees follow your toes.']]});
squat('Goblet_Squat','Goblet Squat',{load:'goblet',p:.34,z:-.2,y:.42,mus:'quads 90 Main mover|glutes 75 Extend the hips|adductors 50 2 Help in the bottom|abs+obliques=Core 40s Holds the torso upright|front delt+biceps=Arms & shoulders 25s Hold the weight at your chest',
 form:[['Weight at chest','Hold one dumbbell vertically against your chest.'],['Elbows inside knees','At the bottom your elbows sit just inside the knees.'],['Chest up','Stay tall — the weight helps you balance.']]});
squat('Bodyweight_Squat','Bodyweight Squat',{load:'none',p:.5,z:-.24,y:.44,tl:rep(1.5,.3,1.1,.5),mus:'quads 85 Main mover|glutes 70 Extend the hips|adductors 40 2 Help in the bottom|hamstrings 25s Assist|abs+obliques=Core 25s Balance',
 form:[['Arms forward','Reach the arms forward as you sit down — it helps balance.'],['Depth','Go as low as you can with heels down and back flat.'],['Knees follow toes','No caving in.']]});
squat('Dumbbell_Squat','Dumbbell Squat',{load:'sides',p:.42,z:-.22,y:.45,mus:'quads 90 Main mover|glutes 75 Extend the hips|adductors 45 2 Help in the bottom|forearm+traps=Grip & traps 35s Carry the dumbbells|abs+obliques=Core 30s Brace'});
squat('Smith_Machine_Squat','Smith Machine Squat',{load:'smith',p:.45,z:-.2,y:.45,mus:'quads 95 Main mover|glutes 70 Extend the hips|adductors 45 2 Help in the bottom|abs+obliques=Core 20s Less balance needed on the machine',
 form:[['Feet slightly forward','Place your feet a little in front of the bar.'],['Bar on upper back','Unhook with a twist of the wrists, re-rack the same way.'],['Depth','Hips to knee height.']]});
squat('Wide_Stance_Barbell_Squat','Wide-Stance Barbell Squat',{load:'back',w:.3,tout:.6,kx:.9,p:.62,z:-.22,y:.48,mus:'quads 85 Main mover|adductors 75 Wide stance — inner thighs work hard|glutes 80 Extend the hips|hamstrings 30 2 Assist|lower back 40s Spine stays neutral|abs+obliques=Core 35s Brace',
 form:[['Wide feet','Feet wider than shoulders, toes turned out.'],['Knees out','Push the knees out over the toes.'],['Sit between the heels','Torso a little more upright than a normal back squat.']]});
squat('Plie_Dumbbell_Squat','Plié Dumbbell Squat',{load:'goblet',w:.33,tout:.75,kx:1,p:.12,z:-.06,y:.5,mus:'adductors 85 Inner thighs — the wide stance targets them|glutes 80 Extend the hips|quads 75 Straighten the knees|abs+obliques=Core 30s Stay upright',
 form:[['Very wide stance','Feet wide, toes turned well out.'],['Straight down','Hips drop straight down, torso upright.'],['Knees over toes','Knees point the same way as the toes.']]});
LIB.Plie_Dumbbell_Squat.keys.a.arm={c:[.03,-.42,.1],edc:[.4,-1,0],pr:1};LIB.Plie_Dumbbell_Squat.props=(J,P)=>P.dbAt('g',mid(J).add(V(0,-.08,0)),V(0,1,0),1.15);
squat('Front_Squats_With_Two_Kettlebells','Double Kettlebell Front Squat',{load:'kb2',p:.32,z:-.2,y:.44,mus:'quads 90 Main mover|glutes 75 Extend the hips|abs+obliques=Core 50s Holds you upright with the load in front|traps+upper back=Upper back 40s Keeps the chest up|adductors 40 2 Help in the bottom'});
squat('Squats_-_With_Bands','Band Squat',{load:'band',p:.45,z:-.22,y:.45,mus:'quads 85 Main mover — hardest at the top as the band stretches|glutes 75 Extend the hips|adductors 40 2 Help in the bottom|abs+obliques=Core 25s Brace',
 form:[['Stand on the band','Feet on the band, hands hold it at the shoulders.'],['Full lockout','The band pulls hardest at the top — finish tall.'],['Depth','Hips to knee height.']]});
squat('Chair_Squat','Chair Squat (Box Squat)',{load:'none',p:.55,z:-.27,y:.5,noDepth:1,tl:rep(1.6,.6,1.1,.5),cues:['Sit back <b>slowly</b>','<b>✓ Touch</b> the chair — don’t flop','<b>Stand</b> through your heels','Stand tall'],
 mus:'quads 80 Main mover|glutes 75 Extend the hips|hamstrings 25s Assist|abs+obliques=Core 20s Balance',form:[['Touch and go','Lightly touch the seat, then stand. Don’t relax onto it.'],['Sit back','Reach your hips back toward the chair.'],['Knees follow toes','No caving in.']],
 props:(J,P)=>P.seat('c',[0,0,-.42],{h:.44,back:.1})});
squat('Freehand_Jump_Squat','Jump Squat',{load:'none',p:.5,z:-.22,y:.5,noDepth:1,cues:['Quick <b>dip</b>','<b>Explode</b> up','<b>✓ Land soft</b> — knees bend'],
 tl:[[.5,'a','b',0],[.12,'b','b',0],[.28,'b','c',1,x=>x],[.32,'c','a',2,x=>x*(2-x)],[.5,'a','a',2]],mus:'quads 95 Explode out of the bottom|glutes 85 Drive the hips up|calves 70 Final push off the toes|hamstrings 35 2 Assist|abs+obliques=Core 25s Stay stiff in the air',
 form:[['Land softly','Land on the balls of your feet and sink straight into the next squat.'],['Arms drive','Swing the arms up as you jump.'],['Knees out','Knees track over toes on landing.']]});
{const s=LIB.Freehand_Jump_Squat;s.keys.c={root:[0,PY+.14,.02],pitch:0,hp:0,hlv:.6,legL:{a:[HX+.06,AY+.16,-.04],pf:.9,tout:.3},legR:{a:[-HX-.06,AY+.16,-.04],pf:.9,tout:.3},arm:{sh:[2.8,.25,0],el:.1,pr:1}};s.keys.a.arm={sh:[-.3,.12,0],el:.1,pr:1};s.keys.b.arm={sh:[-.5,.12,0],el:.1,pr:1}}

// ---------- leg press & hack squat ----------
add('Leg_Press',{name:'Leg Press',tempo:'3 · 1 · 2',view:[1.2,.18],cues:['Lower the sled <b>slowly</b>','<b>✓ Knees</b> near the chest — back stays flat','<b>Press</b> through the whole foot','Stop just <b>short of lockout</b>'],
 mus:mus('quads 95 Straighten the knees|glutes 70 Extend the hips at the bottom|adductors 45 2 Assist in the deep part|hamstrings 25s Assist|calves 20s Keep the feet planted'),
 form:[['Lower back on the pad','Only go as deep as you can without your lower back lifting off.'],['Soft knees at the top','Don’t snap the knees straight.'],['Feet hip-width','Mid-platform, knees follow the toes.']],
 keys:(()=>{const leg=(z,y)=>({legL:{a:[.15,y,z],toe:[0,.72,-.69],kd:[.4,.3,.3]},legR:{a:[-.15,y,z],toe:[0,.72,-.69],kd:[-.4,.3,.3]}});
  const base={root:[0,.5,0],pitch:-.95,hp:.45,arm:{sh:[.25,.5,0],el:.8,pr:1}};return {a:{...base,...leg(.66,.88)},b:{...base,...leg(.36,.6)}}})(),
 tl:rep(1.8,.3,1.2,.5),extent:[[0,1.2,1],[0,.3,-.6]],
 props(J,P){const u=V(0,.6,.8),c=J.AL.clone().lerp(J.AR,.5);P.box('plate',c.clone().addScaledVector(u,.06).add(V(0,.04,-.03)),[.7,.04,.6],'frame',[.93,0,0]);
  for(const s of [-1,1])P.cyl('rail'+s,V(s*.3,.12,.3),V(s*.3,.8,1.2),.03,'frame');P.box('seat',J.P.clone().addScaledVector(J.pant,-.13).add(V(0,-.02,0)),[.46,.07,.4],'pad',[-.95+.6,0,0]);
  P.box('back',J.P.clone().addScaledVector(J.pup,.32).addScaledVector(J.pant,-.14),[.46,.66,.07],'pad',[-.95,0,0]);P.box('base',[0,.1,.2],[.5,.2,1.1],'frame')}});
add('Hack_Squat',{name:'Hack Squat (Machine)',tempo:'3 · 1 · 2',view:'side',cues:SQ_C,mus:mus('quads 95 Main mover — the fixed back pad keeps the work on the knees|glutes 65 Extend the hips|adductors 45 2 Help in the bottom|calves 20s Ankle stability'),
 form:[['Back flat on the pad','Shoulders under the pads, whole back against the backrest.'],['Depth','Lower until the thighs are at least parallel to the platform.'],['Knees follow toes','Feet shoulder-width, knees out.']],
 keys:{a:{root:[0,PY-.03,-.08],pitch:-.33,hp:.25,...stance(.15,.15,.25,[.4,0,1]),arm:{sh:[.1,.6,0],el:1.9,pr:1}},b:{root:[0,.42,-.42],pitch:-.33,hp:.25}},tl:rep(1.6,.35,1.1,.6),
 props(J,P){const u=J.up,b=J.P.clone().lerp(J.N,.5).addScaledVector(J.ant,-.17);P.box('back',b,[.45,.9,.06],'pad',[-.33,0,0]);for(const [s,sg] of [['L',1],['R',-1]]){P.box('sp'+s,J['S'+s].clone().addScaledVector(u,.06).addScaledVector(J.ant,-.02),[.1,.06,.18],'pad',[-.33,0,0]);P.cyl('r'+s,V(sg*.4,0,-.25),V(sg*.4,2,-.95),.03,'frame')}P.box('pl',[0,.02,.15],[.7,.04,.6],'frame')}});

// ---------- lunges ----------
const LU_M='quads 90 Front leg — straightens the knee|glutes 80 Front leg — drives the hip up|adductors 40 2 Help extend the hip|hamstrings 30 2 Assist|glute med 50s Keeps the pelvis level|calves+shin=Calves & shin 30s Balance|abs+obliques=Core 25s Upright torso';
const split=(front='L',k=1,zf=.36)=>{const sgf=front==='L'?1:-1,x=HX+.035;const fr={a:[sgf*x,AY,zf],kd:[sgf*.08,0,1],tout:.06};const pit=.55+.45*k;
 const rear={a:[-sgf*x,.03+Math.sin(pit)*.12,-.36-Math.cos(pit)*.12],toe:[0,-Math.sin(pit),Math.cos(pit)],kd:[0,-.2,1]};return {['leg'+front]:fr,['leg'+(front==='L'?'R':'L')]:rear}};
const lungeKey=(front,k,o={})=>({root:[(front==='L'?1:-1)*.008*k,PY-.05+(.5-(PY-.05))*k,o.z??-.07],pitch:.03+.1*k,hlv:.6,...split(front,k,o.zf)});
add('Split_Squat_with_Dumbbells',{name:'Split Squat (Static Lunge)',tempo:'3 · 1 · 2',side:{L:1,R:.5},cues:['Lower <b>straight down</b>','<b>✓ Back knee</b> just above the floor','<b>Push</b> through the front heel','Stand tall, <b>hips level</b>'],
 mus:mus(LU_M+'|forearm+traps=Grip & traps 20s Carry the dumbbells'),form:[['Hip-width feet','Each foot in its own lane, like train tracks — not a tightrope.'],['Straight down','The back knee drops under the hip. Torso tall.'],['Front knee over toes','The front knee follows the toes — no caving in.'],['Neutral grip','Dumbbells at your sides, palms facing in.']],
 keys:{a:{...lungeKey('L',0),...LOAD.sides},b:lungeKey('L',1)},tl:rep(2.2,.4,1.6,.6),props:dbs,
 hit:J=>J.KR.y<.15,guides(J,G){const hit=J.KR.y<.15;if(J.k>.55)G.label('knee',J.KR,'Back knee',hit?'✓ near floor':'lower',hit);G.line('tL',V(HX+.035,.004,-.6),V(HX+.035,.004,.6));G.line('tR',V(-HX-.035,.004,-.6),V(-HX-.035,.004,.6))}});
// stepping lunges: stand → step (front foot lands) → bottom → back
const standFeet={...stance(HX+.035,0,.06)};
function stepLunge(id,name,o){const fw=o.back?-1:1;const zL=fw>0?.36:-.36;
 const keyS=(front)=>{const k=lungeKey(front,.1,{zf:.36,z:-.07});return k};
 const shift=(k,dz)=>{const c=JSON.parse(JSON.stringify(k));c.root[2]+=dz;for(const s of ['legL','legR'])if(c[s]){c[s].a[2]+=dz;}return c};
 // forward lunge: front foot moves +0.43; reverse: back foot moves -0.43
 const st={...stand(),root:[0,PY-.01,0],...standFeet,hlv:.6,...(o.arms||LOAD.sides)};
 const mk=f=>{const dz=o.back?-.36:.36;return {s:shift(lungeKey(f,.1),dz),b:shift(lungeKey(f,1),dz)}};
 const L=mk('L'),R=mk('R');const keys={a:st,sL:L.s,bL:L.b,sR:R.s,bR:R.b};
 for(const k of ['sL','sR']){const f=k[1];keys[k].leg=undefined;}
 const arc=x=>x;const tl=[[.35,'a','a',0],[.6,'a','sL',0],[1.3,'sL','bL',1],[.35,'bL','bL',1],[1.1,'bL','a',2],[.35,'a','a',0],[.6,'a','sR',0],[1.3,'sR','bR',1],[.35,'bR','bR',1],[1.1,'bR','a',2]];
 return add(id,{name,tempo:o.tempo||'2 · 1 · 1',cues:o.cues||[o.back?'Step <b>back</b>, lower straight down':'Step <b>forward</b>, lower straight down','<b>✓ Back knee</b> just above the floor','<b>Push back</b> to standing'],
  mus:mus(o.mus||LU_M),form:o.form||[['Long enough step','Both knees bend to about 90° at the bottom.'],['Torso tall','Shoulders stay over the hips.'],['Front knee over toes','No caving in.']],keys,tl,props:'props' in o?o.props:dbs,
  stepLift:.1})}
stepLunge('Dumbbell_Lunges','Dumbbell Lunge',{});
stepLunge('Bodyweight_Walking_Lunge','Bodyweight Lunge',{arms:{arm:{sh:[0,.08,0],el:.2,pr:1},armL:undefined},props:null,mus:LU_M.replace('|calves','|calves')});
LIB.Bodyweight_Walking_Lunge.keys.a.arm={pc:[.2,.05,.06],edc:[.6,-.2,-.6],pr:1};
stepLunge('Dumbbell_Rear_Lunge','Reverse Dumbbell Lunge',{back:1,form:[['Step back','Step far enough back that both knees reach about 90°.'],['Front heel down','Weight stays on the front heel.'],['Torso tall','Easier on the knees than a forward lunge.']]});
stepLunge('Barbell_Lunge','Barbell Lunge',{arms:LOAD.back,props:LOAD.back.props,mus:LU_M+'|lower back 30s Keeps the spine straight under the bar'});LIB.Barbell_Lunge.wide=.95;

add('Dumbbell_Step_Ups',{name:'Dumbbell Step-Up',tempo:'2 · 0 · 2',side:{L:1,R:.45},cues:['Whole foot <b>on the box</b>','<b>Drive</b> through the top heel','<b>✓ Stand tall</b> on top','Step down <b>slowly</b>'],
 mus:mus('quads 90 Top leg — straightens the knee|glutes 85 Top leg — drives you up|hamstrings 30 2 Assist|glute med 50s Keeps the pelvis level|calves 25s Balance|forearm+traps=Grip & traps 20s Carry the dumbbells'),
 form:[['Top leg does the work','Don’t push off the back foot.'],['Box height','Knee at about 90° when the foot is on the box.'],['Control the way down','Lower slowly, toe of the back foot first.']],
 keys:{a:{...stand(),root:[0,PY-.02,-.08],pitch:.25,hp:-.15,legL:{a:[HX+.03,.4+AY,.3],kd:[.05,0,1]},legR:{a:[-HX-.03,AY,-.12],kd:[0,0,1]},...LOAD.sides},
  b:{root:[0,PY+.39,.28],pitch:.04,hp:0,legL:{a:[HX+.03,.4+AY,.3],kd:[.05,0,1]},legR:{a:[-HX-.03,.4+AY+.04,.26],kd:[0,0,1],pf:.4}}},
 tl:rep(1.4,.4,1.6,.5,[1,2,3,0]),props(J,P){P.step('b',[0,0,.34],[.55,.4,.42]);dbs(J,P)}});

// ---------- hinges ----------
const HI_M='hamstrings 85 Lengthen on the way down, pull the hips through on the way up|glutes 85 Extend the hips|lower back 65s Holds the spine straight|adductors 40 2 Assist hip extension|forearm 40s Grip|traps+upper back=Upper back 35s Keep the weight close';
const HI_F=[['Hips back','Push the hips back like closing a car door with your butt.'],['Flat back','Back stays flat from head to hips.'],['Weight close','The weight slides along your legs.'],['Soft knees','Knees bend slightly and stay there.']];
const HI_C=['<b>Hips back</b>, weight slides down','<b>✓ Stretch</b> in the hamstrings','<b>Drive hips</b> forward','Stand tall — <b>don’t lean back</b>'];
function hinge(id,name,o){const w=o.w??.12;
 const ar=(y,z,s)=>({w:[s*(o.gw??.22),y,z],ed:[s*.3,0,-1],pr:o.pr??2});
 const a={...stand(),root:[0,PY-.01,0],pitch:-.02,...stance(w,0,o.tout??.12,[.2*Math.sign(w||1),0,1]),armL:ar(.82,.12,1),armR:ar(.82,.12,-1)};
 const b={root:[0,o.y??.84,o.z??-.24],pitch:o.p??1.2,hp:-.55,hlv:.15,armL:ar(o.hy??.42,o.hz??.13,1),armR:ar(o.hy??.42,o.hz??.13,-1)};
 if(o.mod)o.mod(a,b);
 return add(id,{name,tempo:'3 · 1 · 2',wide:o.load==='bar'?.95:0,cues:o.cues||HI_C,mus:mus(o.mus||HI_M),form:o.form||HI_F,keys:{a,b},tl:o.tl||rep(1.9,.35,1.3,.6),
  props(J,P){if(o.load==='bar')P.bar('b',mid(J).add(V(0,-.07,.01)),across(J));if(o.load==='db')dbs(J,P);o.props&&o.props(J,P)},
  guides(J,G){if(J.k>.5)G.line('back',J.P.clone().addScaledVector(J.pant,-.12),J.N.clone().addScaledVector(J.ant,-.12).addScaledVector(J.up,.12))}})}
hinge('Romanian_Deadlift','Romanian Deadlift',{load:'bar'});
hinge('Stiff-Legged_Dumbbell_Deadlift','Stiff-Legged Dumbbell Deadlift',{load:'db',gw:.17,pr:2,y:.86,p:1.3,hy:.34});
hinge('Stiff-Legged_Barbell_Deadlift','Stiff-Legged Barbell Deadlift',{load:'bar',y:.88,z:-.2,p:1.35,hy:.3,mod:(a,b)=>{b.legL={a:[.12,AY,0],kd:[.05,0,1],tout:.12};b.legR={a:[-.12,AY,0],kd:[-.05,0,1],tout:.12}},
 form:[['Legs nearly straight','Knees stay only slightly bent.'],['Flat back','Stop when your back would start to round.'],['Bar close','Slide it down your legs.']]});
hinge('Wide_Stance_Stiff_Legs','Wide-Stance Stiff-Legged Deadlift',{load:'bar',w:.27,tout:.5,gw:.2,y:.84,p:1.25,hy:.36,mus:'hamstrings 85 Main mover|adductors 65 2 Wide stance adds inner-thigh work|glutes 80 Extend the hips|lower back 60s Holds the spine straight|forearm 40s Grip'});
hinge('Sumo_Deadlift','Sumo Deadlift',{load:'bar',w:.32,tout:.65,gw:.16,y:.62,z:-.2,p:.75,hy:.3,hz:.06,tl:[[.5,'b','b',0],[1.3,'b','a',1],[.5,'a','a',2],[1.6,'a','b',3],[.3,'b','b',0]],
 cues:['Wide stance, <b>grip inside the knees</b>','<b>Push the floor</b> apart','<b>✓ Lockout</b> — hips through','Lower with <b>control</b>'],
 mus:'glutes 90 Drive the hips through|quads 75 Push the floor away|adductors 75 The wide stance works the inner thighs|hamstrings 60 2 Extend the hip|lower back 55s Keeps the spine straight|forearm 55s Grip|traps+upper back=Upper back 40s Keep the bar close',
 form:[['Wide stance','Feet wide, toes out, shins vertical.'],['Hands inside knees','Grip shoulder-width, arms hang straight.'],['Chest up','A more upright back than a normal deadlift.']]});
{const s=LIB.Sumo_Deadlift;for(const k of ['a','b'])for(const sd of ['legL','legR'])s.keys[k][sd]={...s.keys[k][sd],kd:[(sd==='legL'?1:-1)*1,0,.6]}}
hinge('Trap_Bar_Deadlift','Trap Bar Deadlift',{gw:.26,pr:1,y:.62,z:-.2,p:.6,hy:.32,hz:0,mod:(a,b)=>{for(const k of [a,b]){k.armL.w[2]=0;k.armR.w[2]=0}},
 tl:[[.5,'b','b',0],[1.3,'b','a',1],[.5,'a','a',2],[1.6,'a','b',3],[.3,'b','b',0]],cues:['Stand in the middle, <b>brace</b>','<b>Push the floor</b> away','<b>✓ Stand tall</b>','Lower with <b>control</b>'],
 mus:'quads 80 Push the floor away|glutes 85 Extend the hips|hamstrings 60 2 Assist|lower back 50s Spine stays straight|forearm 55s Grip|traps 45s Carry the load',form:[['Handles at your sides','Neutral grip, arms straight.'],['Chest up','More upright than a straight-bar deadlift.'],['Push, don’t pull','Think of pushing the floor away.']],
 props(J,P){const c=mid(J).add(V(0,-.07,0));for(const s of [-1,1])P.box('s'+s,c.clone().add(V(s*.28,0,0)),[.04,.04,.6],'chrome');P.box('f',c.clone().add(V(0,0,.3)),[.6,.04,.04],'chrome');P.box('k',c.clone().add(V(0,0,-.3)),[.6,.04,.04],'chrome');
  for(const s of [-1,1])P.disc('p'+s,c.clone().add(V(s*.5,0,0)),.225,.06,[1,0,0]);P.cyl('sl',c.clone().add(V(-.55,0,0)),c.clone().add(V(.55,0,0)),.02,'chrome')}});
hinge('Stiff_Leg_Barbell_Good_Morning','Good Morning',{y:.86,p:1.25,mod:(a,b)=>{const ba={c:[.38,-.02,-.075],edc:[.3,-1,-.5],pr:2};for(const k of [a,b]){delete k.armL;delete k.armR;}a.arm=ba},
 props:LOAD.back.props,mus:'hamstrings 85 Lengthen and pull the hips through|glutes 75 Extend the hips|lower back 75 Holds the spine straight under the bar|abs+obliques=Core 30s Brace',
 form:[['Bar on the upper back','Like a back squat.'],['Hips back','Bow forward until your torso is almost parallel, back flat.'],['Light weight','This is a stretch-and-control exercise.']]});LIB.Stiff_Leg_Barbell_Good_Morning.wide=.95;
hinge('Kettlebell_One-Legged_Deadlift','Single-Leg Deadlift',{y:.82,z:-.1,p:1.35,mod:(a,b)=>{a.legR={hip:[.02,.02,0],knee:.08,ank:0};b.legR={hip:[.1,.02,0],knee:.08,ank:.8};a.legL={a:[.06,AY,0],kd:[.05,0,1],tout:.05};b.legL={a:[.06,AY,0],kd:[.05,0,1],tout:.05};
  a.armR={sh:[.05,.04,0],el:.05,pr:1};b.armR={sh:[1.35,.03,0],el:.05,pr:1};a.armL={sh:[.1,.4,0],el:.2,pr:1};b.armL={sh:[1.2,.5,0],el:.2,pr:1};b.root=[0,.84,-.08];b.roll=0},
 side:{L:1,R:.3},cues:['Balance on <b>one leg</b>','Hinge — <b>back leg rises</b>','<b>✓ Body a T</b>, hips square','<b>Drive</b> the hip through'],
 mus:'hamstrings 85 Standing leg — main mover|glutes 85 Standing leg — extends the hip|glute med 70s Keeps the pelvis level on one leg|lower back 50s Straight spine|calves+shin=Foot & ankle 40s Balance|forearm 30s Grip',
 form:[['Hips square','Don’t let the lifted hip open to the side.'],['Leg and back move together','The back leg rises as the chest lowers.'],['Soft standing knee','Slight bend, keep it.']],
 props(J,P){P.kb('k',J.WR.clone().add(V(0,-.02,0)),V(0,1,0))}});
{const s=LIB['Kettlebell_One-Legged_Deadlift'];s.tl=[[.6,'a','a',0],[2,'a','b',1],[.5,'b','b',2],[1.6,'b','a',3]];}
hinge('One-Arm_Kettlebell_Swings','Kettlebell Swing',{y:.82,z:-.22,p:.95,w:.17,tout:.3,mod:(a,b)=>{a.armL=a.armR=undefined;b.armL=b.armR=undefined;a.arm={sh:[1.45,.05,0],el:.02,pr:1.2};b.arm={sh:[-.4,.05,0],el:.02,pr:1.2};a.root=[0,PY-.01,.01];a.pitch=-.05},
 tl:[[.55,'b','a',1,x=>x*x*(3-2*x)],[.25,'a','a',1],[.6,'a','b',0,x=>x*x*(3-2*x)],[.1,'b','b',0]],cues:['<b>Hike</b> it back between the legs','<b>Snap</b> the hips — float to chest height'],
 mus:'glutes 95 Snap the hips forward — the swing comes from here|hamstrings 85 Load on the backswing|lower back 55s Straight spine|abs+obliques=Core 45s Brace at the top|front delt+forearm=Shoulders & grip 35s Guide the bell, don’t lift it',
 form:[['Hinge, don’t squat','Hips go back, shins stay fairly vertical.'],['Hips power it','Arms are just ropes — the hip snap floats the bell.'],['Stand tall at the top','Glutes tight, ribs down, don’t lean back.']],
 props(J,P){const c=J.WL.clone().lerp(J.WR,.5);const dir=V().subVectors(c,J.SL.clone().lerp(J.SR,.5)).normalize();P.kb('k',c.addScaledVector(dir,.03),dir.clone().negate())},
 guides:null});
{const s=LIB['One-Arm_Kettlebell_Swings'];s.name='Kettlebell Swing';s.keys.a.arm={sh:[1.5,.04,0],el:.02,pr:1.3};s.keys.b.arm={sh:[.15,.04,0],el:.02,pr:1.3};s.keys.a.armL=s.keys.a.armR=s.keys.b.armL=s.keys.b.armR=undefined;}
hinge('Pull_Through','Cable Pull-Through',{y:.82,z:-.22,p:1.05,w:.2,tout:.35,mod:(a,b)=>{a.armL=a.armR=b.armL=b.armR=undefined;a.arm={sh:[.05,.05,0],el:.05,pr:1};b.arm={sh:[.35,.05,0],el:.05,pr:1}},
 mus:'glutes 90 Pull the hips through|hamstrings 75 Lengthen and contract|lower back 45s Straight spine|forearm 25s Grip',form:[['Face away from the cable','Rope between the legs, step forward to load it.'],['Hips back','A hinge, not a squat.'],['Squeeze at the top','Stand tall, glutes tight.']],
 props(J,P){const c=J.WL.clone().lerp(J.WR,.5);const pul=P.tower('t',0,-.95,.12);P.cable('c',pul,c);P.line('r1',c,J.WL);P.line('r2',c,J.WR)}});
add('Hyperextensions_Back_Extensions',{name:'Back Extension (45°)',tempo:'2 · 1 · 2',view:'side',cues:['Lower <b>slowly</b> from the hips','<b>✓ Stretch</b>, back flat','<b>Rise</b> to a straight line','<b>Don’t</b> over-arch'],
 mus:mus('lower back 85 Extends the spine|glutes 75 Extend the hips|hamstrings 65 Extend the hips|traps+upper back=Upper back 20s Hold the arms'),
 form:[['Pad at the hip crease','The top of the pad sits just below your hips so you can bend freely.'],['Straight line at the top','Stop when your body is straight — no arching back.'],['Slow','No swinging.']],
 keys:(()=>{const th=PI/4;const base=(f)=>({root:[0,.98,0],pitch:th+f,hp:-.3,leg:{hip:[f,.04,0],knee:0,ank:.3},arm:{sh:[0,0,0],el:2.6,pr:1,c:undefined},armL:{c:[.12,.06,.15],edc:[.6,-1,.2],pr:1},armR:{c:[.12,.06,.15],edc:[.6,-1,.2],pr:1}});return {a:base(0),b:base(1.15)}})(),
 tl:rep(1.6,.35,1.3,.5),
 props(J,P){const hp=J.HL.clone().lerp(J.HR,.5);const dn=V(0,-Math.sin(PI/4),-Math.cos(PI/4));P.box('pad',hp.clone().add(V(0,-.13,.03)).addScaledVector(dn,.18),[.42,.08,.4],'pad',[PI/4,0,0]);
  const an=J.AL.clone().lerp(J.AR,.5);P.box('heel',an.clone().add(V(0,.03,-.08)),[.38,.06,.06],'pad');P.box('foot',an.clone().add(V(0,-.08,.06)),[.4,.03,.3],'frame',[PI/4,0,0]);
  P.cyl('f1',V(0,0,-.9),hp.clone().add(V(0,-.25,-.1)),.04,'frame');P.box('b',[0,.03,-.55],[.6,.06,.9],'frame')}});

// ---------- glutes ----------
const GL_M='glutes 95 Extend the hips — the main mover|hamstrings 45 2 Assist hip extension|quads 30 2 Hold the knee angle|adductors 30s Keep the knees in line|abs 25s Keep the ribs down';
const bridgeKey=(up,o={})=>{const al=up?(o.al??.45):(o.al0??-.05);const pitch=-PI/2-al;const N=o.N||[0,.1,-.48];const pu=[0,Math.cos(pitch),Math.sin(pitch)];
 return {root:[N[0]-pu[0]*.53,N[1]-pu[1]*.53,N[2]-pu[2]*.53],pitch,hp:o.hp??.45,...(o.legs||{legL:{a:[.15,AY,.38],kd:[.15,1,.3]},legR:{a:[-.15,AY,.38],kd:[-.15,1,.3]}})}};
add('Butt_Lift_Bridge',{name:'Glute Bridge',tempo:'1 · 2 · 2',view:[1.15,.2],cues:['Heels down, <b>ribs down</b>','<b>Push</b> through the heels','<b>✓ Squeeze</b> — knees to shoulders in a line','Lower <b>slowly</b>'],
 mus:mus(GL_M),form:[['Heels close','Heels about a foot from your hips.'],['Squeeze, don’t arch','Lift by squeezing the glutes, not by arching the lower back.'],['Hold the top','Pause for 1–2 seconds.']],
 keys:{a:{...bridgeKey(0),arm:{sh:[.1,.25,0],el:0,pr:2}},b:bridgeKey(1)},tl:[[.5,'a','a',3],[1,'a','b',1],[1.4,'b','b',2],[1.6,'b','a',3]],props:(J,P)=>P.mat('m',[0,0,0]),
 hit:J=>J.k>.9,guides(J,G){if(J.k>.7)G.line('l',J.KL.clone().add(V(.05,.03,0)),J.SL.clone().add(V(.05,0,0)))}});
add('Single_Leg_Glute_Bridge',{...LIB.Butt_Lift_Bridge,name:'Single-Leg Glute Bridge',side:{L:1,R:.4},keys:{a:{...bridgeKey(0,{legs:{legL:{a:[.12,AY,.38],kd:[.1,1,.3]},legR:{hip:[1.05,.02,0],knee:.1,ank:.3}}}),arm:{sh:[.1,.25,0],el:0,pr:2}},b:bridgeKey(1,{al:.4,legs:{legL:{a:[.12,AY,.38],kd:[.1,1,.3]},legR:{hip:[.5,.02,0],knee:.05,ank:.3}}})},
 mus:mus('glutes 95 Working leg — the main mover|hamstrings 50 2 Assist|glute med 55s Keeps the hips level|abs+obliques=Core 35s Stop the pelvis from tipping'),form:[['Hips level','Don’t let the free side drop.'],['Free leg up','Hold it straight or bent — keep it still.'],['Push through the heel','Of the foot on the floor.']]});
add('Barbell_Hip_Thrust',{name:'Barbell Hip Thrust',tempo:'1 · 2 · 2',view:[1.2,.2],cues:['Upper back on the bench, <b>chin tucked</b>','<b>Drive</b> through the heels','<b>✓ Lockout</b> — shins vertical','Lower with <b>control</b>'],
 mus:mus('glutes 95 Main mover — hardest at lockout|hamstrings 40 2 Assist|quads 45 2 Hold the knee angle|adductors 35s Keep the knees in line|abs 30s Keep the ribs down'),
 form:[['Bench under the shoulder blades','Bench edge just below them.'],['Shins vertical at the top','Move your feet until they are.'],['Look forward','Chin tucked, ribs down — move from the hips, not the lower back.']],
 keys:{a:{...bridgeKey(0,{N:[0,.47,-.45],al0:-.95,hp:.9,legs:{legL:{a:[.17,AY,.42],kd:[.2,1,.3],tout:.2},legR:{a:[-.17,AY,.42],kd:[-.2,1,.3],tout:.2}}}),arm:{pc:[.27,-.02,.17],edc:[.5,.3,1],pr:2}},b:bridgeKey(1,{N:[0,.47,-.45],al:.02,hp:.9,legs:{legL:{a:[.17,AY,.42],kd:[.2,1,.3],tout:.2},legR:{a:[-.17,AY,.42],kd:[-.2,1,.3],tout:.2}}})},
 tl:[[.5,'a','a',3],[1,'a','b',1],[1.2,'b','b',2],[1.6,'b','a',3]],wide:.95,
 props(J,P){P.bench('b',[0,0,-.65],{yaw:PI/2,len:1.2});P.bar('b',J.P.clone().addScaledVector(J.pant,.16),V(1,0,0))},hit:J=>J.k>.9});
add('Glute_Kickback',{name:'Quadruped Glute Kickback',tempo:'1 · 2 · 2',view:'side',side:{L:.35,R:1},cues:['Brace, <b>back flat</b>','<b>Kick</b> the heel to the ceiling','<b>✓ Squeeze</b> — no arching','Lower <b>slowly</b>'],
 mus:mus('glutes 90 Working leg — extends the hip|hamstrings 50 2 Assist|abs+obliques=Core 40s Keep the back from arching|glute med 30s Keep the hips square|front delt+triceps=Shoulders 20s Support you'),
 form:[['Back flat','Imagine a glass of water on your lower back.'],['Knee bent 90°','Push the foot up toward the ceiling.'],['Stop at hip height','Going higher just arches the back.']],
 keys:(()=>{const q=(k)=>({root:[0,.56,-.1],pitch:PI/2-.12,hp:-.3,armL:{w:[.18,.03,.42],ed:[0,0,-1],pr:1.4,hd:[0,-.6,1]},armR:{w:[-.18,.03,.42],ed:[0,0,-1],pr:1.4,hd:[0,-.6,1]},legL:{hip:[1.5,.04,0],knee:1.5,ank:1.1},legR:{hip:[1.5-1.65*k,.04,0],knee:1.5,ank:.3}});return {a:q(0),b:q(1)}})(),
 tl:rep(1,.6,1.5,.5,[1,2,3,0]),props:(J,P)=>P.mat('m',[0,0,0])});
add('Flutter_Kicks',{name:'Flutter Kicks',tempo:'steady',view:[1.2,.22],cues:['Lower back <b>pressed down</b>','<b>Small, fast</b> kicks'],dur:2,
 mus:mus('abs 70 Keep the pelvis still and the lower back down|quads=Hip flexors & quads 65 Lift the legs|glutes 40 2 Kick down|obliques 35s Brace'),form:[['Back flat','Press the lower back into the floor the whole time.'],['Legs low','The lower the legs, the harder — raise them if the back lifts.'],['Small range','Short kicks, toes pointed.']],
 pose:t=>{const k=Math.sin(t*PI*2);return {root:[0,.11,.02],pitch:-PI/2,hp:.35,arm:{sh:[.05,.2,0],el:0,pr:2},legL:{hip:[.3+.14*k,.04,0],knee:.03,ank:.7},legR:{hip:[.3-.14*k,.04,0],knee:.03,ank:.7},_k:.8,_cue:t%2<1?0:1}},
 props:(J,P)=>P.mat('m',[0,0,0])});
add('Hip_Extension_with_Bands',{name:'Standing Band Kickback',tempo:'1 · 1 · 2',view:'side',side:{L:.4,R:1},cues:['Stand tall, <b>hold on</b>','<b>Kick back</b> from the hip','<b>✓ Squeeze</b> — no leaning'],
 mus:mus('glutes 90 Working leg — extends the hip|hamstrings 50 2 Assist|glute med 45s Standing leg keeps you level|abs+obliques=Core 30s No arching'),
 form:[['Band at the ankle','Anchor low in front of you.'],['Small lean only','Torso stays nearly upright.'],['Squeeze at the back','Don’t arch the lower back to go further.']],
 keys:{a:{...stand(),root:[0,PY,-.02],pitch:.12,legR:{hip:[.05,.04,0],knee:.05,ank:0},arm:{sh:[.9,.12,0],el:.6,pr:1.2}},b:{legR:{hip:[-.55,.04,0],knee:.08,ank:.3}}},
 tl:rep(1,.5,1.4,.5,[1,2,0]),props(J,P){P.band('b',[V(-.1,.1,.6),J.AR.clone().add(V(0,0,.0))]);P.box('post',[0,.5,.62],[.08,1,.08],'frame')}});

// ---------- machine legs ----------
const seatedK=(knee,o={})=>({root:[0,.56,0],pitch:o.p??-.18,hp:.12,leg:{hip:[1.5,.1,0],knee,ank:o.ank??.1},arm:{sh:[.2,.55,0],el:.6,pr:1}});
add('Leg_Extensions',{name:'Leg Extension',tempo:'2 · 1 · 3',view:[1.15,.15],cues:['<b>Kick up</b> to straight','<b>✓ Squeeze</b> the quads','Lower <b>slowly</b>'],
 mus:mus('quads 100 The only real mover — isolates the front thigh|shin 15s Hold the ankle|abs 10s Keep you seated'),form:[['Knee at the pivot','Line your knee up with the machine’s pivot point.'],['Pad on the lower shin','Just above the ankle.'],['Pause at the top','Then lower under control.']],
 keys:{a:seatedK(1.5),b:seatedK(.05)},tl:rep(1,.6,2,.5,[0,1,2,2]),
 props(J,P){P.seat('s',[0,0,-.08],{h:.48,back:.15,d:.5});const pad=J.AL.clone().lerp(J.AR,.5).addScaledVector(V().subVectors(J.KL,J.AL).normalize(),.07).add(V(0,0,0));const fd=V().subVectors(J.AL,J.KL).normalize();
  P.cyl('pad',pad.clone().add(V(.22,0,0)).addScaledVector(fd.clone().cross(V(1,0,0)),-.07),pad.clone().add(V(-.22,0,0)).addScaledVector(fd.clone().cross(V(1,0,0)),-.07),.05,'pad');
  const kn=J.KL.clone().lerp(J.KR,.5);P.cyl('arm',kn.clone().add(V(.27,0,0)),pad.clone().add(V(.27,0,0)).addScaledVector(fd.clone().cross(V(1,0,0)),-.07),.025,'frame')}});
add('Single-Leg_Leg_Extension',{...LIB.Leg_Extensions,name:'Single-Leg Leg Extension',side:{L:1,R:.2},keys:{a:seatedK(1.5),b:{...seatedK(1.5),legL:{hip:[1.5,.1,0],knee:.05,ank:.1}}}});
add('Lying_Leg_Curls',{name:'Lying Leg Curl',tempo:'1 · 1 · 3',view:'side',cues:['Hips <b>pressed down</b>','<b>Curl</b> heels to the glutes','<b>✓ Squeeze</b>','Lower <b>slowly</b>'],
 mus:mus('hamstrings 100 Bend the knee — the main mover|calves 40 2 The calf helps bend the knee|glutes 15s Keep the hips down'),form:[['Knees off the bench','Kneecaps just past the end of the pad.'],['Hips down','Don’t let the hips lift as you curl.'],['Slow down','Three seconds on the way down.']],
 keys:(()=>{const k=(kn)=>({root:[0,.73,.1],pitch:PI/2-.06,hp:-.2,leg:{hip:[0,.04,0],knee:kn,ank:-.3},arm:{sh:[1.3,.35,0],el:1.4,pr:1.5}});return {a:k(.05),b:k(1.8)}})(),tl:rep(1,.5,2,.5,[1,2,3,0]),
 props(J,P){P.box('pad',[0,.6,.15],[.36,.08,1.1]);P.box('leg',[0,.3,.15],[.1,.55,.1],'frame');P.box('ft',[0,.02,.15],[.5,.04,.6],'frame');const fd=V().subVectors(J.AL,J.KL).normalize();const c=J.AL.clone().lerp(J.AR,.5).addScaledVector(fd,-.04).addScaledVector(V(fd.x,-fd.z,fd.y).normalize(),0);
  P.cyl('rp',c.clone().add(V(.2,0,0)).add(V(0,.0,-.0)).addScaledVector(V(0,fd.z,-fd.y),.06),c.clone().add(V(-.2,0,0)).addScaledVector(V(0,fd.z,-fd.y),.06),.045,'pad')}});
add('Seated_Leg_Curl',{name:'Seated Leg Curl',tempo:'1 · 1 · 3',view:[1.15,.15],cues:['<b>Pull</b> the heels down and back','<b>✓ Squeeze</b>','Let it up <b>slowly</b>'],
 mus:mus('hamstrings 100 Bend the knee — main mover|calves 35 2 Assist the knee bend'),form:[['Thigh pad snug','Locks the thighs so they can’t lift.'],['Knee at the pivot','Line it up with the machine axis.'],['Full range','From almost straight to fully bent.']],
 keys:{a:seatedK(.1,{p:-.3}),b:seatedK(1.75,{p:-.3})},tl:rep(1,.6,2,.5,[0,1,2,2]),
 props(J,P){P.seat('s',[0,0,-.08],{h:.48,back:.3,d:.5});const kn=J.KL.clone().lerp(J.KR,.5);P.cyl('tp',kn.clone().add(V(.22,.08,-.08)),kn.clone().add(V(-.22,.08,-.08)),.045,'pad');
  const fd=V().subVectors(J.AL,J.KL).normalize();const c=J.AL.clone().lerp(J.AR,.5).addScaledVector(V(0,fd.z,-fd.y),-.06);P.cyl('ap',c.clone().add(V(.22,0,0)),c.clone().add(V(-.22,0,0)),.045,'pad')}});
add('Standing_Leg_Curl',{name:'Standing Leg Curl',tempo:'1 · 1 · 3',view:'side',side:{L:1,R:.2},cues:['Hips still, <b>curl</b> the heel up','<b>✓ Squeeze</b>','Lower <b>slowly</b>'],
 mus:mus('hamstrings 100 Working leg — bends the knee|calves 30 2 Assist|glute med 30s Standing leg balance'),form:[['Upright','Chest on the pad, hips still.'],['Only the knee moves','The thigh stays pointing down.'],['Slow down','Control the lowering.']],
 keys:{a:{...stand(),pitch:.1,legL:{hip:[.05,.05,0],knee:.1,ank:0},arm:{sh:[.9,.2,0],el:.9,pr:1.2}},b:{legL:{hip:[.15,.05,0],knee:1.8,ank:0}}},tl:rep(1,.5,2,.5,[0,1,2,2]),
 props(J,P){P.box('cp',[0,1.2,.2],[.4,.4,.08]);P.box('col',[0,.6,.28],[.1,1.2,.1],'frame');const fd=V().subVectors(J.AL,J.KL).normalize();P.cyl('ap',J.AL.clone().add(V(.1,0,0)).addScaledVector(V(0,fd.z,-fd.y),-.06),J.AL.clone().add(V(-.1,0,0)).addScaledVector(V(0,fd.z,-fd.y),-.06),.04,'pad')}});
add('Ball_Leg_Curl',{name:'Stability Ball Leg Curl',tempo:'2 · 1 · 2',view:'side',cues:['Hips <b>up</b>','<b>Roll</b> the ball in','<b>✓ Squeeze</b>, hips stay high','Roll out <b>slowly</b>'],
 mus:mus('hamstrings 90 Bend the knee while holding the hips up|glutes 70 Keep the hips lifted|abs+obliques=Core 40s Keep you steady|calves 25s Grip the ball'),form:[['Hips stay up','A straight line from shoulders to knees.'],['Heels on the ball','Arms flat on the floor for balance.'],['Slow return','Don’t drop the hips as you roll out.']],
 keys:(()=>{const N=[0,.1,-.55];const mk=(kn,hy)=>{const al=hy;const pitch=-PI/2-al;const pu=[0,Math.cos(pitch),Math.sin(pitch)];return {root:[0,N[1]-pu[1]*.53,N[2]-pu[2]*.53],pitch,hp:.4,arm:{sh:[.1,.4,0],el:0,pr:2},leg:{hip:[-al+.02+kn*.9,.04,0],knee:kn,ank:.4}}};return {a:mk(.05,.32),b:mk(1.6,.55)}})(),
 tl:rep(1.3,.5,1.6,.4,[1,2,3,0]),props(J,P){P.mat('m',[0,0,0]);const c=J.AL.clone().lerp(J.AR,.5);P.sphere('b',V(0,.3,c.z+.02),.3)}});

// adductor / abductor
const sitAbd=(ab,o={})=>({root:[0,.56,0],pitch:-.2,hp:.1,leg:{hip:[1.45,ab,0],knee:1.35,ank:.1},arm:{sh:[.2,.5,0],el:.7,pr:1}});
add('Thigh_Abductor',{name:'Hip Abduction Machine',tempo:'1 · 1 · 2',view:'front',cues:['<b>Push</b> the knees apart','<b>✓ Hold</b> wide','Return <b>slowly</b>'],
 mus:mus('glute med=Glute medius & minimus 95 Push the thighs out|glutes 50 2 Upper glute fibres assist|abs 10s Sit tall'),form:[['Sit tall','Back against the pad.'],['Controlled','Don’t let the weight stack slam.'],['Pause wide','Hold for a second at the widest point.']],
 keys:{a:sitAbd(.06),b:sitAbd(.62)},tl:rep(1,.6,1.6,.5,[0,1,2,2]),
 props(J,P){P.seat('s',[0,0,-.08],{h:.48,back:.2,d:.5});for(const s of ['L','R']){const k=J['K'+s];P.box('kp'+s,k.clone().add(V(s==='L'?.075:-.075,0,0)),[.05,.16,.2],'pad')}}});
add('Thigh_Adductor',{...LIB.Thigh_Abductor,name:'Hip Adduction Machine',cues:['Start wide, <b>squeeze</b> in','<b>✓ Knees</b> together','Open <b>slowly</b>'],keys:{a:sitAbd(.65),b:sitAbd(.06)},
 mus:mus('adductors 100 Pull the thighs together|abs 10s Sit tall'),form:[['Comfortable stretch','Start only as wide as feels OK.'],['Squeeze together','Pause with the knees together.'],['Slow return','Control the opening.']],
 props(J,P){P.seat('s',[0,0,-.08],{h:.48,back:.2,d:.5});for(const s of ['L','R']){const k=J['K'+s];P.box('kp'+s,k.clone().add(V(s==='L'?-.07:.07,0,0)),[.05,.16,.2],'pad')}}});
add('Monster_Walk',{name:'Monster Walk (Band)',tempo:'steady',view:'front',cues:['Half squat, <b>band tight</b>','<b>Step</b> wide to the side','Follow — <b>never</b> let the band go slack'],
 mus:mus('glute med 95 Push the knee out against the band|glutes 60 2 Hold the half squat|quads 50 2 Hold the half squat|abs+obliques=Core 25s Stay level'),
 form:[['Stay low','Hold a quarter-to-half squat the whole time.'],['Knees out','Don’t let the band pull the knees in.'],['Small steps','Keep tension on the band.']],
 keys:(()=>{const base=(xo,wl,wr)=>({root:[xo,PY-.12,-.05],pitch:.3,hp:-.2,hlv:.5,legL:{a:[xo+wl,AY,0],kd:[.4,0,1],tout:.1},legR:{a:[xo-wr,AY,0],kd:[-.4,0,1],tout:.1},arm:{sh:[.3,.1,0],el:1.4,pr:1}});
  return {a:base(0,.16,.16),b:base(.07,.3,.16),c:base(.14,.16,.16),d:base(.07,.16,.3)}})(),
 tl:[[.2,'a','a',0],[.7,'a','b',1],[.7,'b','c',2],[.2,'c','c',0],[.7,'c','d',1],[.7,'d','a',2]],stepLift:.06,
 props(J,P){const kl=J.KL.clone().lerp(J.AL,.25),kr=J.KR.clone().lerp(J.AR,.25);P.band('b',[kl.clone().add(V(.04,0,0)),kl.clone().add(V(0,0,.05)),kr.clone().add(V(0,0,.05)),kr.clone().add(V(-.04,0,0)),kr.clone().add(V(0,0,-.05)),kl.clone().add(V(0,0,-.05)),kl.clone().add(V(.04,0,0))],.012)}});
add('Band_Hip_Adductions',{name:'Standing Band Adduction',tempo:'1 · 1 · 2',view:'front',side:{L:.3,R:1},cues:['Band at the ankle, <b>stand tall</b>','<b>Sweep</b> the leg across','Return <b>slowly</b>'],
 mus:mus('adductors 95 Working leg — pulls the leg inward|glute med 45s Standing leg keeps you level|abs+obliques=Core 25s Stay upright'),form:[['Anchor to the side','Band low, on the side of the working leg.'],['Upright','Don’t lean.'],['Controlled','Slow on the way back out.']],
 keys:{a:{...stand(),legR:{hip:[0,.4,0],knee:.05,ank:0},arm:{sh:[0,.5,0],el:1.2,pr:1}},b:{legR:{hip:[.12,-.16,0],knee:.05,ank:0}}},tl:rep(1,.5,1.5,.5,[1,2,0,0]),
 props(J,P){P.band('b',[V(-.8,.1,0),J.AR]);P.box('post',[-.82,.5,0],[.08,1,.08],'frame')}});

// ---------- calves ----------
const calfKey=(ph,o={})=>{const y=o.y??.09,z=o.z??.08;const fd=[0,-Math.sin(ph+.22),Math.cos(ph+.22)];const ay=y-fd[1]*.123;return {root:[0,(o.ry??PY-AY)+ay,(o.rz??0)],legL:{ball:[HX+.02,y,z],ph,kd:[.05,0,1]},legR:{ball:[-HX-.02,y,z],ph,kd:[-.05,0,1]}}};
const CA_M='calves 100 Rise onto the toes — the main mover|shin 20s Control the lowering|abs+obliques=Core 15s Balance';
const CA_F=[['Full stretch','Let the heels drop below the step.'],['All the way up','Rise as high as you can and pause.'],['Slow','No bouncing at the bottom.']];
add('Standing_Calf_Raises',{name:'Standing Calf Raise (Machine)',tempo:'1 · 1 · 2',view:'side',cues:['<b>Heels down</b> — full stretch','<b>Rise</b> onto the toes','<b>✓ Pause</b> at the top'],mus:mus(CA_M),form:CA_F,
 keys:{a:{...stand(),...calfKey(-.3),arm:{sh:[.9,.6,0],el:2.4,pr:1}},b:calfKey(.62)},tl:rep(1.1,.6,1.6,.6,[1,2,0,0]).map(x=>x),
 props(J,P){P.box('blk',[0,.045,.1],[.6,.09,.18],'frame');for(const s of ['L','R'])P.box('sp'+s,J['S'+s].clone().add(V(0,.05,0)),[.12,.06,.2]);P.box('col',[0,1,-.25],[.1,2,.1],'frame')}});
LIB.Standing_Calf_Raises.tl=[[.3,'a','a',0],[1.1,'a','b',1],[.7,'b','b',2],[1.6,'b','a',0]];
add('Calf_Raise_On_A_Dumbbell',{...LIB.Standing_Calf_Raises,name:'Calf Raise with Dumbbell',keys:{a:{...stand(),...calfKey(-.3),armL:{sh:[.1,.08,0],el:.1,pr:1},armR:{sh:[.6,.6,0],el:.8,pr:1}},b:calfKey(.62)},
 props(J,P){P.step('blk',[0,0,.08],[.6,.09,.24]);P.db('d','L',J);P.box('wall',[-.45,1,.2],[.04,2,.6],'wall')}});
add('Standing_Dumbbell_Calf_Raise',{...LIB.Standing_Calf_Raises,name:'Standing Dumbbell Calf Raise',keys:{a:{...stand(),...calfKey(0,{y:.012}),arm:{sh:[0,.08,0],el:.1,pr:1}},b:calfKey(.7,{y:.012})},props:dbs});
add('Seated_Calf_Raise',{name:'Seated Calf Raise',tempo:'1 · 1 · 2',view:'side',cues:['<b>Heels down</b> — stretch','<b>Push</b> the knees up','<b>✓ Pause</b> at the top'],
 mus:mus('calves=Soleus & calves 100 Bent knees shift the work to the soleus|shin 20s Control the lowering'),form:CA_F,
 keys:(()=>{const k=ph=>{const y=.1,fd=[0,-Math.sin(ph+.22),Math.cos(ph+.22)];return {root:[0,.55,-.33],pitch:.05,hp:-.1,legL:{ball:[.12,y,.2],ph,kd:[.05,1,.6]},legR:{ball:[-.12,y,.2],ph,kd:[-.05,1,.6]},arm:{sh:[.5,.15,0],el:1,pr:1.5}}};return {a:k(-.3),b:k(.6)}})(),
 tl:[[.3,'a','a',0],[1.1,'a','b',1],[.7,'b','b',2],[1.6,'b','a',0]],
 props(J,P){P.seat('s',[0,0,-.38],{h:.47});P.box('blk',[0,.05,.22],[.5,.1,.16],'frame');const k=J.KL.clone().lerp(J.KR,.5);P.box('kp',k.clone().add(V(0,.06,-.06)),[.45,.07,.16]);P.box('col',[0,.4,.38],[.08,.8,.08],'frame')}});

// generic stepping lift for keys whose ankle moves along the floor
for(const id in LIB){const s=LIB[id];if(!s.stepLift)continue;}
