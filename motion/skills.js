// Calisthenics skill ladders (ids L_<skill>_<step>) — mostly built from existing motions.
import {V,DIM,LEN} from './engine.js';
import {add,mus,stance,stand,rep,hold,d,LIB,tp} from './lib.js';
import {PRONE,SUP,plankKey} from './core.js';
const {PY,AY,HX}=DIM;const PI=Math.PI,S=Math.sin,C=Math.cos;const L0=LEN.th+LEN.sh;
const mir=a=>({armL:a,armR:a});
const alias=(id,base,name,o={})=>{const b=LIB[base];if(!b)throw Error('no '+base);return add(id,{...b,_K:undefined,name,...o})};
const holdTL=(c=[0,1])=>[[1.2,'a','b',c[0]],[3.5,'b','b',c[1]],[.9,'b','a',c[0]]];
const slowNeg=spec=>[[.4,'b','b',0],[4,'b','a',1,x=>x],[.6,'a','a',2],[.6,'a','b',2]];
const NEG_C=['Start at the <b>top</b>','Lower <b>slowly</b> — 4–5 s','Reset at the top'];

// ----- pull-up ladder -----
const PB=2.3;
const hangK=(f,o={})=>{const gw=o.gw??.3;return {root:[0,PB-.58-.53+.52*f+(o.dy||0),-.03-.04*f],pitch:-.08-.12*f,hp:-.15*f,leg:o.leg||{hip:[.15,.03,0],knee:.55,ank:.5},legR:o.legR||(o.leg?undefined:{hip:[.15,-.02,0],knee:.7,ank:.5}),
 armL:{w:[gw,PB-.03,0],ed:[o.ed??.8,-1,-.3],pr:2,hd:[0,1,0]},armR:{w:[-(o.gwR??gw),PB-.03,0],ed:[-(o.ed??.8),-1,-.3],pr:2,hd:[0,1,0]},sh:{elev:f<.05?(o.passive?.06:.02):0}}};
const barP=(J,P)=>P.pullbar('pb',PB,.7);
add('L_pull_0',{name:'Dead Hang',tempo:'hold',view:'tq',cues:['Grab the bar, <b>hang long</b>','<b>Breathe</b> — relax the shoulders'],mus:mus('forearm 90 Grip — holds your whole weight|upper back 50 2 Stretched and supporting|traps 30s Shoulders'),
 form:[['Overhand grip','Shoulder-width or a bit wider.'],['Relaxed hang','Arms straight, let the body hang.'],['Feet off the floor','Bend the knees if the bar is low.']],keys:{a:hangK(0,{passive:1}),b:hangK(0,{passive:1,dy:-.005})},tl:[[1.6,'a','b',0],[1.6,'b','a',1]],props:barP,eff:()=>1});
alias('L_pull_1','Scapular_Pull-Up','Scapular Pulls');
alias('L_pull_2','Band_Assisted_Pull-Up','Band-Assisted Pull-ups');
alias('L_pull_3','Pullups','Negative Pull-ups',{tl:[[.5,'b','b',0],[4.5,'b','a',1,x=>x],[.5,'a','a',2],[.8,'a','b',2]],cues:['Jump or step to the <b>top</b>','Lower <b>slowly</b> — 4–5 s','Step back up'],form:[['Start at the top','Chin over the bar — jump or use a box.'],['Slow all the way','Fight the lowering for 4–5 seconds.'],['Full hang','Finish with straight arms.']]});
alias('L_pull_4','Pullups','Pull-ups');
alias('L_pull_5','Pullups','L-Sit Pull-ups',{keys:{a:hangK(0,{leg:{hip:[1.5,.04,0],knee:.05,ank:.4}}),b:hangK(1,{leg:{hip:[1.5,.04,0],knee:.05,ank:.4}})},mus:mus('upper back 95 Pull you up|abs 75 Hold the legs straight out|quads=Hip flexors 75 Lift the legs|biceps 60 Bend the elbows|forearm 50s Grip')});
alias('L_pull_6','Pullups','Archer Pull-ups',{keys:{a:hangK(0,{gw:.62}),b:{...hangK(1,{gw:.62}),root:[.3,PB-.58-.53+.48,-.05],roll:.15,armR:{w:[-.62,PB-.03,0],ed:[-1,-.2,0],pr:2,hd:[0,1,0]}}},cues:['Wide grip','<b>Pull</b> to one hand — other arm straight','Lower, switch sides'],
 mus:mus('upper back 95 The pulling side does most of the work|biceps 70 Pulling arm|traps=Lower traps 50 2 Shoulder blades down|forearm 55s Grip')});

