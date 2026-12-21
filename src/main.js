import * as T from 'three';
import {projects,api,hero,hello,blend,tools} from './content.mjs';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import fontData from './font.json';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {rr,ex,smooth,lacq,metal} from './parts.js';
import cb from 'covers/budget-tracker-cover.webp';import c0 from 'covers/oyawork-full.webp';import c1 from 'covers/manharrtan-cover.webp';import cs from 'covers/scentified-3d-cover.webp';import cd from 'covers/dye-lab-3d-cover.webp';import ci from 'covers/irisi-cover.webp';import cl from 'covers/lumen-pharmacy-cover.webp';import c2 from 'covers/jhayne-store-cover.webp';import c3 from 'covers/jhaypee-homes-cover.webp';import c4 from 'covers/jhay-energy-cover.webp';import c5 from 'covers/result-portal-full.webp';import c6 from 'covers/fooddash-full.webp';import c8 from 'covers/ecommerce-cover.webp';import ce from 'covers/eko-kitchen-cover.webp';import clr from 'covers/lagos-runner-cover.webp';
const coverById={'budget-tracker':cb,oyawork:c0,manharrtan:c1,'scentified-3d':cs,'dye-lab-3d':cd,irisi:ci,'lumen-pharmacy':cl,'jhayne-store':c2,'jhaypee-homes':c3,'jhay-energy':c4,'result-portal':c5,fooddash:c6,peacestore:c8,'eko-kitchen':ce,'lagos-runner':clr};
const covers=projects.map(p=>coverById[p.id]||null);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=projects.length;let cur=-1,stage='',onStage=()=>{},onBlend=()=>{};
/* ---------- page ---------- */
const sec={top:$('#top'),projects:$('#projects'),blend:$('#stack'),experience:$('#cases'),contact:$('#contact')};
const panels=$$('.panel'),shelf=$$('.shelf ol button'),head=$('header');
function read(){
 const mid=innerHeight*.5,r=k=>sec[k].getBoundingClientRect();let s='top',i=cur<0?0:cur;
 const p=r('projects');
 if(p.top<mid)s='projects';if(r('blend').top<mid)s='blend';if(r('experience').top<mid)s='solid';if(r('contact').top<innerHeight)s='contact';
 if(s==='projects'||s==='top'){const t=-p.top/(p.height-innerHeight);i=Math.max(0,Math.min(N-1,Math.floor(Math.max(0,t)*N)))}
 if(s==='blend')i=N-1;
 const ex=r('experience').top<36,ct=r('contact').top<36;const bx=ex&&!ct;head.classList.toggle('on-wine',bx);head.classList.toggle('on-bg',!bx&&(p.top>36||p.bottom<innerHeight+1||r('blend').top<-30&&!ex||r('contact').top<-30));
 const solid=r('experience').top<=0&&r('contact').top>=innerHeight;
 if(i!==cur){cur=i;panels.forEach((e,j)=>e.classList.toggle('on',j===i));shelf.forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('#count').textContent=`${i+1} of ${N}`;const ol=shelf[i].closest('ol'),li=shelf[i].parentElement;if(ol.offsetParent)ol.scrollTo({left:ol.scrollLeft+li.getBoundingClientRect().left-ol.getBoundingClientRect().left-(ol.clientWidth-li.offsetWidth)/2,behavior:still?'auto':'smooth'});stage=''}
 $('.stage').classList.toggle('out',s!=='projects'&&s!=='top'||p.bottom<innerHeight-40);
 const key=s+i;if(key!==stage){stage=key;const c=s==='projects'?projects[i]:s==='blend'||s==='solid'?blend:s==='contact'?hello:hero;root.style.setProperty('--bg',c.bg);root.style.setProperty('--ink',c.ink);onStage(s,i,c)}
 read.solid=solid}
