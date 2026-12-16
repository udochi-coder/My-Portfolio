/* The House of Work: page logic.
   The HTML already holds every room as a panel. In 3D mode one panel shows at a time beside the house;
   in 2D mode (no WebGL, saved preference, or data saver) the same panels read as one plain page. */
import {projects,floors,exp,api} from './content.mjs';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,body=document.body;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileQ=matchMedia('(max-width: 860px)');
const order=['foyer',...[...floors].reverse().flatMap(f=>f.rooms),'studio','contact'];
const byId=Object.fromEntries(projects.map(p=>[p.id,p]));
const title=id=>byId[id]?byId[id].t:{outside:'Outside',foyer:'Foyer',map:'House map',studio:'Studio',contact:'Post Room'}[id];
const roomName=id=>byId[id]?`${byId[id].room} · ${byId[id].t}`:{foyer:'The Foyer',studio:'The Studio · About me',contact:'The Post Room · Contact'}[id]||title(id);
const valid=id=>id==='outside'||id==='map'||order.includes(id);
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};

/* ---------- contact form (Web3Forms, with a ready-written Gmail message as the fallback) ---------- */
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),st=$('#status');st.textContent='Sending…';
 try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'4155a8d0-08b8-4f07-87b4-be255d43f3f8',subject:`Portfolio message from ${d.name}`,...d})});const j=await r.json();if(!j.success)throw 0;st.textContent='Message sent. I’ll reply by email.';f.reset()}
 catch{st.textContent='The form couldn’t send from here. Please use the email address above, or message me on LinkedIn.'}};

/* ---------- stack picker ---------- */
{const boxes=$$('#mixer input[type=checkbox]');const all=[...projects.map(p=>({t:p.t,l:[...p.top,...p.heart,...p.base]})),{t:api.t,l:api.tools}];
 const has=(l,t)=>l.some(x=>x===t||x.split(' ')[0]===t);const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);let mix=[];
 const remix=()=>{mix=boxes.filter(b=>b.checked).map(b=>b.value);const full=all.filter(p=>mix.length&&mix.every(t=>has(p.l,t))).map(p=>p.t);
  const part=all.map(p=>[p.t,mix.filter(t=>has(p.l,t)).length]).filter(p=>p[1]).sort((a,b)=>b[1]-a[1]);
  $('#mh').textContent=!mix.length?'Nothing picked yet':full.length?`${full.length} ${full.length>1?'projects use':'project uses'} this exact stack`:'No single project uses all of it';
  $('#mp').textContent=!mix.length?'Pick a tool to start.':full.length?join(full)+'.':`Closest: ${join(part.slice(0,3).map(([t,n])=>`${t} (${n} of ${mix.length})`))}.`};
 boxes.forEach(b=>b.onchange=remix);$$('[data-pre]').forEach(b=>b.onclick=()=>{const s=b.dataset.pre.split(',');boxes.forEach(x=>x.checked=s.includes(x.value));remix()});
 $('#brief').onclick=()=>{const m=$('#form').message;if(mix.length)m.value=`Hi Peace,\n\nWe’re looking for someone who works with ${join(mix)}. `;location.hash='contact';setTimeout(()=>$('#form [name=name]').focus({preventScroll:true}),reduced?0:600)};
 remix()}

/* ---------- which mode? ---------- */
const glOK=(()=>{try{const c=document.createElement('canvas');return !!(window.WebGL2RenderingContext&&c.getContext('webgl2'))||!!c.getContext('webgl')}catch{return false}})();
const viewBtn=$('#view');
if(glOK){viewBtn.hidden=false;viewBtn.onclick=()=>{store.set('house-view',body.classList.contains('house')?'flat':'3d');location.reload()}}
/* in the 2D index, buttons that name a room jump to it (links already do) */
document.addEventListener('click',e=>{const el=e.target.closest('button[data-go]');if(el&&body.classList.contains('flat')){const id=el.dataset.go;if(document.getElementById(id))location.hash=id}});
if(!(glOK&&root.classList.contains('want3d'))){body.classList.add('flat');viewBtn.textContent='3D house'}
else house();