// ----- push-up ladder -----
add('L_push_0',{name:'Wall Push-up',tempo:'2 · 1 · 2',view:'side',cues:['Hands on the wall, <b>body straight</b>','Lower the chest <b>to the wall</b>','<b>Push</b> back'],
 mus:mus('chest 70 Pushes you away from the wall|triceps 55 Lock out|front delt 45 2 Assist|abs 20s Body straight'),form:[['Hands at shoulder height','Slightly wider than the shoulders.'],['Straight line','Heels to head.'],['Step back for more','The further the feet, the harder.']],
 keys:(()=>{const mk=(phi)=>{const th=phi,up=[0,C(th),S(th)];const A=[0,AY+.02,-.5];const r=L0+.03;return {root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:-.05,legL:{a:[.12,AY,-.5],pf:.35,kd:[0,0,1]},legR:{a:[-.12,AY,-.5],pf:.35,kd:[0,0,1]}}};
  const a=mk(.42),b=mk(.62);const n=tp(a.root,a.pitch);const w=s=>({w:[s*.26,n[1]-.04,.32],ed:[s*.5,-.4,-1],pr:1.2,hd:[0,1,.1]});a.armL=w(1);a.armR=w(-1);b.armL=w(1);b.armR=w(-1);return {a,b}})(),tl:rep(1.3,.3,1,.5,[1,1,2,0]),props:(J,P)=>P.wall('w',.38)});
alias('L_push_1','Incline_Push-Up','Incline Push-ups');
add('L_push_2',{...LIB.Pushups,name:'Knee Push-up',keys:(()=>{const mk=phi=>{const th=PI/2-phi,up=[0,C(th),S(th)],K=[0,.07,-.45],r=LEN.th+.03;const k={root:[0,K[1]+up[1]*r,K[2]+up[2]*r],pitch:th,hp:-.35,leg:{hip:[0,.04,0],knee:1.4,ank:.4}};
  const n=tp(k.root,th);return k};const a=mk(d(30)),b=mk(d(10));const n=tp(a.root,a.pitch);const h=s=>({w:[s*.24,.06,n[2]+.02],ed:[s*.5,.3,-1],pr:1.2,hd:[0,-.25,1]});a.armL=h(1);a.armR=h(-1);b.armL=h(1);b.armR=h(-1);return {a,b}})(),_K:undefined,
 mus:mus('chest 85 Main mover — less body weight than a full push-up|triceps 70 Lock out|front delt 55 Assist|abs 30s Hips in line with the knees'),form:[['Knees to head in a line','No bend at the hips.'],['Chest to the floor','Full range.'],['Next step','Full push-ups when you can do 12–15.']]});
alias('L_push_3','Pushups','Push-ups');
alias('L_push_4','Push-Ups_-_Close_Triceps_Position','Diamond Push-ups');
alias('L_push_5','Decline_Push-Up','Decline Push-ups');
add('L_push_6',{...LIB.Pushups,_K:undefined,name:'Archer Push-up',keys:(()=>{const a=plankKey(d(21),{gw:.55}),b=plankKey(d(10),{gw:.55});b.root=[.22,b.root[1],b.root[2]];b.roll=.1;b.armR={...b.armR,ed:[-1,.2,0]};b.armL={...b.armL,ed:[.3,.5,-1]};return {a,b}})(),
 cues:['Hands <b>very wide</b>','Lower to <b>one hand</b> — other arm straight','<b>Push</b> back, switch sides'],mus:mus('chest 95 The bending side does most of the work|triceps 80 Bending arm|front delt 65 Assist|abs+obliques=Core 50s Stay square')});
add('L_push_7',{...LIB.Pushups,_K:undefined,name:'Pseudo-Planche Push-up',keys:(()=>{const a=plankKey(d(19)),b=plankKey(d(8));for(const k of [a,b]){const n=tp(k.root,k.pitch);k.root[2]+=.14;for(const s of ['L','R'])k['arm'+s]={...k['arm'+s],w:[k['arm'+s].w[0],.06,n[2]-.16],pr:.2,hd:[k['arm'+s].w[0]>0?1:-1,-.2,-.3],ed:[k['arm'+s].w[0]>0?.2:-.2,.4,-1]}}return {a,b}})(),
 cues:['Hands by the <b>waist</b>, lean forward','Lower — <b>keep the lean</b>','<b>Push</b> back up'],mus:mus('front delt 95 The forward lean loads the shoulders|chest 80 Push|triceps 75 Lock out|obliques=Serratus 60s Protract the shoulder blades|abs 55s Hollow body'),
 form:[['Fingers turned out','Hands next to the waist.'],['Shoulders ahead of the hands','Hold that lean all the way.'],['Hollow body','Glutes and abs tight.']]});

