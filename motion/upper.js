// Upper body: presses, push-ups, dips, flys, shoulders, rows, pull-ups, arms.
import {V,DIM,LEN} from './engine.js';
import {add,mus,stance,stand,rep,hold,d,LIB,tp} from './lib.js';
import {LOAD} from './legs.js';
const {PY,AY,HX}=DIM;const PI=Math.PI;const L0=LEN.th+LEN.sh;
const mid=J=>J.WL.clone().lerp(J.WR,.5),across=J=>V().subVectors(J.WL,J.WR);
const dbs=(J,P)=>{P.db('L','L',J);P.db('R','R',J)};
const bar=(type='bar',dy=0)=>(J,P)=>P.bar('b',mid(J).addScaledVector(V().subVectors(J.WL,J.EL).normalize(),.03+dy),across(J),type);
const mir=a=>({armL:a,armR:a});
const PUX={cues:LIB.Pushups.cues,form:LIB.Pushups.form,guides:LIB.Pushups.guides};

// ---------- bench pressing ----------
const BP_M='chest 95 Main mover — presses the weight up|triceps 70 Lock the elbows out|front delt 60 Helps the chest|upper back 30s Keeps the shoulder blades pinned|forearm 20s Grip';
const BP_F=[['Shoulder blades back','Squeeze them together and down into the bench.'],['Feet planted','Feet flat on the floor.'],['Touch and press','Lower to the chest, press back up over the shoulders.'],['Elbows ~45–70°','Not flared straight out to the sides.']];
const BP_C=['Lower to the <b>chest</b>','<b>✓ Touch</b> — stay tight','<b>Press</b> up','Lock out over the <b>shoulders</b>'];
function press(id,name,o){const inc=o.inc||0,gw=o.gw??.27;
 const base={root:o.root||[0,.57,.14],pitch:-PI/2+inc,hp:o.hp??.05,legL:{a:[.25,AY,.5],tout:.35,kd:[.3,.4,1]},legR:{a:[-.25,AY,.5],tout:.35,kd:[-.3,.4,1]},...(o.legs||{})};
 const arm=(c,e)=>({c,edc:e,pr:o.pr??2});
 const a={...base,...mir(arm([gw,o.topY??-.04,.56],[.7,-.2,-.6]))},b={...base,...mir(arm([gw+(o.bw??0),o.botY??-.15,o.botZ??.14],[.75,-.25,-.6]))};
 return add(id,{name,tempo:'2 · 1 · 1',view:o.view||'tqh',wide:o.load==='bar'||o.load==='smith'?.95:0,cues:o.cues||BP_C,mus:mus(o.mus||BP_M),form:o.form||BP_F,keys:{a,b},tl:rep(1.5,.3,1,.6),
  props(J,P){if(!o.noBench)P.bench('b',[0,0,-.05],{len:1.25,incline:inc>0?inc:0,back:.75,seat:.42});if(o.load==='bar')bar()(J,P);if(o.load==='ez')bar('ez')(J,P);if(o.load==='db')dbs(J,P);
   if(o.load==='smith'){const c=mid(J).addScaledVector(V().subVectors(J.WL,J.EL).normalize(),.03);P.bar('b',c,V(1,0,0),'smith');for(const s of [-1,1])P.cyl('r'+s,V(s*.62,0,c.z),V(s*.62,2,c.z),.025,'chrome')}o.props&&o.props(J,P)}})}
LIB['Barbell_Bench_Press_-_Medium_Grip']=undefined;delete LIB['Barbell_Bench_Press_-_Medium_Grip'];
press('Barbell_Bench_Press_-_Medium_Grip','Barbell Bench Press',{load:'bar'});
press('Dumbbell_Bench_Press','Dumbbell Bench Press',{load:'db',gw:.24,bw:.06,form:[['Shoulder blades back','Pinned to the bench.'],['Dumbbells over the chest','Lower them to chest level, elbows ~45°.'],['Press together','Bring them up over the shoulders.']]});
press('Barbell_Incline_Bench_Press_-_Medium_Grip','Incline Barbell Bench Press',{load:'bar',inc:.6,mus:'chest=Upper chest 90 The incline aims at the upper chest|front delt 75 Works harder than on a flat bench|triceps 65 Lock out|upper back 25s Shoulder blades pinned',form:[['Bench at 30–45°','Not steeper, or it becomes a shoulder press.'],['Bar to the upper chest','Just below the collarbones.'],['Feet planted','Back stays on the pad.']]});
press('Incline_Dumbbell_Press','Incline Dumbbell Press',{load:'db',inc:.6,gw:.24,bw:.06,mus:'chest=Upper chest 90 Main mover|front delt 75 Helps press|triceps 60 Lock out|upper back 25s Shoulder blades pinned'});
press('Decline_Barbell_Bench_Press','Decline Barbell Bench Press',{load:'bar',inc:-.28,root:[0,.66,.1],legs:{legL:{a:[.12,.52,.52],kd:[.2,1,.3],tout:.1},legR:{a:[-.12,.52,.52],kd:[-.2,1,.3],tout:.1}},noBench:1,
 mus:'chest=Lower chest 95 The decline aims at the lower chest|triceps 70 Lock out|front delt 45 2 Less shoulder work than flat|upper back 25s Shoulder blades pinned',
 props(J,P){P.box('db',[0,.5,-.15],[.28,.06,1.15],'pad',[-.28,0,0]);P.box('lp',[0,.58,.56],[.4,.08,.08]);P.box('fr',[0,.25,-.05],[.08,.5,.08],'frame');P.box('ft',[0,.02,0],[.5,.04,1],'frame')}});
press('Smith_Machine_Bench_Press','Smith Machine Bench Press',{load:'smith'});
press('Close-Grip_Barbell_Bench_Press','Close-Grip Bench Press',{load:'bar',gw:.15,botY:-.17,mus:'triceps 90 Narrow grip — the triceps lead|chest 75 Assist|front delt 55 Assist|upper back 25s Shoulder blades pinned',
 form:[['Shoulder-width grip','Hands about shoulder-width, not touching.'],['Elbows tucked','Elbows stay close to your sides.'],['Touch low','Bar to the lower chest.']]});
press('Machine_Bench_Press','Machine Chest Press',{load:'none',noBench:1,inc:PI/2-.15,root:[0,.56,0],legs:{leg:{hip:[1.5,.12,0],knee:1.5,ank:0},legL:undefined,legR:undefined},pr:1.4,gw:.24,topY:-.16,botY:-.14,botZ:.12,
 cues:['Handles at <b>chest height</b>','<b>Press</b> forward','<b>✓ Arms long</b> — don’t lock hard','Return <b>slowly</b>'],form:[['Seat height','Handles in line with the middle of the chest.'],['Back on the pad','Shoulder blades back and down.'],['Smooth','No bouncing at the back.']],
 props(J,P){P.seat('s',[0,0,-.06],{h:.42,back:.12});for(const s of ['L','R']){P.handle('h'+s,s,J);P.cyl('arm'+s,J['W'+s].clone().add(V(0,-.04,0)),V(s==='L'?.4:-.4,1.1,-.35),.025,'frame')}P.box('col',[0,1,-.4],[.12,2,.12],'frame')}});
LIB.Machine_Bench_Press.keys.a.legL=LIB.Machine_Bench_Press.keys.a.legR=LIB.Machine_Bench_Press.keys.b.legL=LIB.Machine_Bench_Press.keys.b.legR=undefined;
{const s=LIB.Machine_Bench_Press;const t=s.keys.a;s.keys.a=s.keys.b;s.keys.b=t;s.tl=rep(1,.3,1.5,.6,[1,2,3,0]);}
add('Cable_Chest_Press',{name:'Standing Cable Chest Press',tempo:'2 · 1 · 2',cues:['Staggered stance, <b>brace</b>','<b>Press</b> forward and together','<b>✓ Squeeze</b> the chest','Return <b>slowly</b>'],
 mus:mus('chest 90 Main mover|triceps 60 Straighten the elbows|front delt 55 Assist|abs+obliques=Core 40s Stop the cables pulling you back'),form:[['Stable stance','One foot forward, slight lean.'],['Hands meet in front','Press in a slight inward arc.'],['Control the return','Don’t let the stack pull your arms back.']],
 keys:{a:{...stand(),root:[0,PY-.03,0],pitch:.15,legL:{a:[.12,AY,.3],kd:[.1,0,1],tout:.1},legR:{a:[-.12,AY,-.3],kd:[-.1,0,1],tout:.1,pf:.4},...mir({c:[.3,-.15,.08],edc:[.8,-.2,-.6],pr:1.6})},b:mir({c:[.08,-.17,.56],edc:[.8,-.4,-.3],pr:1.6})},
 tl:rep(1,.4,1.5,.5,[1,2,3,0]),props(J,P){for(const [s,sg] of [['L',1],['R',-1]]){const p=P.tower('t'+s,sg*.75,-.55,1.25);P.handle('h'+s,s,J);P.cable('c'+s,p,J['W'+s])}}});

