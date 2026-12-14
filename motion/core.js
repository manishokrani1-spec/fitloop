// Core, conditioning, cardio.
import {V,DIM,LEN} from './engine.js';
import {add,mus,stance,stand,rep,hold,d,LIB,tp} from './lib.js';
const {PY,AY,HX}=DIM;const PI=Math.PI;const L0=LEN.th+LEN.sh;
const mid=J=>J.WL.clone().lerp(J.WR,.5);
const mir=a=>({armL:a,armR:a});
const mat=(J,P)=>P.mat('m',[0,0,0]);
const S=Math.sin,C=Math.cos;
// supine on the floor, head toward -z
export const SUP={root:[0,.11,.02],pitch:-PI/2,hp:.1,legL:{a:[.13,AY,.4],kd:[.1,1,.3],tout:.1},legR:{a:[-.13,AY,.4],kd:[-.1,1,.3],tout:.1},arm:{sh:[.05,.2,0],el:.05,pr:2}};
export const PRONE={root:[0,.1,0],pitch:PI/2,hp:-.2,leg:{hip:[0,.04,0],knee:0,ank:-.6},arm:{sh:[0,.15,0],el:0,pr:2}};
// plank on hands (top of a push-up) given body angle
export function plankKey(phi,o={}){const th=PI/2-phi,up=[0,C(th),S(th)];const A=[0,o.fy??.1,o.az??-.85],r=L0+.03;const k={root:[0,A[1]+up[1]*r,A[2]+up[2]*r],pitch:th,hp:-.35,leg:{hip:[0,.03,0],knee:0,ank:.25}};
 const n=tp(k.root,th,.53);const hand=s=>({w:[s*(o.gw??.22),.06,n[2]+.02],ed:[s*.4,.3,-1],pr:1.2,hd:[0,-.25,1]});k.armL=hand(1);k.armR=hand(-1);return k}
const CORE_C=['Ribs down, <b>brace</b>','<b>Curl</b> up','<b>✓ Squeeze</b>','Lower <b>slowly</b>'];
const headHands={...mir({c:[.11,.2,-.02],edc:[1,.3,-.4],pr:1})};

add('Plank',{name:'Forearm Plank',tempo:'hold',view:'side',cues:['Elbows under shoulders','<b>Squeeze</b> glutes, ribs down','<b>✓ Straight line</b> — breathe'],
 mus:mus('abs 90 Stop the hips from sagging|obliques 60 Brace the trunk|glutes 45 2 Keep the hips level|quads 35s Keep the legs straight|front delt+chest=Shoulders 40s Hold you up'),form:[['Straight line','Head, hips and heels in one line.'],['Push the floor away','Shoulders don’t sink between the shoulder blades.'],['Breathe','Short breaths — don’t hold your breath.']],
 keys:(()=>{const mk=(phi,dy=0)=>{const th=PI/2-phi,up=[0,C(th),S(th)],A=[0,.1,-.75],r=L0+.03;const root=[0,A[1]+up[1]*r+dy,A[2]+up[2]*r];const n=tp(root,th,.53);
  return {root,pitch:th,hp:-.3,leg:{hip:[0,.03,0],knee:0,ank:.25},armL:{w:[.1,.05,n[2]+.24],ed:[.1,-1,-.1],pr:1,hd:[0,0,1]},armR:{w:[-.1,.05,n[2]+.24],ed:[-.1,-1,-.1],pr:1,hd:[0,0,1]}}};return {a:mk(.2),b:mk(.2,.008)}})(),
 tl:[[1.6,'a','b',1],[1.6,'b','a',2]],props:mat,eff:()=>1,guides(J,G){G.line('l',J.AL.clone().add(V(0,.06,0)),J.N.clone().add(V(0,.12,.1)))}});
add('Side_Bridge',{name:'Side Plank',tempo:'hold',view:'front',cues:['Elbow under the shoulder','<b>Lift</b> the hips','<b>✓ Straight line</b> — breathe'],
 mus:mus('obliques 90 Hold the hips up sideways|abs 55 Brace|glute med 60s Keeps the hips lifted|lower back+upper back=Back 35s Keep you straight|delts 35s Support on the elbow'),form:[['Stacked','Shoulders, hips and feet in one line.'],['Hips up','Don’t let them sag toward the floor.'],['Easier','Bend the knees and rest on them.']],
 keys:(()=>{const mk=(dy)=>({root:[0,.36+dy,0],roll:-(PI/2-.25),hp:0,hturn:0,leg:{hip:[0,0,0],knee:0,ank:.3},armL:{w:[.56,.05,.25],ed:[0,-1,0],pr:1,hd:[0,0,1]},armR:{pc:[.15,.05,.06],edc:[.2,1,-.6],pr:1}});return {a:mk(-.02),b:mk(.015)}})(),
 tl:[[1.6,'a','b',1],[1.6,'b','a',2]],props:(J,P)=>P.mat('m',[0,0,0],PI/2),eff:()=>1});
add('Crunches',{name:'Crunch',tempo:'1 · 1 · 2',view:[1.2,.2],cues:['Lower back <b>on the floor</b>','<b>Curl</b> the shoulders up','<b>✓ Squeeze</b> the abs','Lower <b>slowly</b>'],
 mus:mus('abs 95 Curl the trunk forward|obliques 45 2 Assist|neck 20s Hold the head — don’t pull on it'),form:[['Small movement','Only the shoulder blades leave the floor.'],['Hands light','Fingertips by the ears — don’t pull the head.'],['Breathe out','On the way up.']],
 keys:{a:{...SUP,...headHands},b:{flex:.62,hp:.25}},tl:rep(1,.5,1.5,.5,[1,2,3,0]),props:mat});
add('Sit-Up',{name:'Sit-up',tempo:'2 · 0 · 2',view:[1.3,.2],cues:['Feet anchored','<b>Curl</b> all the way up','<b>✓ Chest</b> to the knees','Lower <b>slowly</b>'],
 mus:mus('abs 90 Curl the trunk|quads=Hip flexors 70 Pull the torso up the last part|obliques 45 2 Assist'),form:[['Curl, don’t jerk','Roll up one vertebra at a time.'],['Slow down','Lower under control.'],['Arms crossed','Or fingertips by the ears.']],
 keys:{a:{...SUP,...mir({c:[.05,-.1,.12],edc:[.6,-1,.2],pr:1})},b:{pitch:-.35,flex:.35,hp:.15}},tl:rep(1.3,.2,1.6,.4,[1,2,3,0]),props:mat});