// ----- dip ladder -----
add('L_dip_0',{...LIB['Dips_-_Triceps_Version'],_K:undefined,name:'Support Hold',tempo:'hold',cues:['Arms <b>locked</b>','<b>Shoulders down</b> — hold'],keys:{a:LIB['Dips_-_Triceps_Version'].keys.a,b:{...LIB['Dips_-_Triceps_Version'].keys.a,sh:{elev:-.02}}},tl:holdTL(),eff:()=>1,
 mus:mus('triceps 70 Keep the elbows locked|traps=Lower traps 65 Push the shoulders down|chest 40 2 Assist|abs 30s Steady'),form:[['Push down','Shoulders away from the ears.'],['Arms locked','Straight elbows.'],['Still body','No swinging.']]});
alias('L_dip_1','Bench_Dips','Bench Dips');
alias('L_dip_2','Dips_-_Triceps_Version','Negative Dips',{tl:[[.4,'a','a',0],[4.5,'a','b',1,x=>x],[.4,'b','b',2],[.8,'b','a',2]],cues:['Start at the <b>top</b>','Lower <b>slowly</b> — 4–5 s','Step back up']});
alias('L_dip_3','Dips_-_Triceps_Version','Dips');
alias('L_dip_4','Dips_-_Chest_Version','Ring or Weighted Dips');

// ----- squat ladder -----
alias('L_squat_0','Bodyweight_Squat','Assisted Squat',{keys:{a:{...LIB.Bodyweight_Squat.keys.a,...mir({w:[.18,1.05,.42],ed:[.4,-1,-.2],pr:1})},b:{...LIB.Bodyweight_Squat.keys.b,...mir({w:[.18,.95,.4],ed:[.4,-1,-.2],pr:1}),arm:undefined}},
 props:(J,P)=>{P.cyl('pole',V(0,0,.48),V(0,2,.48),.025,'chrome')},cues:['Hold a <b>door frame</b> or pole','<b>Sit</b> down — use the hands lightly','<b>Stand</b> up'],form:[['Light hands','Use them only as much as you need.'],['Full depth','Hips to knee height or lower.'],['Next step','When 15 are easy, let go.']]});
alias('L_squat_1','Bodyweight_Squat','Squat');
alias('L_squat_2','Split_Squat_with_Dumbbells','Split Squat',{props:null,keys:{a:{...LIB.Split_Squat_with_Dumbbells.keys.a,arm:{pc:[.2,.05,.06],edc:[.6,-.2,-.6],pr:1}},b:LIB.Split_Squat_with_Dumbbells.keys.b}});
{const k=(kk)=>{const x=HX+.035;return {root:[0,PY-.08+(.48-(PY-.08))*kk,.05],pitch:.12+.12*kk,hlv:.6,legL:{a:[x,AY,.42],kd:[.08,0,1],tout:.06},legR:{a:[-x,.47,-.5],toe:[0,-.6,-.6],kd:[0,-.4,1]},arm:{pc:[.2,.05,.06],edc:[.6,-.2,-.6],pr:1}}};
 add('L_squat_3',{...LIB.Split_Squat_with_Dumbbells,_K:undefined,name:'Bulgarian Split Squat',keys:{a:k(0),b:k(1)},props:(J,P)=>P.bench('b',[0,0,-.62],{yaw:PI/2,len:1.1}),
  mus:mus('quads 95 Front leg — straightens the knee|glutes 85 Front leg — drives the hip|adductors 45 2 Assist|quads=Hip flexor (back leg) 40 2 Stretched|glute med 55s Keeps the pelvis level'),form:[['Back foot on a bench','Laces down.'],['Front foot far enough','The front knee stays roughly over the foot.'],['Straight down','Torso tall, slight lean.']]})}