const go=i=>{i=Math.max(0,Math.min(N-1,i));const p=sec.projects,y=p.getBoundingClientRect().top+scrollY;scrollTo({top:y+(p.offsetHeight-innerHeight)*(i+.5)/N,behavior:still?'auto':'smooth'})};
$('#prev').onclick=()=>cur?go(cur-1):sec.top.scrollIntoView();$('#next').onclick=()=>cur<N-1?go(cur+1):sec.blend.scrollIntoView();
shelf.forEach((b,i)=>b.onclick=()=>go(i));
addEventListener('keydown',e=>{if(!stage.startsWith('projects')||e.target.matches('input,textarea'))return;if(e.key==='ArrowRight')$('#next').click();if(e.key==='ArrowLeft')$('#prev').click()});
addEventListener('scroll',read,{passive:true});
/* blend */
const boxes=$$('.chips input'),col=Object.fromEntries(tools.flatMap(t=>t[2]));
const has=(l,t)=>l.some(x=>x===t||(t==='Django'&&x==='Django REST')||(t==='Python'&&/Django/.test(x))||(t==='REST APIs'&&x==='Django REST'));
const all=[...projects.map(p=>({t:p.t,l:[...p.top,...p.heart,...p.base]})),{t:api.t,l:api.tools}];
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
let mix=[];
function remix(){mix=boxes.filter(b=>b.checked).map(b=>b.value);const full=all.filter(p=>mix.length&&mix.every(t=>has(p.l,t))).map(p=>p.t);
 const part=all.map(p=>[p.t,mix.filter(t=>has(p.l,t)).length]).filter(p=>p[1]).sort((a,b)=>b[1]-a[1]);
 $('#mh').textContent=!mix.length?'Nothing stacked yet':full.length?`${full.length} ${full.length>1?'projects use':'project uses'} this exact stack`:'No single project uses all of it';
 $('#mp').textContent=!mix.length?'Pick a tool to place the first block.':full.length?join(full)+'.':`Closest: ${join(part.slice(0,3).map(([t,n])=>`${t} (${n} of ${mix.length})`))}.`;onBlend()}
boxes.forEach(b=>b.onchange=remix);
$$('[data-pre]').forEach(b=>b.onclick=()=>{const s=b.dataset.pre.split(',');boxes.forEach(x=>x.checked=s.includes(x.value));remix()});
$('#brief').onclick=()=>{const m=$('#form').message;if(mix.length)m.value=`Hi Peace,\n\nWe’re looking for someone who works with ${join(mix)}. `;sec.contact.scrollIntoView();$('#form').name&&setTimeout(()=>$('#form [name=name]').focus({preventScroll:true}),still?0:900)};
remix();
/* contact: Web3Forms on the live site, a ready-written email where that is blocked */
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),st=$('#status');st.textContent='Sending…';
 try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'4155a8d0-08b8-4f07-87b4-be255d43f3f8',subject:`Portfolio message from ${d.name}`,...d})});const j=await r.json();if(!j.success)throw 0;st.textContent='Message sent. I’ll reply by email.';f.reset()}
 catch{st.textContent='The form couldn’t send from here. Please use the email address on this page, or message me on LinkedIn.'}};
read();
/* ---------- 3D ---------- */
async function start(){
 const cv=$('#gl');let R,dirty=3;
 try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch{root.classList.add('nogl');$$('[data-src]').forEach(i=>i.src=i.dataset.src);return}
 await Promise.race([document.fonts.load('800 80px Archivo','Peace'),new Promise(r=>setTimeout(r,4000))]).catch(()=>{});
 R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(26,1,.1,80),C3=c=>new T.Color(c);
 {const E=new T.Scene();E.background=C3('#8c8890');const q=(w,h,x,y,z,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C3('#fff').multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
 q(2,9,-6,2,3,7);q(2.4,8,7,1,1,4);q(9,4,0,8,0,6);q(6,1,1,4,7,2.5);q(3,7,-5,1,-6,.1);
 const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.02).texture;S.environmentIntensity=.62;pm.dispose()}
 const key=new T.DirectionalLight('#fff6ee',2.5);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:26});S.add(key,key.target);
 const U={a:{value:C3(hero.bg)},b:{value:C3(hero.bg)},c:{value:new T.Vector2(.5,.5)},r:{value:1},tp:{value:null},tb:{value:null},pm:{value:0},pr:{value:new T.Vector4(.5,1,.5,1)},pf:{value:.3}};
 const back=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 v;uniform vec3 a,b;uniform vec2 c;uniform float r,pm,pf;uniform sampler2D tp,tb;uniform vec4 pr;