add('Cross-Body_Crunch',{name:'Bicycle Crunch',tempo:'steady',view:[1.2,.25],cues:['Elbow to the <b>opposite knee</b>','Switch — <b>twist</b> the ribs'],
 mus:mus('obliques 90 Twist the ribs toward the knee|abs 80 Hold the curl|quads=Hip flexors 45 2 Drive the knee'),form:[['Rotate the ribs','Not just the elbow.'],['Lower back down','Press it into the floor.'],['Slow is harder','Don’t rush.']],
 keys:{a:{...SUP,flex:.45,hp:.25,twist:.45,legL:{hip:[1.5,.04,0],knee:1.6,ank:.3},legR:{hip:[.35,.04,0],knee:.1,ank:.4},...headHands},b:{twist:-.45,legL:{hip:[.35,.04,0],knee:.1,ank:.4},legR:{hip:[1.5,.04,0],knee:1.6,ank:.3}}},
 tl:[[1,'a','b',1],[1,'b','a',0]],props:mat,eff:()=>1});
{const k=LIB['Cross-Body_Crunch'].keys.a;delete k.legL.a;}
add('Oblique_Crunches_-_On_The_Floor',{name:'Oblique Crunch',tempo:'1 · 1 · 2',view:[1.2,.25],cues:['Knees <b>to one side</b>','<b>Curl</b> up and across','<b>✓ Squeeze</b> the side','Lower <b>slowly</b>'],
 mus:mus('obliques 90 Curl the ribs toward the hip|abs 60 Assist'),form:[['Knees dropped to the side','Shoulders stay flat to start.'],['Short range','Shoulder blades just leave the floor.'],['Both sides','Same reps each way.']],
 keys:{a:{...SUP,legL:{a:[-.12,.12,.3],kd:[-1,.5,.4]},legR:{a:[-.2,AY,.32],kd:[-1,.4,.4]},roll:-.25,...headHands},b:{flex:.5,twist:.2,hp:.25}},tl:rep(1,.5,1.5,.5,[1,2,3,0]),props:mat});
add('Reverse_Crunch',{name:'Reverse Crunch',tempo:'1 · 1 · 2',view:[1.2,.2],cues:['Knees <b>bent 90°</b>','<b>Curl</b> the hips off the floor','<b>✓ Squeeze</b>','Lower <b>slowly</b>'],
 mus:mus('abs=Lower abs 95 Curl the pelvis up|obliques 45 2 Assist|quads=Hip flexors 30s Hold the legs'),form:[['Roll, don’t swing','Lift the hips with the abs, not momentum.'],['Arms flat','Press them into the floor.'],['Slow down','Lower the hips one vertebra at a time.']],
 keys:{a:{...SUP,legL:{hip:[1.55,.04,0],knee:1.7,ank:.3},legR:{hip:[1.55,.04,0],knee:1.7,ank:.3},arm:{sh:[.1,.3,0],el:0,pr:2}},b:{root:[0,.16,-.02],pitch:-PI/2-.55,flex:.55}},tl:rep(1,.5,1.5,.5,[1,2,3,0]),props:mat});
{const k=LIB.Reverse_Crunch.keys.a;delete k.legL.a;delete k.legR.a;}
add('Bent-Knee_Hip_Raise',{...LIB.Reverse_Crunch,name:'Bent-Knee Hip Raise'});
add('Flat_Bench_Lying_Leg_Raise',{name:'Lying Leg Raise',tempo:'1 · 1 · 3',view:[1.25,.2],cues:['Hold the bench, <b>back flat</b>','<b>Raise</b> the legs','<b>✓ Vertical</b>','Lower <b>slowly</b>'],
 mus:mus('abs=Lower abs 85 Keep the pelvis tucked|quads=Hip flexors 85 Lift the legs|obliques 40 2 Assist'),form:[['Back flat','Stop lowering if the lower back lifts.'],['Legs straight','Or slightly bent to make it easier.'],['Slow','Three seconds down.']],
 keys:{a:{root:[0,.55,.2],pitch:-PI/2,hp:.1,leg:{hip:[.08,.03,0],knee:.05,ank:.5},...mir({c:[.12,.15,-.08],edc:[1,0,-.3],pr:1})},b:{leg:{hip:[1.55,.03,0],knee:.05,ank:.3}}},tl:rep(1,.4,2,.4,[1,2,3,0]),props:(J,P)=>P.bench('b',[0,0,-.15],{len:1.25})});
add('Hanging_Leg_Raise',{name:'Hanging Leg Raise',tempo:'1 · 1 · 2',view:'side',cues:['Dead hang, <b>shoulders active</b>','<b>Raise</b> the legs','<b>✓ Hips at 90°</b> or higher','Lower — <b>no swinging</b>'],
 mus:mus('abs 85 Curl the pelvis up|quads=Hip flexors 90 Lift the legs|obliques 45 2 Assist|forearm+upper back=Grip & lats 50s Hold the bar'),form:[['No swing','Pause at the bottom.'],['Tilt the pelvis','Curl the hips up at the top.'],['Easier','Bend the knees.']],
 keys:{a:{root:[0,2.3-.6-.53,0],pitch:-.03,hp:0,leg:{hip:[0,.03,0],knee:.05,ank:.4},armL:{w:[.27,2.27,0],ed:[1,-1,0],pr:2,hd:[0,1,0]},armR:{w:[-.27,2.27,0],ed:[-1,-1,0],pr:2,hd:[0,1,0]}},b:{pitch:-.2,flex:.15,leg:{hip:[1.55,.03,0],knee:.05,ank:.3}}},tl:rep(1,.4,1.6,.5,[1,2,3,0]),props:(J,P)=>P.pullbar('pb',2.3,.7)});
add('Ab_Roller',{name:'Ab Wheel Rollout',tempo:'2 · 1 · 2',view:'side',cues:['Kneel, <b>hips tucked</b>','<b>Roll</b> out slowly','<b>✓ Stop</b> before the back sags','<b>Pull</b> back with the abs'],
 mus:mus('abs 95 Stop the hips and back from sagging|upper back 50 2 Pull the arms back down|obliques 50 2 Brace|front delt+triceps=Shoulders & triceps 40s Keep the arms straight'),form:[['Tuck the hips','Ribs down, glutes squeezed.'],['Only as far as you control','Stop before the lower back arches.'],['Arms straight','Pull back with the abs and lats.']],
 keys:{a:{root:[0,.58,.02],pitch:.62,hp:-.3,flex:.2,legL:{a:[.11,.07,-.42],toe:[0,-.35,-1],kd:[0,-1,.4]},legR:{a:[-.11,.07,-.42],toe:[0,-.35,-1],kd:[0,-1,.4]},armL:{w:[.08,.13,.5],ed:[0,-.3,-1],pr:2},armR:{w:[-.08,.13,.5],ed:[0,-.3,-1],pr:2}},
  b:{root:[0,.36,.34],pitch:1.32,hp:-.3,flex:0,armL:{w:[.08,.13,1.2],ed:[0,-.3,-1],pr:2},armR:{w:[-.08,.13,1.2],ed:[0,-.3,-1],pr:2}}},tl:rep(2,.3,1.6,.5,[1,2,3,0]),
 props(J,P){P.mat('m',[0,0,.3]);const c=mid(J).add(V(0,-.04,0));P.disc('w',c,.09,.06,[1,0,0],'ball');P.cyl('ax',c.clone().add(V(-.12,0,0)),c.clone().add(V(.12,0,0)),.014,'metal')}});