const pistolK=(f,o={})=>({root:[.0,PY-.02-(PY-.02-(o.low??.38))*f,-.02-.18*f],pitch:.08+.55*f,hp:-.2*f,hlv:.5,legL:{a:[.07,AY,0],kd:[.15,0,1],tout:.12},legR:o.shrimp?{hip:[-.2-.1*f,.02,0],knee:.5+1.7*f,ank:.3}:{hip:[.1+1.4*f,.04,0],knee:.4-.35*f,ank:.3},
 arm:o.arm||{sh:[.3+1.2*f,.1,0],el:.2,pr:1}});
const PIS_M='quads 95 Standing leg — main mover|glutes 85 Standing leg — drives you up|glute med 60s Balance on one leg|adductors 45 2 Assist|abs+obliques=Core 45s Balance|calves+shin=Foot & ankle 40s Balance';
const pis=(id,name,o={})=>add(id,{name,tempo:o.tempo||'3 · 1 · 2',view:'tq',side:{L:1,R:.25},cues:o.cues||['Balance on <b>one leg</b>','<b>Sit</b> down — other leg forward','<b>✓ Bottom</b>','<b>Stand</b> up'],mus:mus(o.mus||PIS_M),form:o.form||[['Heel down','The whole foot stays planted.'],['Knee over toes','Don’t let it cave in.'],['Arms forward','Counterbalance.']],
 keys:{a:pistolK(0,o),b:pistolK(1,o)},tl:o.tl||rep(2,.4,1.5,.6),props:o.props});
pis('L_pistol_0','Box Pistol',{low:.52,props:(J,P)=>P.step('b',[0,0,-.32],[.45,.42,.4]),cues:['Stand in front of a <b>box</b>','<b>Sit</b> down to the box on one leg','<b>Stand</b> up from it','Reset']});
pis('L_pistol_1','Negative Pistol',{tl:[[.4,'a','a',0],[4,'a','b',1,x=>x],[.6,'b','b',2],[1.5,'b','a',3]],cues:['Balance on <b>one leg</b>','Lower <b>slowly</b> — 4 s','Sit down if needed','Stand on both legs']});
pis('L_pistol_2','Assisted Pistol',{arm:{sh:[1.2,.12,0],el:.3,pr:1},props:(J,P)=>{P.cyl('pole',V(0,0,.55),V(0,2,.55),.025,'chrome')},cues:['Hold a <b>pole</b> or door frame','<b>Sit</b> down on one leg','<b>✓ Bottom</b>','Pull lightly to <b>stand</b>']});
pis('L_pistol_3','Pistol Squat');
alias('L_squat_4','L_pistol_3','Shrimp Squat');LIB.L_squat_4=undefined;delete LIB.L_squat_4;
pis('L_squat_4','Shrimp Squat',{shrimp:1,low:.4,cues:['Hold the back foot','<b>Lower</b> until the knee touches','<b>✓ Knee</b> to the floor','<b>Stand</b> up'],form:[['Back knee down gently','A cushion helps.'],['Chest forward','Lean to balance.'],['Front heel down','Push through it.']]});
alias('L_squat_5','L_pistol_3','Pistol Squat');

// ----- row ladder -----
add('L_row_0',{name:'Door-Frame Row',tempo:'1 · 1 · 2',view:'side',cues:['Hold the frame, <b>lean back</b>','<b>Pull</b> the chest to the hands','Lower <b>slowly</b>'],
 mus:mus('upper back 75 Pull you in|biceps 50 Bend the elbows|traps=Middle traps & rhomboids 60 2 Squeeze the shoulder blades|forearm 40s Grip|abs 20s Body straight'),form:[['Feet close to the frame','The more upright, the easier.'],['Straight body','Lean back from the ankles.'],['Squeeze','Shoulder blades together at the top.']],
 keys:(()=>{const mk=phi=>{const th=-phi,up=[0,C(th),S(th)];const A=[0,AY,.22],r=L0+.03;return {root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:.1,legL:{a:[.1,AY,.22],kd:[0,0,1]},legR:{a:[-.1,AY,.22],kd:[0,0,1]}}};
  const a=mk(.5),b=mk(.25);const n=tp(a.root,a.pitch);const w=s=>({w:[s*.05,n[1]-.12,.55],ed:[s*.6,-1,-.4],pr:1});a.armL=w(1);a.armR=w(-1);b.armL=w(1);b.armR=w(-1);return {a,b}})(),tl:rep(1,.4,1.6,.5,[1,2,2,0]),
 props(J,P){P.box('fr',[0,1,.62],[.12,2,.12],'frame')}});