// ---------- push-ups ----------
function pushup(id,name,o){const hy=o.hy??.06,fy=o.fy??.1;
 const plank=(phi,hz)=>{const th=PI/2-phi,up=[0,Math.cos(th),Math.sin(th)];const A=[0,fy,-.85];const r=L0+.03;return {root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:-.35,leg:o.knees?{hip:[0,.03,0],knee:1.4,ank:.6}:{hip:[0,.03,0],knee:0,ank:.25}}};
 const a=plank(o.pa??d(21)),b=plank(o.pb??d(8.5));const sz=tp(a.root,a.pitch,.53)[2];const gw=o.gw??.24;
 const hand=s=>({w:[s*gw,hy,sz+.02+(o.hz||0)],ed:[s*(o.flare??.5),.3,-1],pr:o.pr??1.2,hd:[0,-.25,1]});a.armL=hand(1);a.armR=hand(-1);b.armL=hand(1);b.armR=hand(-1);
 if(o.knees){for(const k of [a,b]){}}
 return add(id,{name,tempo:'2 · 1 · 2',view:'tqh',cues:o.cues||PUX.cues,mus:mus(o.mus),form:o.form||PUX.form,keys:{a,b},tl:rep(1.3,.3,1,.6),
  props(J,P){P.mat('m',[0,0,-.1],0,1.9);o.props&&o.props(J,P)},guides:PUX.guides})}
const PU_M='chest 95 Pushes you up — hardest at the bottom|triceps 80 Lock out|front delt 65 Helps the chest|obliques=Serratus & obliques 45s Keep the shoulder blades flat|abs 40s Stop the hips sagging|glutes+quads=Glutes & quads 20s Legs locked';
delete LIB.Pushups;
pushup('Pushups','Push-up',{mus:PU_M});
LIB.Pushups.cues=['Lower with <b>control</b>','<b>✓ Chest</b> a fist off the floor','<b>Push</b> the floor away','Lock out — <b>body straight</b>'];
LIB.Pushups.form=[['Straight line','Head, hips and heels stay in one line. No sagging hips.'],['Elbows at 45°','Elbows angle back, not flared out to the sides.'],['Depth','Lower until your chest is about a fist from the floor.'],['Hands under shoulders','Wrists under or just outside the shoulders.']];
LIB.Pushups.guides=function(J,G){const e=V().subVectors(J.N,J.AL).normalize();G.line('body',J.AL.clone().addScaledVector(e,-.05).add(V(0,.05,0)),J.N.clone().addScaledVector(e,.15).add(V(0,.05,0)))};
pushup('Push-Up_Wide','Wide Push-up',{gw:.38,flare:1,pb:d(10),mus:'chest 95 Wide hands put more load on the chest|front delt 60 Assist|triceps 55 Less than a normal push-up|obliques=Serratus & obliques 40s Shoulder blades flat|abs 40s Hips stay up',
 form:[['Hands wide','About 1.5× shoulder-width.'],['Straight line','No sagging hips.'],['Control','Don’t drop into the bottom — it stresses the shoulders.']]});
pushup('Push-Ups_-_Close_Triceps_Position','Close-Grip (Diamond) Push-up',{gw:.08,flare:.15,pb:d(11),mus:'triceps 90 Close hands make the triceps lead|chest 75 Inner chest helps|front delt 60 Assist|abs 40s Hips stay up',
 form:[['Hands close','Index fingers and thumbs nearly touching under the chest.'],['Elbows back','Brush the elbows past your ribs.'],['Straight line','Hips don’t sag.']]});
pushup('Incline_Push-Up','Incline Push-up',{hy:.47,pa:d(38),pb:d(27),hz:.05,mus:'chest 80 Easier version — less body weight to push|triceps 65 Lock out|front delt 55 Assist|abs 30s Hips stay in line',
 form:[['Hands on a bench','The higher the hands, the easier.'],['Straight line','Head to heels.'],['Chest to the edge','Lower until your chest nearly touches.']],props:(J,P)=>P.bench('b',[0,0,J.WL.z+.02],{yaw:PI/2,len:1.2})});
pushup('Decline_Push-Up','Decline Push-up',{fy:.5,pa:d(4),pb:d(-6),mus:'chest=Upper chest 90 Feet up shifts work to the upper chest|front delt 75 Works harder|triceps 70 Lock out|abs 45s Hips stay up',
 form:[['Feet on a bench','Hands on the floor under the shoulders.'],['Straight line','No piking or sagging.'],['Control','Lower until the face is near the floor.']],props:(J,P)=>P.bench('b',[0,0,J.AL.z-.03],{yaw:PI/2,len:1.2,h:.42})});
pushup('Push-Ups_With_Feet_Elevated','Feet-Elevated Push-up',{...{},fy:.5,pa:d(4),pb:d(-6),mus:'chest=Upper chest 90 Main mover|front delt 75 Assist|triceps 70 Lock out|abs 45s Hips stay up',props:(J,P)=>P.bench('b',[0,0,J.AL.z-.03],{yaw:PI/2,len:1.2,h:.42})});

// ---------- dips ----------
function dip(id,name,o){const by=1.22,lean=o.lean??.35;
 const k=(f)=>{const ry=1.28-.31*f;return {root:[0,ry,-.05-.06*f-(lean>.2?.06*f:0)],pitch:lean*f+.05,hp:-.1,leg:{hip:[-.2,.03,0],knee:o.straight?1:1.3,ank:.4},armL:{w:[.27,by,.02],ed:[o.flare??.25,0,-1],pr:1},armR:{w:[-.27,by,.02],ed:[-(o.flare??.25),0,-1],pr:1}}};
 return add(id,{name,tempo:'2 · 1 · 1',view:'tq',cues:['Lower <b>slowly</b>','<b>✓ Elbows</b> at 90°','<b>Press</b> back up','Lock out, <b>shoulders down</b>'],mus:mus(o.mus),form:o.form,keys:{a:k(0),b:k(1)},tl:rep(1.5,.3,1,.6),
  props(J,P){P.dips('d',by-.02)}})}
dip('Dips_-_Chest_Version','Chest Dip',{lean:.42,flare:.6,mus:'chest=Lower chest 90 The forward lean aims at the chest|triceps 75 Lock out|front delt 65 Assist|abs 25s Steady the body',form:[['Lean forward','Chest over the hands, elbows flare a little.'],['Depth','Upper arms about parallel to the floor — no deeper.'],['Shoulders down','Don’t shrug toward the ears.']]});
dip('Dips_-_Triceps_Version','Triceps Dip',{lean:.06,flare:.1,straight:1,mus:'triceps 95 Upright body — the triceps lead|chest 55 Assist|front delt 50 Assist|abs 20s Steady the body',form:[['Upright','Body stays vertical, elbows track straight back.'],['Depth','Elbows to about 90°.'],['Lock out','Straighten the arms fully at the top.']]});
add('Bench_Dips',{name:'Bench Dip',tempo:'2 · 1 · 1',view:[1.1,.15],cues:['Hips <b>close</b> to the bench','Lower — <b>elbows back</b>','<b>✓ 90°</b> at the elbows','<b>Press</b> up'],
 mus:mus('triceps 90 Straighten the elbows|front delt 55 Assist — keep the depth moderate|chest 40 2 Assist|abs 15s Steady'),form:[['Elbows back','Point straight behind you, not out.'],['Hips close','Slide them down just in front of the bench.'],['Not too deep','Stop at 90° to protect the shoulders.']],
 keys:{a:{root:[0,.5,-.18],pitch:0,hp:-.1,legL:{a:[.11,AY,.52],kd:[0,1,.6],toe:[0,1,.6]},legR:{a:[-.11,AY,.52],kd:[0,1,.6],toe:[0,1,.6]},armL:{w:[.17,.46,-.33],ed:[0,0,-1],pr:1.7,hd:[0,-.4,.9]},armR:{w:[-.17,.46,-.33],ed:[0,0,-1],pr:1.7,hd:[0,-.4,.9]}},
  b:{root:[0,.24,-.15],pitch:.1}},tl:rep(1.4,.3,1,.5,[1,2,3,0]),props(J,P){P.bench('b',[0,0,-.42],{yaw:PI/2,len:1.2})}});