add('Russian_Twist',{name:'Russian Twist',tempo:'steady',view:[.4,.2],cues:['Lean back, <b>chest up</b>','<b>Rotate</b> the ribs side to side'],
 mus:mus('obliques 90 Rotate the trunk|abs 70 Hold the lean back|quads=Hip flexors 45 2 Hold the legs up|lower back 30s Keep the spine long'),form:[['Long spine','Don’t slump — lean back with a straight back.'],['Rotate the chest','Not just the arms.'],['Feet down to make it easier','Lift them to make it harder.']],
 keys:{a:{root:[0,.12,0],pitch:-.6,hp:.4,leg:{hip:[1.9,.15,0],knee:1.4,ank:.3},twist:.55,...mir({c:[.04,-.25,.35],edc:[.6,-1,.2],pr:1})},b:{twist:-.55}},tl:[[.9,'a','b',1],[.9,'b','a',1]],eff:()=>1,
 props(J,P){mat(J,P);P.disc('p',mid(J).addScaledVector(J.ant,.04),.14,.03,J.ant)}});
add('Superman',{name:'Superman',tempo:'1 · 2 · 2',view:[1.2,.2],cues:['Face down, <b>arms long</b>','<b>Lift</b> arms, chest and legs','<b>✓ Hold</b> — look at the floor','Lower <b>slowly</b>'],
 mus:mus('lower back 90 Extend the spine|glutes 70 Lift the legs|hamstrings 45 2 Assist|upper back+traps=Upper back 50 2 Lift the arms'),form:[['Small lift','A few centimetres is enough.'],['Neck neutral','Look at the floor.'],['Squeeze the glutes','Lift with the glutes, not just the back.']],
 keys:{a:{...PRONE,arm:{dv:[.25,1,-.1],el:.05,bd:[0,0,1],pr:2}},b:{flex:-.4,root:[0,.12,0],hp:-.05,leg:{hip:[-.3,.05,0],knee:0,ank:-.6},arm:{dv:[.25,1,-.4],el:.05,bd:[0,0,1],pr:2}}},tl:rep(1,1.2,1.4,.5,[1,2,3,0]),props:mat});
add('Dead_Bug',{name:'Dead Bug',tempo:'slow',view:[1.2,.25],cues:['Arms up, <b>knees over hips</b>','<b>Reach</b> opposite arm and leg','<b>✓ Back</b> stays flat','Switch sides'],
 mus:mus('abs 90 Keep the lower back pressed down|obliques 60 Resist the twist|quads=Hip flexors 40 2 Move the legs'),form:[['Back flat','The lower back never lifts.'],['Slow','Breathe out as you reach.'],['Opposite limbs','Left arm with right leg.']],
 keys:(()=>{const tab={hip:[1.57,.05,0],knee:1.57,ank:.2},ext={hip:[.25,.05,0],knee:.08,ank:.4},up={dv:[.12,0,1],el:.05,bd:[0,1,0],pr:1},over={dv:[.15,1,.25],el:.05,bd:[0,0,1],pr:1};
  const base={...SUP,legL:tab,legR:tab,armL:up,armR:up};return {a:base,b:{legR:ext,armL:over},c:{legL:ext,armR:over}}})(),
 tl:[[.4,'a','a',0],[1.5,'a','b',1],[.6,'b','b',2],[1.3,'b','a',3],[.4,'a','a',0],[1.5,'a','c',1],[.6,'c','c',2],[1.3,'c','a',3]],props:mat});
{const k=LIB.Dead_Bug.keys.a;k.legL={...k.legL};k.legR={...k.legR};}
add('Leg_Pull-In',{name:'Seated Leg Tuck',tempo:'1 · 1 · 2',view:'side',cues:['Lean back on the hands','<b>Pull</b> the knees in','<b>✓ Squeeze</b>','<b>Extend</b> — feet off the floor'],
 mus:mus('abs=Lower abs 85 Curl the pelvis|quads=Hip flexors 80 Pull the knees in|obliques 40 2 Assist|triceps 25s Support on the hands'),form:[['Feet stay up','Hover them between reps.'],['Lean back slightly','Hands behind you.'],['Controlled','No swinging.']],
 keys:{a:{root:[0,.12,0],pitch:-.75,hp:.5,leg:{hip:[1.0,.06,0],knee:.1,ank:.4},armL:{w:[.2,.03,-.32],ed:[0,0,-1],pr:1,hd:[0,0,-1]},armR:{w:[-.2,.03,-.32],ed:[0,0,-1],pr:1,hd:[0,0,-1]}},b:{pitch:-.45,leg:{hip:[1.9,.06,0],knee:2,ank:.4}}},tl:rep(1,.4,1.4,.4,[1,2,3,0]),props:mat});
add('Jackknife_Sit-Up',{name:'V-up (Jackknife)',tempo:'1 · 1 · 2',view:'side',cues:['Long and flat, <b>arms overhead</b>','<b>Fold</b> — hands to the shins','<b>✓ V shape</b>','Lower <b>slowly</b>'],
 mus:mus('abs 95 Fold the trunk|quads=Hip flexors 85 Lift the legs|obliques 45 2 Assist'),form:[['Both ends meet','Lift the legs and chest together.'],['Straight legs','Bend them a little to make it easier.'],['Control the lowering','Don’t crash down.']],
 keys:{a:{...SUP,leg:{hip:[.05,.03,0],knee:.05,ank:.5},legL:undefined,legR:undefined,arm:{dv:[.15,1,.1],el:.05,bd:[0,0,1],pr:1}},b:{root:[0,.12,.05],pitch:-PI/2+.85,flex:.25,leg:{hip:[1.7,.03,0],knee:.05,ank:.4},arm:{dv:[.1,-.5,1],el:.05,bd:[0,1,0],pr:1}}},tl:rep(1,.3,1.5,.5,[1,2,3,0]),props:mat});
add('Cable_Crunch',{name:'Kneeling Cable Crunch',tempo:'1 · 1 · 2',view:'side',cues:['Kneel, <b>rope by the head</b>','<b>Crunch</b> the ribs to the hips','<b>✓ Squeeze</b>','Uncurl <b>slowly</b>'],
 mus:mus('abs 95 Curl the trunk against the cable|obliques 50 2 Assist|upper back 15s Hold the rope'),form:[['Hips still','Bend at the spine, not the hips.'],['Round the back','Elbows toward the knees.'],['Rope beside the head','Hands stay there.']],
 keys:{a:{root:[0,.58,0],pitch:.35,hp:-.2,legL:{a:[.12,.07,-.44],toe:[0,-.35,-1],kd:[0,-1,.4]},legR:{a:[-.12,.07,-.44],toe:[0,-.35,-1],kd:[0,-1,.4]},...mir({c:[.09,.14,.1],edc:[.4,-1,1],pr:1})},b:{flex:1.05,pitch:.5,hp:.2}},tl:rep(1,.5,1.5,.4,[1,2,3,0]),
 props(J,P){P.mat('m',[0,0,-.1]);const p=P.tower('t',0,.75,2.05);const k=mid(J).add(V(0,.1,.05));P.cable('c',p,k);P.line('r1',k,J.WL);P.line('r2',k,J.WR)}});