alias('L_row_1','Inverted_Row','Incline Row (High Bar)');
alias('L_row_2','Inverted_Row','Inverted Row');
add('L_row_3',{...LIB.Inverted_Row,_K:undefined,name:'Wide Inverted Row',keys:{a:{...LIB.Inverted_Row.keys.a,armL:{...LIB.Inverted_Row.keys.a.armL,w:[.45,...LIB.Inverted_Row.keys.a.armL.w.slice(1)],ed:[1,-1,0]},armR:{...LIB.Inverted_Row.keys.a.armR,w:[-.45,...LIB.Inverted_Row.keys.a.armR.w.slice(1)],ed:[-1,-1,0]}},b:LIB.Inverted_Row.keys.b}});
{const b=LIB.L_row_3.keys;b.b={...b.b,armL:b.a.armL,armR:b.a.armR};}
alias('L_row_4','L_row_3','Archer Row');
{const k=LIB.L_row_4.keys;k.b={...k.b,root:[.2,k.b.root[1],k.b.root[2]],armR:{...k.a.armR,ed:[-1,.2,0]}};}
const flK=(o={})=>({root:[0,1.72+(o.dy||0),.28],pitch:-PI/2+(o.tilt||0),hp:.3,leg:o.leg||{hip:[2.2,.08,0],knee:2.4,ank:.4},legL:o.legL,legR:o.legR,...mir({w:[.27,PB-.03,-.2],ed:[.5,-.5,1],pr:2,hd:[0,1,0]})});
add('L_row_5',{name:'Tuck Front Lever Row',tempo:'1 · 1 · 2',view:'side',cues:['Tuck front lever','<b>Pull</b> the bar to the chest','Lower — <b>hold the lever</b>'],
 mus:mus('upper back 95 Hold the lever and pull|abs 70 Keep the tuck|biceps 60 Bend the elbows|traps=Lower & middle traps 60 2 Shoulder blades back and down|forearm 55s Grip'),form:[['Hips level','Back flat and horizontal.'],['Pull to the chest','Elbows close.'],['Build the hold first','Before rowing in it.']],
 keys:{a:flK(),b:flK({dy:.36})},tl:rep(1,.4,1.6,.5,[1,1,2,0]),props:barP});

// ----- L-sit -----
const lsK=(leg,legL,legR)=>({root:[0,.38,-.02],pitch:-.06,hp:.1,leg,legL,legR,...mir({w:[.24,.3,.02],ed:[0,0,-1],pr:1,hd:[0,0,1]}),sh:{elev:-.02}});
const parallettes=(J,P)=>{for(const s of [-1,1]){P.cyl('pa'+s,V(s*.24,.28,-.2),V(s*.24,.28,.22),.018,'chrome');P.cyl('pl'+s,V(s*.24,0,-.16),V(s*.24,.28,-.16),.02,'frame');P.cyl('pk'+s,V(s*.24,0,.18),V(s*.24,.28,.18),.02,'frame')}};
const LS_M='abs 90 Hold the legs up|quads=Hip flexors & quads 85 Lift and straighten the legs|triceps 65 Lock the arms|traps=Lower traps 55s Push the shoulders down|chest 35 2 Support';
const lsit=(id,name,a,b)=>add(id,{name,tempo:'hold',view:'tq',cues:['Hands on the bars, <b>push down</b>','<b>Lift</b> — hold','<b>Breathe</b>'],mus:mus(LS_M),form:[['Shoulders down','Push the floor away.'],['Arms locked','Straight elbows.'],['Short holds','Several sets of 10–20 s.']],keys:{a,b},tl:holdTL([1,2]),props:parallettes,eff:()=>1});
const tuck={hip:[2.1,.04,0],knee:2.35,ank:.3},str={hip:[1.5,.04,0],knee:.03,ank:.5};
lsit('L_lsit_0','Tuck L-sit',lsK({hip:[.9,.04,0],knee:1.4,ank:.3}),lsK(tuck));
lsit('L_lsit_1','One-Leg L-sit',lsK({hip:[.9,.04,0],knee:1.4,ank:.3}),lsK(undefined,str,tuck));
lsit('L_lsit_2','L-sit',lsK({hip:[.9,.04,0],knee:1.4,ank:.3}),lsK(str));

