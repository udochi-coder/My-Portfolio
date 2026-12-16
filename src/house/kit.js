/* Building blocks for the House of Work: materials, primitives, devices, canvas textures and each room's props.
   Room space: origin at the centre of the room's floor, x across (−W/2..W/2), y up, z towards the viewer (−D/2 is the back wall). */
import * as T from 'three';
import {rr,ex,metal} from '../parts.js';

export const W=6,H=3.4,D=4.6,SLAB=.22;
export const IH=H-SLAB; // inside height

/* ---------- materials (cached so 16 rooms share them) ---------- */
const cache=new Map();
export function mat(color,{r=.72,m=0,e=null,ei=1,op=1,side=0}={}){
 const k=[color,r,m,e,ei,op,side].join('|');let o=cache.get(k);if(o)return o;
 o=new T.MeshStandardMaterial({color,roughness:r,metalness:m,side:side?T.DoubleSide:T.FrontSide});
 if(e){o.emissive=new T.Color(e);o.emissiveIntensity=ei}
 if(op<1){o.transparent=true;o.opacity=op;o.depthWrite=false}
 cache.set(k,o);return o}
const geo=new Map();const G=(k,f)=>{let g=geo.get(k);if(!g){g=f();geo.set(k,g)}return g};
const put=(o,x,y,z,sh=true)=>{o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;return o};
/* y is the BOTTOM of the shape: props sit on the floor at y=0 */
export const box=(w,h,d,c,x=0,y=0,z=0,o)=>put(new T.Mesh(G(`b${w},${h},${d}`,()=>new T.BoxGeometry(w,h,d)),c.isMaterial?c:mat(c,o)),x,y+h/2,z);
export const cyl=(rt,rb,h,c,x=0,y=0,z=0,o,s=24)=>put(new T.Mesh(G(`c${rt},${rb},${h},${s}`,()=>new T.CylinderGeometry(rt,rb,h,s)),c.isMaterial?c:mat(c,o)),x,y+h/2,z);
export const sph=(r,c,x=0,y=0,z=0,o)=>put(new T.Mesh(G(`s${r}`,()=>new T.SphereGeometry(r,24,16)),c.isMaterial?c:mat(c,o)),x,y,z);
export const plane=(w,h,material,x=0,y=0,z=0)=>{const m=new T.Mesh(G(`p${w},${h}`,()=>new T.PlaneGeometry(w,h)),material);m.position.set(x,y,z);m.receiveShadow=true;return m};

/* ---------- canvas textures ---------- */
export function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;draw(x,w,h);return t}
export const fit=(x,txt,max,weight,family,size)=>{let s=size;do{x.font=`${weight} ${s}px ${family}`;s-=2}while(x.measureText(txt).width>max&&s>8);return s};
/* a small brass plaque with the room's name */
export function plaque(room,project,fg='#2a1a06'){
 const t=ctex(1024,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#e9c77b');g.addColorStop(.5,'#f7e2a6');g.addColorStop(1,'#c99a43');x.fillStyle=g;x.beginPath();x.roundRect(4,4,w-8,h-8,26);x.fill();
  x.strokeStyle='#8a6424';x.lineWidth=6;x.stroke();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  fit(x,room.toUpperCase(),900,800,'Archivo,Arial',86);x.fillText(room.toUpperCase(),w/2,project?96:h/2);
  if(project){fit(x,project,880,600,'Hanken,Arial',60);x.fillText(project,w/2,182)}});
 return plane(1.5,.375,new T.MeshStandardMaterial({map:t,roughness:.35,metalness:.55}))}

/* ---------- screens and devices ---------- */
const basic=tex=>new T.MeshBasicMaterial({map:tex,toneMapped:false});
export function blankTex(bg='#efeaf6',label=''){return ctex(512,320,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);if(label){x.fillStyle='#00000055';x.font='600 30px Hanken,Arial';x.textAlign='center';x.fillText(label,w/2,h/2)}})}
/* a framed screen hung on the back wall; returns {group, screen} */
export function frame(w,h,tex,frameColor='#1a1220'){
 const g=new T.Group();g.add(box(w+.16,h+.16,.08,frameColor,0,-(h+.16)/2,0,{r:.4,m:.3}));
 const s=plane(w,h,basic(tex),0,0,.045);g.add(s);g.screen=s;return g}