add('Pallof_Press',{name:'Pallof Press',tempo:'1 · 2 · 1',view:'front',cues:['Side-on to the cable, <b>brace</b>','<b>Press</b> straight out','<b>✓ Hold</b> — don’t rotate','Bring it back'],
 mus:mus('obliques 90 Resist the cable twisting you|abs 75 Brace|glutes 40s Hold the stance|front delt 30s Hold the arms out'),form:[['Square to the front','Hips and shoulders don’t turn toward the cable.'],['Arms straight out','From the middle of the chest.'],['Slow','Hold each rep for 2 seconds.']],
 keys:{a:{...stand(),...stance(.2,0,.15,[.3,0,1]),root:[0,PY-.06,-.03],...mir({c:[.02,-.2,.12],edc:[.5,-1,0],pr:1})},b:mir({c:[.02,-.2,.56],edc:[.5,-1,0],pr:1})},tl:rep(1,1.4,1,.4,[1,2,3,0]),
 props(J,P){const p=P.tower('t',1.1,.0,1.05);P.cable('c',p,mid(J));P.box('h',mid(J),[.03,.12,.03],'metal')}});
add('Standing_Cable_Wood_Chop',{name:'Cable Woodchop',tempo:'1 · 0 · 2',view:'front',cues:['Arms long, <b>high to the side</b>','<b>Chop</b> down across the body','<b>✓ Rotate</b> through the hips','Return <b>slowly</b>'],
 mus:mus('obliques 90 Rotate the trunk|abs 60 Brace|glutes 35 2 Turn the hips|front delt+upper back=Shoulders 30s Keep the arms long'),form:[['Arms long','The arms guide — the trunk turns.'],['Pivot the back foot','Let the hips turn with you.'],['Controlled return','Don’t let the cable yank you back.']],
 keys:{a:{...stand(),...stance(.22,0,.2,[.3,0,1]),root:[0,PY-.05,0],twist:-.6,yaw:-.25,armL:{w:[-.48,1.68,.2],ed:[0,-1,-.5],pr:1},armR:{w:[-.53,1.64,.2],ed:[0,-1,-.5],pr:1}},b:{twist:.6,yaw:.25,pitch:.15,armL:{w:[.4,.72,.38],ed:[0,-1,.2],pr:1},armR:{w:[.35,.68,.38],ed:[0,-1,.2],pr:1}}},tl:rep(1,.3,1.6,.4,[1,2,3,0]),
 props(J,P){const p=P.tower('t',-.9,-.1,2.05);P.cable('c',p,mid(J));P.handle('h','L',J)}});
add('Dumbbell_Side_Bend',{name:'Dumbbell Side Bend',tempo:'1 · 1 · 2',view:'front',aside:{L:1,R:.3},cues:['Stand tall, weight at the side','<b>Bend</b> sideways — no leaning forward','<b>✓ Pull</b> back up with the other side'],
 mus:mus('obliques 90 Bend you back up sideways|abs 40 2 Assist|lower back=Quadratus & lower back 50 2 Side-bend the spine|forearm 30s Grip'),form:[['Straight sideways','No twisting or leaning forward.'],['One side at a time','Hold the weight in one hand.'],['Slow','No momentum.']],
 keys:{a:{...stand(),armL:{sh:[0,.06,0],el:.05,pr:1},armR:{c:[.1,.2,-.02],edc:[1,.2,-.3],pr:1}},b:{bend:.42,root:[.02,PY,0]}},tl:rep(1.3,.3,1.3,.4,[1,2,2,0]),props:(J,P)=>P.db('d','L',J)});

// ---------- conditioning ----------
const MC={...plankKey(d(21))};
add('Mountain_Climbers',{name:'Mountain Climbers',tempo:'fast',view:'tqh',cues:['Plank — <b>hips low</b>','<b>Drive</b> the knees in turn'],speed:1,
 mus:mus('abs 80 Hold the plank and pull the knees in|quads=Hip flexors 75 Drive the knees|front delt+chest=Shoulders & chest 50s Hold you up|obliques 45s Brace|glutes 30s Keep the hips level'),form:[['Hips level','Don’t pike up or sag.'],['Shoulders over hands','Arms straight.'],['Quick feet','Light touches with the toes.']],
 pose:t=>{const ph=(t%.9)/.9,s=(x)=>Math.max(0,S(x*2*PI));const kl=s(ph),kr=s(ph+.5);const k=JSON.parse(JSON.stringify(MC));k.legL={hip:[1.45*kl,.03,0],knee:1.9*kl,ank:.25+.3*kl};k.legR={hip:[1.45*kr,.03,0],knee:1.9*kr,ank:.25+.3*kr};k.root[1]+=.01*kl+.01*kr;k._k=1;k._cue=t%3<1.2?0:1;return k},dur:.9,
 props:(J,P)=>P.mat('m',[0,0,-.1],0,1.9)});
const jumpY=(ph,h=.1)=>Math.max(0,S(ph*PI))*h;
add('Jumping_Jacks',{name:'Jumping Jacks',tempo:'steady',view:'front',cues:['Light on the <b>balls of the feet</b>','Arms up, <b>feet out</b>'],dur:1.1,
 mus:mus('calves 70 Bounce off the toes|glute med 55 Jump the legs out|adductors 50 Bring the legs back in|delts 55 Raise the arms|quads 40 2 Absorb the landing'),form:[['Soft knees','Land lightly.'],['Full arm swing','Hands meet overhead.'],['Steady rhythm','Breathe.']],
 pose:t=>{const ph=(t%1.1)/1.1,o=.5-.5*C(ph*2*PI);const y=jumpY((ph*2)%1,.06);return {root:[0,PY-.02+y,0],hlv:.6,legL:{a:[.1+.2*o,AY+y,0],tout:.25,pf:y*6},legR:{a:[-.1-.2*o,AY+y,0],tout:.25,pf:y*6},arm:{sh:[0,.1+2.9*o,0],el:.15,pr:1},_k:1,_cue:o>.5?1:0}}});
add('Star_Jump',{name:'Star Jump',tempo:'explosive',view:'front',cues:['Squat <b>dip</b>','<b>Explode</b> into a star','<b>✓ Land soft</b>'],dur:1.8,
 mus:mus('quads 85 Explode out of the dip|glutes 80 Drive the hips|calves 70 Push off the toes|delts 45 2 Throw the arms out'),form:[['Soft landing','Knees bend as you land.'],['Full star','Arms and legs wide at the top.'],['Rest between','Reset each jump.']],
 pose:t=>{const ph=(t%1.8)/1.8;const dip=ph<.3?S(ph/.3*PI/2):ph<.4?1:ph<.65?0:ph<.85?(ph-.65)/.2:1-(ph-.85)/.15;const air=ph>=.4&&ph<.65?S((ph-.4)/.25*PI):0;
  const st=air>0?air:0;return {root:[0,PY-.01-.2*(air>0?0:dip)+.32*air,-.05*dip],pitch:.3*dip*(air>0?0:1),hlv:.6,legL:{a:[.12+.22*st,AY+.3*air,0],tout:.3,pf:.8*air,kd:[.4,0,1]},legR:{a:[-.12-.22*st,AY+.3*air,0],tout:.3,pf:.8*air,kd:[-.4,0,1]},arm:{sh:[0,.15+2.2*st,0],el:.1,pr:1},_k:1,_cue:air>0?1:ph<.4?0:2}}});