// ----- handstand -----
const hsK=(o={})=>({root:[0,1.13,o.back?.08:-.08],pitch:PI+(o.back?.09:-.09),hp:.25,leg:o.leg||{hip:[0,.04,0],knee:0,ank:.6},...mir({w:[.27,.03,o.back?-.12:.12],ed:[.5,0,o.back?-1:1],pr:1,hd:[0,0,o.back?-1:1]})});
const HS_M='front delt 90 Hold you up overhead|triceps 75 Lock the arms|traps 65 Shrug up toward the ears|abs+obliques=Core 60s Keep the body a straight line|forearm 50s Balance through the fingers';
const HS_F=[['Push tall','Push the floor away, shoulders by the ears.'],['Straight line','Ribs in, glutes tight.'],['Learn to bail','Practise cartwheeling out first.']];
add('L_hs_0',{name:'Wall Walk',tempo:'slow',view:'side',cues:['Plank, <b>feet at the wall</b>','<b>Walk</b> the feet up, hands in','<b>✓ Chest</b> near the wall','Walk back <b>down</b>'],mus:mus(HS_M),form:[['Small steps','Hands and feet take turns.'],['Only as far as you control','Stop if the shoulders shake.'],['Walk down too','Don’t flop.']],
 keys:{a:{...plankKey(d(15),{az:-.28}),legL:undefined,legR:undefined},b:hsK()},tl:[[.4,'a','a',0],[3,'a','b',1],[1.5,'b','b',2],[2.5,'b','a',3]],props:(J,P)=>{P.wall('w',-.36);P.mat('m',[0,0,.4])}});
{const k=LIB.L_hs_0.keys;k.a.leg={hip:[0,.03,0],knee:0,ank:.25};const n=tp(k.a.root,k.a.pitch);}
add('L_hs_1',{name:'Chest-to-Wall Handstand',tempo:'hold',view:'side',cues:['Belly <b>to the wall</b>','<b>Push</b> tall — hold','<b>Breathe</b>'],mus:mus(HS_M),form:HS_F,keys:{a:hsK(),b:{...hsK(),root:[0,1.135,-.08]}},tl:holdTL([1,2]),props:(J,P)=>{P.wall('w',-.36);P.mat('m',[0,0,.1],0,.9)},eff:()=>1});
add('L_hs_2',{name:'Back-to-Wall Handstand',tempo:'hold',view:'side',cues:['Kick up, <b>heels to the wall</b>','<b>Push</b> tall — hold','<b>Breathe</b>'],mus:mus(HS_M),form:HS_F,keys:{a:hsK({back:1}),b:{...hsK({back:1}),root:[0,1.135,.08]}},tl:holdTL([1,2]),props:(J,P)=>{P.wall('w',.36);P.mat('m',[0,0,-.1],0,.9)},eff:()=>1});
add('L_hs_3',{name:'Toe Pulls from the Wall',tempo:'5 s holds',view:'side',cues:['Chest to the wall','<b>Pull</b> the toes off the wall','<b>✓ Balance</b> — 5 s'],mus:mus(HS_M),form:[['Fingers grip the floor','That is how you balance.'],['Tiny pull','Just leave the wall.'],['Back to the wall','Repeat 5 times.']],
 keys:{a:hsK(),b:{...hsK(),root:[0,1.135,-.04],pitch:PI-.03}},tl:[[1,'a','b',1],[3,'b','b',2],[1,'b','a',0]],props:(J,P)=>{P.wall('w',-.36);P.mat('m',[0,0,.1],0,.9)},eff:()=>1});
add('L_hs_4',{name:'Freestanding Handstand',tempo:'hold',view:'side',cues:['Kick up <b>with control</b>','<b>✓ Balance</b> through the fingers'],mus:mus(HS_M),form:HS_F,keys:{a:{...hsK(),pitch:PI-.02,root:[0,1.135,0]},b:{...hsK(),pitch:PI+.02,root:[0,1.135,0]}},tl:[[1.5,'a','b',1],[1.5,'b','a',1]],props:(J,P)=>P.mat('m',[0,0,0],0,.9),eff:()=>1});
add('Handstand_Push-Ups',{...LIB['Handstand_Push-Ups'],_K:undefined,keys:{a:{...hsK({back:1})},b:{...hsK({back:1}),root:[0,.84,.1]}},props(J,P){P.wall('w',.36);P.mat('m',[0,0,-.1],0,.8)}});