void main(){vec2 d=(v-c)*vec2(r,1.);float g=exp(-dot(d,d)*4.5);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)/300.;vec3 o=mix(a,b,g);
if(pm>.003){vec2 w=v-.5;w=r>.8?vec2(w.x,w.y/r*.8):vec2(w.x*r/.8,w.y);vec3 bl=texture2D(tb,w*.92+vec2(.5,.62)).rgb;bl=mix(bl*1.1,a,.5);
vec2 q=vec2((v.x-pr.x)/pr.z+.5,1.-(pr.y-v.y)/pr.w);vec3 sh=texture2D(tp,clamp(q,.002,.998)).rgb;float e=smoothstep(0.,.36,q.x)*smoothstep(1.,.7,q.x);e=max(e,step(1.,pr.z));
vec3 ph=mix(bl,sh,e);ph=mix(a,ph,smoothstep(pf-.16,pf+.16,v.y));ph=mix(ph,a,smoothstep(.8,.96,v.y)*.82);o=mix(o,ph,pm);}
gl_FragColor=vec4(o*(1.+n*2.5),1.);
#include <colorspace_fragment>
}`}));
 back.frustumCulled=false;back.renderOrder=-10;S.add(back);
 const hsl=(c,f)=>{const h={};C3(c).getHSL(h,T.SRGBColorSpace);const [s,l]=f(h.s,h.l);return new T.Color().setHSL(h.h,Math.min(1,s),Math.min(.95,Math.max(.04,l)),T.SRGBColorSpace)};
 const lift=c=>{const h={};c.getHSL(h,T.SRGBColorSpace);if(h.l>.95||h.l<.12)return c.clone();return new T.Color().setHSL(h.h,h.s,Math.min(.93,h.l+(h.l<.45?.16:.11)),T.SRGBColorSpace)};
 const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffffff80');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
 const blob=(w,d,o,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:dot,color:'#000',transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=y;m.renderOrder=-1;return m};
 const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
 const plane=(w,h,tex,r=.1)=>{const g=new T.ShapeGeometry(rr(w,h,r),12),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);const o=new T.Group(),a=new T.Mesh(g,new T.MeshBasicMaterial({map:tex,toneMapped:false}));const s=new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#000',roughness:.12,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:.45}));s.position.z=.002;o.add(a,s);return o};
 const ctex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;f(x,t);return t};
 /* a block with words on its front */
 const slab=(w,h,d,c,txt,ink,small)=>{const g=ex(rr(w,d,.16,-d/2),h,Math.min(.06,h*.14),.45);g.rotateX(-Math.PI/2);const o=new T.Group(),m=M(g,lacq(c,.42),0,-h/2);o.add(m);o.face=m;
  if(txt){const ph=h*.8,pw=w-.34;const t=ctex(1400,Math.round(1400*ph/pw),x=>{const H=x.canvas.height;x.fillStyle=ink;x.textBaseline='middle';let s=H*.56;if(small){x.font=`600 ${s*.62}px Hanken,Arial`;x.globalAlpha=.85;x.textAlign='right';x.fillText(small,1392,H*.53);x.globalAlpha=1;x.textAlign='left'}const room=small?1120:1390;do{x.font=`800 ${s-=2}px Archivo,Arial`}while(x.measureText(txt).width>room);x.fillText(txt,4,H*.53)});
   const l=new T.Mesh(new T.PlaneGeometry(pw,ph),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));l.position.set(0,-h/2,d/2+.004);o.add(l)}return o};
 const dark=metal('#2a2730',.38),alu=metal('#d4d2d9',.34);
 const phone=tex=>{const g=new T.Group();g.add(M(ex(rr(1.86,3.62,.27),.2,.05,.6),dark));const s=plane(1.7,3.46,tex,.2);s.position.set(0,.08,.103);g.add(s);const p=new T.Mesh(new T.ShapeGeometry(rr(.42,.1,.05)),new T.MeshBasicMaterial({color:'#0b0a0d'}));p.position.set(0,3.36,.108);g.add(p);const b=M(new T.BoxGeometry(.03,.42,.08),dark,.935,2.4);g.add(b);return g};
 const keyG=ex(rr(.215,.17,.03,-.085),.03,.008);keyG.rotateX(-Math.PI/2);const keyM=new T.MeshStandardMaterial({color:'#25222b',roughness:.6});
 const laptop=tex=>{const g=new T.Group(),b=ex(rr(4.1,2.75,.18,-1.375),.14,.04,.5);b.rotateX(-Math.PI/2);g.add(M(b,alu,0,.07));
  const well=new T.Mesh(new T.ShapeGeometry(rr(3.62,1.2,.06,-.6)),new T.MeshStandardMaterial({color:'#8f8c96',roughness:.7}));well.rotation.x=-Math.PI/2;well.position.set(0,.1415,-.4);g.add(well);
  const K=new T.InstancedMesh(keyG,keyM,70),m=new T.Matrix4();let n=0;for(let r=0;r<5;r++)for(let c=0;c<14;c++)K.setMatrixAt(n++,m.makeTranslation(-1.66+c*.2555,.152,-.86+r*.23));g.add(K);
  const pad=new T.Mesh(new T.ShapeGeometry(rr(1.3,.72,.06,-.36)),metal('#bdbac4',.45));pad.rotation.x=-Math.PI/2;pad.position.set(0,.1425,.78);g.add(pad);
  const lid=new T.Group();lid.position.set(0,.13,-1.32);lid.add(M(ex(rr(4.1,2.42,.16),.09,.03,.5),alu,0,0,-.0));const bz=new T.Mesh(new T.ShapeGeometry(rr(4,2.32,.12)),new T.MeshStandardMaterial({color:'#121016',roughness:.5}));bz.position.set(0,.05,.047);const s=plane(3.8,2.098,tex,.04);s.position.set(0,.16,.05);lid.add(bz,s);g.add(lid);g.lid=lid;return g};
 const load=src=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=src});
 /* letters */
 const F=new Font(fontData),LS=[];
 const glyphs=(word,size,depth,face,side)=>{const g=new T.Group();let x=0;g.L=[];for(const ch of word){const sh=F.generateShapes(ch,size);const geo=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:size*.018,bevelOffset:-size*.018,bevelThickness:size*.022,bevelSegments:4,curveSegments:14});toCreasedNormals(geo,.5);{const c=geo.groups[0],P=geo.attributes.position,Q=geo.attributes.normal;for(let i=c.start;i<c.start+c.count;i++)Q.setXYZ(i,0,0,P.getZ(i)>depth/2?1:-1)}geo.computeBoundingBox();const b=geo.boundingBox,w=b.max.x-b.min.x;geo.translate(-b.min.x-w/2,-b.min.y,-depth/2);const m=new T.Mesh(geo,[face,side]);m.castShadow=m.receiveShadow=true;const o=new T.Group();o.add(m);o.position.x=x+w/2;x+=w+size*.06;o.w=w;o.h=b.max.y-b.min.y;o.y=0;o.v=0;o.r=0;o.rv=0;o.z=0;o.d=0;m.letter=o;g.add(o);g.L.push(o);LS.push(o)}g.w=x-size*.06;return g};
 const face=lacq('#fff6ee',.3),side=lacq('#7a35f0',.35);face.emissive=C3('#fff0e6');face.emissiveIntensity=.22;side.emissive=C3('#5a1fd0');side.emissiveIntensity=.25;
 const GAP=18,stops=[];
 const stop=(x,rest)=>{const g=new T.Group(),t=new T.Group();g.position.x=x;g.add(t);S.add(g);const o={g,t,x,spin:0,rest,ex:0,hold:0,open:1,layers:[]};stops.push(o);return o};
 const H=stop(0,-.1);const SZ=2;
 {const b=glyphs('UDOCHI',SZ,.62,face,side),a=glyphs('PEACE',SZ,.62,face,side);b.position.x=-b.w/2;H.cap=b.L[4].h+.03;a.position.set(-b.w/2,H.cap,0);H.t.add(a,b);H.w=b.w;
  const p=slab(b.w+.7,.36,2.1,C3('#8b4df5'));H.t.add(p);H.base=p;
  H.a=a;H.b=b;H.arr=m=>{if(m){b.position.set(-b.w/2,0,0);a.position.set(-b.w/2,H.cap,0)}else{const t=a.w+b.w+1;a.position.set(-t/2,0,0);b.position.set(t/2-b.w,0,0)}H.tw=m?b.w:a.w+b.w+1;p.scale.x=(H.tw+.7)/(b.w+.7)};
  H.sh=blob(b.w*1.5,4,.3,-.6);H.g.add(H.sh);
  H.sh.material.opacity=.16}
 const host=u=>u.replace(/https?:\/\/|\/$/g,'');
 const P=projects.map((p,i)=>{const o=stop(GAP*(i+1),p.wide?-.38:-.3);const L=[['Interface',p.top],['Logic',p.heart],['Data',p.base]].filter(l=>l[1].length);
  const w=p.wide?4.9:4.3,d=p.wide?3.5:2.5,lt=hsl(p.bg,(s,l)=>[s,l]).getHSL({},T.SRGBColorSpace).l>.5;
  const shades=[hsl(p.juice,(s,l)=>[s,Math.max(.3,Math.min(.55,l))]),lt?C3(p.ink):C3('#fff6ec'),hsl(p.bg,(s,l)=>[s,lt?l-.16:l+.17])],names=['Interface','Logic','Data'];
  L.forEach(([n,t],j)=>{const c=shades[names.indexOf(n)],br=c.getHSL({},T.SRGBColorSpace).l;const yl=c.r*.3+c.g*.6+c.b*.1;const s=slab(w,.64,d,c,t.join(', '),yl>.3?'#1a0f2e':'#fff',n);s.y0=-j*.68;s.position.y=s.y0;o.t.add(s);o.layers.push(s)});
  o.bottom=-L.length*.68;o.sh=blob(w*1.6,d*1.8,.34,o.bottom-.25);o.g.add(o.sh);o.dev=new T.Group();o.t.add(o.dev);
  const bar=(x,img)=>{x.fillStyle='#ece9f0';x.fillRect(0,0,1400,100);['#ff5f57','#febc2e','#28c840'].forEach((c,k)=>{x.fillStyle=c;x.beginPath();x.arc(48+k*42,50,13,0,7);x.fill()});x.fillStyle='#fff';x.beginPath();x.roundRect(330,20,740,60,30);x.fill();x.fillStyle='#4a4552';x.font='500 30px Hanken,Arial';x.textAlign='center';x.fillText(host(p.url),700,60);if(img)x.drawImage(img,0,100,1400,673)};
  let tex;if(p.wide){tex=ctex(1400,773,(x,t)=>{bar(x);load(covers[i]).then(im=>{bar(x,im);t.needsUpdate=true;dirty=3})});const l=laptop(tex);o.lid=l.lid;o.dev.add(l)}
  else{tex=ctex(720,1465,(x,t)=>{x.fillStyle='#fff';x.fillRect(0,0,720,1465);if(covers[i])load(covers[i]).then(im=>{const h=720*im.height/im.width;const px=document.createElement('canvas').getContext('2d');px.drawImage(im,4,4,1,1,0,0,1,1);const q=px.getImageData(0,0,1,1).data;x.fillStyle=`rgb(${q[0]},${q[1]},${q[2]})`;x.fillRect(0,0,720,1465);x.drawImage(im,0,70,720,h);t.needsUpdate=true;dirty=3});
    else{x.fillStyle='#0c3f3d';x.fillRect(0,0,720,1465);x.fillStyle='#fff';x.font='800 124px Archivo,Arial';['Where','did my','money','go?'].forEach((t,j)=>x.fillText(t,56,300+j*126));x.fillStyle='#f0b429';[.5,.8,.35,.95,.6].forEach((v,j)=>{x.beginPath();x.roundRect(56+j*124,1380-v*500,98,v*500,16);x.fill()})}});
   const ph=phone(tex);ph.rotation.x=-.1;ph.position.set(0,.03,.1);const st=M(ex(rr(1.2,.5,.1),.5,.06),alu,0,0,-.22);o.dev.add(ph,st)}
  return o});
 /* pick-your-stack tower */
 const B=stop(GAP*(N+1),-.42);{const p=slab(4.3,.3,2.7,hsl(blend.bg,(s,l)=>[s*.9,l-.12]));B.t.add(p);B.sh=blob(6.6,4.6,.3,-.55);B.g.add(B.sh);B.tower=new T.Group();B.t.add(B.tower);B.m=new Map();B.sc=1;
  B.step=k=>{const order=Object.keys(col).reverse();let y=0;for(const t of order){const on=mix.includes(t);let s=B.m.get(t);if(!s){if(!on)continue;const c=C3(col[t]),yl=c.r*.3+c.g*.6+c.b*.1;s=slab(3.6,.6,2.1,c,t,yl>.22?'#1a0f2e':'#fff');s.position.y=y+.6+3.2;s.a=0;s.rotation.y=.5;B.tower.add(s);B.m.set(t,s)}
    if(on&&!s.visible){s.visible=true;s.position.y=y+3.8;s.a=0;s.rotation.y=.5}
    if(on){s.a+=(1-s.a)*k;s.position.y+=(y+.6-s.position.y)*k;s.rotation.y+=(Math.sin(y*9)*.05-s.rotation.y)*k;y+=.62}else{s.a+=(0-s.a)*Math.min(1,k*2);if(s.a<.04)s.visible=false}s.scale.setScalar(Math.max(.001,s.a))}
   const w=Math.min(1,3.7/Math.max(.1,y));B.sc+=(w-B.sc)*k;B.tower.scale.setScalar(B.sc)}}
 onBlend=()=>{dirty=2};
 /* contact */
 const K=stop(-GAP*3,-.3);{const g=glyphs('HI',3.6,1.25,lacq('#ff7a4d',.3),side);g.position.x=-g.w/2;K.t.add(g);K.t.add(slab(g.w+.9,.4,2.6,hsl(hello.bg,(s,l)=>[s,l-.12])));K.sh=blob(g.w*1.8,5,.3,-.65);K.g.add(K.sh);K.L=g.L;K.w=g.w}
 const jump=(l,p=1)=>{if(still||l.y>.05)return;l.v=4.6*p;l.rv=1};
 const aim={s:'top',i:0,x:0,d:20,ox:0,oy:0,lk:1.4,up:1},cam={x:0,d:20,ox:0,oy:0,y:1.4,up:1,px:0,py:0};let fresh=true,W=0,HH=0,act=H,q=1;
 const bgA=C3(hero.bg),bgB=lift(bgA);
 function layout(){W=innerWidth;HH=cv.clientHeight||innerHeight;const m=W<=760,pr=Math.min(devicePixelRatio,2)*q;R.setPixelRatio(pr);R.setSize(W,HH,false);C.aspect=W/HH;
  const topOf=(e,f)=>e.getBoundingClientRect().top-f.getBoundingClientRect().top,band=(a,b)=>[(a+b)/2/HH,(b-a)/HH],s=aim.s;let z,v;/* cx cy w h | need w,h, look y, camera rise */
  H.arr(true);
  if(s==='top'){const f=topOf($('.foot'),sec.top);const ph=$('#me').getBoundingClientRect(),t0=sec.top.getBoundingClientRect().top;v=m?band(ph.bottom-t0+6,f-8):band(84,f-6);const L=m?0:Math.max(20,(W-1320)/2+30),Rr=m?W:Math.min(ph.left-14,L+760);z=[(L+Rr)/2/W,v[0],(Rr-L)/W,v[1],H.tw+(m?.9:1.1),2*H.cap+.8,H.cap-.1,1.3]}
  else if(s==='projects'){const p=projects[aim.i],o=P[aim.i],hi=p.wide?2.45:3.75,lo=o.bottom;v=m?band(64,topOf(panels[aim.i].querySelector('.card'),$('.stage'))-6):[.47,.82];z=m?[.5,v[0],1,v[1]]:[.73,v[0],.5,v[1]];z.push(p.wide?6.1:5.1,hi-lo+(p.wide?.9:.5),(hi+lo)/2-(p.wide?.12:0),p.wide?3.6:2.4)}
  else if(s==='blend')z=m?[.5,.28,1,.34,5,5,1.6,3]:[.81,.5,.36,.76,5,5,1.6,3];
  else z=m?[.5,.28,1,.34,K.w+1.6,3.7,1.1,1.6]:[.76,.5,.42,.7,K.w+1.6,3.8,1.1,1.8];
  const tn=2*Math.tan(T.MathUtils.degToRad(13));aim.d=Math.max(z[5]/z[3],z[4]/(z[2]*C.aspect))/tn;aim.ox=(.5-z[0])*W;aim.oy=(.5-z[1])*HH;aim.lk=z[6];aim.up=z[7]*aim.d/14;dirty=3}
 const arrive=o=>{if(still)return;o.spin=-1.1;o.ex=1;if(o.lid)o.open=0};
 onStage=(s,i,c)=>{if(s==='solid')s=aim.s==='contact'?'contact':'blend';c=s==='projects'?projects[i]:s==='blend'?blend:s==='contact'?hello:hero;const ch=s!==aim.s||i!==aim.i&&s==='projects';aim.s=s;aim.i=i;act=s==='projects'?P[i]:s==='blend'?B:s==='contact'?K:H;aim.x=act.x;bgA.set(c.bg);bgB.copy(lift(bgA));if(ch){arrive(act);if(act===K)K.L.forEach((l,j)=>setTimeout(()=>jump(l),500+j*160))}layout()};
 let slow=0,ptr={x:0,y:0},last=performance.now(),t0=last;
 function frame(now,force){const dt=Math.min(.05,(now-last)/1000);last=now;if(!force&&(read.solid||document.hidden)){fresh=true;return}
  const snap=still||fresh,k=snap?1:1-Math.exp(-dt*3.6);
  if(Math.abs(aim.x-cam.x)>GAP*2.5)cam.x=aim.x+Math.sign(cam.x-aim.x)*GAP*.4;
  for(const n of['x','d','ox','oy','up'])cam[n]+=(aim[n]-cam[n])*k;cam.y+=(aim.lk-cam.y)*k;
  cam.px+=((still?0:ptr.x)-cam.px)*k;cam.py+=((still?0:ptr.y)-cam.py)*k;
  C.position.set(cam.x+cam.px*.9,cam.y+cam.up-cam.py*.5,cam.d);C.lookAt(cam.x,cam.y,0);C.setViewOffset(W,HH,cam.ox,cam.oy,W,HH);
  key.position.set(cam.x-5,9,8);key.target.position.set(cam.x,0,0);
  U.a.value.lerp(bgA,k);U.b.value.lerp(bgB,k);U.c.value.set(.5-cam.ox/W,.5+cam.oy/HH);U.r.value=W/HH;U.pm.value+=(0-U.pm.value)*k;U.pr.value.x=.5-cam.px*.012;
  const tt=(now-t0)/1000;
  for(const o of stops){o.g.visible=Math.abs(o.x-cam.x)<GAP*1.1;if(!o.g.visible)continue;if(!o.held)o.spin*=Math.exp(-dt*2.2);if(Math.abs(o.spin)<.0005)o.spin=0;
   o.t.rotation.y=o.rest+o.spin+(still?0:Math.sin(tt*.55+o.x)*.07+cam.px*.1);
   if(o.hold>0)o.hold-=dt;const e=o.hold>0?1:0;o.ex+=(e-o.ex)*k;if(o.ex<.0005)o.ex=0;
   if(o.dev){const n=o.layers.length;o.dev.position.y=o.ex*.62;o.layers.forEach((l,j)=>{l.position.y=l.y0+o.ex*.31*(n-1-j*2)*.9;l.rotation.y=o.ex*(j-1)*.16})}
   if(o.lid){o.open+=(1-o.open)*(snap?1:1-Math.exp(-dt*2.3));o.lid.rotation.x=Math.PI/2*(1-o.open)-.22*o.open}}
  B.step(snap?1:1-Math.exp(-dt*6));let busy=false;
  for(const l of LS){if(l.v||l.y>0){busy=true;l.v-=dt*13;l.y+=l.v*dt;if(l.y<=0){l.y=0;l.v=l.v<-2.2?-l.v*.28:0}}if(l.rv>0){l.rv=Math.max(0,l.rv-dt*1.35);const u=1-l.rv;l.r=Math.PI*2*(u*u*(3-2*u))}l.z+=((l===hov?.28:0)-l.z)*k;l.position.y=l.y;l.position.z=l.z;l.rotation.y=l.r}
  if(still&&!force&&dirty<=0&&!busy)return;dirty--;fresh=false;R.render(S,C);
  if(!force&&dt>.03){if(++slow>40&&q>.5){q-=.17;slow=0;layout();if(q<.7)R.shadowMap.enabled=false,S.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)})}}else slow=Math.max(0,slow-1)}
 addEventListener('resize',layout);
 /* drag to turn; click a letter to make it jump, a project to take it apart */
 const ray=new T.Raycaster();let hov=null,dn=null;const hit=e=>{ray.setFromCamera(new T.Vector2(e.clientX/W*2-1,1-e.clientY/HH*2),C);return ray.intersectObject(act.t,true).find(h=>h.object.visible)};
 const free=e=>e.target.closest&&!e.target.closest('a,button,input,textarea,label,.card,#mixer,form,header')&&e.target.closest('#top,.stage,#stack,#contact');
 addEventListener('pointerdown',e=>{if(e.button||!free(e))return;dn={x:e.clientX,y:e.clientY,s:act.spin,o:act,h:hit(e)};if(e.pointerType==='mouse'&&dn.h)e.preventDefault()});
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse')ptr={x:e.clientX/W*2-1,y:e.clientY/HH*2-1};if(dn){dn.o.held=true;dn.o.spin=dn.s+(e.clientX-dn.x)*.009;dirty=2}else if(e.pointerType==='mouse'){const h=free(e)&&hit(e);hov=h&&h.object.letter||null;document.body.style.cursor=h?'grab':''}});
 const up=e=>{if(!dn)return;dn.o.held=false;if(e.type==='pointerup'&&dn.h&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<7){if(dn.h.object.letter)jump(dn.h.object.letter);else if(dn.o.dev)dn.o.hold=2.2}dn=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 const wave=()=>LS.filter(l=>!K.L.includes(l)).forEach((l,j)=>setTimeout(()=>jump(l,j<5?1:.8),j*75));
 $('#play').onclick=wave;
 cv.addEventListener('webglcontextlost',()=>{root.classList.remove('gl');root.classList.add('nogl');$$('[data-src]').forEach(i=>i.src=i.dataset.src)});
 stage='';read();layout();
 if(DEBUG){window.pf={frame:(ms=0)=>frame(last+ms,true),set:()=>stops.forEach(o=>{o.spin=0;o.ex=0;o.open=1}),jump:()=>{fresh=true;frame(last+16,true)},spray:()=>{if(act.dev)act.hold=2.2;else LS.slice(0,11).forEach((l,j)=>j%2&&jump(l))}};root.classList.add('gl');return}
 frame(performance.now(),true);root.classList.add('gl');if(!still)setTimeout(()=>{if(aim.s==='top')wave()},700);
 R.setAnimationLoop(n=>frame(n))}
start();