add('Knee_Tuck_Jump',{name:'Tuck Jump',tempo:'explosive',view:'side',cues:['Quick <b>dip</b>','<b>Jump</b> — knees to the chest','<b>✓ Land soft</b>'],dur:1.6,
 mus:mus('quads 85 Explode up|quads+abs=Hip flexors & abs 75 Pull the knees up|glutes 75 Drive the hips|calves 70 Push off the toes'),form:[['Knees up, not feet back','Pull the knees toward the chest.'],['Soft landing','Land on the balls of the feet, knees bent.'],['Reset','One clean jump at a time if you’re new.']],
 pose:t=>{const ph=(t%1.6)/1.6;const dip=ph<.25?S(ph/.25*PI/2):ph<.35?1:ph<.65?0:ph<.8?(ph-.65)/.15:1-(ph-.8)/.2;const air=ph>=.35&&ph<.65?S((ph-.35)/.3*PI):0;
  const base={root:[0,PY-.01-.22*dip+.45*air,-.08*dip],pitch:.35*dip,hlv:.6,arm:{sh:[-.4*dip+.6*air,.12,0],el:.3+1.2*air,pr:1},_k:1,_cue:air>0?1:ph<.35?0:2};
  if(air>0){base.leg={hip:[1.6*air,.1,0],knee:2*air,ank:.5}}else{base.legL={a:[.12,AY,0],tout:.2,kd:[.3,0,1]};base.legR={a:[-.12,AY,0],tout:.2,kd:[-.3,0,1]}}return base}});
add('Frog_Hops',{...LIB.Knee_Tuck_Jump,name:'Frog Jumps',cues:['Deep squat, <b>hands down</b>','<b>Jump</b> forward and up','<b>✓ Land</b> back in the squat'],
 mus:mus('quads 90 Explode from the deep squat|glutes 85 Drive the hips|calves 65 Push off|adductors 40 2 Wide stance'),form:[['Deep squat','Touch the floor between the feet.'],['Land softly','Sink straight back into the squat.'],['Wide feet','Toes out, knees out.']],
 pose:t=>{const ph=(t%1.6)/1.6;const dip=ph<.3?S(ph/.3*PI/2):ph<.4?1:ph<.65?0:ph<.8?(ph-.65)/.15:1;const air=ph>=.4&&ph<.65?S((ph-.4)/.25*PI):0;
  return {root:[0,PY-.01-.42*dip+.35*air,-.18*dip],pitch:.7*dip,hlv:.5,legL:{a:[.2,AY+.25*air,0],tout:.5,pf:.8*air,kd:[1,0,1]},legR:{a:[-.2,AY+.25*air,0],tout:.5,pf:.8*air,kd:[-1,0,1]},arm:{sh:[.9*dip+2.5*air,.2,0],el:.1,pr:1},_k:1,_cue:air>0?1:ph<.4?0:2}}});
add('Split_Jump',{name:'Split Jump (Jump Lunge)',tempo:'explosive',view:'side',cues:['Lunge, <b>chest up</b>','<b>Jump</b> and switch legs','<b>✓ Land soft</b> in a lunge'],dur:2.2,
 mus:mus('quads 90 Explode out of the lunge|glutes 85 Drive the hip|calves 65 Push off|glute med 45s Balance on landing|hamstrings 35 2 Assist'),form:[['Land softly','Back knee just above the floor.'],['Switch in the air','Swap legs mid-jump.'],['Chest up','Torso stays tall.']],
 pose:t=>{const ph=(t%2.2)/2.2,half=ph<.5?0:1,q=(ph%.5)/.5;const air=q>.35&&q<.75?S((q-.35)/.4*PI):0;const sw=q<.35?0:q>.75?1:(q-.35)/.4;const f=(half===0)===(sw<.5);
  const x=HX+.035,lerp=(a,b,k)=>a+(b-a)*k;const zf=lerp(half?-.36:.36,half?.36:-.36,ease(sw));const yL=AY+.25*air,yR=yL;const kk=1-air;
  return {root:[0,.52+.5*air+(.05*(1-Math.abs(.5-q)*2)),-.07],pitch:.1,hlv:.6,legL:{a:[x,yL+(zf<0?.08*kk:0),zf],kd:[.08,0,1],pf:zf<0?1*kk:.0},legR:{a:[-x,yR+(zf>0?.08*kk:0),-zf],kd:[-.08,0,1],pf:zf>0?1*kk:0},arm:{sh:[.3,.12,0],el:1.4,pr:1},_k:1,_cue:air>0?1:q<.35?0:2}}});
