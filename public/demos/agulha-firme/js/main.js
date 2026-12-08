/* Agulha Firme — animações, galeria e simulador */
{
const cream='#f3e6cf',dark='#140f0b';
const L=(t,a,c)=>`<${t} ${a} fill="${c}"/><${t} ${a} fill="url(#knit)"/><${t} ${a} fill="url(#shade)"/>`;
const E=(cx,cy,rx,ry,c,r=0)=>L('ellipse',`cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${r?` transform="rotate(${r} ${cx} ${cy})"`:''}`,c);
const P=(d,c)=>L('path',`d="${d}"`,c);
const eyes=(y,dx)=>[-1,1].map(s=>`<circle cx="${100+s*dx}" cy="${y}" r="6.5" fill="${dark}"/><circle cx="${100+s*dx+2}" cy="${y-2.2}" r="2" fill="#fff"/>`).join('');
const cheeks=(y,dx)=>[-1,1].map(s=>`<ellipse cx="${100+s*dx}" cy="${y}" rx="8" ry="5" fill="#f08a8a" opacity=".45"/>`).join('');
const mouth=(y,w=5)=>`<path d="M${100-w} ${y}q${w} ${w*.9} ${w*2} 0" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const limbs=c=>E(100,165,50,44,c)+E(56,150,14,26,c,25)+E(144,150,14,26,c,-25)+E(76,203,19,12,c)+E(124,203,19,12,c);
const T={
 urso:c=>E(62,46,20,20,c)+E(138,46,20,20,c)+`<circle cx="62" cy="46" r="9" fill="#e9b8a3" opacity=".75"/><circle cx="138" cy="46" r="9" fill="#e9b8a3" opacity=".75"/>`+limbs(c)+E(100,88,60,52,c)+E(100,108,22,16,cream)+`<ellipse cx="100" cy="101" rx="7" ry="5" fill="${dark}"/>`+eyes(84,25)+cheeks(100,42)+mouth(110),
 coelho:c=>E(80,36,13,40,c,-12)+E(120,36,13,40,c,12)+`<ellipse cx="80" cy="40" rx="6" ry="27" fill="#e9b8a3" opacity=".7" transform="rotate(-12 80 40)"/><ellipse cx="120" cy="40" rx="6" ry="27" fill="#e9b8a3" opacity=".7" transform="rotate(12 120 40)"/>`+limbs(c)+E(100,98,54,46,c)+`<path d="M95 105h10l-5 6z" fill="#e98a8a"/>`+eyes(94,21)+cheeks(110,36)+mouth(113,4),
 gato:c=>`<path d="M140 196C184 198 190 150 168 130" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>`+P('M48 78L56 24L92 54Z',c)+P('M152 78L144 24L108 54Z',c)+limbs(c)+E(100,92,58,48,c)+`<path d="M95 101h10l-5 6z" fill="#e98a8a"/>`+eyes(88,24)+cheeks(104,40)+mouth(108,4)+`<path d="M70 102L42 96M70 108L42 112M130 102L158 96M130 108L158 112" stroke="rgba(20,15,11,.55)" stroke-width="1.5"/>`,
 sapo:c=>E(62,201,24,12,c)+E(138,201,24,12,c)+E(100,166,52,42,c)+E(100,174,32,26,'#e9dfa8')+E(56,160,12,22,c,20)+E(144,160,12,22,c,-20)+E(100,108,66,44,c)+E(68,70,21,21,c)+E(132,70,21,21,c)+[68,132].map(x=>`<circle cx="${x}" cy="70" r="13" fill="${cream}"/><circle cx="${x}" cy="71" r="6.5" fill="${dark}"/><circle cx="${x+2}" cy="68.5" r="2" fill="#fff"/>`).join('')+`<path d="M72 118Q100 140 128 118" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`+cheeks(116,50),
 polvo:c=>[-50,-30,-10,10,30,50].map(x=>E(100+x,170,12,34,c,-x*.5)+E(100+x*1.3,200,8,8,c)).join('')+E(100,96,62,64,c)+`<circle cx="70" cy="66" r="7" fill="#fff" opacity=".18"/><circle cx="128" cy="58" r="5" fill="#fff" opacity=".18"/><circle cx="138" cy="80" r="4" fill="#fff" opacity=".18"/>`+eyes(106,22)+cheeks(120,40)+mouth(119),
 baleia:c=>P('M150 118Q178 104 194 76Q196 108 176 126Q198 128 200 152Q174 146 150 138Z',c)+E(96,138,84,60,c)+E(92,168,58,26,cream)+E(52,168,10,22,c,50)+`<path d="M96 74q-6-18-18-22M96 74q0-20 0-28M96 74q6-18 18-22" stroke="#9fd0e8" stroke-width="4" fill="none" stroke-linecap="round"/>`+eyes(126,26)+cheeks(140,44)+mouth(142,6)
};
const heart=i=>i?`<path d="M100 186C68 164 76 140 92 146Q100 150 100 157Q100 150 108 146C124 140 132 164 100 186Z" fill="#f6f0e2" stroke="rgba(0,0,0,.2)"/><text x="100" y="170" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="${i.length>2?12:15}" fill="#C96F4A" letter-spacing="1">${i}</text>`:'';
const svg=(t,c,i='')=>`<svg viewBox="0 0 200 222" aria-hidden="true"><ellipse cx="100" cy="214" rx="62" ry="6" fill="#000" opacity=".4"/>${T[t](c)}${t==='baleia'||t==='polvo'?'':heart(i)}</svg>`;
const esc=s=>s.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

const COLS=[['Mel','#c98a4b'],['Caramelo','#a8643a'],['Algodão','#efe6d6'],['Rosa bebé','#e9a7b0'],['Lilás','#b8a2d6'],['Céu','#8fbbd9'],['Musgo','#7f9a5a'],['Coral','#e07a5f'],['Grafite','#5b5650']];
const MODELS=[['urso','Urso'],['coelho','Coelho'],['gato','Gato'],['sapo','Sapo'],['polvo','Polvo'],['baleia','Baleia']];
const ITEMS=[
 {n:'Urso Mel',t:'urso',c:'#c98a4b',cat:'animais',p:28,h:'± 25 cm',d:'O clássico. Orelhas redondas, focinho em creme e um coração pronto para as tuas iniciais.',novo:1},
 {n:'Coelho Algodão',t:'coelho',c:'#efe6d6',cat:'bebe',p:26,h:'± 28 cm',d:'Orelhas compridas e cor neutra — a prenda de nascimento preferida.'},
 {n:'Polvo Coral',t:'polvo',c:'#e07a5f',cat:'mar',p:22,h:'± 18 cm',d:'Seis tentáculos para apertar. Pequeno, leve e perfeito para levar na mala.'},
 {n:'Baleia Céu',t:'baleia',c:'#8fbbd9',cat:'mar',p:30,h:'± 30 cm de comprido',d:'Barriga em creme e repuxo de água bordado. Uma almofada de abraços.'},
 {n:'Sapo Musgo',t:'sapo',c:'#7f9a5a',cat:'animais',p:24,h:'± 20 cm',d:'Olhos esbugalhados e o sorriso mais largo da coleção.'},
 {n:'Gato Grafite',t:'gato',c:'#5b5650',cat:'animais',p:27,h:'± 24 cm',d:'Bigodes bordados e cauda enrolada. Elegante, mas sempre pronto para mimos.'},
 {n:'Urso Rosa',t:'urso',c:'#e9a7b0',cat:'bebe',p:28,h:'± 25 cm',d:'O Urso Mel em rosa bebé, com olhos bordados para os mais pequenos.',novo:1},
 {n:'Coelho Lilás',t:'coelho',c:'#b8a2d6',cat:'bebe',p:26,h:'± 28 cm',d:'Um coelho sonhador em lilás suave, ideal para o quarto do bebé.'},
 {n:'Gato Caramelo',t:'gato',c:'#a8643a',cat:'animais',p:27,h:'± 24 cm',d:'Tom quente de caramelo e focinho cor-de-rosa. Ronrona em silêncio.'}
];
const CATS=[['todos','Todos'],['animais','Animais'],['mar','Do mar'],['bebe','Bebé']];
const $=id=>document.getElementById(id);
const code=i=>'AF·'+String(i+1).padStart(2,'0');

$('star').innerHTML=svg('urso','#c98a4b','AF');
$('track').innerHTML=Array(2).fill(['Feito à mão','Peça única','Personalizado ao detalhe','As tuas cores','Iniciais bordadas','Encomendas por mensagem']).flat().map(s=>`<span>${s}</span>`).join('');

const FEAT=[
 ['Ponto firme','Pontos pequenos e apertados: o enchimento não espreita e a forma mantém-se, abraço após abraço.',`<rect width="200" height="200" fill="#C96F4A"/><rect width="200" height="200" fill="url(#knit)" transform="scale(3.2)"/><rect width="200" height="200" fill="url(#shade)"/>`],
 ['Olhar expressivo','Olhos de segurança ou bordados à mão — tu escolhes. Para bebés, recomendamos bordados.',`<rect width="200" height="200" fill="#c98a4b"/><rect width="200" height="200" fill="url(#knit)" transform="scale(2.4)"/><circle cx="100" cy="100" r="46" fill="#140f0b"/><circle cx="116" cy="84" r="14" fill="#fff"/><circle cx="84" cy="122" r="5" fill="#fff" opacity=".6"/><rect width="200" height="200" fill="url(#shade)"/>`],
 ['Fofo por dentro','Enchimento macio e bem distribuído, para um peluche que fica sentado sozinho.',`<rect width="200" height="200" fill="#2a2018"/>${[[70,110,46],[120,92,52],[96,140,40],[146,138,34],[52,150,30]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f3ece0"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#shade)"/>`).join('')}`],
 ['Acabamento à mão','Costuras escondidas, detalhes bordados e um coração com as tuas iniciais.',`<rect width="200" height="200" fill="#1c1611"/><path d="M-10 150C40 90 90 190 210 60" stroke="#C96F4A" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-10 150C40 90 90 190 210 60" stroke="url(#knit)" stroke-width="16" fill="none" transform="translate(0 0)"/><path d="M40 170L168 30" stroke="#d9d2c4" stroke-width="7" stroke-linecap="round"/><path d="M168 30l10-10" stroke="#d9d2c4" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="152" r="4" fill="#1c1611"/>`]
];
$('cards').innerHTML=FEAT.map((f,i)=>`<article class="card rv" style="--d:${i*.1}s"><div class="macro"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f[2]}</svg></div><div class="txt"><span class="mono">${String(i+1).padStart(2,'0')} / 04</span><h3>${f[0].toUpperCase()}</h3><p>${f[1]}</p></div></article>`).join('');

let cat='todos';
$('filters').innerHTML=CATS.map(([k,v])=>`<button class="chip" data-k="${k}" aria-pressed="${k===cat}">${v}</button>`).join('');
$('grid').innerHTML=ITEMS.map((it,i)=>`<button class="item rv" data-i="${i}" data-cat="${it.cat}" style="--c:${it.c};--d:${(i%3)*.08}s" aria-label="${it.n}, desde ${it.p} euros"><div class="stage"><span class="tag mono">${code(i)}</span>${it.novo?'<span class="new mono">Novo</span>':''}${svg(it.t,it.c)}</div><div class="meta"><h3>${it.n}</h3><span class="p">desde ${it.p} €</span></div></button>`).join('');
$('filters').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.k;
 document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));
 document.querySelectorAll('.item').forEach((el,n)=>{const show=cat==='todos'||el.dataset.cat===cat;el.classList.toggle('hide',!show);if(show){el.classList.remove('in');el.style.setProperty('--d','0s');requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')))}});});

let cur=0,lastFocus=null;
const openLb=i=>{cur=(i+ITEMS.length)%ITEMS.length;const it=ITEMS[cur];
 $('lbs').style.setProperty('--c',it.c);$('lbs').innerHTML=svg(it.t,it.c);$('lbtag').textContent=code(cur)+' · '+CATS.find(c=>c[0]===it.cat)[1];
 $('lbt').textContent=it.n;$('lbd').textContent=it.d;
 $('lbr').innerHTML=`<div><span>Preço</span><span>desde ${it.p} €</span></div><div><span>Tamanho</span><span>${it.h}</span></div><div><span>Fio</span><span>Algodão</span></div><div><span>Outras cores</span><span class="sw">${COLS.slice(0,6).map(c=>`<i style="background:${c[1]}" title="${c[0]}"></i>`).join('')}</span></div>`;
 if(!$('lb').classList.contains('on')){lastFocus=document.activeElement;$('lb').classList.add('on');$('lbx').focus()}};
const closeLb=()=>{$('lb').classList.remove('on');lastFocus&&lastFocus.focus()};
$('grid').addEventListener('click',e=>{const b=e.target.closest('.item');if(b)openLb(+b.dataset.i)});
$('lbx').onclick=closeLb;$('lbprev').onclick=()=>openLb(cur-1);$('lbnext').onclick=()=>openLb(cur+1);
$('lb').addEventListener('click',e=>{if(e.target===$('lb'))closeLb()});
document.addEventListener('keydown',e=>{if(!$('lb').classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')openLb(cur+1);if(e.key==='ArrowLeft')openLb(cur-1)});

const S={m:'urso',c:0};
const colName=()=>COLS[S.c][0];
$('models').innerHTML=MODELS.map(([k,v])=>`<button class="opt" data-m="${k}" aria-pressed="${k===S.m}">${v}</button>`).join('');
$('cols').innerHTML=COLS.map(([n,h],i)=>`<button class="col" data-c="${i}" style="background:${h}" aria-label="${n}" aria-pressed="${i===S.c}"></button>`).join('');
const render=()=>{const ini=esc($('ini').value.toUpperCase().trim());const col=COLS[S.c][1];const mname=MODELS.find(m=>m[0]===S.m)[1];
 $('prev').style.setProperty('--c',col);$('pvs').innerHTML=svg(S.m,col,ini);$('cn').textContent=colName();
 $('pvt').textContent=`${mname} · ${colName()}${ini?' · '+ini:''}`;
 const nota=$('nota').value.trim();const noHeart=S.m==='baleia'||S.m==='polvo';
 $('msg').textContent=`Olá Agulha Firme! Gostava de encomendar um peluche personalizado:\n• Modelo: ${mname}\n• Cor do fio: ${colName()}\n• Iniciais: ${$('ini').value.toUpperCase().trim()||'sem iniciais'}${noHeart&&ini?' (onde ficarem melhor)':''}${nota?'\n• Nota: '+nota:''}\nPodem dizer-me o preço e o prazo? Obrigado!`;};
$('models').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;S.m=b.dataset.m;document.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o===b));render()});
$('cols').addEventListener('click',e=>{const b=e.target.closest('.col');if(!b)return;S.c=+b.dataset.c;document.querySelectorAll('.col').forEach(o=>o.setAttribute('aria-pressed',o===b));render()});
$('ini').addEventListener('input',render);$('nota').addEventListener('input',render);
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('ok').textContent='Pedido copiado ✓ — abre a mensagem no Instagram e cola.'}catch(err){const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('ok').textContent='Texto selecionado — copia-o e cola na mensagem do Instagram.'}});
$('lbp').addEventListener('click',()=>{const it=ITEMS[cur];S.m=it.t;S.c=Math.max(0,COLS.findIndex(c=>c[1]===it.c));
 document.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o.dataset.m===S.m));document.querySelectorAll('.col').forEach(o=>o.setAttribute('aria-pressed',+o.dataset.c===S.c));render();closeLb();$('personaliza').scrollIntoView({behavior:'smooth'})});