// ----- front lever -----
const FL_M='upper back 95 Lats hold the body up|abs 80 Keep the body rigid|traps=Lower traps 55 2 Shoulder blades back|front delt+triceps=Shoulders & arms 45s Arms locked straight|forearm 55s Grip|glutes 30s Body straight';
const fl=(id,name,leg,legL,legR)=>add(id,{name,tempo:'hold',view:'side',cues:['Hang, <b>arms straight</b>','<b>Lift</b> to horizontal — hold','<b>Breathe</b>'],mus:mus(FL_M),form:[['Arms locked','No bending the elbows.'],['Hips level','Back flat and horizontal.'],['Short holds','Several sets of 5–10 s.']],
 keys:{a:{...hangK(0),leg:{hip:[.3,.04,0],knee:.4,ank:.4},legR:undefined},b:flK({leg,legL,legR})},tl:holdTL([1,2]),props:barP,eff:()=>1});
fl('L_fl_0','Tuck Front Lever',{hip:[2.2,.08,0],knee:2.4,ank:.4});
fl('L_fl_1','Advanced Tuck Front Lever',{hip:[1.55,.08,0],knee:1.7,ank:.4});
fl('L_fl_2','One-Leg Front Lever',undefined,{hip:[1.7,.06,0],knee:1.9,ank:.4},{hip:[0,.04,0],knee:0,ank:.6});
fl('L_fl_3','Straddle Front Lever',{hip:[0,.6,0],knee:0,ank:.6});
fl('L_fl_4','Full Front Lever',{hip:[0,.03,0],knee:0,ank:.6});

// ----- muscle-up -----
const supK=(dy=0)=>({root:[0,PB-.12+.28+dy,-.12],pitch:.12,hp:-.1,leg:{hip:[.2,.03,0],knee:.5,ank:.5},legR:{hip:[.2,-.02,0],knee:.65,ank:.5},...mir({w:[.27,PB+.02,.05],ed:[.3,0,-1],pr:2,hd:[0,-.4,1]})});
const sdK=()=>({root:[0,PB-.12,-.2],pitch:.4,hp:-.2,leg:{hip:[.1,.03,0],knee:.6,ank:.5},legR:{hip:[.1,-.02,0],knee:.75,ank:.5},...mir({w:[.27,PB+.02,.05],ed:[.3,.2,-1],pr:2,hd:[0,-.4,1]})});
const MU_M='upper back 95 The explosive pull|chest 75 The dip out of the top|triceps 75 Press to lockout|biceps 60 Bend the elbows|front delt 55 Turn over the bar|abs 50s Stay compact|forearm 60s Grip';
alias('L_mu_0','Pullups','Explosive Pull-ups to Chest',{keys:{a:hangK(0),b:{...hangK(1.25),pitch:-.35}},tl:[[.5,'a','a',0],[.6,'a','b',0,x=>x*(2-x)],[.3,'b','b',1],[1.5,'b','a',2]],cues:['Dead hang','<b>Explode</b> — chest to the bar','Lower <b>slowly</b>']});
add('L_mu_1',{name:'Straight-Bar Dips',tempo:'2 · 0 · 1',view:'side',cues:['Support <b>on the bar</b>','<b>Lower</b> the chest to the bar','<b>Press</b> up'],mus:mus('triceps 90 Press up|chest 75 Lower chest|front delt 65 Turn the arm|abs 35s Stay compact'),form:[['Lean over the bar','Chest ahead of the hands.'],['Elbows back','Not flared.'],['Full lockout','Straight arms at the top.']],
 keys:{a:supK(),b:sdK()},tl:rep(1.4,.3,1,.6),props:barP});
add('L_mu_2',{name:'Negative Muscle-up',tempo:'slow',view:'side',cues:['Start <b>on top</b> of the bar','Lower through the <b>dip</b>','Slow into the <b>hang</b>'],mus:mus(MU_M),form:[['Slow transition','Control the turn-over point.'],['Box to start','Jump to the top position.'],['Rest between reps','Quality over quantity.']],
 keys:{a:supK(),b:sdK(),c:{...hangK(1.1),pitch:-.3},d:hangK(0)},tl:[[.5,'a','a',0],[1.5,'a','b',1],[1.5,'b','c',1],[2,'c','d',2],[.6,'d','d',2]],props:barP});