const ease=x=>x*x*(3-2*x);
add('Burpees',{name:'Burpee',tempo:'steady',view:'tq',cues:['<b>Squat</b>, hands down','<b>Jump</b> the feet back to a plank','Feet back in','<b>Jump</b> up, arms overhead'],
 mus:mus('quads 80 Squat and jump|chest 60 Plank and push|glutes 70 Drive the jump|abs 60 Hold the plank|front delt+triceps=Shoulders & triceps 50 Support you|calves 55 Jump'),form:[['Flat back in the plank','No sagging hips.'],['Soft landing','Land the jump with bent knees.'],['Steady pace','Smooth beats fast and sloppy.']],
 keys:(()=>{const a={...stand(),arm:{sh:[.1,.1,0],el:.2,pr:1}};const sq={root:[0,.48,-.1],pitch:.9,hp:-.5,legL:{a:[.15,AY,-.15],tout:.2,kd:[.3,0,1],pf:.4},legR:{a:[-.15,AY,-.15],tout:.2,kd:[-.3,0,1],pf:.4},armL:{w:[.2,.05,.38],ed:[.4,0,-1],pr:1.2,hd:[0,-.25,1]},armR:{w:[-.2,.05,.38],ed:[-.4,0,-1],pr:1.2,hd:[0,-.25,1]}};
  const pk=plankKey(d(20),{az:-.95});pk.legL=undefined;pk.legR=undefined;pk.armL.w[2]=.38;pk.armR.w[2]=.38;const th=pk.pitch;const n=tp(pk.root,th,.53);const dz=.38-.02-n[2];pk.root[2]+=dz;
  const up={root:[0,PY+.25,0],hlv:.6,legL:{a:[.12,AY+.24,0],pf:.9,tout:.2},legR:{a:[-.12,AY+.24,0],pf:.9,tout:.2},arm:{sh:[2.9,.2,0],el:.1,pr:1}};return {a,sq,pk,up}})(),
 tl:[[.5,'a','sq',0],[.35,'sq','pk',1],[.25,'pk','pk',1],[.35,'pk','sq',2],[.35,'sq','up',3],[.35,'up','a',3]],props:(J,P)=>P.mat('m',[0,0,-.2],0,1.9)});
{const k=LIB.Burpees.keys;k.pk.leg={hip:[0,.03,0],knee:0,ank:.25};}
add('Front_Box_Jump',{name:'Box Jump',tempo:'explosive',view:'side',cues:['Arms back, <b>dip</b>','<b>Swing</b> and jump','<b>✓ Land soft</b> on the box','<b>Step</b> down'],
 mus:mus('quads 90 Explode up|glutes 85 Drive the hips|calves 70 Push off|hamstrings 40 2 Load the jump|abs 25s Stay tight'),form:[['Land soft and quiet','In a quarter squat, whole foot on the box.'],['Step down','Don’t jump down — save your knees.'],['Pick a height you own','Land, don’t dive.']],
 keys:{a:{...stand(),root:[0,PY-.01,-.2],legL:{a:[.12,AY,-.2],tout:.15},legR:{a:[-.12,AY,-.2],tout:.15},arm:{sh:[.1,.1,0],el:.2,pr:1}},
  b:{root:[0,.62,-.38],pitch:.7,hp:-.4,legL:{a:[.12,AY,-.2],tout:.15,kd:[.2,0,1]},legR:{a:[-.12,AY,-.2],tout:.15,kd:[-.2,0,1]},arm:{sh:[-.9,.1,0],el:.1,pr:1}},
  c:{root:[0,PY+.35,.0],pitch:0,hp:0,legL:{a:[.12,AY+.38,.05],pf:.9,tout:.15},legR:{a:[-.12,AY+.38,.05],pf:.9,tout:.15},arm:{sh:[2.6,.15,0],el:.2,pr:1}},
  e:{root:[0,.92,.12],pitch:.5,hp:-.2,legL:{a:[.12,AY+.45,.28],tout:.15,kd:[.2,0,1]},legR:{a:[-.12,AY+.45,.28],tout:.15,kd:[-.2,0,1]},arm:{sh:[.9,.12,0],el:.3,pr:1}},
  f:{root:[0,PY+.44,.28],pitch:0,hp:0,legL:{a:[.12,AY+.45,.28],tout:.15},legR:{a:[-.12,AY+.45,.28],tout:.15},arm:{sh:[.1,.1,0],el:.2,pr:1}}},
 tl:[[.5,'a','a',0],[.5,'a','b',0],[.3,'b','c',1,x=>x],[.3,'c','e',2,x=>x*(2-x)],[.6,'e','f',2],[.6,'f','f',3],[1.1,'f','a',3]],stepLift:.12,
 props(J,P){P.step('b',[0,0,.32],[.6,.45,.5])}});
add('Battling_Ropes',{name:'Battle Rope Waves',tempo:'fast',view:'tq',cues:['Athletic stance, <b>hips back</b>','<b>Alternate</b> quick waves'],dur:.7,
 mus:mus('front delt 85 Drive the waves|delts 60 Assist|forearm 60 Grip|abs+obliques=Core 60s Brace against the ropes|quads+glutes=Legs 45s Hold the half squat'),form:[['Stay low','Half squat, chest up.'],['Arms do the work','Elbows soft, quick alternating slams.'],['Breathe','Keep a steady rhythm.']],
 pose:t=>{const ph=(t%.7)/.7*2*PI;return {root:[0,PY-.16,-.08],pitch:.35,hp:-.25,hlv:.4,...stance(.2,0,.25,[.4,0,1]),armL:{sh:[.6+.35*S(ph),.18,0],el:.6,pr:1},armR:{sh:[.6-.35*S(ph),.18,0],el:.6,pr:1},_k:1,_cue:t%3<1.4?0:1}},
 props(J,P){for(const s of ['L','R']){const w=J['W'+s];const pts=[];for(let i=0;i<=8;i++){const f=i/8;pts.push(V(w.x*(1-f)+(s==='L'?.12:-.12)*f,w.y*(1-f)+.08*f+.08*S(f*7-J.t*9+(s==='L'?0:PI))*(1-f*.6),w.z+(2.4-w.z)*f))}P.band(s,pts,.018)}P.box('anc',[0,.1,2.45],[.3,.2,.2],'frame')}});
LIB.Battling_Ropes.extent=[[0,.5,1.2]];

// ---------- cardio machines ----------
const gait=(t,T,run)=>{const ph=(t%T)/T*2*PI,amp=run?1:.6;const lp=ph,rp=ph+PI;
 const leg=p=>({hip:[(run?.55:.35)*S(p)+(run?.15:0),.04,0],knee:(run?.4:.15)+Math.max(0,(run?1.3:.6)*S(p-1.6)),ank:.15+.2*S(p-.6)});
 const arm=p=>({sh:[-(run?.6:.35)*S(p),.1,0],el:run?1.45:.3,pr:1});
 const bob=(run?.035:.015)*Math.abs(C(ph));return {root:[0,PY-(run?.04:.01)+bob,0],pitch:run?.12:.04,hlv:.6,legL:leg(lp),legR:leg(rp),armL:arm(rp),armR:arm(lp),_k:1}};
const tread=(J,P)=>{P.box('belt',[0,.08,0],[.6,.06,1.7],'mat');P.box('base',[0,.04,0],[.75,.08,1.85],'frame');for(const s of [-1,1]){P.cyl('u'+s,V(s*.35,.08,.8),V(s*.35,1.1,.75),.025,'frame')}P.box('con',[0,1.15,.78],[.7,.12,.12],'frame')};
// ground the stance foot on treadmill belt height
const onBelt=f=>t=>{const p=f(t);p.root[1]+=.1;return p};
add('Running_Treadmill',{name:'Treadmill Run',tempo:'steady',view:'side',dur:.72,cues:['Tall, <b>slight lean</b>','<b>Quick, light</b> steps'],
 mus:mus('quads 70 Absorb and push|glutes 65 Drive the leg back|hamstrings 60 Swing the leg through|calves 75 Push off each step|quads+abs=Hip flexors & core 40s Lift the knees, stay upright'),form:[['Land under you','Feet land under the hips, not far in front.'],['Relaxed arms','Elbows about 90°, swing forward and back.'],['Easy pace first','You should be able to talk.']],
 pose:onBelt(t=>{const p=gait(t,.72,1);p._cue=t%4<2?0:1;return p}),props:tread});
add('Walking_Treadmill',{...LIB.Running_Treadmill,name:'Treadmill Walk',dur:1.15,cues:['Tall, <b>arms swing</b>','Heel to toe'],pose:onBelt(t=>{const p=gait(t,1.15,0);p._cue=t%4<2?0:1;return p}),
 mus:mus('glutes 45 Push the leg back|quads 40 Support each step|hamstrings 40 Swing the leg|calves 50 Push off|abs 15s Stay upright')});