render();

$('trio').innerHTML=svg('coelho','#e9a7b0')+svg('urso','#c98a4b','AF')+svg('sapo','#7f9a5a');

/* texto: letras do hero e palavras dos títulos */
document.querySelectorAll('[data-chars] span').forEach((ln,li)=>{let i=li*8;ln.innerHTML=[...ln.textContent].map(ch=>ch===' '?' ':`<span class="ch" style="--i:${i++}">${ch}</span>`).join('')});
document.querySelectorAll('.words').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const o=document.createElement('span');o.className='w';const s=document.createElement('span');s.style.setProperty('--i',i++);s.textContent=w;o.append(s);f.append(o)});c.replaceWith(f)}else walk(c)})};walk(h)});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.words').forEach(el=>io.observe(el));

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let still=reduce;
$('pause').onclick=()=>{still=!still;document.documentElement.classList.toggle('still',still);$('pause').setAttribute('aria-pressed',still);$('pause').textContent=still?'Retomar animação':'Pausar animação'};

/* scroll: barra, nav, parallax, marquee, texto gigante, linha dos passos */
let lastY=scrollY,ticking=false,skew=0;
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $('bar').style.transform=`scaleX(${h>0?y/h:0})`;$('nav').classList.toggle('solid',y>40);
 if(!still&&innerWidth>700){$('star').style.translate=`-50% ${y*.22}px`;$('star').style.rotate=`${y*.012}deg`;$('h1').style.translate=`0 ${y*-.14}px`;$('h1').style.opacity=Math.max(0,1-y/(innerHeight*.9))}
 if(!still){skew+=((y-lastY)*.15-skew)*.3;$('marq').style.transform=`skewY(${Math.max(-4,Math.min(4,skew))*.4}deg)`;
  const r=$('personaliza').getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height);$('big').style.translate=`${(.15-p)*45}% 0`}
 const s=$('steps').getBoundingClientRect(),q=Math.min(1,Math.max(0,(innerHeight*.85-s.top)/(s.height+innerHeight*.3)));$('fill').style.transform=`scaleX(${q})`;
 lastY=y;ticking=false};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* poeira dourada no hero */
const cv=$('dust'),cx=cv.getContext('2d');let W=0,H=0,dots=[];
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);dots=Array.from({length:Math.round(W/22)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.08,a:Math.random()*Math.PI*2}))};
const ro=new ResizeObserver(size);ro.observe(cv);
const tick=()=>{if(!still&&scrollY<innerHeight){cx.clearRect(0,0,W,H);for(const d of dots){d.y-=d.v;d.a+=.02;d.x+=Math.sin(d.a)*.25;if(d.y<-4){d.y=H+4;d.x=Math.random()*W}cx.globalAlpha=.25+.35*Math.abs(Math.sin(d.a));cx.fillStyle='#f5c98a';cx.beginPath();cx.arc(d.x,d.y,d.r,0,7);cx.fill()}}requestAnimationFrame(tick)};
if(!reduce)requestAnimationFrame(tick);
}
