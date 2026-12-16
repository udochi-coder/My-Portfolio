/* The House of Work: builds the house, frames the camera on a room, and moves between rooms.
   main.js owns the page (panels, router, keyboard); this file only draws and answers "what did they click?". */
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import fontData from '../font.json';
import {lacq} from '../parts.js';
import {W,H,D,SLAB,IH,mat,box,cyl,sph,plane,ctex,fit,plaque,frame,phone,laptop,blankTex,kits} from './kit.js';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const shade=(c,l)=>{const o=new T.Color(c);o.offsetHSL(0,0,l);return '#'+o.getHexString()};
const STRUCT='#24143a',TRIM='#efe6ff',FACADE='#4b2d77';
const DX=[0,.45,-.35,.3,0];
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

export function createHouse({canvas,projects,floors,exp,reduced,mobile,onProgress=()=>{}}){
 const R=new T.WebGLRenderer({canvas,antialias:!mobile,alpha:true,powerPreference:'high-performance'});
 R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.setClearColor(0,0);
 R.shadowMap.enabled=!mobile;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(30,1,.1,400);
 {const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.32;pm.dispose()}
 S.add(new T.HemisphereLight('#c9b8ff','#2a1640',.62));
 const moon=new T.DirectionalLight('#d7dcff',1.15);moon.position.set(-18,30,26);moon.target.position.set(0,7,0);S.add(moon,moon.target);
 if(!mobile){moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-20,right:20,top:20,bottom:-12,near:1,far:90});moon.shadow.bias=-.0004;moon.shadow.normalBias=.04}
 const fill=new T.DirectionalLight('#ffcf9e',.35);fill.position.set(20,6,18);S.add(fill);
 const roomLight=new T.PointLight('#ffdcb4',16,11,1.8);S.add(roomLight);

 const byId=Object.fromEntries(projects.map(p=>[p.id,p]));
 /* ---------- where every room goes ---------- */
 const rooms=[],room={};
 const add=r=>{r.y0=r.g*H;r.h=r.attic?2.7:IH;rooms.push(r);room[r.id]=r};
 add({id:'studio',kind:'studio',cx:-9,g:0,w:W});add({id:'foyer',kind:'foyer',cx:0,g:0,w:2*W});add({id:'contact',kind:'contact',cx:9,g:0,w:W});
 [...floors].reverse().forEach((f,i)=>{const g=i+1;if(f.rooms.length===1)add({id:f.rooms[0],kind:'project',cx:0,g,w:W*1.6,attic:true});
  else f.rooms.forEach((id,j)=>add({id,kind:'project',cx:(j-(f.rooms.length-1)/2)*W+DX[g],g,w:W}))});
 const nFloors=Math.max(...rooms.map(r=>r.g));const topRow=rooms.filter(r=>!r.attic).reduce((m,r)=>Math.max(m,r.g),0);

 /* ---------- structure: one slab per floor, cream trim along the front edge ---------- */
 const floorW=4*W+.9;
 for(let g=0;g<=topRow+1;g++){const x=DX[Math.min(g,topRow)],y=g*H;S.add(box(floorW,SLAB,D+.3,STRUCT,x,y-SLAB,0,{r:.8}));S.add(box(floorW+.1,SLAB+.08,.14,TRIM,x,y-SLAB-.04,D/2+.2,{r:.5}))}
 for(let g=0;g<=topRow;g++)for(const s of [-1,1])S.add(box(.32,H-SLAB,D+.3,STRUCT,DX[g]+s*(floorW/2-.16),g*H,0,{r:.8}));

 /* ---------- textures, loaded after the house is up ---------- */
 const queue=[];const loader=new T.TextureLoader();
 const want=(url,apply)=>queue.push({url,apply});

 /* ---------- each room ---------- */
 const hits=[],featured=new Map();
 const themeOf=r=>{if(r.kind==='project'){const p=byId[r.id];return {wall:p.bg,floor:shade(p.bg,-.14),accent:p.juice,ink:p.ink}}
  return {foyer:{wall:'#3b2463',floor:'#1c102e',accent:'#c9a14a',ink:'#fff'},studio:{wall:'#d9c9f2',floor:'#8f79b8',accent:'#b794f6',ink:'#1a0f2e'},contact:{wall:'#f6c3cf',floor:'#a8566e',accent:'#ff7a4d',ink:'#1a0f2e'}}[r.kind]};
 for(const r of rooms){
  const t=r.t=themeOf(r),g=new T.Group();g.position.set(r.cx,r.y0,0);S.add(g);r.group=g;
  g.add(box(r.w-.3,.02,D-.1,t.floor,0,0,-.05,{r:.75}));
  if(r.attic){const rise=2.2,sh=new T.Shape([new T.Vector2(-r.w/2,0),new T.Vector2(r.w/2,0),new T.Vector2(r.w/2,r.h),new T.Vector2(0,r.h+rise),new T.Vector2(-r.w/2,r.h)]);
   const back=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false}),mat(t.wall,{r:.9}));back.position.z=-D/2;back.receiveShadow=true;g.add(back);
   const len=Math.hypot(r.w/2,rise)+.5,ang=Math.atan2(rise,r.w/2);
   for(const s of [-1,1]){const rf=box(len,.2,D+.7,'#3b1f6b',0,0,0,{r:.7});rf.position.set(s*r.w/4,r.h+rise/2+.12,.1);rf.rotation.z=-s*ang;g.add(rf)}
   g.add(box(.6,1.2,.6,'#3b1f6b',r.w/4,r.h+rise*.5,-.8,{r:.7}))}
  else g.add(box(r.w,r.h,.16,t.wall,0,0,-D/2+.08,{r:.92}));
  for(const s of [-1,1])g.add(box(.14,r.h,D,shade(t.wall,-.07),s*(r.w/2-.07),0,0,{r:.92}));
  g.add(box(r.w-.3,.12,.04,t.accent,0,0,-D/2+.18,{r:.5}));
  const hit=new T.Mesh(new T.BoxGeometry(r.w,r.h,D),new T.MeshBasicMaterial({visible:false}));hit.position.set(r.cx,r.y0+r.h/2,0);hit.userData.id=r.id;S.add(hit);hits.push(hit);
  (kits[r.kind==='project'?byId[r.id].kit:r.kind]||(()=>{}))(g,t,r.w);
  dress(r,g,t)}

 function dress(r,g,t){
  const p=byId[r.id];let feat;
  if(r.kind==='project'){
   if(!p.cover){/* Budget Tracker: no screenshot yet, so a poster of the app's question */
    const tex=ctex(800,1000,(x,w,h)=>{x.fillStyle=p.bg;x.fillRect(0,0,w,h);x.fillStyle=p.ink;x.font='800 120px Archivo,Arial';['Where','did my','money','go?'].forEach((s,i)=>x.fillText(s,60,200+i*130));x.fillStyle=p.juice;[.5,.8,.35,.95,.6].forEach((v,i)=>{x.beginPath();x.roundRect(60+i*140,940-v*300,100,v*300,14);x.fill()})});
    feat=frame(1.5,1.875,tex,'#06302f');feat.position.set(0,1.45,-D/2+.22)}
   else if(p.shot){const tex=blankTex('#f2eef7');const ph=phone(tex);ph.scale.setScalar(.6);ph.rotation.x=-.06;ph.position.set(0,.5,-.9);g.add(cyl(.62,.7,.5,shade(p.bg,-.2),0,0,-.95,{r:.6}));
    feat=ph;want(`/work/${p.shot}.webp`,im=>{const c=document.createElement('canvas');c.width=720;c.height=1465;const x=c.getContext('2d');x.drawImage(im,4,4,1,1,0,0,c.width,c.height);x.drawImage(im,0,0,720,720*im.height/im.width);const nt=new T.CanvasTexture(c);nt.colorSpace=T.SRGBColorSpace;nt.anisotropy=4;ph.screen.material.map=nt;ph.screen.material.needsUpdate=true})}
   else{const w=r.attic?3.6:3.1,tex=blankTex('#f2eef7');feat=frame(w,w*773/1400,tex,'#120c18');feat.position.set(0,1.75,-D/2+.22);
    want(`/assets/${p.cover}.webp`,im=>{const nt=new T.Texture(im);nt.colorSpace=T.SRGBColorSpace;nt.anisotropy=4;nt.needsUpdate=true;feat.screen.material.map=nt;feat.screen.material.needsUpdate=true})}
   g.add(feat);const pl=plaque(p.room,p.t);pl.position.set(0,p.shot?2.92:(r.attic?3.05:2.95),-D/2+.17);if(p.shot)pl.position.z=-D/2+.17;g.add(pl)}
  else if(r.kind==='foyer'){
   feat=frame(1.4,1.75,blankTex('#3b2463'),'#c9a14a');feat.position.set(0,1.62,-D/2+.22);
   want('/assets/hero.webp',im=>{const nt=new T.Texture(im);nt.colorSpace=T.SRGBColorSpace;nt.needsUpdate=true;feat.screen.material.map=nt;feat.screen.material.needsUpdate=true});
   const dir=ctex(800,1000,(x,w,h)=>{x.fillStyle='#160d26';x.fillRect(0,0,w,h);x.strokeStyle='#c9a14a';x.lineWidth=8;x.strokeRect(14,14,w-28,h-28);x.fillStyle='#c9a14a';x.font='800 54px Archivo,Arial';x.textAlign='center';x.fillText('DIRECTORY',w/2,92);
    let y=150;for(const f of floors){x.fillStyle='#b794f6';x.font='700 30px Archivo,Arial';x.textAlign='left';x.fillText(f.name.toUpperCase(),50,y);y+=40;x.fillStyle='#f5efff';x.font='500 30px Hanken,Arial';for(const id of f.rooms){x.fillText(byId[id].t,70,y);x.textAlign='right';x.fillStyle='#cdbff0';x.fillText(byId[id].room.replace('The ',''),w-50,y);x.textAlign='left';x.fillStyle='#f5efff';y+=36}y+=14}
    x.fillStyle='#b794f6';x.font='700 30px Archivo,Arial';x.fillText('GROUND FLOOR',50,y);y+=40;x.fillStyle='#f5efff';x.font='500 30px Hanken,Arial';x.fillText('Studio · Foyer · Post Room',70,y)});
   const d=frame(1.4,1.75,dir,'#c9a14a');d.position.set(-3.7,1.65,-D/2+.22);g.add(d);
   const pl=plaque('The Foyer','Peace Udochi');pl.position.set(0,2.95,-D/2+.17);g.add(pl);g.add(feat)}
  else if(r.kind==='studio'){
   const pin=ctex(1200,760,(x,w,h)=>{x.fillStyle='#c79a62';x.fillRect(0,0,w,h);x.fillStyle='#1a0f2e';x.font='800 46px Archivo,Arial';x.fillText('WHERE I’VE WORKED',40,70);
    (exp||[]).slice(0,6).forEach(([role,org],i)=>{const cx=40+(i%3)*380,cy=110+Math.floor(i/3)*310;x.save();x.translate(cx+170,cy+140);x.rotate((i%2?.03:-.025));x.fillStyle=i%2?'#fffbf2':'#f6c3cf';x.fillRect(-170,-130,340,260);
     x.fillStyle='#1a0f2e';x.font='700 30px Archivo,Arial';const words=role.split(' ');let line='',yy=-80;for(const wd of words){if(x.measureText(line+wd).width>300){x.fillText(line,-150,yy);line='';yy+=36}line+=wd+' '}x.fillText(line,-150,yy);
     x.font='500 24px Hanken,Arial';x.fillStyle='#4a3a66';x.fillText(org.split(',')[0],-150,yy+44);x.fillStyle='#e04b3a';x.beginPath();x.arc(0,-118,10,0,7);x.fill();x.restore()})});
   feat=frame(2.6,1.65,pin,'#5a3e22');feat.position.set(0,1.85,-D/2+.22);g.add(feat);
   const lt=laptop(blankTex('#140b24'));lt.scale.setScalar(.22);lt.position.set(1.8,.78,.3);lt.rotation.y=-.35;g.add(lt);
   want('/og.jpg',im=>{const nt=new T.Texture(im);nt.colorSpace=T.SRGBColorSpace;nt.needsUpdate=true;lt.screen.material.map=nt;lt.screen.material.needsUpdate=true});
   const pl=plaque('The Studio','About me');pl.position.set(0,2.97,-D/2+.17);g.add(pl)}
  else if(r.kind==='contact'){
   const neon=ctex(1200,400,(x,w,h)=>{x.fillStyle='#1a0f2e';x.beginPath();x.roundRect(0,0,w,h,40);x.fill();x.shadowColor='#ff7a4d';x.shadowBlur=40;x.fillStyle='#ffd9c9';x.font='800 150px Archivo,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SAY HELLO',w/2,h/2+6)});
   feat=plane(2.7,.9,new T.MeshBasicMaterial({map:neon,toneMapped:false}),0,2.05,-D/2+.18);g.add(feat);feat.screen=feat;
   const pl=plaque('The Post Room','Contact');pl.position.set(0,2.95,-D/2+.17);g.add(pl)}
  if(feat){featured.set(r.id,feat.screen||feat)}}

 /* ---------- facades: they lift away when you go inside ---------- */
 const facades=[];
 for(let g=0;g<=nFloors;g++){
  const fr=rooms.filter(r=>r.g===g);if(!fr.length)continue;const attic=fr[0].attic;
  const fw=attic?fr[0].w+.3:floorW,xl=(attic?0:DX[g])-fw/2,hh=attic?fr[0].h+2.2:H;
  const sh=attic?new T.Shape([new T.Vector2(0,0),new T.Vector2(fw,0),new T.Vector2(fw,fr[0].h),new T.Vector2(fw/2,hh),new T.Vector2(0,fr[0].h)]):new T.Shape([new T.Vector2(0,0),new T.Vector2(fw,0),new T.Vector2(fw,hh),new T.Vector2(0,hh)]);
  const m=mat(FACADE,{r:.88}).clone();const grp=new T.Group();const glass=new T.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:.62,toneMapped:false});
  const win=(cx,y,w,h)=>{const p=new T.Path();p.moveTo(cx-w/2,y);p.lineTo(cx-w/2,y+h);p.lineTo(cx+w/2,y+h);p.lineTo(cx+w/2,y);p.lineTo(cx-w/2,y);sh.holes.push(p);const gl=plane(w,h,glass,cx,y+h/2,.06);grp.add(gl);grp.add(box(w+.24,.08,.22,TRIM,cx,y-.08,.12,{r:.5}))};
  for(const r of fr){const c=r.cx-xl;
   if(attic){const p=new T.Path();p.absarc(c,fr[0].h*.6,.55,0,Math.PI*2,true);sh.holes.push(p);const gl=new T.Mesh(new T.CircleGeometry(.55,32),glass);gl.position.set(c,fr[0].h*.6,.06);grp.add(gl)}
   else if(r.kind==='foyer'){const p=new T.Path();p.moveTo(c-.85,SLAB);p.lineTo(c-.85,SLAB+2.45);p.lineTo(c+.85,SLAB+2.45);p.lineTo(c+.85,SLAB);p.lineTo(c-.85,SLAB);sh.holes.push(p);
    grp.add(box(1.7,2.45,.08,'#5a2e1a',c,SLAB,.08,{r:.6}));grp.add(sph(.07,'#e9c77b',c+.6,SLAB+1.2,.16,{m:1,r:.3}));grp.add(box(2.1,.18,.3,TRIM,c,SLAB+2.45,.12));
    win(c-3.3,SLAB+1,1.4,1.5);win(c+3.3,SLAB+1,1.4,1.5)}
   else{win(c-1.35,SLAB+1,1.25,1.45);win(c+1.35,SLAB+1,1.25,1.45)}}
  const fm=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false}),m);fm.castShadow=fm.receiveShadow=true;grp.add(fm);
  grp.position.set(xl,g*H-SLAB,D/2+.27);grp.userData={m,y:grp.position.y,glass};S.add(grp);facades.push(grp)}
 let open=0,openAim=0;
 function setFacades(k){facades.forEach((f,i)=>{const s=Math.min(1,Math.max(0,k*1.6-i*.12));const e=ease(s);f.position.y=f.userData.y+e*(3+i*.6);const vis=e<.999;f.visible=vis;const tr=e>.001;f.userData.m.transparent=tr;f.userData.m.opacity=1-e;f.userData.m.depthWrite=!tr;f.userData.glass.opacity=.62*(1-e);f.traverse(o=>{if(o.isMesh&&o.material!==f.userData.m&&o.material!==f.userData.glass&&o.material.isMeshStandardMaterial){}})})}

 /* ---------- the island, the path, the lawn letters ---------- */
 const isl=cyl(17,7,6,'#2c1a47',0,-6-SLAB,1.5,{r:.95},64);isl.castShadow=false;S.add(isl);
 const lawn=cyl(17,17,.05,'#3d2766',0,-SLAB,1.5,{r:.95},64);lawn.castShadow=false;S.add(lawn);
 for(let i=0;i<7;i++)S.add(box(1.3,.04,.9,'#cdbff0',((i*53)%3-1)*.12,-SLAB+.02,D/2+1.1+i*1.15,{r:.8}));
 const outdoor=new T.Group();S.add(outdoor);
 for(const s of [-1,1]){outdoor.add(cyl(.05,.05,1.9,'#1a0f2e',s*1.6,-SLAB,D/2+3.4));outdoor.add(sph(.18,'#ffe2a6',s*1.6,1.82-SLAB,D/2+3.4,{e:'#ffcf8a',ei:2.4}));
  const tx=s*14.2;S.add(cyl(.14,.2,1.6,'#3a2440',tx,-SLAB,3.2));S.add(sph(1.3,'#5b3a8c',tx,2.4-SLAB,3.2,{r:.95}));S.add(sph(.9,'#6c48a3',tx+s*.5,3.2-SLAB,3.6,{r:.95}))}
 const F=new Font(fontData);const face=lacq('#fff6ee',.3),side=lacq('#7a35f0',.35);face.emissive=new T.Color('#fff0e6');face.emissiveIntensity=.28;side.emissive=new T.Color('#5a1fd0');side.emissiveIntensity=.3;
 const glyphs=(word,size,depth)=>{const g=new T.Group();let x=0;for(const ch of word){const geo=new T.ExtrudeGeometry(F.generateShapes(ch,size),{depth,bevelEnabled:true,bevelSize:size*.018,bevelOffset:-size*.018,bevelThickness:size*.022,bevelSegments:3,curveSegments:10});toCreasedNormals(geo,.5);
   {const c=geo.groups[0],P=geo.attributes.position,Q=geo.attributes.normal;for(let i=c.start;i<c.start+c.count;i++)Q.setXYZ(i,0,0,P.getZ(i)>depth/2?1:-1)}
   geo.computeBoundingBox();const b=geo.boundingBox,w=b.max.x-b.min.x;geo.translate(-b.min.x,-b.min.y,-depth/2);const m=new T.Mesh(geo,[face,side]);m.castShadow=m.receiveShadow=true;m.position.x=x;x+=w+size*.07;g.add(m)}g.w=x-size*.07;return g};
 {const a=glyphs('PEACE',1.45,.5),b=glyphs('UDOCHI',1.45,.5),gap=1.1,tw=a.w+gap+b.w;a.position.x=-tw/2;b.position.x=-tw/2+a.w+gap;const L=new T.Group();L.add(a,b);L.position.set(0,-SLAB,D/2+7.4);L.rotation.y=.12;outdoor.add(L)}
 {const mo=sph(3.2,'#ffe9c7',-30,34,-60,{e:'#ffe2b0',ei:1.6});mo.castShadow=false;S.add(mo);
  const n=mobile?260:520,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,e=Math.random()*.9+.05,r=150;pos[i*3]=Math.cos(a)*Math.cos(e)*r;pos[i*3+1]=Math.sin(e)*r-10;pos[i*3+2]=-Math.abs(Math.sin(a)*Math.cos(e)*r)-20}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));S.add(new T.Points(sg,new T.PointsMaterial({color:'#f3ecff',size:.55,sizeAttenuation:true,transparent:true,opacity:.75})))}
 for(const [x,z] of [[-floorW/2+1.2,0],[floorW/2-1.2,0]]){const tr=topRow+1,y=tr*H;S.add(cyl(.32,.26,.5,'#c8643c',x+DX[topRow],y,z));S.add(sph(.45,'#3f8a5a',x+DX[topRow],y+.85,z,{r:.9}))}

 /* ---------- camera ---------- */
 const FOV=30,frameRect={x:0,y:0,w:innerWidth,h:innerHeight};let vw=innerWidth,vh=innerHeight;
 const cur={pos:V(-12,8,60),look:V(0,6,0),ox:0,oy:0};let tween=null,state='outside',focus=false;
 const orbit={yaw:0,pitch:0,ty:0,tp:0},par={x:0,y:0,tx:0,ty:0};
 function view(id){let look,dir,tw,th;
  if(focus&&room[id]){const f=featured.get(id);const b=new T.Box3().setFromObject(f),c=b.getCenter(V()),s=b.getSize(V());look=c;dir=V(0,.02,1);tw=Math.max(s.x,.5)*1.35;th=Math.max(s.y,.5)*1.3}
  else if(id==='outside'){look=V(0,6.8,1.5);dir=V(-.3,.12,1);tw=34;th=nFloors*H+6.5}
  else if(id==='map'){look=V(0,(nFloors*H+2.2)/2,0);dir=V(0,.05,1);tw=floorW+1.4;th=nFloors*H+4}
  else{const r=room[id];look=V(r.cx,r.y0+r.h*.5+(r.attic?.4:0),-.3);dir=V(0,.07,1);tw=r.w*1.06;th=(r.h+(r.attic?2.4:.5))*1.1}
  const asp=vw/vh,Hv=Math.max(th*vh/frameRect.h,tw*vw/(frameRect.w*asp))/.94,d=Hv/(2*Math.tan(T.MathUtils.degToRad(FOV/2)));
  return {look,pos:look.clone().add(dir.normalize().multiplyScalar(d)),ox:vw/2-(frameRect.x+frameRect.w/2),oy:vh/2-(frameRect.y+frameRect.h/2)}}
 let dirty=4;const need=(n=2)=>{dirty=Math.max(dirty,n)};
 function go(id,{instant=false}={}){if(id!==state)focus=false;state=id;openAim=id==='outside'?0:1;outdoor.visible=id==='outside';orbit.ty=orbit.tp=0;
  const r=room[id];if(r){roomLight.position.set(r.cx,r.y0+r.h-.5,.9);roomLight.intensity=16}else roomLight.intensity=id==='outside'?0:8,roomLight.position.set(0,H*.6,1.5);
  const to=view(id);
  if(instant||reduced){cur.pos.copy(to.pos);cur.look.copy(to.look);cur.ox=to.ox;cur.oy=to.oy;tween=null;open=openAim;setFacades(open)}
  else{const dist=cur.look.distanceTo(to.look);tween={from:{pos:cur.pos.clone(),look:cur.look.clone(),ox:cur.ox,oy:cur.oy},to,t:0,dur:Math.min(2.2,1+dist/22),bump:Math.min(7,dist*.3)}}
  need(3)}
 function setFrame(rect){Object.assign(frameRect,rect);vw=innerWidth;vh=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:1.75));R.setSize(vw,vh,false);C.aspect=vw/vh;C.updateProjectionMatrix();
  const to=view(state);if(tween)tween.to=to;else{cur.pos.copy(to.pos);cur.look.copy(to.look);cur.ox=to.ox;cur.oy=to.oy}need(3)}
 function toggleFocus(on=!focus){if(!room[state]||!featured.get(state))return false;focus=on;const to=view(state);
  if(reduced){cur.pos.copy(to.pos);cur.look.copy(to.look)}else tween={from:{pos:cur.pos.clone(),look:cur.look.clone(),ox:cur.ox,oy:cur.oy},to,t:0,dur:.9,bump:0};need(3);return focus}

 /* ---------- picking ---------- */
 const ray=new T.Raycaster(),ndc=new T.Vector2();
 function pick(x,y){ndc.set(x/vw*2-1,1-y/vh*2);ray.setFromCamera(ndc,C);
  const f=featured.get(state);if(f&&room[state]&&ray.intersectObject(f,true).length)return {type:'focus',id:state};
  const h=ray.intersectObjects(hits,false)[0];return h?{type:'room',id:h.object.userData.id}:null}

 /* ---------- loop ---------- */
 let last=performance.now(),running=true;
 function frameLoop(now){if(!running)return;requestAnimationFrame(frameLoop);const raw=Math.min(.25,(now-last)/1000),dt=Math.min(.05,raw);last=now;
  if(document.hidden)return;let moving=false;
  if(tween){tween.t+=raw/tween.dur;const k=ease(Math.min(1,tween.t)),a=tween.from,b=tween.to;cur.pos.lerpVectors(a.pos,b.pos,k);cur.look.lerpVectors(a.look,b.look,k);cur.ox=a.ox+(b.ox-a.ox)*k;cur.oy=a.oy+(b.oy-a.oy)*k;
   const bump=Math.sin(Math.PI*k)*tween.bump;cur.pos.z+=bump;cur.pos.y+=bump*.25;if(tween.t>=1)tween=null;moving=true}
  if(Math.abs(openAim-open)>.0005){open+=Math.sign(openAim-open)*Math.min(Math.abs(openAim-open),raw/1.6);setFacades(open);moving=true}
  const ke=1-Math.exp(-dt*6);for(const [o,a,b] of [[orbit,'yaw','ty'],[orbit,'pitch','tp'],[par,'x','tx'],[par,'y','ty']]){const d=o[b]-o[a];if(Math.abs(d)>1e-4){o[a]+=d*ke;moving=true}}
  if(!moving&&dirty<=0)return;dirty--;
  const off=cur.pos.clone().sub(cur.look),yaw=orbit.yaw+par.x*.04,pitch=orbit.pitch+par.y*.025;off.applyAxisAngle(V(0,1,0),yaw);const right=V().crossVectors(off,V(0,1,0)).normalize();off.applyAxisAngle(right,pitch);
  C.position.copy(cur.look).add(off);C.lookAt(cur.look);C.setViewOffset(vw,vh,cur.ox,cur.oy,vw,vh);R.render(S,C)}
 requestAnimationFrame(frameLoop);

 /* ---------- stream in the screenshots ---------- */
 let done=0;onProgress(0,'Hanging the pictures');
 const loadAll=async()=>{for(const q of queue){await new Promise(res=>{const im=new Image();im.decoding='async';im.onload=()=>{try{q.apply(im)}catch{}done++;onProgress(done/queue.length,'Hanging the pictures');need(2);res()};im.onerror=()=>{done++;res()};im.src=q.url})}};
 const ready=loadAll();

 return {go,setFrame,pick,toggleFocus,ready,
  get state(){return state},get focused(){return focus},
  drag(dx,dy){if(!room[state])return;orbit.ty=Math.max(-.5,Math.min(.5,orbit.ty-dx*.004));orbit.tp=Math.max(-.16,Math.min(.22,orbit.tp-dy*.003));need(2)},
  parallax(nx,ny){if(reduced||mobile)return;par.tx=nx;par.ty=ny;need(1)},
  render(){need(2)},
  dispose(){running=false;R.dispose()}}}