// pedal-based machines
const pedal=(t,T,c,r,o={})=>{const ph=(t%T)/T*2*PI;const pt=p=>[0,c[1]+r*C(p),c[2]+r*S(p)];const L=pt(ph),R=pt(ph+PI);
 return {legL:{a:[.13,L[1],L[2]],kd:[.15,.3,1],toe:[0,-.25,1]},legR:{a:[-.13,R[1],R[2]],kd:[-.15,.3,1],toe:[0,-.25,1]},_ph:ph}};
add('Bicycling_Stationary',{name:'Stationary Bike',tempo:'steady',view:'side',dur:1,cues:['Saddle at <b>hip height</b>','Smooth <b>circles</b>'],
 mus:mus('quads 85 Push the pedals down|glutes 60 Assist the push|hamstrings 45 2 Pull through the bottom|calves 40 2 Ankle push|abs 15s Steady trunk'),form:[['Saddle height','Knee slightly bent at the bottom of the pedal stroke.'],['Relaxed upper body','Light hands on the bars.'],['Steady cadence','Smooth circles, not stomping.']],
 pose:t=>({root:[0,.98,-.22],pitch:.55,hp:-.5,hlv:.5,...pedal(t,1,[0,.4,.05],.17),armL:{w:[.2,1.12,.45],ed:[.3,-1,-.3],pr:1.5},armR:{w:[-.2,1.12,.45],ed:[-.3,-1,-.3],pr:1.5},_k:1,_cue:t%4<2?0:1}),
 props(J,P){P.box('sad',[0,.86,-.24],[.16,.05,.26]);P.cyl('post',V(0,.84,-.2),V(0,.25,0),.03,'frame');P.cyl('stem',V(0,.25,.05),V(0,1.08,.42),.03,'frame');P.cyl('hb',V(-.24,1.1,.45),V(.24,1.1,.45),.02,'frame');P.disc('fw',V(0,.4,.05),.2,.06,[1,0,0],'plate');P.box('base',[0,.03,0],[.5,.06,1],'frame');
  for(const s of ['L','R']){const a=J['A'+s];P.box('pd'+s,a.clone().add(V(0,-.02,.05)),[.09,.02,.13],'metal')}}});
add('Air_Bike',{...LIB.Bicycling_Stationary,name:'Air Bike',cues:['Push <b>and pull</b> the arms','Legs and arms <b>together</b>'],
 mus:mus('quads 85 Push the pedals|glutes 60 Assist|chest+upper back=Chest & back 50 Push and pull the handles|triceps+biceps=Arms 40 2 Assist|front delt 35s Assist'),
 pose:t=>{const p=LIB.Bicycling_Stationary.pose(t);const ph=(t%1)*2*PI;p.armL={w:[.22,1.02+.08*S(ph),.38+.14*C(ph)],ed:[.3,-1,-.3],pr:1};p.armR={w:[-.22,1.02-.08*S(ph),.38-.14*C(ph)],ed:[-.3,-1,-.3],pr:1};p.pitch=.35;return p},
 props(J,P){P.box('sad',[0,.86,-.24],[.16,.05,.26]);P.cyl('post',V(0,.84,-.2),V(0,.25,0),.03,'frame');P.disc('fan',V(0,.55,.55),.38,.18,[1,0,0],'plate');P.box('base',[0,.03,.1],[.5,.06,1.2],'frame');for(const s of ['L','R'])P.cyl('ar'+s,J['W'+s],V(s==='L'?.24:-.24,.45,.38),.02,'frame')}});
add('Elliptical_Trainer',{name:'Elliptical',tempo:'steady',view:'side',dur:1.2,cues:['Upright, <b>whole foot</b> on the pedals','Push and pull the <b>handles</b>'],
 mus:mus('quads 70 Press the pedals|glutes 65 Drive the leg back|hamstrings 45 2 Assist|chest+upper back=Arms push & pull 35 2 Assist|calves 30s Ankle control'),form:[['Stand tall','Don’t lean on the handles.'],['Heels down','Whole foot stays on the pedal.'],['Smooth','Low impact — easy on the joints.']],
 pose:t=>{const ph=(t%1.2)/1.2*2*PI;const ft=p=>[.3+.06*S(p),-.05+.25*C(p)];const L=ft(ph),R=ft(ph+PI);
  return {root:[0,PY+.27+.02*S(ph*2),-.05],pitch:.06,hlv:.6,legL:{a:[.12,L[0],L[1]],kd:[.1,0,1],toe:[0,-.1,1]},legR:{a:[-.12,R[0],R[1]],kd:[-.1,0,1],toe:[0,-.1,1]},armL:{w:[.24,1.2,.3+.15*C(ph+PI)],ed:[.3,-1,-.3],pr:1},armR:{w:[-.24,1.2,.3+.15*C(ph)],ed:[-.3,-1,-.3],pr:1},_k:1,_cue:t%4<2?0:1}},
 props(J,P){for(const s of ['L','R']){P.box('pd'+s,J['A'+s].clone().add(V(0,-.05,.05)),[.12,.03,.32],'metal');P.cyl('h'+s,J['W'+s],V(s==='L'?.28:-.28,.5,.5),.02,'frame')}P.box('base',[0,.05,0],[.6,.1,1.5],'frame');P.box('fr',[0,.6,.6],[.2,1.2,.15],'frame')}});
add('Stairmaster',{name:'Stair Climber',tempo:'steady',view:'side',dur:1.3,cues:['Tall, <b>light hands</b>','Whole foot on <b>each step</b>'],
 mus:mus('quads 80 Push up each step|glutes 80 Drive the hip|calves 55 Ankle push|hamstrings 40 2 Assist|abs 20s Stay upright'),form:[['Don’t lean on the rails','Light touch only.'],['Full step','Whole foot on each step.'],['Upright','Slight forward lean at most.']],
 pose:t=>{const ph=(t%1.3)/1.3;const step=(q)=>{q=q%1;return q<.5?{y:.2*q*2,z:.2*q*2}:{y:.2+.2*(1-(q-.5)*2)*0,z:.2-(q-.5)*2*.4}};
  const ft=q=>{q=q%1;return q<.5?[AY+.02+.2*(q/.5),.1]:[AY+.22-.2*((q-.5)/.5),.1-.0]};const lift=q=>{q=q%1;return q>.85?S((q-.85)/.15*PI)*.06:0};
  const L=[AY+.12+.1*C(ph*2*PI),.12],R=[AY+.12-.1*C(ph*2*PI),.12];return {root:[0,PY+.12+.02*S(ph*4*PI),-.08],pitch:.15,hp:-.1,hlv:.6,legL:{a:[.12,L[0],L[1]],kd:[.1,0,1]},legR:{a:[-.12,R[0],R[1]],kd:[-.1,0,1]},arm:{sh:[.5,.25,0],el:.9,pr:1},_k:1,_cue:t%4<2?0:1}},
 props(J,P){for(const s of ['L','R'])P.box('st'+s,J['A'+s].clone().add(V(0,-.06,.04)),[.18,.04,.3],'metal');P.box('base',[0,.05,.1],[.7,.1,.8],'frame');for(const s of [-1,1])P.cyl('r'+s,V(s*.35,.1,.35),V(s*.35,1.15,.2),.02,'frame')}});