export function phone(tex){
 const g=new T.Group(),dark=metal('#2a2730',.38);
 const body=new T.Mesh(ex(rr(1.86,3.62,.27),.2,.05,.6),dark);body.castShadow=true;g.add(body);
 const sg=new T.ShapeGeometry(rr(1.7,3.46,.2),12),p=sg.attributes.position,u=sg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.7+.5,p.getY(i)/3.46);
 const s=new T.Mesh(sg,basic(tex));s.position.set(0,.08,.103);g.add(s);g.screen=s;
 const notch=new T.Mesh(new T.ShapeGeometry(rr(.42,.1,.05)),new T.MeshBasicMaterial({color:'#0b0a0d'}));notch.position.set(0,3.36,.108);g.add(notch);return g}
export function laptop(tex){
 const g=new T.Group(),alu=metal('#d4d2d9',.34),b=ex(rr(4.1,2.75,.18,-1.375),.14,.04,.5);b.rotateX(-Math.PI/2);const base=new T.Mesh(b,alu);base.position.y=.07;base.castShadow=true;g.add(base);
 const lid=new T.Group();lid.position.set(0,.13,-1.32);const l=new T.Mesh(ex(rr(4.1,2.42,.16),.09,.03,.5),alu);l.castShadow=true;lid.add(l);
 const bz=new T.Mesh(new T.ShapeGeometry(rr(4,2.32,.12)),new T.MeshStandardMaterial({color:'#121016',roughness:.5}));bz.position.set(0,.05,.047);
 const s=plane(3.8,2.1,basic(tex),0,1.21,.05);lid.add(bz,s);lid.rotation.x=-.22;g.add(lid);g.screen=s;return g}

/* ---------- little furniture ---------- */
const plant=(g,x,z,s=1,pot='#c8643c')=>{g.add(cyl(.18*s,.14*s,.36*s,pot,x,0,z));[[0,.62,0,.26],[.12,.5,.06,.2],[-.12,.55,-.05,.22]].forEach(([a,b,c,r])=>g.add(sph(r*s,'#3f8a5a',x+a*s,b*s,z+c*s,{r:.9})))};
const lamp=(g,x,z,shade='#f3d9a6',y=0,h=1.5)=>{g.add(cyl(.03,.03,h,'#2b2430',x,y,z,{m:.6,r:.3}));g.add(cyl(.16,.26,.3,shade,x,y+h-.05,z,{e:'#ffd391',ei:.9}));g.add(cyl(.22,.22,.04,'#2b2430',x,y,z))};
const table=(g,x,z,w,d,top,leg='#2b2430',h=.78)=>{g.add(box(w,.06,d,top,x,h-.06,z,{r:.5}));for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])g.add(box(.06,h-.06,.06,leg,x+a*(w/2-.08),0,z+b*(d/2-.08)))};
const shelf=(g,x,z,w,h,c,rows=4,depth=.4)=>{const s=new T.Group();s.add(box(w,.05,depth,c,0,0,0));for(let i=1;i<=rows;i++)s.add(box(w,.04,depth,c,0,i*h/rows-.04,0));s.add(box(.05,h,depth,c,-w/2,0,0),box(.05,h,depth,c,w/2,0,0),box(w,h,.03,c,0,0,-depth/2));s.position.set(x,0,z);g.add(s);return s};