add('L_mu_3',{name:'Muscle-up',tempo:'explosive',view:'side',cues:['Dead hang, <b>small swing</b>','<b>Explode</b> — pull to the hips','<b>Turn over</b> the bar','<b>Press</b> out'],mus:mus(MU_M),form:[['Pull low and high','Pull the bar to your hips, not the chest.'],['Fast turn-over','Bring the chest over the bar quickly.'],['Strict first','Avoid big kips while learning.']],
 keys:{d:hangK(0),c:{...hangK(1.15),pitch:-.35},a:supK(),b:sdK()},tl:[[.5,'d','d',0],[.55,'d','c',1,x=>x*(2-x)],[.35,'c','b',2],[.6,'b','a',3],[.6,'a','a',3],[1.4,'a','d',0]],props:barP});
add('L_mu_4',{...LIB.L_mu_3,_K:undefined,name:'Band-Assisted Muscle-up',props(J,P){barP(J,P);const k=J.KL.clone().lerp(J.KR,.5);P.band('b',[V(-.08,PB-.02,0),k.clone().add(V(0,-.04,.04)),V(.08,PB-.02,0)],.012)}});
{const t=LIB.L_mu_4,u=LIB.L_mu_3;LIB.L_mu_3=t;LIB.L_mu_4=u;t.name='Band-Assisted Muscle-up';u.name='Muscle-up';}

// ----- planche -----
const plK=(o={})=>({root:[0,.6+(o.dy||0),o.z??-.2],pitch:PI/2-(o.tilt??.05),hp:-.3,leg:o.leg||{hip:[0,.04,0],knee:0,ank:-.4},...mir({w:[.25,.04,o.hz??.08],ed:[.2,.2,-1],pr:.2,hd:[1,-.2,-.2]}),sh:{pro:.04}});
const PL_M='front delt 95 Hold the whole body forward of the hands|chest 60 2 Assist|triceps 70 Lock the arms|obliques=Serratus 70s Push the shoulder blades apart|abs 65s Hollow body|forearm=Wrists 50s Take the load';
const pl=(id,name,a,b,o={})=>add(id,{name,tempo:'hold',view:'side',cues:['Hands by the hips, <b>lean</b>','<b>Hold</b> — arms locked','<b>Breathe</b>'],mus:mus(PL_M),form:o.form||[['Arms locked','Straight elbows.'],['Protract','Push the shoulder blades apart.'],['Wrists','Warm them up well first.']],keys:{a,b},tl:holdTL([1,2]),props:(J,P)=>P.mat('m',[0,0,0]),eff:()=>1});
{const lean=plankKey(d(20));const leaned=JSON.parse(JSON.stringify(lean));const n=tp(lean.root,lean.pitch);leaned.root[2]+=.15;for(const s of ['L','R'])leaned['arm'+s].w[2]=n[2]-.05;
 pl('L_pl_0','Planche Lean',lean,leaned,{form:[['Push-up position','Then lean the shoulders forward past the hands.'],['Arms locked','Straight elbows, fingers turned out.'],['Hollow body','Glutes and abs tight.']]})}
pl('L_pl_1','Frog Stand',{...stand(),root:[0,.48,-.12],pitch:.9,leg:{hip:[2.1,.5,0],knee:2.2,ank:.4},legL:{a:[.2,AY,-.05],kd:[1,0,.5]},legR:{a:[-.2,AY,-.05],kd:[-1,0,.5]},...mir({w:[.2,.04,.25],ed:[.4,.2,-1],pr:1.4,hd:[0,-.3,1]})},
 {root:[0,.55,-.05],pitch:1.25,hp:-.4,leg:{hip:[2.2,.55,0],knee:2.3,ank:.3},legL:undefined,legR:undefined,...mir({w:[.2,.04,.25],ed:[.4,.2,-1],pr:1.4,hd:[0,-.3,1]})},{form:[['Knees on the elbows','Rest them on the backs of the upper arms.'],['Lean forward','Until the feet float.'],['Look ahead','A little forward of the hands.']]});
pl('L_pl_2','Tuck Planche',plK({leg:{hip:[.9,.04,0],knee:1.2,ank:.3},dy:-.1}),plK({leg:{hip:[2.25,.04,0],knee:2.4,ank:.3}}));
pl('L_pl_3','Advanced Tuck Planche',plK({leg:{hip:[.9,.04,0],knee:1.2,ank:.3},dy:-.1}),plK({leg:{hip:[1.5,.04,0],knee:1.6,ank:.3},dy:-.03}));
pl('L_pl_4','Straddle Planche',plK({leg:{hip:[.9,.04,0],knee:1.2,ank:.3},dy:-.1}),plK({leg:{hip:[0,.6,0],knee:0,ank:-.4},dy:-.08,tilt:0}));
