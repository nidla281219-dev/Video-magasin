// Plans de la vidéo 01_coca (temps en secondes, calés sur mots.json). Chargé par studio/render.js.
const {T,cam,OBJ,cl,ease,back,bounce}=U;const {pop,tag,croix,caption}=TXT;
const V=(x,y,z)=>new T.Vector3(x,y,z);
function camera(t,shots){let s=shots[0];for(const x of shots)if(t>=x.t)s=x;const k=ease((t-s.t)/(s.d||3));
 const p=s.p0.clone().lerp(s.p1||s.p0,k),l=s.l0.clone().lerp(s.l1||s.l0,k);
 if(s.shake){const a=Math.max(0,1-(t-s.shake)/.35);if(t>=s.shake){p.x+=Math.sin(t*90)*.04*a;p.y+=Math.cos(t*77)*.04*a;}}
 cam.position.copy(p);cam.lookAt(l);}
const SHOTS=[
 {t:0,   p0:V(.3,1.1,3.9),p1:V(0,1.3,4.6),l0:V(0,.55,0),l1:V(0,.65,0),d:2.3,shake:.45},
 {t:2.15,p0:V(0,1.9,5.6), p1:V(0,1.8,5.0),l0:V(0,.5,0),d:1.1},
 {t:3.2, p0:V(-2.6,2.2,4.4),p1:V(-1.1,1.4,3.3),l0:V(0,.6,0),l1:V(0,.7,0),d:2.5},
 {t:5.7, p0:V(0,3.8,7.6), p1:V(0,3.3,6.6),l0:V(0,.4,0),d:2},
 {t:7.68,p0:V(.6,1.5,4.6),p1:V(.3,1.4,4.1),l0:V(-.4,.4,0),d:1.5,shake:8.35},
 {t:9.24,p0:V(0,3.9,2.6), p1:V(0,3.4,1.9),l0:V(0,1.0,0),d:1.8},
];
const COP=[[-1.5,-.6],[1.5,-.5],[-.9,.7],[1,.75]];
window.frame=(t)=>{
 camera(t,SHOTS);
 const c=OBJ.can;
 // chute de la canette (0→0.45 s) puis pose
 const f=cl(t/.5);c.position.set(0,.18+3.5*(1-bounce(f)),0);c.rotation.set(0,-.4+t*.15,0);
 const squash=t>.45&&t<.7?1-Math.sin((t-.45)/.25*Math.PI)*.08:1;c.scale.set(1/squash**.5,squash,1/squash**.5);
 c.visible=!(t>=7.68&&t<9.24);
 // verre d'eau + sucres (2.18 / 2.56) — visibles jusqu'à 3.2
 const vv=t>=2.1&&t<3.2;OBJ.verre.visible=vv;OBJ.verre.position.set(-.8+(1-back((t-2.1)/.3))*-2,.18,.1);
 OBJ.sucres.forEach((s,i)=>{const t0=2.5+i*.1;s.visible=t>=t0&&t<3.2;s.position.set(.55+i*.22,.28+2*(1-bounce((t-t0)/.4)),.15+(i%2)*.15);s.rotation.set(.3*i,.6*i,0);});
 // copies qui tombent puis se renversent (5.7 →)
 OBJ.copies.forEach((k,i)=>{const t0=5.7+i*.2;k.visible=t>=t0&&t<7.68;const [x,z]=COP[i];k.position.set(x,.18+3*(1-bounce((t-t0)/.5)),z);
  const tip=ease((t-6.85-i*.06)/.35);k.rotation.set(0,i,0);k.rotation.z=(i%2?1:-1)*tip*1.45;k.position.y+=tip*.32;});
 // la « NEW » de 1985 (7.68 →) qui tombe à 8.3
 const n=OBJ.newcan;n.visible=t>=7.68&&t<9.24;n.position.set(0,.18+2*(1-bounce((t-7.68)/.45)),0);const tp=ease((t-8.3)/.4);n.rotation.set(0,-.5,-tp*1.45);n.position.y+=tp*.32;
 // on démonte : le couvercle saute (9.54)
 const lid=c.userData.lid,u=cl((t-9.5)/.9);lid.position.set(0,1.15+u*1.6-u*u*.6,u*.5);lid.rotation.set(u*5,0,u*2);lid.visible=u<.95;c.userData.liq.visible=t>=9.5;
 render();
 pop('JUSTE EAU\n+ SUCRE ?',t,.05,3.2,330,150);
 pop('SAUF QUE…',t,3.2,4.1,330,170,'#ffd23a');
 tag('DEPUIS 1886',t,4.12,5.7,510,360);
 pop('PERSONNE\nNE LE COPIE',t,5.7,7.68,330,140);
 croix(t,6.88,7.68,510,900,260);
 pop('MÊME PAS\nCOCA-COLA',t,7.68,9.24,330,150,'#ffd23a');
 pop('ON LA\nDÉMONTE',t,9.24,11.5,330,160);
 caption(t,MOTS);
 return document.getElementById('out').toDataURL('image/jpeg',.9);
};
