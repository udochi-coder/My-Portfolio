import * as T from 'three';
import {mergeVertices,toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const smooth=(g,a=.5)=>{g.deleteAttribute('uv');g.deleteAttribute('normal');return toCreasedNormals(mergeVertices(g,1e-4),a)};
export function rr(w,h,r,y0=0){const s=new T.Shape(),x=-w/2,y=y0,P=Math.PI;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-P/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,P/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,P/2,P);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,P,P*1.5);return s}
export function ex(s0,d,b=.1,a=.5){const q=s0.getPoints(14).filter((v,i,l)=>i===0||v.distanceTo(l[i-1])>1e-3);while(q.length>2&&q[0].distanceTo(q.at(-1))<1e-3)q.pop();const g=new T.ExtrudeGeometry(new T.Shape(q),{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelOffset:-b,bevelThickness:b,bevelSegments:4});g.translate(0,0,-(d-2*b)/2);return smooth(g,a)}
export const metal=(c,r=.25)=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:r});
export const lacq=(c,r=.35)=>new T.MeshPhysicalMaterial({color:c,roughness:r,clearcoat:1,clearcoatRoughness:.08});