add('Rowing_Stationary',{name:'Rowing Machine',tempo:'1 · 2',view:'side',cues:['<b>Legs</b> drive first','<b>Lean back</b> slightly','<b>Pull</b> to the lower ribs','Arms, body, <b>then legs</b> back'],
 mus:mus('quads 80 The legs drive the stroke|glutes 70 Extend the hips|upper back 70 Pull the handle in|biceps 40 2 Finish the pull|hamstrings 45 2 Assist|traps=Middle traps & rhomboids 50s Squeeze at the finish|abs 35s Brace'),form:[['Legs, body, arms','Drive with the legs first, then swing back, then pull.'],['Reverse on the way back','Arms, body, then bend the legs.'],['Handle to the lower ribs','Elbows go back past the body.']],
 keys:{a:{root:[0,.38,-.05],pitch:.38,hp:-.2,hlv:.3,legL:{a:[.12,.22,.6],toe:[0,.6,.8],kd:[.15,.6,.5]},legR:{a:[-.12,.22,.6],toe:[0,.6,.8],kd:[-.15,.6,.5]},...mir({w:[.12,.48,.84],ed:[.3,-1,-.2],pr:2})},
  b:{root:[0,.38,-.5],pitch:.2,...mir({w:[.12,.55,.62],ed:[.3,-1,-.2],pr:2})},c:{root:[0,.38,-.52],pitch:-.25,hp:0,...mir({w:[.14,.62,.08],ed:[.4,-.3,-1],pr:2})}},
 tl:[[.25,'a','a',0],[.5,'a','b',0],[.35,'b','c',1],[.25,'c','c',2],[.35,'c','b',3],[.8,'b','a',3]],
 props(J,P){P.box('rail',[0,.2,-.05],[.12,.06,2],'frame');P.box('seat',J.P.clone().setY(.3),[.3,.06,.3]);P.box('fp',[0,.2,.66],[.4,.3,.05],'frame',[-.65,0,0]);P.disc('fly',V(0,.35,1.05),.25,.15,[1,0,0],'plate');const h=mid(J);P.box('h',h,[.4,.03,.03],'metal');P.cable('c',h,V(0,.4,.95))}});
add('Rope_Jumping',{name:'Jump Rope',tempo:'steady',view:'front',dur:.55,cues:['Small <b>bounces</b>','Turn the rope with the <b>wrists</b>'],
 mus:mus('calves 90 Bounce off the toes|quads 45 2 Absorb each landing|forearm+front delt=Wrists & shoulders 40 2 Turn the rope|abs 25s Stay tall'),form:[['Tiny jumps','Just high enough to clear the rope.'],['Wrists, not arms','Elbows close to your sides.'],['Land soft','On the balls of the feet.']],
 pose:t=>{const ph=(t%.55)/.55;const y=Math.max(0,S(ph*2*PI))*.035;const w=ph*2*PI;return {root:[0,PY-.03+y,0],hlv:.6,legL:{a:[.08,AY+y,0],pf:.5+y*4,kd:[.1,0,1]},legR:{a:[-.08,AY+y,0],pf:.5+y*4,kd:[-.1,0,1]},armL:{c:[.3+.02*C(w),-.62+.03*S(w),.12+.03*C(w)],edc:[.2,-1,-.2],pr:1},armR:{c:[.3+.02*C(w),-.62+.03*S(w),.12+.03*C(w)],edc:[.2,-1,-.2],pr:1},_k:1,_cue:t%3<1.5?0:1}},
 props(J,P){const a=J.WL.clone().add(V(0,-.06,0)),b=J.WR.clone().add(V(0,-.06,0));const ang=J.t/.55*2*PI;const pts=[];for(let i=0;i<=16;i++){const f=i/16;const x=a.x+(b.x-a.x)*f;const s=S(f*PI);const R=.95;pts.push(V(x,a.y+(R*C(ang)-0)*s*1+(-.0),a.z+R*S(ang)*s).add(V(0,-(1-C(ang))*0,0)))}
  for(const p of pts){if(p.y<.01)p.y=.01}P.band('r',pts,.006)}});
add('Shadow_Boxing',{name:'Shadow Boxing',tempo:'steady',view:'tq',dur:1.6,cues:['Guard up, <b>light feet</b>','<b>Jab</b> — cross'],
 mus:mus('front delt 70 Throw the punches|obliques 65 Turn the hips and ribs|triceps 45 2 Extend the arms|calves 50 Bounce on the toes|chest 40 2 Assist the cross'),form:[['Guard','Hands back to the face after every punch.'],['Turn the hips','Power comes from the legs and trunk.'],['Stay light','Small bounces on the balls of the feet.']],
 pose:t=>{const ph=(t%1.6)/1.6;const jab=ph<.25?S(ph/.25*PI):0,cross=ph>.4&&ph<.7?S((ph-.4)/.3*PI):0;const y=Math.abs(S(t*2*PI*1.6))*.015;
  return {root:[0,PY-.08+y,0],pitch:.1,yaw:-.35+.45*cross,twist:-.15*jab+.35*cross,hp:-.1,hlv:.6,legL:{a:[.12,AY+y,.2],kd:[.2,0,1],pf:.3,tout:-.3},legR:{a:[-.16,AY+y,-.22],kd:[-.2,0,1],pf:.5,tout:-.3},
   armL:{c:[.1+.0*jab,-.05,.25+.35*jab],edc:[.6,-1,-.2],pr:1+.8*jab},armR:{c:[.12,-.05+.0*cross,.22+.38*cross],edc:[.6,-1,-.2],pr:1+.8*cross},_k:1,_cue:ph<.35?0:1}}});
add('Spider_Crawl',{name:'Spider-Man Plank',tempo:'slow',view:'tqh',cues:['Plank — <b>body straight</b>','<b>Knee</b> to the same-side elbow','Back, then <b>switch</b>'],
 mus:mus('obliques 85 Pull the knee to the side|abs 75 Hold the plank|quads=Hip flexors 60 Drive the knee|front delt+chest=Shoulders & chest 50s Hold you up|glute med 35s Stabilise'),form:[['Hips level','Don’t pike or twist.'],['Knee out to the side','Toward the elbow on the same side.'],['Slow','Control each rep.']],
 keys:(()=>{const a=plankKey(d(21));const lk={hip:[1.2,.75,.2],knee:1.7,ank:.3},st={hip:[0,.03,0],knee:0,ank:.25};return {a:{...a,leg:undefined,legL:st,legR:st},b:{legL:lk,roll:.05},c:{legR:lk,roll:-.05}}})(),
 tl:[[.3,'a','a',0],[1,'a','b',1],[.5,'b','b',1],[.9,'b','a',2],[.3,'a','a',0],[1,'a','c',1],[.5,'c','c',1],[.9,'c','a',2]],props:(J,P)=>P.mat('m',[0,0,-.1],0,1.9)});