/* ---------- room kits ---------- */
// Each kit decorates a room group. `t` carries the room's colours. The back-wall centre (|x|<1.8, y>0.9) is kept free for the featured screen.
export const kits={
 vault(g,t){const ring=new T.Mesh(new T.TorusGeometry(.52,.07,12,40),mat('#c9a14a',{m:.9,r:.28}));ring.position.set(-2.25,1.35,-D/2+.22);g.add(ring);
  const door=cyl(.48,.48,.16,'#3a4a55',0,0,0,{m:.7,r:.35},40);door.rotation.x=Math.PI/2;door.position.set(-2.25,1.35,-D/2+.2);g.add(door);
  for(let i=0;i<3;i++){const s=box(.05,.62,.05,'#c9a14a',-2.25,1,-D/2+.32,{m:.9,r:.3});s.position.y=1.35;s.rotation.z=i*Math.PI/3;g.add(s)}
  for(let i=0;i<3;i++){g.add(box(1,.62,.7,'#203a48',2.25,i*.64,-1.6,{r:.5,m:.2}));g.add(box(.36,.06,.04,'#c9a14a',2.25,i*.64+.42,-1.23,{m:.9,r:.3}))}
  [[0,0],[.34,0],[.17,.16]].forEach(([a,b])=>g.add(box(.3,.14,.14,'#e6b94e',1.9+a,.78+b,.6,{m:1,r:.25})));table(g,2.05,.6,1.1,.7,'#1d2f3a');lamp(g,-2.5,1.1,'#d9b25e')},
 workshop(g,t){g.add(box(2,1.6,.05,'#c79a62',-1.9,1.1,-D/2+.13,{r:.8}));const tool=(x,y,w,h,c)=>g.add(box(w,h,.06,c,x,y,-D/2+.17,{m:.5,r:.4}));
  tool(-2.5,1.5,.08,.7,'#2b2430');tool(-2.25,1.6,.3,.12,'#e1a23b');tool(-1.9,1.4,.08,.9,'#e04b3a');tool(-1.55,1.55,.22,.5,'#2b2430');tool(-1.25,1.45,.1,.75,'#3a7d4e');
  g.add(box(1.7,1.1,.05,'#f2efe4',2.0,1.2,-D/2+.13,{r:.9}));[[1.6,1.9],[2.2,1.6],[2.5,2.1],[1.9,1.4],[2.3,1.95]].forEach(([x,y])=>g.add(sph(.05,t.accent,x,y,-D/2+.18,{e:t.accent,ei:.4})));
  table(g,-1.9,.9,1.6,.7,'#a0764a','#3a2b20',.9);g.add(box(.6,.3,.35,'#d0412f',-2.2,.9,.9,{r:.4}));g.add(box(.5,.08,.3,'#2b2430',-1.5,.9,.9))},
 kitchen(g,t){g.add(box(4.4,.95,.7,'#c9c6cf',0,0,.9,{m:.8,r:.3}));g.add(box(4.5,.05,.8,'#e9e6ef',0,.95,.9,{m:.9,r:.2}));
  for(const sx of [-1,1]){g.add(box(1.3,.05,.05,'#8f8c96',sx*1.5,2.98,1.15,{m:.9,r:.3}));[1,1.6,2.1].forEach((x,i)=>{const tk=plane(.32,.42,mat('#fffbf2',{r:.9,side:1}),sx*x,2.74,1.15);tk.rotation.z=(i%2?.04:-.05);g.add(tk)})}
  for(const x of [-1.6,1.6]){g.add(cyl(.02,.02,.5,'#2b2430',x,2.75,.9));g.add(cyl(.05,.28,.3,'#2b2430',x,2.45,.9,{m:.6,r:.3}));g.add(cyl(.2,.2,.02,'#ff9a4a',x,2.44,.9,{e:'#ff8a3a',ei:1.4}))}
  [-1.2,-.4,.9].forEach(x=>{g.add(cyl(.22,.18,.04,'#fff',x,1,.9,{r:.3}));g.add(sph(.13,t.accent,x,1.08,.9,{r:.6}))})},
 showflat(g,t){const m=new T.Group();m.add(box(.9,.55,.7,'#fbf4e6',0,0,0));const roof=new T.Mesh(new T.ConeGeometry(.66,.45,4),mat('#b5521b',{r:.6}));roof.rotation.y=Math.PI/4;roof.position.y=.78;roof.castShadow=true;m.add(roof);
  [-.22,.22].forEach(x=>m.add(box(.16,.16,.02,'#ffcf7a',x,.28,.36,{e:'#ffbf5a',ei:.8})));m.position.set(2.1,.85,.7);g.add(m);g.add(cyl(.5,.5,.85,'#f3ead6',2.1,0,.7,{r:.6}));
  g.add(box(2,.42,.85,'#7b4a2a',-1.9,0,.85,{r:.9}));g.add(box(2,.55,.2,'#7b4a2a',-1.9,.42,.42,{r:.9}));[-2.5,-1.3].forEach(x=>g.add(box(.45,.18,.4,'#e3b04b',x,.42,.85,{r:.9})));
  lamp(g,-2.7,-1.4);plant(g,2.6,-1.6,1.2)},
 control(g,t){g.add(box(4.6,.75,.8,'#2a1a14',0,0,.95,{r:.5,m:.3}));const sc=(x,c)=>{const p=box(.9,.55,.05,'#100906',x,.8,1.1);p.rotation.x=-.5;g.add(p);const s=plane(.8,.45,mat(c,{e:c,ei:.9}),x,1.08,1.08);s.rotation.x=-.5;g.add(s)};
  sc(-1.4,'#3ad1a0');sc(0,'#ffb35c');sc(1.4,'#5fb4d6');
  [.6,.9,1.2,.8,1.4].forEach((h,i)=>g.add(box(.22,h,.22,i%2?'#ee7a45':'#ffd2a8',-2.65+i*.28,0,-1.6,{r:.5})));
  const curve=new T.CatmullRomCurve3([new T.Vector3(1.4,2.4,-D/2+.18),new T.Vector3(1.9,1.9,-D/2+.18),new T.Vector3(2.3,2.2,-D/2+.18),new T.Vector3(2.7,1.5,-D/2+.18)]);
  g.add(box(1.7,1.3,.04,'#1c2a2a',2.05,1.25,-D/2+.12,{r:.8}));const tube=new T.Mesh(new T.TubeGeometry(curve,30,.03,8),mat('#ee7a45',{e:'#ee7a45',ei:.6}));g.add(tube)},
 salon(g,t){const mir=box(.08,1.7,1.2,'#d9c08a',-2.9,.7,-.6,{m:.9,r:.25});g.add(mir);const gl=plane(1.05,1.55,mat('#cfe3ef',{m:.9,r:.05}),-2.85,1.55,-.6);gl.rotation.y=Math.PI/2;g.add(gl);
  g.add(cyl(.28,.3,.45,'#2b1018',-2.1,0,-.4));g.add(box(.6,.12,.6,'#f08a6c',-2.1,.45,-.4,{r:.8}));g.add(box(.6,.6,.12,'#f08a6c',-2.1,.57,-.64,{r:.8}));
  [1.7,2.3,2.9].forEach((x,i)=>{g.add(cyl(.03,.05,1.2,'#2b2430',x-.2,0,-1.4+i*.5));g.add(sph(.2,'#e9cdb6',x-.2,1.38,-1.4+i*.5,{r:.6}));const hair=sph(.24,['#1a0f0c','#6b2c3e','#9a5a2a'][i],x-.2,1.46,-1.45+i*.5,{r:.9});hair.scale.set(1,1.15,1);g.add(hair)});
  const bub=box(.9,.55,.06,'#25d366',1.9,2.2,-D/2+.14,{r:.6});g.add(bub)},
 records(g,t){for(let i=0;i<3;i++){g.add(box(.62,1.3,.6,'#9aa6c8',-2.55+i*.66,0,-1.7,{m:.5,r:.4}));for(let j=0;j<3;j++)g.add(box(.2,.04,.03,'#2b2430',-2.55+i*.66,.25+j*.4,-1.39))}
  table(g,2.05,.5,1.4,.8,'#cfd6ee','#2c3f94');[0,1,2,3].forEach(i=>g.add(box(.5,.04,.36,['#f6e7b8','#ffffff','#e9d39a','#ffffff'][i],1.95,.78+i*.04,.5,{r:.9})));lamp(g,2.6,-1.5,'#cfd8ff')},
 apothecary(g,t){const s=shelf(g,-2.25,-1.85,1.3,2.2,'#f4fbf7',4,.45);const cols=['#e2483d','#2f7a5f','#f2c14e','#4a7fd1','#ffffff'];
  for(let r=0;r<4;r++)for(let i=0;i<4;i++){const c=cols[(r*2+i)%5];g.add(cyl(.09,.09,.28,c,-2.7+i*.3,r*.55+.05,-1.85,{r:.3}));g.add(cyl(.07,.07,.06,'#ffffff',-2.7+i*.3,r*.55+.33,-1.85))}
  g.add(box(1.6,.95,.6,'#ffffff',2,0,.8,{r:.4}));g.add(box(1.7,.05,.7,'#2f7a5f',2,.95,.8));
  const cross=new T.Group();cross.add(box(.5,.16,.05,'#e2483d',0,-.08,0,{e:'#e2483d',ei:.8}),box(.16,.5,.05,'#e2483d',0,-.25,0,{e:'#e2483d',ei:.8}));cross.position.set(2.2,2.3,-D/2+.15);g.add(cross)},
 perfumery(g,t){g.add(cyl(.55,.65,.9,'#e9d9b4',0,0,1,{r:.5}));const glass=mat('#d9f2e6',{r:.05,m:.1,op:.55});
  [[-.25,0],[.05,.12],[.3,-.05]].forEach(([x,z],i)=>{g.add(box(.22,.34+i*.06,.14,glass,x,.9,1+z));g.add(box(.08,.08,.08,'#d9a94f',x,1.24+i*.06,1+z,{m:1,r:.25}))});
  const arch=new T.Mesh(new T.TorusGeometry(.6,.05,10,30,Math.PI),mat('#d9a94f',{m:1,r:.25}));arch.position.set(-2.3,1.9,-D/2+.16);g.add(arch);g.add(box(.05,1.2,.05,'#d9a94f',-2.9,.7,-D/2+.16,{m:1}),box(.05,1.2,.05,'#d9a94f',-1.7,.7,-D/2+.16,{m:1}));
  plant(g,2.5,-1.5,1.3,'#d9a94f');plant(g,-2.6,1.2,.9,'#d9a94f')},
 dyeroom(g,t){g.add(cyl(.02,.02,5.6,'#2b2430',0,2.9-2.8,-1.3).rotateZ(Math.PI/2));
  ['#f0a616','#1b2768','#c2412d','#2f8f6f','#f6e3b0'].forEach((c,i)=>{const x=-2.6+i*.4;if(Math.abs(x)<1.7||true){const cl=box(.34,1.9,.02,c,x<-1.7?x:x+3.6,1,-1.3,{r:.95,side:1});g.add(cl)}});
  [[-2.3,.8,'#1b2768'],[-1.5,1.2,'#f0a616'],[2.3,1,'#c2412d']].forEach(([x,z,c])=>{g.add(cyl(.38,.34,.6,'#8a7a6a',x,0,z,{r:.8}));g.add(cyl(.33,.33,.02,c,x,.56,z,{r:.2}))})},
 dressing(g,t){g.add(box(2,.8,.5,'#e7e3ea',-1.9,0,-1.9,{r:.5}));g.add(box(1.5,1.1,.05,'#d6dce4',-1.9,1.1,-D/2+.14,{m:.8,r:.08}));
  for(let i=0;i<8;i++){const a=i/7;g.add(sph(.05,'#fff2d6',-2.65+a*1.5,i%2?2.25:1.05,-D/2+.2,{e:'#ffe2a6',ei:1.5}))}
  [1.5,2.1,2.7].forEach((x,i)=>{g.add(cyl(.18,.22,.9,'#18161d',x,0,-.5+i*.4));g.add(sph(.2,'#d9b8a0',x,1.12,-.5+i*.4,{r:.6}));const h=sph(.25,['#9a4a1e','#18161d','#5d1234'][i],x,1.2,-.55+i*.4,{r:.95});h.scale.set(1,1.3,1);g.add(h)})},
 shop(g,t){shelf(g,-2.25,-1.85,1.3,2.1,'#7a3a22');const cs=['#6a3be0','#f4a88c','#ffd36a','#33100c'];for(let r=0;r<4;r++)for(let i=0;i<3;i++)g.add(box(.3,.32,.3,cs[(r+i)%4],-2.65+i*.4,r*.52+.06,-1.85,{r:.6}));
  g.add(box(1.8,.95,.6,'#33100c',2,0,.8,{r:.5}));g.add(box(.5,.3,.4,'#f4a88c',2.3,.95,.8));
  for(let i=0;i<6;i++)g.add(box(.3,.18,.5,i%2?'#ffffff':'#6a3be0',1.2+i*.3,2.6,-1.9))},
 ledger(g,t){[.4,.7,1,.55,.85].forEach((h,i)=>{for(let k=0;k<Math.round(h/.07);k++)g.add(cyl(.17,.17,.06,'#e0a21b',1.2+i*.42,k*.07,.8,{m:1,r:.3},20))});
  table(g,-2,.5,1.3,.8,'#06302f','#06302f');g.add(box(.7,.08,.5,'#f3ead6',-2,.78,.5));g.add(box(.7,.02,.5,'#7fcac3',-2,.86,.5));lamp(g,-2.6,-1.2,'#e0a21b')},
 foyer(g,t,w){for(let i=0;i<9;i++)g.add(box(1.4,.2+i*.3,.38,'#2a1a40',w/2-1.1,0,-D/2+.4+i*.38,{r:.6}));g.add(box(.06,1,3.6,'#c9a14a',w/2-1.85,1.2,-.4,{m:.9,r:.3}).rotateX(-.62));
  const rug=box(4.2,.02,2.4,'#6a2fd0',0,0,.6,{r:.95});g.add(rug);g.add(box(3.8,.025,2,'#b794f6',0,0,.6,{r:.95}));
  const ch=new T.Group();ch.add(cyl(.01,.01,.6,'#c9a14a',0,-.6,0));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ch.add(sph(.07,'#fff2d6',Math.cos(a)*.42,-.65,Math.sin(a)*.42,{e:'#ffe2a6',ei:2}))}
  const r=new T.Mesh(new T.TorusGeometry(.42,.02,8,32),mat('#c9a14a',{m:.9,r:.3}));r.rotation.x=Math.PI/2;r.position.y=-.65;ch.add(r);ch.position.set(2.6,IH+.25,.9);g.add(ch);
  plant(g,-w/2+.6,1.4,1.4);plant(g,w/2-.6,1.8,1.1)},
 studio(g,t){table(g,1.8,.3,1.8,.8,'#d9c9f2','#2b2430');lamp(g,2.6,-.2,'#f3d9a6',.78,.7);
  const b=shelf(g,-2.25,-1.85,1.3,2.3,'#3a2a55',4);const cs=['#b794f6','#f6c3cf','#ffd36a','#7fcac3','#ff7a4d'];for(let r=0;r<4;r++)for(let i=0;i<6;i++)g.add(box(.12,.35+((i*7+r)%3)*.06,.28,cs[(i+r)%5],-2.75+i*.17,r*.575+.05,-1.85,{r:.8}));
  plant(g,-2.5,1.2,1.3);g.add(cyl(.3,.32,.45,'#2b2430',1.8,0,1.15));g.add(box(.6,.08,.55,'#b794f6',1.8,.45,1.15,{r:.8}))},
 contact(g,t){const lb=new T.Group();lb.add(box(1,1.3,.7,'#ff7a4d',0,0,0,{r:.45}));lb.add(box(.6,.06,.05,'#2b0f06',0,1.0,.36));lb.add(cyl(.5,.5,.7,'#ff7a4d',0,0,0,{r:.45},28).rotateX(Math.PI/2));
  lb.children[2].position.set(0,1.3,0);lb.position.set(-2.1,0,-.6);g.add(lb);g.add(cyl(.06,.06,.6,'#2b2430',-2.1,-.6,-.6));
  for(let i=0;i<7;i++){const e=box(.42,.02,.28,i%3?'#fffbf2':'#f6c3cf',-1.2+i*.55,0,.9+((i*37)%5)*.1,{r:.9});e.rotation.y=i*.7;e.position.y=.01+((i%3)?0:.03);g.add(e)}
  g.add(box(1.1,2.3,.08,'#2a1a40',2.3,0,-D/2+.14,{r:.6}));g.add(sph(.06,'#c9a14a',1.9,1.15,-D/2+.22,{m:1}));g.add(box(.5,.18,.04,'#1f8a4c',2.3,2.45,-D/2+.15,{e:'#2bd673',ei:.9}))}};