async function house(){
 body.classList.add('house');viewBtn.textContent='2D index';viewBtn.setAttribute('aria-label','Switch to the 2D project index');
 const panels=$('#panels'),dock=$('#dock'),sheet=$('#sheet'),hint=$('#hint'),tag=$('#tag'),enter=$('#enter'),loading=$('#loading');
 dock.hidden=false;
 let scene=null,current=null,first=true;
 const fallback=msg=>{body.classList.remove('house');body.classList.add('flat');dock.hidden=true;sheet.hidden=true;viewBtn.textContent='3D house';if(msg){const n=document.createElement('p');n.className='notice';n.textContent=msg;$('#outside').prepend(n)}};

 /* panels: one at a time, readable, focusable */
 function show(id,{fromUser=true}={}){
  const pid=id==='map'?'foyer':id;$$('#panels > .room').forEach(s=>s.classList.toggle('on',s.id===pid));
  body.dataset.at=id;panels.scrollTop=0;document.title=id==='outside'?'Peace Udochi | Backend & Full-Stack Engineer':`${title(id)} · Peace Udochi`;
  const i=order.indexOf(pid),prev=order[(i-1+order.length)%order.length],next=order[(i+1)%order.length];
  const P=$('#prev'),N=$('#next');P.dataset.go=id==='foyer'||id==='map'?'outside':prev;N.dataset.go=id==='contact'?'outside':next;
  P.querySelector('small').textContent=P.dataset.go==='outside'?'Outside':title(prev);N.querySelector('small').textContent=N.dataset.go==='outside'?'Leave':title(next);
  P.setAttribute('aria-label','Go to '+(P.dataset.go==='outside'?'outside the house':title(P.dataset.go)));N.setAttribute('aria-label','Go to '+(N.dataset.go==='outside'?'outside the house':title(N.dataset.go)));
  $('#mapbtn').setAttribute('aria-pressed',id==='map');
  if(fromUser&&!first){const h=$('#'+pid+' h1, #'+pid+' h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
  requestAnimationFrame(frame)}
 /* the part of the screen the house may use, so a room never hides behind its panel */
 function frame(){if(!scene)return;const vw=innerWidth,vh=innerHeight,bar=64,dk=dock.hidden?0:dock.getBoundingClientRect().height+24;let r;
  if(mobileQ.matches){const top=body.classList.contains('collapsed')?vh-dk-70:panels.getBoundingClientRect().top;r={x:0,y:bar-8,w:vw,h:Math.max(120,top-bar)}}
  else{const p=panels.getBoundingClientRect();r=p.left>vw/2?{x:24,y:bar,w:p.left-48,h:vh-bar-dk}:{x:p.right+24,y:bar,w:vw-p.right-48,h:vh-bar-dk}}
  scene.setFrame(r)}
 function navigate(id){if(!valid(id))id='outside';if(id===current)return;const was=current;current=id;show(id,{fromUser:!first});
  if(scene)scene.go(id,{instant:first&&id!=='outside'});first=false;
  if(id!=='outside'&&was==='outside')hintOnce()}
 addEventListener('hashchange',()=>navigate(decodeURIComponent(location.hash.slice(1))||'outside'));
 document.addEventListener('click',e=>{const el=e.target.closest('[data-go]');if(!el||!body.classList.contains('house'))return;e.preventDefault();const id=el.dataset.go;if(location.hash.slice(1)===id)navigate(id);else location.hash=id});
 addEventListener('resize',()=>requestAnimationFrame(frame));mobileQ.addEventListener('change',()=>requestAnimationFrame(frame));
 sheet.onclick=()=>{const c=body.classList.toggle('collapsed');sheet.setAttribute('aria-expanded',!c);sheet.textContent=c?'Show details':'Hide details';setTimeout(frame,reduced?0:320)};

 let hinted=false;function hintOnce(){if(hinted||store.get('house-hint'))return;hinted=true;store.set('house-hint','1');hint.hidden=false;
  hint.textContent=mobileQ.matches?'Swipe across the house to change rooms. Tap the screen in a room to look closer.':'← → to move between rooms · F foyer · M house map · Esc to step back · drag to look around · click a screen to look closer';
  setTimeout(()=>hint.hidden=true,7000)}

 /* keyboard */
 addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;if(t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;if(!body.classList.contains('house'))return;
  const go=id=>{location.hash=id;e.preventDefault()};
  if(e.key==='ArrowRight')go($('#next').dataset.go);else if(e.key==='ArrowLeft')go($('#prev').dataset.go);
  else if(e.key==='f'||e.key==='F')go('foyer');else if(e.key==='m'||e.key==='M')go(current==='map'?'foyer':'map');
  else if(e.key==='Escape'){if(scene&&scene.focused){scene.toggleFocus(false);e.preventDefault()}else if(current==='foyer'||current==='map')go('outside');else if(current!=='outside')go('foyer')}
  else if(e.key==='Enter'&&current==='outside'&&t===body&&!enter.disabled)go('foyer')});

 /* build the house */
 const mobile=mobileQ.matches||matchMedia('(pointer: coarse)').matches;
 try{const {createHouse}=await import('./house/scene.js');
  await Promise.race([document.fonts.load('800 80px Archivo'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
  scene=createHouse({canvas:$('#gl'),projects,floors,exp,reduced,mobile,onProgress:(k,label)=>{loading.querySelector('i').style.width=Math.round(20+k*80)+'%';loading.querySelector('small').textContent=k>=1?'Every room is ready':`${label}… ${Math.round(k*100)}%`;if(k>=1)setTimeout(()=>loading.classList.add('done'),800)}})}
 catch(err){console.error(err);fallback('Your browser couldn’t build the 3D house, so here is the plain version.');return}
 $('#gl').addEventListener('webglcontextlost',e=>{e.preventDefault();fallback('The 3D view stopped responding, so here is the plain version.')});
 enter.disabled=false;enter.textContent='Enter the house';root.classList.add('gl');
 const start=decodeURIComponent(location.hash.slice(1));current=null;frame();
 if(!valid(start)||start==='outside'){current='outside';show('outside',{fromUser:false});scene.go('outside',{instant:reduced});first=false}
 else navigate(start);

 /* pointer: drag to look around, click a room to go there, click the screen to look closer, swipe on touch */
 const cv=$('#gl');let down=null,raf=0;
 const label=hit=>!hit?'':current==='outside'?'Enter the house':hit.type==='focus'?(scene.focused?'Step back':'Look closer'):hit.id===current&&current!=='map'?'':roomName(hit.id);
 cv.addEventListener('pointerdown',e=>{if(e.button)return;down={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,type:e.pointerType,moved:0};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(down){const dx=e.clientX-down.lx,dy=e.clientY-down.ly;down.lx=e.clientX;down.ly=e.clientY;down.moved=Math.max(down.moved,Math.hypot(e.clientX-down.x,e.clientY-down.y));
   if(down.type==='mouse'&&down.moved>4){scene.drag(dx,dy);cv.style.cursor='grabbing';tag.hidden=true}return}
  if(e.pointerType!=='mouse')return;scene.parallax(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const h=scene.pick(e.clientX,e.clientY),txt=label(h);cv.style.cursor=txt?'pointer':'grab';tag.hidden=!txt;if(txt){tag.textContent=txt;tag.style.transform=`translate(${e.clientX+16}px,${e.clientY+18}px)`}})});
 const up=e=>{if(!down)return;const d=down;down=null;cv.style.cursor='';
  if(d.type!=='mouse'&&Math.abs(e.clientX-d.x)>50&&Math.abs(e.clientX-d.x)>Math.abs(e.clientY-d.y)*1.5){location.hash=(e.clientX<d.x?$('#next'):$('#prev')).dataset.go;return}
  if(d.moved>6)return;const h=scene.pick(e.clientX,e.clientY);if(!h)return;
  if(current==='outside'){if(!enter.disabled)location.hash='foyer';return}if(h.type==='focus'){scene.toggleFocus();tag.hidden=true}else if(h.id!==current||current==='map')location.hash=h.id};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{down=null});cv.addEventListener('pointerleave',()=>{tag.hidden=true});
 if(DEBUG)window.house=scene}