// ---------- triceps isolation ----------
add('Triceps_Pushdown',{name:'Triceps Pushdown',tempo:'1 · 1 · 2',cues:['Elbows <b>pinned</b> to your sides','<b>Push</b> down to straight','<b>✓ Squeeze</b> the triceps','Let it up to <b>90°</b>'],
 mus:mus('triceps 95 Straighten the elbow — the only mover|forearm 30s Grip|abs+obliques=Core 20s Hold the torso still'),form:[['Elbows still','Only the forearms move.'],['Slight lean','Chest up, slight forward lean.'],['Full lockout','Straighten the arms fully.']],
 keys:{a:{...stand(),pitch:.1,arm:{sh:[.12,.04,0],el:1.65,pr:2}},b:{arm:{sh:[.08,.04,0],el:.04,pr:2}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
 props(J,P){const p=P.tower('t',0,.45,2.05);const c=mid(J).add(V(0,-.02,0));P.bar('h',c,V(1,0,0),'stick').scale.set(.25,1,1);P.cable('c',p,c)}});
add('Triceps_Pushdown_-_Rope_Attachment',{...LIB.Triceps_Pushdown,name:'Triceps Pushdown (Rope)',keys:{a:{...stand(),pitch:.1,arm:{sh:[.12,.0,0],el:1.65,pr:1}},b:{arm:{sh:[.05,.2,0],el:.04,pr:1}}},
 form:[['Elbows still','Only the forearms move.'],['Split the rope','Pull the ends apart at the bottom.'],['Full lockout','Squeeze for a second.']],
 props(J,P){const p=P.tower('t',0,.45,2.05);const k=mid(J).add(V(0,.12,0));P.cable('c',p,k);P.line('r1',k,J.WL);P.line('r2',k,J.WR)}});
add('EZ-Bar_Skullcrusher',{name:'EZ-Bar Skull Crusher',tempo:'2 · 1 · 1',view:'tqh',cues:['Upper arms <b>still</b>','Lower to the <b>forehead</b>','<b>✓ Stretch</b>','<b>Extend</b> — lock out'],
 mus:mus('triceps 95 Straighten the elbow — the long head is stretched|forearm 25s Grip|chest+front delt=Chest & shoulders 15s Hold the upper arms in place'),form:[['Upper arms angled back','A little past vertical, and they stay there.'],['Lower with control','Bar to the forehead or just behind the head.'],['Elbows in','Don’t let them flare out.']],
 keys:(()=>{const base={root:[0,.57,.14],pitch:-PI/2,hp:.05,legL:{a:[.25,AY,.5],tout:.35,kd:[.3,.4,1]},legR:{a:[-.25,AY,.5],tout:.35,kd:[-.3,.4,1]}};return {a:{...base,arm:{sh:[1.8,.08,0],el:.05,pr:2}},b:{...base,arm:{sh:[1.95,.08,0],el:2.1,pr:2}}}})(),
 tl:rep(1.5,.3,1,.6),props(J,P){P.bench('b',[0,0,-.05],{len:1.25});bar('ez')(J,P)}});
add('Cable_Rope_Overhead_Triceps_Extension',{name:'Overhead Cable Triceps Extension',tempo:'2 · 1 · 1',view:'side',cues:['Elbows <b>by the ears</b>','Lower behind the head — <b>stretch</b>','<b>Extend</b> forward and up','<b>✓ Lock out</b>'],
 mus:mus('triceps 95 Overhead position stretches the long head|abs+obliques=Core 35s Stop the cable pulling you back|forearm 25s Grip'),form:[['Staggered stance','Lean forward slightly, face away from the cable.'],['Elbows stay high','Only the forearms move.'],['Full stretch','Let the hands go well behind the head.']],
 keys:{a:{...stand(),pitch:.35,hp:-.2,legL:{a:[.12,AY,.32],kd:[.1,0,1],tout:.1},legR:{a:[-.12,AY,-.3],kd:[-.1,0,1],tout:.1,pf:.4},arm:{sh:[2.6,.1,0],el:2.2,pr:1}},b:{arm:{sh:[2.3,.1,0],el:.08,pr:1}}},tl:rep(1,.4,1.6,.5,[2,3,1,0]),
 props(J,P){const p=P.tower('t',0,-.6,.6);const k=mid(J).add(V(0,-.08,0));P.cable('c',p,k);P.line('r1',k,J.WL);P.line('r2',k,J.WR)}});
add('Standing_Dumbbell_Triceps_Extension',{name:'Overhead Dumbbell Triceps Extension',tempo:'2 · 1 · 1',view:'side',cues:['Elbows <b>pointing up</b>','Lower <b>behind the head</b>','<b>✓ Stretch</b>','<b>Press</b> up'],
 mus:mus('triceps 95 Straighten the elbow|abs+obliques=Core 30s Ribs down, no arching|front delt 20s Hold the arms overhead'),form:[['Both hands on one dumbbell','Hold it under the top plate.'],['Elbows narrow','Point them up, not out.'],['Ribs down','Don’t arch the lower back.']],
 keys:{a:{...stand(),arm:{sh:[2.95,.08,0],el:.06,pr:1}},b:{arm:{sh:[2.95,.08,0],el:2.3,pr:1}}},tl:rep(1.5,.4,1.1,.5),
 props(J,P){P.dbAt('d',mid(J).add(V(0,.05,0)).addScaledVector(V().subVectors(mid(J),J.EL.clone().lerp(J.ER,.5)).normalize(),.03),V().subVectors(mid(J),J.EL.clone().lerp(J.ER,.5)),1.1)}});
LIB.Standing_Dumbbell_Triceps_Extension.keys.a.armL={sh:[2.95,.03,0],el:.06,pr:1};LIB.Standing_Dumbbell_Triceps_Extension.keys.a.armR={sh:[2.95,.03,0],el:.06,pr:1};
add('Tricep_Dumbbell_Kickback',{name:'Dumbbell Kickback',tempo:'1 · 1 · 2',view:'side',cues:['Upper arm <b>parallel</b> to the floor','<b>Kick back</b> to straight','<b>✓ Squeeze</b>','Lower to <b>90°</b>'],
 mus:mus('triceps 95 Straighten the elbow|upper back+delts=Rear shoulder 30s Hold the upper arm up|lower back 30s Flat back while bent over|forearm 20s Grip'),form:[['Upper arm still','It stays level with your torso.'],['Flat back','Hinge forward, back flat.'],['Full lockout','Pause with the arm straight.']],
 keys:{a:{root:[0,.84,-.18],pitch:1.15,hp:-.5,hlv:.2,...stance(.13,0,.12,[.2,0,1]),arm:{dv:[.08,-.92,-.4],el:1.6,bd:[0,-.41,.91],pr:1}},b:{arm:{dv:[.08,-.92,-.4],el:.02,bd:[0,-.41,.91],pr:1}}},tl:rep(.9,.5,1.4,.5,[1,2,3,0]),props:dbs});

// ---------- flys ----------
const FLY_M='chest 95 Bring the arms together — the main mover|front delt 50 2 Assist|biceps 20s Hold the slight elbow bend|abs 15s Steady';
const FLY_F=[['Soft elbows','A slight bend that stays the same the whole rep.'],['Wide arc','Hug a big tree.'],['Stretch, don’t strain','Stop when you feel a good stretch across the chest.']];
const FLY_C=['Open <b>wide</b> — soft elbows','<b>✓ Stretch</b> across the chest','<b>Hug</b> back together','<b>Squeeze</b>'];
function fly(id,name,o){const base=o.base;return add(id,{name,tempo:'2 · 1 · 2',view:o.view||'tqh',cues:o.cues||FLY_C,mus:mus(o.mus||FLY_M),form:o.form||FLY_F,
 keys:{a:{...base,arm:{dv:o.da,el:o.el??.35,bd:o.bd||[-.3,0,1],pr:o.pr??1}},b:{arm:{dv:o.db,el:o.el??.35,bd:o.bd||[-.3,0,1],pr:o.pr??1}}},tl:rep(1.6,.4,1.2,.5),props:o.props})}
const benchBase={root:[0,.57,.14],pitch:-PI/2,hp:.05,legL:{a:[.25,AY,.5],tout:.35,kd:[.3,.4,1]},legR:{a:[-.25,AY,.5],tout:.35,kd:[-.3,.4,1]}};
fly('Dumbbell_Flyes','Dumbbell Fly',{base:benchBase,da:[.12,-.05,1],db:[1,-.05,-.12],props:(J,P)=>{P.bench('b',[0,0,-.05],{len:1.25});dbs(J,P)}});
fly('Incline_Dumbbell_Flyes','Incline Dumbbell Fly',{base:{...benchBase,pitch:-PI/2+.6},da:[.12,-.05,1],db:[1,-.05,-.12],mus:'chest=Upper chest 95 Main mover|front delt 55 2 Assist|biceps 20s Hold the elbow bend',props:(J,P)=>{P.bench('b',[0,0,-.05],{len:1.25,incline:.6,back:.75,seat:.42});dbs(J,P)}});
const standCable={...stand(),root:[0,PY-.02,0],pitch:.25,hp:-.15,legL:{a:[.13,AY,.22],kd:[.1,0,1],tout:.1},legR:{a:[-.13,AY,-.25],kd:[-.1,0,1],tout:.1,pf:.35}};
const cables=(y)=>(J,P)=>{for(const [s,sg] of [['L',1],['R',-1]]){const p=P.tower('t'+s,sg*.9,-.15,y);P.handle('h'+s,s,J);P.cable('c'+s,p,J['W'+s])}};
fly('Cable_Crossover','Cable Crossover',{view:'tq',base:standCable,da:[1,.3,-.15],db:[.12,-.55,.85],props:cables(1.95),cues:['Arms wide, <b>soft elbows</b>','<b>Sweep</b> down and together','<b>✓ Squeeze</b> — hands meet','Open <b>slowly</b>']});
LIB.Cable_Crossover.tl=rep(1.2,.5,1.6,.4,[1,2,3,0]);
fly('Low_Cable_Crossover','Low Cable Crossover',{view:'tq',base:{...standCable,pitch:.05},da:[1,-.55,.05],db:[.12,.35,.9],props:cables(.15),mus:'chest=Upper chest 90 Sweeping up aims at the upper chest|front delt 60 Assist|biceps 20s Hold the elbow bend'});LIB.Low_Cable_Crossover.tl=rep(1.2,.5,1.6,.4,[1,2,3,0]);
fly('Butterfly','Pec Deck (Machine Fly)',{view:'tq',base:{root:[0,.56,0],pitch:-.05,hp:.1,leg:{hip:[1.5,.12,0],knee:1.5,ank:0}},da:[1,0,-.08],db:[.14,0,1],el:.35,cues:['Chest up, <b>back on the pad</b>','<b>Bring</b> the handles together','<b>✓ Squeeze</b>','Open <b>slowly</b>'],
 props(J,P){P.seat('s',[0,0,-.06],{h:.42,back:.05});for(const s of ['L','R']){P.handle('h'+s,s,J);P.cyl('a'+s,J['W'+s],V(s==='L'?.2:-.2,J['W'+s].y,-.25),.02,'frame')}P.box('col',[0,1,-.38],[.15,2,.12],'frame')}});
LIB.Butterfly.tl=rep(1.2,.5,1.6,.4,[1,2,3,0]);

// ---------- shoulders ----------
const SP_M='front delt 90 Lifts the arms overhead — main mover|delts=Side deltoid 65 Assist|triceps 70 Lock the elbows out|traps 40s Rotate the shoulder blades up|abs+obliques=Core 35s No leaning back';
const SP_F=[['Ribs down','Squeeze glutes and abs — don’t lean back.'],['Straight path','Press straight up, head moves through at the top.'],['Full lockout','Arms straight, biceps by the ears.']];
const SP_C=['Brace, <b>ribs down</b>','<b>Press</b> straight up','<b>✓ Lock out</b> overhead','Lower to the <b>chin</b>'];
function spress(id,name,o){const gw=o.gw??.27;const arm=(c,e,pr)=>({c,edc:e,pr:pr??o.pr??2});
 const base=o.base||{...stand(),root:[0,PY-.01,0]};
 const a={...base,...mir(arm(o.ca||[gw,-.02,.1],[1,-.6,.25],o.pra))},b=mir(arm(o.cb||[gw-.07,.53,.0],[1,-.3,0],o.prb));
 return add(id,{name,tempo:'1 · 1 · 2',view:o.view||'tq',wide:o.load==='bar'?.95:0,cues:o.cues||SP_C,mus:mus(o.mus||SP_M),form:o.form||SP_F,keys:{a,b:{...b,...(o.bx||{})}},tl:rep(1.1,.3,1.6,.5,[1,2,3,0]),
  props(J,P){if(o.load==='bar')bar('bar',-.01)(J,P);if(o.load==='db')dbs(J,P);o.props&&o.props(J,P)}})}
spress('Barbell_Shoulder_Press','Standing Barbell Overhead Press',{load:'bar',ca:[.25,-.02,.14],cb:[.22,.55,.02]});
spress('Dumbbell_Shoulder_Press','Standing Dumbbell Shoulder Press',{load:'db',ca:[.3,-.0,.06],cb:[.15,.55,.0]});
const seat=(back=.1)=>({root:[0,.56,0],pitch:-back,hp:back*.8,leg:{hip:[1.5,.15,0],knee:1.45,ank:0}});
spress('Seated_Dumbbell_Press','Seated Dumbbell Press',{load:'db',base:seat(.12),ca:[.3,-.0,.06],cb:[.15,.55,.0],props:(J,P)=>P.bench('b',[0,0,-.05],{incline:PI/2-.12,back:.8,seat:.42})});
spress('Arnold_Dumbbell_Press','Arnold Press',{load:'db',base:seat(.12),ca:[.12,-.02,.18],cb:[.15,.55,.0],pra:0,prb:2,cues:['Palms <b>facing you</b> at the chin','<b>Rotate</b> as you press','<b>✓ Palms forward</b> at the top','Rotate back <b>on the way down</b>'],
 mus:'front delt 90 Main mover — the rotation adds range|delts=Side deltoid 70 Works as the arms open|triceps 65 Lock out|traps 35s Shoulder blades rotate up',props:(J,P)=>P.bench('b',[0,0,-.05],{incline:PI/2-.12,back:.8,seat:.42})});
LIB.Arnold_Dumbbell_Press.keys.a.armL.edc=LIB.Arnold_Dumbbell_Press.keys.a.armR.edc=[.2,-1,.7];
spress('Machine_Shoulder_Military_Press','Machine Shoulder Press',{base:seat(.1),ca:[.3,-.0,.08],cb:[.18,.55,.02],pr:1.4,props:(J,P)=>{P.seat('s',[0,0,-.06],{h:.42,back:.1});for(const s of ['L','R'])P.handle('h'+s,s,J);P.box('fr',[0,1.3,-.3],[.8,.06,.06],'frame');P.box('col',[0,1,-.38],[.12,2,.12],'frame')}});
spress('Shoulder_Press_-_With_Bands','Band Shoulder Press',{ca:[.3,-.0,.06],cb:[.15,.55,.0],pr:1.5,props:(J,P)=>{for(const s of ['L','R'])P.band(s,[J['W'+s],J['A'+s].clone().add(V(0,-.045,.03))])}});
add('Handstand_Push-Ups',{name:'Wall Handstand Push-up',tempo:'2 · 1 · 1',view:'side',cues:['Belly to the wall? <b>Back to the wall</b> here','Lower the head <b>between the hands</b>','<b>✓ Head</b> lightly touches','<b>Press</b> up'],
 mus:mus('front delt 95 Presses your whole body weight|triceps 85 Lock out|delts=Side deltoid 60 Assist|traps 50s Support you at the top|abs+obliques=Core 45s Keep the body straight'),form:[['Hands shoulder-width','About 20–30 cm from the wall.'],['Tripod at the bottom','Head lands slightly in front of the hands.'],['Build up first','Master pike push-ups before trying these.']],
 keys:{a:{root:[0,1.12,-.08],pitch:PI-.08,hp:.25,leg:{hip:[0,.04,0],knee:0,ank:.6},armL:{w:[.27,.03,.12],ed:[.5,0,1],pr:1,hd:[0,0,1]},armR:{w:[-.27,.03,.12],ed:[-.5,0,1],pr:1,hd:[0,0,1]}},b:{root:[0,.84,-.1],pitch:PI-.12}},
 tl:rep(1.5,.3,1.1,.6),props(J,P){P.wall('w',-.32);P.mat('m',[0,0,.1],0,.8)}});
LIB['Handstand_Push-Ups'].cues=['Kick up, <b>heels to the wall</b>','Lower the head <b>between the hands</b>','<b>✓ Head</b> lightly touches','<b>Press</b> up'];
add('Upright_Barbell_Row',{name:'Upright Row',tempo:'1 · 1 · 2',cues:['Hands <b>shoulder-width</b>','<b>Lead with the elbows</b>','<b>✓ Elbows</b> to shoulder height','Lower <b>slowly</b>'],
 mus:mus('delts=Side deltoid 90 Lift the elbows out|traps 80 Lift the shoulder blades|front delt 50 2 Assist|biceps 35s Assist|forearm 30s Grip'),form:[['Wider grip','Shoulder-width is kinder to the shoulders than a narrow grip.'],['Stop at shoulder height','Don’t pull higher.'],['Bar close','Slides up the body.']],
 keys:{a:{...stand(),...mir({c:[.17,-.55,.14],edc:[1,0,-.2],pr:2})},b:{...mir({c:[.14,-.05,.15],edc:[1,.4,-.3],pr:2})}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),wide:.95,props:bar('bar',-.01)});
const RAISE_M='delts=Side deltoid 95 Lift the arm out to the side|traps 40s Upper traps assist above shoulder height|front delt 35 2 Assist|abs+obliques=Core 20s Don’t swing';
add('Side_Lateral_Raise',{name:'Lateral Raise',tempo:'1 · 1 · 3',view:'front',cues:['Slight lean, <b>soft elbows</b>','<b>Raise</b> out to the side','<b>✓ Shoulder height</b> — pinkies level','Lower <b>slowly</b>'],
 mus:mus(RAISE_M),form:[['Lead with the elbows','Hands never higher than the elbows.'],['Stop at shoulder height','No higher.'],['Light and slow','No swinging — 3 seconds down.']],
 keys:{a:{...stand(),pitch:.08,arm:{dv:[.25,-1,.1],el:.25,bd:[0,0,1],pr:1}},b:{arm:{dv:[1,-.05,.12],el:.25,bd:[0,0,1],pr:1.1}}},tl:rep(1,.4,1.8,.4,[1,2,3,0]),props:dbs});
add('Front_Dumbbell_Raise',{name:'Front Raise',tempo:'1 · 1 · 2',view:'side',cues:['Palms <b>down</b>','<b>Raise</b> to eye level','<b>✓ Pause</b>','Lower <b>slowly</b>'],
 mus:mus('front delt 95 Lift the arm forward|delts=Side deltoid 40 2 Assist|chest=Upper chest 35 2 Assist|traps 30s Shoulder blades|abs+obliques=Core 25s No leaning back'),form:[['Straight arms','Soft elbows, no bending.'],['Eye level','Not higher.'],['No swinging','Stay tall.']],
 keys:{a:{...stand(),arm:{dv:[.1,-1,.15],el:.1,bd:[0,1,0],pr:2}},b:{arm:{dv:[.12,.15,1],el:.1,bd:[0,1,0],pr:2}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),props:dbs});
add('Reverse_Flyes',{name:'Bent-Over Reverse Fly',tempo:'1 · 1 · 2',view:'tq',cues:['Hinge — <b>back flat</b>','<b>Open</b> the arms wide','<b>✓ Squeeze</b> the shoulder blades','Lower <b>slowly</b>'],
 mus:mus('delts=Rear deltoid 95 Pull the arms back and out|traps=Middle traps & rhomboids 70 Squeeze the shoulder blades|upper back 40 2 Assist|lower back 35s Hold the bent-over position'),form:[['Flat back','Torso almost parallel to the floor.'],['Soft elbows','Fixed slight bend.'],['Lead with the pinkies','Thumbs point slightly down.']],
 keys:{a:{root:[0,.84,-.2],pitch:1.2,hp:-.45,hlv:.15,...stance(.13,0,.12,[.2,0,1]),arm:{dv:[.12,-1,0],el:.3,bd:[0,0,1],pr:1}},b:{arm:{dv:[1,-.05,.05],el:.3,bd:[0,0,1],pr:1}}},tl:rep(1,.5,1.6,.5,[1,2,3,0]),props:dbs});
add('Reverse_Machine_Flyes',{name:'Reverse Pec Deck',tempo:'1 · 1 · 2',view:'tq',cues:['Chest <b>on the pad</b>','<b>Pull</b> the arms back wide','<b>✓ Squeeze</b>','Return <b>slowly</b>'],mus:LIB.Reverse_Flyes.mus,form:[['Chest on the pad','Sit facing the machine.'],['Arms at shoulder height','Straight with soft elbows.'],['Don’t shrug','Shoulders stay down.']],
 keys:{a:{root:[0,.56,0],pitch:.12,hp:0,leg:{hip:[1.5,.15,0],knee:1.45,ank:0},arm:{dv:[.14,0,1],el:.15,bd:[0,0,1],pr:2}},b:{arm:{dv:[1,0,-.25],el:.15,bd:[0,0,1],pr:2}}},tl:rep(1,.5,1.6,.5,[1,2,3,0]),
 props(J,P){P.seat('s',[0,0,-.06],{h:.42});P.box('cp',[0,1,.25],[.3,.45,.08],'pad');P.box('col',[0,.6,.35],[.1,1.2,.1],'frame');for(const s of ['L','R'])P.handle('h'+s,s,J)}});
add('Face_Pull',{name:'Face Pull',tempo:'1 · 1 · 2',view:'tq',cues:['Rope at <b>face height</b>','<b>Pull</b> to the face, elbows high','<b>✓ Thumbs back</b> — rotate out','Return <b>slowly</b>'],
 mus:mus('delts=Rear deltoid 90 Pull the arms back|traps=Middle traps & rhomboids 75 Squeeze the shoulder blades|upper back=Rotator cuff 60 Rotate the arms out|biceps 25s Assist'),form:[['Elbows high','Level with or above the hands.'],['Pull apart','Hands end beside the ears.'],['Light weight','Good posture matters more than load.']],
 keys:{a:{...stand(),pitch:-.05,legL:{a:[.12,AY,.18],kd:[.1,0,1],tout:.1},legR:{a:[-.12,AY,-.18],kd:[-.1,0,1],tout:.1},...mir({c:[.08,.02,.58],edc:[1,0,-.2],pr:1})},b:mir({c:[.26,.14,.12],edc:[1,.25,-.5],pr:.6})},tl:rep(1,.6,1.6,.5,[1,2,3,0]),
 props(J,P){const p=P.tower('t',0,1.05,1.55);const k=mid(J).add(V(0,0,.12));P.cable('c',p,k);P.line('r1',k,J.WL);P.line('r2',k,J.WR)}});
add('Cable_Seated_Lateral_Raise',{name:'Cable Lateral Raise',tempo:'1 · 1 · 2',view:'front',aside:{L:1,R:.2},cues:['Cable <b>across the body</b>','<b>Raise</b> out to the side','<b>✓ Shoulder height</b>','Lower <b>slowly</b>'],
 mus:mus(RAISE_M),form:[['Stand side-on','The cable runs low in front of your body.'],['Soft elbow','Lead with the elbow.'],['Constant tension','The cable keeps tension at the bottom too.']],
 keys:{a:{...stand(),roll:.05,armL:{dv:[-.12,-1,.12],el:.15,bd:[0,0,1],pr:1},armR:{pc:[-.3,-.05,.04],edc:[.5,-1,-.3],pr:1}},b:{armL:{dv:[1,-.05,.12],el:.15,bd:[0,0,1],pr:1}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
 props(J,P){const p=P.tower('t',-.55,0,.12);P.handle('h','L',J);P.cable('c',p,J.WL)}});
add('Band_Pull_Apart',{name:'Band Pull-Apart',tempo:'1 · 1 · 2',view:'tq',cues:['Arms straight, <b>shoulder height</b>','<b>Pull apart</b> to a T','<b>✓ Squeeze</b> the shoulder blades'],
 mus:mus('delts=Rear deltoid 85 Pull the arms out and back|traps=Middle traps & rhomboids 80 Squeeze the shoulder blades|upper back 35 2 Assist'),form:[['Straight arms','Soft elbows, arms at shoulder height.'],['Shoulders down','Don’t shrug.'],['Slow return','Don’t let the band snap back.']],
 keys:{a:{...stand(),arm:{dv:[.14,-.02,1],el:.05,bd:[0,1,0],pr:2}},b:{arm:{dv:[1,-.02,-.08],el:.05,bd:[0,1,0],pr:2}}},tl:rep(1,.5,1.4,.5,[1,2,0,0]),
 props(J,P){P.band('b',[J.WL.clone().add(V(0,-.03,0)),J.WR.clone().add(V(0,-.03,0))],.008)}});
add('Lateral_Raise_-_With_Bands',{...LIB.Side_Lateral_Raise,name:'Band Lateral Raise',props(J,P){for(const s of ['L','R'])P.band(s,[J['W'+s],J['A'+s].clone().add(V(0,-.045,.03))])}});
add('External_Rotation_with_Band',{name:'Band External Rotation',tempo:'1 · 1 · 2',view:'front',aside:{L:1,R:.15},cues:['Elbow <b>at your side</b>, 90°','<b>Rotate</b> the hand out','<b>✓ Pause</b>','Return <b>slowly</b>'],
 mus:mus('upper back=Rotator cuff 95 Infraspinatus and teres minor rotate the arm out|delts=Rear deltoid 40 2 Assist|traps 25s Keep the shoulder blade back'),form:[['Elbow pinned','A rolled towel under the arm helps.'],['Forearm level','Only rotate — don’t lift.'],['Light band','Small muscles, light load.']],
 keys:{a:{...stand(),armL:{dv:[.05,-1,0],el:1.55,bd:[-.6,0,1],pr:1},armR:{sh:[0,.06,0],el:.2,pr:1}},b:{armL:{dv:[.05,-1,0],el:1.55,bd:[1,0,.35],pr:1}}},tl:rep(1,.5,1.4,.5,[1,2,3,0]),
 props(J,P){P.band('b',[J.WL,V(-.7,1.05,.1)]);P.box('post',[-.75,.6,.1],[.06,1.2,.06],'frame')}});

// ---------- rows ----------
const ROW_M='upper back 90 Pull the elbows back|traps=Middle traps & rhomboids 75 Squeeze the shoulder blades|delts=Rear deltoid 55 2 Assist|biceps 50 2 Bend the elbows|lower back 50s Hold the hinge|forearm 40s Grip';
const ROW_F=[['Flat back','Hinge until the torso is about 45° or lower. Keep it there.'],['Pull to the belly','Elbows drive back past your ribs.'],['No jerking','The torso stays still.']];
const ROW_C=['Hinge, <b>arms long</b>','<b>Pull</b> to the lower ribs','<b>✓ Squeeze</b> the shoulder blades','Lower <b>slowly</b>'];
function row(id,name,o){const R=o.root||[0,.84,-.22],pt=o.p??1.15;const N=tp(R,pt);const below=(y)=>N[1]-.56*(y??1);
 const sh=s=>[s*(o.gw??.24),N[1]-.53,N[2]+.02],top=s=>{const r=tp(R,pt,.24,.2);return [s*(o.gw2??.24),r[1]-.02,r[2]]};
 const arm=(s,w,e)=>({w,ed:[s*(o.flare??.25),.3,-1],pr:o.pr??2});
 const base={root:R,pitch:pt,hp:-.5,hlv:.15,...stance(.13,0,.12,[.2,0,1]),...(o.base||{})};
 return add(id,{name,tempo:'1 · 1 · 2',view:o.view||'tq',wide:o.load==='bar'?.95:0,cues:o.cues||ROW_C,mus:mus(o.mus||ROW_M),form:o.form||ROW_F,
  keys:{a:{...base,armL:arm(1,sh(1)),armR:arm(-1,sh(-1))},b:{armL:arm(1,top(1)),armR:arm(-1,top(-1))}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
  props(J,P){if(o.load==='bar')bar('bar',-.01)(J,P);if(o.load==='db')dbs(J,P);o.props&&o.props(J,P)}})}
row('Bent_Over_Barbell_Row','Bent-Over Barbell Row',{load:'bar'});
row('Bent_Over_Two-Dumbbell_Row','Bent-Over Dumbbell Row',{load:'db',gw:.2,gw2:.2,pr:1});
row('T-Bar_Row_with_Handle','T-Bar Row',{gw:.07,gw2:.09,pr:1,flare:.15,mus:'upper back 90 Pull the elbows back|traps=Middle traps & rhomboids 75 Squeeze the shoulder blades|biceps 50 2 Assist|lower back 50s Hold the hinge|forearm 40s Grip',
 props(J,P){const c=mid(J).add(V(0,-.06,0));P.cyl('bar',V(0,.03,-1.15),c.clone().addScaledVector(V().subVectors(c,V(0,.03,-1.15)).normalize(),.4),.022,'chrome');P.box('h',c,[.24,.03,.03],'metal');P.disc('p',c.clone().addScaledVector(V().subVectors(c,V(0,.03,-1.15)).normalize(),.25),.2,.06,V().subVectors(c,V(0,.03,-1.15)))}});
add('One-Arm_Dumbbell_Row',{name:'One-Arm Dumbbell Row',tempo:'1 · 1 · 2',view:[2.2,.25],aside:{L:.15,R:1},cues:['Hand and knee <b>on the bench</b>','<b>Pull</b> the elbow to the hip','<b>✓ Squeeze</b>','Lower — <b>full stretch</b>'],
 mus:mus('upper back 90 Pull the elbow back|traps=Middle traps & rhomboids 65 Squeeze the shoulder blade|biceps 50 2 Assist|delts=Rear deltoid 45 2 Assist|obliques 30s Stop the torso twisting|forearm 35s Grip'),
 form:[['Flat back','Torso about parallel to the floor.'],['Elbow to the hip','Pull in an arc back toward the hip, not straight up.'],['No twisting','Shoulders stay square to the floor.']],
 keys:{a:{root:[.06,.93,-.12],pitch:1.42,hp:-.6,legL:{hip:[1.42,.02,0],knee:1.5,ank:.4},legR:{a:[-.24,AY,-.12],kd:[-.1,0,1],tout:.1},armL:{w:[.22,.47,.42],ed:[.3,0,-1],pr:1,hd:[0,-.3,1]},armR:{w:[-.2,.47,.4],ed:[-.2,.3,-1],pr:1}},
  b:{armR:{w:[-.19,.86,.1],ed:[-.1,1,-1],pr:1}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
 props(J,P){P.bench('b',[.2,0,.08],{len:1.25});P.db('d','R',J)}});
add('Dumbbell_Incline_Row',{name:'Chest-Supported Dumbbell Row',tempo:'1 · 1 · 2',view:[1.4,.2],cues:['Chest <b>on the pad</b>','<b>Pull</b> the elbows back','<b>✓ Squeeze</b>','Lower <b>slowly</b>'],
 mus:mus('upper back 85 Pull the elbows back|traps=Middle traps & rhomboids 80 Squeeze the shoulder blades|delts=Rear deltoid 50 2 Assist|biceps 45 2 Assist|forearm 35s Grip'),form:[['Chest stays on','No lifting off the pad to cheat.'],['Full stretch','Let the arms hang long at the bottom.'],['Squeeze','Pause with the elbows back.']],
 keys:{a:{root:[0,.68,-.15],pitch:PI/4+.05,hp:-.4,legL:{a:[.15,AY,-.5],kd:[.1,0,1],pf:.6},legR:{a:[-.15,AY,-.5],kd:[-.1,0,1],pf:.6},armL:{w:[.2,.43,.42],ed:[.3,0,-1],pr:1},armR:{w:[-.2,.43,.42],ed:[-.3,0,-1],pr:1}},
  b:{armL:{w:[.21,.76,.18],ed:[.3,.6,-1],pr:1},armR:{w:[-.21,.76,.18],ed:[-.3,.6,-1],pr:1}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
 props(J,P){P.bench('b',[0,0,.02],{incline:PI/4,back:.8,seat:.36,yaw:PI});dbs(J,P)}});
add('Seated_Cable_Rows',{name:'Seated Cable Row',tempo:'1 · 1 · 2',view:'side',cues:['Sit tall, <b>arms long</b>','<b>Pull</b> to the belly','<b>✓ Squeeze</b> the shoulder blades','Return <b>slowly</b>'],
 mus:mus('upper back 85 Pull the elbows back|traps=Middle traps & rhomboids 80 Squeeze the shoulder blades|biceps 50 2 Assist|delts=Rear deltoid 45 2 Assist|lower back 35s Sit tall|forearm 35s Grip'),form:[['Chest up','Torso stays nearly upright — only a small lean.'],['Elbows close','Pull along your sides.'],['Don’t round forward','Let the shoulders reach a little, not the lower back.']],
 keys:{a:{root:[0,.5,-.1],pitch:.18,hp:-.1,legL:{a:[.12,.3,.58],toe:[0,.8,.6],kd:[.1,1,.3]},legR:{a:[-.12,.3,.58],toe:[0,.8,.6],kd:[-.1,1,.3]},...mir({c:[.09,-.2,.55],edc:[.2,-1,-.4],pr:1}),sh:{pro:.03}},
  b:{pitch:-.04,...mir({c:[.12,-.3,.06],edc:[.2,-.3,-1],pr:1}),sh:{pro:-.02}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),
 props(J,P){P.box('seat',[0,.42,-.1],[.36,.06,.9]);P.box('leg',[0,.2,-.1],[.1,.4,.1],'frame');P.box('fp',[0,.25,.72],[.5,.3,.05],'frame',[-.6,0,0]);const k=mid(J);const pul=V(0,.4,1.05);P.box('st',[0,.6,1.12],[.2,1.2,.12],'frame');P.cable('c',pul,k);P.box('hd',k,[.12,.03,.03],'metal')}});
add('Seated_One-arm_Cable_Pulley_Rows',{...LIB.Seated_Cable_Rows,name:'Single-Arm Cable Row',aside:{L:1,R:.2},
 keys:{a:{...LIB.Seated_Cable_Rows.keys.a,twist:-.15,armL:{c:[.05,-.2,.58],edc:[.2,-1,-.4],pr:1},armR:{pc:[-.22,.05,.1],edc:[-.4,-1,-.6],pr:1}},b:{pitch:-.04,twist:.2,armL:{c:[.14,-.3,.06],edc:[.2,-.3,-1],pr:1}}},
 props(J,P){P.box('seat',[0,.42,-.1],[.36,.06,.9]);P.box('leg',[0,.2,-.1],[.1,.4,.1],'frame');P.box('fp',[0,.25,.72],[.5,.3,.05],'frame',[-.6,0,0]);P.box('st',[0,.6,1.12],[.2,1.2,.12],'frame');P.cable('c',V(0,.4,1.05),J.WL);P.handle('h','L',J)}});
add('Inverted_Row',{name:'Inverted Row',tempo:'1 · 1 · 2',view:'side',cues:['Body <b>straight</b>, arms long','<b>Pull</b> the chest to the bar','<b>✓ Squeeze</b> the shoulder blades','Lower <b>slowly</b>'],
 mus:mus('upper back 85 Pull you up to the bar|traps=Middle traps & rhomboids 80 Squeeze the shoulder blades|biceps 55 2 Bend the elbows|delts=Rear deltoid 45 2 Assist|abs+glutes=Core & glutes 40s Body stays a plank'),
 form:[['Plank body','Heels to head in one line.'],['Chest to the bar','Pull until the bar touches the lower chest.'],['Easier','Bend the knees or raise the bar.']],
 keys:(()=>{const A=[0,.08,.95],r=L0+.03;const mk=phi=>{const th=phi-PI/2,up=[0,Math.cos(th),Math.sin(th)];const root=[0,A[1]+(-up[1])*-r*0+up[1]*0,0];
   const P=[0,A[1]-up[1]*r*-1,A[2]-up[2]*r*-1];return {root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:.2,leg:{hip:[0,.04,0],knee:0,ank:-.2}}};
  const a=mk(.36),b=mk(.62);const n=tp(a.root,a.pitch,.5,0),an=[0,Math.cos(a.pitch+PI/2)*0-Math.sin(a.pitch),Math.cos(a.pitch)];const by=n[1]+.56+.02,bz=n[2]+.0;
  const arm=s=>({w:[s*.3,by,bz],ed:[s*.35,-1,.3],pr:2});a.armL=arm(1);a.armR=arm(-1);b.armL=arm(1);b.armR=arm(-1);return {a,b}})(),
 tl:rep(1,.4,1.6,.5,[1,2,3,0]),props(J,P){const y=J.WL.y+.02;P.bar('b',V(0,y,J.WL.z),V(1,0,0),'pole');for(const s of [-1,1])P.cyl('p'+s,V(s*.7,0,J.WL.z),V(s*.7,y,J.WL.z),.03,'frame')}});
const shrug=(id,name,load)=>add(id,{name,tempo:'1 · 2 · 2',view:'front',cues:['Arms <b>long</b>','<b>Shrug</b> straight up','<b>✓ Hold</b> at the top','Lower <b>slowly</b>'],
 mus:mus('traps 95 Lift the shoulder blades|forearm 50s Grip|upper back 20s Steady'),form:[['Straight up','No rolling the shoulders.'],['Arms straight','Don’t bend the elbows.'],['Pause','Hold for 1–2 seconds at the top.']],
 keys:{a:{...stand(),...(load==='bar'?mir({c:[.25,-.58,.12],edc:[.3,-1,-.3],pr:2}):{arm:{sh:[0,.09,0],el:.05,pr:1}}),sh:{elev:-.01}},b:{sh:{elev:.075}}},tl:rep(.8,.9,1.2,.5,[1,2,3,0]),wide:load==='bar'?.95:0,
 props:load==='bar'?bar('bar',-.01):dbs});
shrug('Barbell_Shrug','Barbell Shrug','bar');shrug('Dumbbell_Shrug','Dumbbell Shrug','db');

// ---------- vertical pulls ----------
const hang=(f,o={})=>{const by=o.by??2.3,gw=o.gw??.3;const ry=by-.58-.53+(.52*f)-(o.drop??0);return {root:[0,ry,-.03-.04*f],pitch:-.08-.12*f,hp:-.15*f,leg:{hip:[.15,.03,0],knee:.55,ank:.5},legR:{hip:[.15,-.02,0],knee:.7,ank:.5},
 armL:{w:[gw,by-.03,0],ed:[o.ed??.8,-1,-.3],pr:o.pr??2,hd:[0,1,0]},armR:{w:[-gw,by-.03,0],ed:[-(o.ed??.8),-1,-.3],pr:o.pr??2,hd:[0,1,0]},sh:{elev:f<.05?.05:0}}};
const PULL_M='upper back 95 Pull the elbows down — the main mover|biceps 60 Bend the elbows|traps=Middle & lower traps 55 2 Pull the shoulder blades down|delts=Rear deltoid 40 2 Assist|forearm 50s Grip|abs 30s Keep the legs still';
const PULL_F=[['Start from a dead hang','Arms straight, then pull the shoulders down first.'],['Chin over the bar','Without craning the neck.'],['No swinging','Legs still, lower all the way.']];
const PULL_C=['<b>Shoulders down</b>, then pull','<b>✓ Chin</b> over the bar','Lower <b>all the way</b>','Dead hang'];
const pull=(id,name,o={})=>add(id,{name,tempo:'1 · 1 · 2',view:'tq',cues:o.cues||PULL_C,mus:mus(o.mus||PULL_M),form:o.form||PULL_F,keys:{a:hang(0,o),b:hang(1,o)},tl:rep(1.1,.4,1.6,.6,[0,1,2,3]),
 props(J,P){P.pullbar('pb',(o.by??2.3),.7);o.props&&o.props(J,P)}});
pull('Pullups','Pull-up');
pull('Chin-Up','Chin-up',{gw:.17,pr:0,ed:.3,mus:'upper back 90 Pull the elbows down|biceps 80 Palms toward you — the biceps work harder|traps=Middle & lower traps 50 2 Shoulder blades down|forearm 45s Grip|abs 30s Legs still',form:[['Palms facing you','Shoulder-width grip.'],['Full range','Dead hang to chin over the bar.'],['Elbows in front','Pull them down toward your ribs.']]});
pull('Band_Assisted_Pull-Up','Band-Assisted Pull-up',{props(J,P){const k=J.KL.clone().lerp(J.KR,.5);P.band('b',[V(-.08,2.28,0),k.clone().add(V(0,-.04,.04)),V(.08,2.28,0)],.012)},form:[['Knee in the band','Loop it over the bar, one knee or foot in.'],['Lighter band over time','Progress to a thinner band.'],['Full range','Dead hang to chin over the bar.']]});
add('Scapular_Pull-Up',{name:'Scapular Pull-up',tempo:'1 · 2 · 1',view:'side',cues:['Dead hang, <b>arms straight</b>','<b>Pull the shoulders down</b> — not the elbows','<b>✓ Hold</b>','Relax <b>slowly</b>'],
 mus:mus('traps=Lower traps 85 Pull the shoulder blades down|upper back 60 Assist|forearm 50s Grip'),form:[['Arms stay straight','Only the shoulder blades move.'],['Small movement','Your body rises a few centimetres.'],['Builds pull-ups','A key first step.']],
 keys:{a:{...hang(0),sh:{elev:.06}},b:{...hang(0,{drop:-.06}),sh:{elev:-.03}}},tl:rep(.8,1,1,.6,[1,2,3,0]),props(J,P){P.pullbar('pb',2.3,.7)}});
const SEAT_PD={root:[0,.52,0],leg:{hip:[1.5,.15,0],knee:1.5,ank:0}};
const pdProps=(attach='bar')=>(J,P)=>{P.seat('s',[0,0,-.05],{h:.4});const c=mid(J).add(V(0,.05,0));if(attach==='bar')P.bar('p',c,V().subVectors(J.WL,J.WR),'pole');else P.box('v',c,[.1,.05,.03],'metal');P.cable('c',c,V(0,2.2,c.z));P.box('top',[0,2.25,-.05],[.5,.1,.5],'frame');P.box('col',[0,1.1,-.35],[.1,2.2,.1],'frame');P.box('pad',[0,.66,.25],[.4,.07,.09])};
const pd=(id,name,gw,pr,o={})=>add(id,{name,tempo:'2 · 1 · 2',cues:LIB['Wide-Grip_Lat_Pulldown'].cues,mus:mus(o.mus||'upper back 95 Pull the elbows down|biceps 60 Bend the elbows|traps=Middle traps & rhomboids 50 2 Squeeze the shoulder blades|delts=Rear deltoid 35 2 Assist|forearm 35s Grip'),form:o.form||LIB['Wide-Grip_Lat_Pulldown'].form,
 keys:{a:{...SEAT_PD,pitch:-.1,hp:-.15,armL:{w:[gw,1.72,.08],ed:[1,0,-.2],pr},armR:{w:[-gw,1.72,.08],ed:[-1,0,-.2],pr}},b:{pitch:-.24,hp:-.25,armL:{w:[gw,1.2,.22],ed:[.4,-1,-.6],pr},armR:{w:[-gw,1.2,.22],ed:[-.4,-1,-.6],pr}}},tl:rep(1.2,.35,1.5,.5),props:pdProps(o.att)});
pd('Close-Grip_Front_Lat_Pulldown','Close-Grip Lat Pulldown',.16,2);
pd('Underhand_Cable_Pulldowns','Reverse-Grip Lat Pulldown',.15,0,{mus:'upper back 90 Pull the elbows down|biceps 75 Underhand grip — the biceps help more|traps=Middle traps & rhomboids 45 2 Squeeze|forearm 35s Grip'});
pd('V-Bar_Pulldown','V-Bar Lat Pulldown',.05,1,{att:'v'});
add('Straight-Arm_Pulldown',{name:'Straight-Arm Pulldown',tempo:'1 · 1 · 2',view:'side',cues:['Arms straight, <b>slight hinge</b>','<b>Sweep</b> the bar to the thighs','<b>✓ Squeeze</b> the lats','Return <b>slowly</b>'],
 mus:mus('upper back 95 Pull the straight arms down|triceps=Triceps (long head) 40 2 Assist|abs+obliques=Core 35s Keep the torso still|forearm 30s Grip'),form:[['Arms stay straight','Soft elbows, fixed.'],['Torso still','Slight forward lean, no rocking.'],['Squeeze at the thighs','Pause with the bar touching the legs.']],
 keys:{a:{...stand(),root:[0,PY-.03,-.03],pitch:.35,hp:-.2,arm:{dv:[.15,.55,1],el:.1,bd:[0,1,0],pr:2}},b:{arm:{dv:[.15,-1,.35],el:.1,bd:[0,1,0],pr:2}}},tl:rep(1,.5,1.6,.4,[1,2,3,0]),
 props(J,P){const p=P.tower('t',0,.9,2);const c=mid(J).addScaledVector(V().subVectors(J.WL,J.EL).normalize(),.04);P.bar('b',c,V(1,0,0),'stick').scale.set(.45,1,1);P.cable('c',p,c)}});

// ---------- biceps ----------
const CU_M='biceps 95 Bend the elbow — the main mover|forearm=Brachioradialis & forearm 55 Assist and grip|front delt 15s Keep the upper arm still|abs+obliques=Core 15s No swinging';
const CU_F=[['Elbows pinned','Upper arms stay at your sides — only the forearms move.'],['Full range','Arms straight at the bottom, squeeze at the top.'],['No swinging','If you have to swing, it is too heavy.']];
const CU_C=['Curl up — <b>elbows pinned</b>','<b>✓ Squeeze</b> at the top','Lower <b>slowly</b>','<b>Full stretch</b> at the bottom'];
const curl=(id,name,o)=>add(id,{name,tempo:'2 · 1 · 3',view:o.view||'tq',cues:o.cues||CU_C,mus:mus(o.mus||CU_M),form:o.form||CU_F,keys:{a:{...(o.base||stand()),...(o.a||{arm:{sh:[.04,.06,0],el:.12,pr:o.pr??0}})},b:o.b||{arm:{sh:[.1,.06,0],el:2.3,pr:o.pr??0}}},tl:rep(1,.35,1.6,.45),props:o.props,wide:o.wide});
curl('Barbell_Curl','Barbell Curl',{a:{arm:{sh:[.04,.12,0],el:.12,pr:0}},b:{arm:{sh:[.12,.12,0],el:2.25,pr:0}},props:bar('bar',-.01),wide:.95});
curl('EZ-Bar_Curl','EZ-Bar Curl',{a:{arm:{sh:[.04,.08,0],el:.12,pr:.4}},b:{arm:{sh:[.12,.08,0],el:2.25,pr:.4}},props:bar('ez',-.01)});
curl('Reverse_Barbell_Curl','Reverse-Grip Barbell Curl',{pr:2,a:{arm:{sh:[.04,.12,0],el:.12,pr:2}},b:{arm:{sh:[.12,.12,0],el:2.15,pr:2}},props:bar('bar',-.01),wide:.95,mus:'forearm=Brachioradialis & forearm 85 Palms down shifts work to the forearm|biceps=Biceps & brachialis 75 Bend the elbow|front delt 15s Upper arm still'});
curl('Hammer_Curls','Hammer Curl',{pr:1,props:dbs,mus:'biceps=Brachialis & biceps 85 Bend the elbow|forearm=Brachioradialis 80 Neutral grip — the forearm works hard|front delt 15s Upper arm still',form:[['Thumbs up','Palms face each other the whole rep.'],['Elbows pinned','Only the forearms move.'],['Slow down','3 seconds lowering.']]});
curl('Standing_Biceps_Cable_Curl','Cable Curl',{a:{arm:{sh:[.08,.1,0],el:.15,pr:0}},b:{arm:{sh:[.14,.1,0],el:2.25,pr:0}},props(J,P){const p=P.tower('t',0,.55,.12);const c=mid(J).addScaledVector(V().subVectors(J.WL,J.EL).normalize(),.03);P.bar('b',c,V(1,0,0),'stick').scale.set(.3,1,1);P.cable('c',p,c)}});
curl('Cable_Hammer_Curls_-_Rope_Attachment','Cable Rope Hammer Curl',{pr:1,a:{arm:{sh:[.06,.05,0],el:.15,pr:1}},b:{arm:{sh:[.14,.05,0],el:2.2,pr:1}},mus:'biceps=Brachialis & biceps 85 Bend the elbow|forearm=Brachioradialis 75 Neutral grip|front delt 15s Upper arm still',props(J,P){const p=P.tower('t',0,.55,.12);const k=mid(J).add(V(0,-.08,.02));P.cable('c',p,k);P.line('r1',k,J.WL);P.line('r2',k,J.WR)}});
curl('Preacher_Curl','Preacher Curl',{view:'side',base:{root:[0,.56,-.12],pitch:.2,hp:-.1,leg:{hip:[1.45,.15,0],knee:1.4,ank:0}},a:{arm:{dv:[.1,-.62,1],el:.25,bd:[0,1,.3],pr:0}},b:{arm:{dv:[.1,-.62,1],el:2.1,bd:[0,1,.3],pr:0}},
 mus:'biceps 95 Upper arm fixed on the pad — strict biceps work|forearm 45 2 Assist and grip',form:[['Armpits on the pad','Upper arms flat on the pad.'],['Don’t lock out hard','Stop just short of straight at the bottom.'],['Slow down','The stretch is the hardest part.']],
 props(J,P){P.seat('s',[0,0,-.12],{h:.46});const e=J.EL.clone().lerp(J.ER,.5);P.box('pad',e.clone().add(V(0,.06,.02)),[.46,.05,.32],'pad',[-.62,0,0]);P.box('col',[0,.5,.15],[.08,1,.08],'frame');bar('ez',-.01)(J,P)}});
curl('Incline_Dumbbell_Curl','Incline Dumbbell Curl',{view:'side',base:{root:[0,.56,0],pitch:-PI/4+.05,hp:.35,legL:{a:[.15,AY,.42],kd:[.2,.5,1]},legR:{a:[-.15,AY,.42],kd:[-.2,.5,1]}},a:{arm:{dv:[.08,-.75,-.6],el:.1,bd:[0,0,1],pr:0}},b:{arm:{dv:[.08,-.75,-.6],el:2.15,bd:[0,0,1],pr:0}},
 mus:'biceps 95 Arms behind the body stretch the long head|forearm 45 2 Assist|front delt 15s Upper arm still',form:[['Arms hang straight down','Behind the line of your body.'],['Elbows still','They don’t swing forward as you curl.'],['Head on the pad','Back flat on the bench.']],
 props(J,P){P.bench('b',[0,0,-.02],{incline:PI/4,back:.8,seat:.4});dbs(J,P)}});
curl('Concentration_Curls','Concentration Curl',{view:[.5,.15],base:{root:[0,.54,-.05],pitch:.65,hp:-.4,legL:{a:[.3,AY,.4],kd:[.6,0,1],tout:.4},legR:{a:[-.3,AY,.4],kd:[-.6,0,1],tout:.4}},
 a:{armR:{dv:[-.12,-1,.12],el:.15,bd:[-.4,0,1],pr:0},armL:{pc:[.22,.05,.38],edc:[.6,-.3,-.2],pr:1}},b:{armR:{dv:[-.12,-1,.12],el:2.2,bd:[-.4,.2,1],pr:0}},aside:{L:.2,R:1},
 mus:'biceps 95 Strict — the upper arm is braced on the leg|forearm 40 2 Assist and grip',form:[['Elbow on the inner thigh','Brace the back of the upper arm.'],['Curl to the shoulder','Twist the pinky up a little at the top.'],['Slow down','Control every rep.']],
 props(J,P){P.bench('b',[0,0,-.1],{yaw:PI/2,len:1.2});P.db('d','R',J)}});
LIB.Concentration_Curls.aside={L:.2,R:1};
