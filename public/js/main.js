{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const safe=(n,f)=>{try{f()}catch(e){console.error(n,e)}};
const go=(el,block)=>el.scrollIntoView({behavior:RM?'auto':'smooth',block:block||'start'});

/* ---------- iceberg ---------- */
let setMode=()=>{};
safe('berg',()=>{
const MODES={
  topo:{def:'u',parts:[
    ['c','意识','此刻你正在想、正在感受的：读这行字、肩膀有点酸、惦记着晚饭。它只是心灵露出水面的一小角。'],
    ['p','前意识','暂时没在想、但一提醒就能想起来的：小学班主任的名字、教室窗外的样子。它就在水面下不远处。'],
    ['u','无意识','被推到深处、平时意识不到的愿望、恐惧和记忆。弗洛伊德认为它们仍在悄悄影响我们，比如一条新闻就能让人难受很久。']]},
  struct:{def:'s',parts:[
    ['s','超我','从父母、老师和社会那里吸收来的规则与良心。太严厉的超我，常常变成心里那句“都是我不好”。'],
    ['e','自我','协调者：在本我的冲动、超我的要求和现实之间找平衡。防御机制就是它的工具。'],
    ['i','本我','最原始的部分，只求痛快：疼了就想逃，被伤害了就想反击。它完全沉在无意识里。']]}};
let mode='topo',key='u';
const svg=$('#berg'),fig=$('#bergFig'),hero=$('.hero');
function draw(){
  const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;
  const mob=hero.clientWidth<820;
  const wl=H*(mob?.27:.46),cx=W*(mob?.5:.68),bw=mob?Math.min(W*.84,440):Math.min(W*.46,640);
  const yb=H*.95,th=H*(mob?.21:.3),tw=bw*.42,D=yb-wl;
  const tip=[[cx-tw/2,wl],[cx-tw*.3,wl-th*.42],[cx-tw*.14,wl-th*.78],[cx+tw*.02,wl-th],[cx+tw*.16,wl-th*.7],[cx+tw*.3,wl-th*.52],[cx+tw/2,wl]];
  const body=[[cx+tw/2,wl],[cx+bw*.38,wl+D*.2],[cx+bw*.5,wl+D*.55],[cx+bw*.36,yb-D*.04],[cx-bw*.3,yb],[cx-bw*.5,wl+D*.6],[cx-bw*.4,wl+D*.25],[cx-tw/2,wl]];
  const shape=P(tip.concat(body.slice(1,-1)));
  const sunX=W*(mob?.84:.9),sunY=wl-H*(mob?.13:.18);
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  let bub='';for(let n=0;n<46;n++)bub+=`<circle cx="${(rnd()*W).toFixed(1)}" cy="${(wl+12+rnd()*(H-wl-12)).toFixed(1)}" r="${(.8+rnd()*1.8).toFixed(1)}"/>`;
  let wave=`M-48 ${wl}`;for(let x=-48;x<W+48;x+=24)wave+=' q6 -3 12 0 t12 0';
  const rays=[.12,.3,.5,.78].map(f=>{const x=W*f;return `<polygon points="${P([[x-14,wl],[x+14,wl],[x+70,H],[x-20,H]])}"/>`}).join('');
  const cloud=(y,s,d,dl)=>`<g class="cloud" style="animation-duration:${d}s;animation-delay:-${dl}s"><g transform="translate(0 ${y}) scale(${s})" fill="#fff" opacity=".75"><ellipse cx="60" cy="20" rx="60" ry="14"/><ellipse cx="44" cy="10" rx="26" ry="14"/><ellipse cx="78" cy="8" rx="22" ry="12"/></g></g>`;
  const cut=wl+D*.58,sx=cx-bw*.1;
  const R=mode==='topo'?[
    ['c',`<rect x="0" y="0" width="${W}" height="${wl}"/>`,cx-tw*.05,wl-th*.3],
    ['p',`<rect x="0" y="${wl}" width="${W}" height="${D*.2}"/>`,cx,wl+D*.11],
    ['u',`<rect x="0" y="${wl+D*.2}" width="${W}" height="${H}"/>`,cx,wl+D*.56]]:[
    ['s',`<rect x="0" y="0" width="${sx}" height="${cut}"/>`,cx-bw*.3,wl+D*.3],
    ['e',`<rect x="${sx}" y="0" width="${W}" height="${cut}"/>`,cx+bw*.16,wl+D*.24],
    ['i',`<rect x="0" y="${cut}" width="${W}" height="${H}"/>`,cx,wl+D*.8]];
  const names=Object.fromEntries(MODES[mode].parts.map(p=>[p[0],p[1]]));
  const div=mode==='topo'?`<line x1="0" y1="${wl+D*.2}" x2="${W}" y2="${wl+D*.2}"/>`:`<line x1="${sx}" y1="0" x2="${sx}" y2="${cut}"/><line x1="0" y1="${cut}" x2="${W}" y2="${cut}"/>`;
  svg.style.setProperty('--w',W+'px');
  svg.innerHTML=`<defs>
    <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d5c4"/><stop offset="1" stop-color="#dcecf4"/></linearGradient>
    <linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8fb5"/><stop offset="1" stop-color="#276f94"/></linearGradient>
    <clipPath id="bc"><polygon points="${shape}"/></clipPath></defs>
    <rect width="${W}" height="${wl}" fill="url(#gs)"/>
    <circle cx="${sunX}" cy="${sunY}" r="${H*.09}" fill="#ffc58f" opacity=".28"/>
    <circle cx="${sunX}" cy="${sunY}" r="${H*.05}" fill="#ffc58f"/>
    ${cloud(wl*.18,mob?.6:.9,90,20)}${mob?'':cloud(wl*.45,.6,130,80)}
    <rect y="${wl}" width="${W}" height="${H-wl}" fill="url(#gw)"/>
    <g fill="#fff" opacity=".08"><g class="rays">${rays}</g></g>
    <g class="bob">
      <polygon points="${shape}" fill="#fff"/>
      <polygon points="${P([[cx+tw*.02,wl-th],[cx+tw*.16,wl-th*.7],[cx+tw*.3,wl-th*.52],[cx+tw/2,wl],[cx+tw*.06,wl]])}" fill="#c4dcea"/>
      <polygon points="${P([[cx+tw/2,wl],[cx+bw*.38,wl+D*.2],[cx+bw*.5,wl+D*.55],[cx+bw*.36,yb-D*.04],[cx+bw*.08,yb-D*.02],[cx+bw*.12,wl+D*.4]])}" fill="#c4dcea"/>
      <polyline points="${P(tip.slice(0,4))}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>
      <rect y="${wl}" width="${W}" height="${H-wl}" fill="url(#gw)" opacity=".55" clip-path="url(#bc)"/>
      <g clip-path="url(#bc)">${R.map(r=>`<g class="rg${r[0]===key?' on':''}" data-k="${r[0]}"><g class="rf">${r[1]}</g></g>`).join('')}
        <g stroke="#fff" stroke-dasharray="5 6" stroke-width="1.5" opacity=".8" pointer-events="none">${div}</g></g>
      ${R.map(r=>`<text class="lbl ${r[3]<wl?'up':'dn'}" x="${r[2].toFixed(1)}" y="${r[3].toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${names[r[0]]}</text>`).join('')}
    </g>
    <g fill="#fff" opacity=".3">${bub}</g>
    <g class="wv"><path d="${wave}" fill="none" stroke="#fff" stroke-width="1.8" opacity=".8"/></g>`;
}
function card(){
  const m=MODES[mode],p=m.parts.find(x=>x[0]===key);
  $('#lcTitle').textContent=p[1];$('#lcText').textContent=p[2];
  $('#chips').innerHTML=m.parts.map(x=>`<button data-k="${x[0]}" aria-pressed="${x[0]===key}">${esc(x[1])}</button>`).join('');
  $('#mTopo').setAttribute('aria-pressed',mode==='topo');$('#mStruct').setAttribute('aria-pressed',mode==='struct');
}
function select(k){key=k;card();$$('.rg',svg).forEach(g=>g.classList.toggle('on',g.dataset.k===k))}
setMode=m=>{mode=m;key=MODES[m].def;card();draw()};
svg.addEventListener('click',e=>{const g=e.target.closest('.rg');if(g)select(g.dataset.k)});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(b.dataset.k)});
$('#mTopo').addEventListener('click',()=>setMode('topo'));
$('#mStruct').addEventListener('click',()=>setMode('struct'));
card();
const roBerg=new ResizeObserver(draw);roBerg.observe(fig);
});
safe('toBerg',()=>$('#toBerg').addEventListener('click',()=>{setMode('struct');go($('#top'))}));

/* ---------- depth gauge + motes ---------- */
let depthA=0;
safe('gauge',()=>{
const secs=$$('[data-depth]').map(el=>({el,d:+el.dataset.depth,z:el.dataset.zone}));
const MAX=220,trk=$('#trk'),hero=$('#top');
[0,50,100,150,200].forEach(v=>{const t=document.createElement('div');t.className='tk';t.style.top=(v/MAX*100)+'%';t.innerHTML=`<span>${v}</span>`;trk.insertBefore(t,trk.firstChild)});
let tick=false;
function upd(){
  tick=false;
  const y=scrollY+innerHeight*.5;let i=0;
  secs.forEach((s,k)=>{if(s.el.offsetTop<=y)i=k});
  const s=secs[i],n=secs[i+1];
  const h=n?n.el.offsetTop-s.el.offsetTop:s.el.offsetHeight;
  const f=Math.max(0,Math.min(1,(y-s.el.offsetTop)/h));
  const d=n?s.d+(n.d-s.d)*f:s.d;
  const dir=n?(n.d>s.d?' ↓':n.d<s.d?' ↑':''):'';
  depthA=Math.min(1,d/40);
  const show=scrollY>hero.offsetHeight*.6;
  $('#gauge').classList.toggle('show',show);$('#topbar').classList.toggle('show',show);
  $('#gMk').style.top=(d/MAX*100)+'%';
  $('#gD').textContent=Math.round(d)+' m'+dir;$('#tbD').textContent=Math.round(d)+' m'+dir;
  $('#gZ').textContent=s.z;$('#tbZ').textContent=s.z;
  $('#tbP').style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%';
}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
addEventListener('resize',upd);upd();
});
safe('motes',()=>{
if(RM)return;
const cv=$('#motes'),c=cv.getContext('2d');let W=0,H=0;
function size(){const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0)}
size();addEventListener('resize',size);
const M=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.1,v:.15+Math.random()*.45,ph:Math.random()*6.28,b:Math.random()<.2}));
let last=scrollY;
function frame(t){
  const dy=scrollY-last;last=scrollY;
  c.clearRect(0,0,W,H);
  if(depthA>.02){
    for(const m of M){
      m.y-=(m.v+dy*.3)/H;if(m.y<-.03)m.y=1.03;if(m.y>1.03)m.y=-.03;
      const x=(m.x+Math.sin(t/2200+m.ph)*.008)*W,y=m.y*H;
      c.beginPath();c.arc(x,y,m.b?m.r*2.2:m.r,0,6.283);
      if(m.b){c.strokeStyle=`rgba(255,255,255,${.4*depthA})`;c.lineWidth=1;c.stroke()}
      else{c.fillStyle=`rgba(215,238,248,${.35*depthA})`;c.fill()}
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
});

/* ---------- inner council ---------- */
safe('council',()=>{
const SC=[
  ['看到老师体罚学生的新闻','气死我了！真想冲进去把那个老师推开！','你当年怎么就不知道反抗？说到底你也有问题。','这件事确实不对，生气是应该的。那不是我的错。我可以关掉新闻，找朋友说说。'],
  ['被要求把饭全部吃完','吃不下！凭什么逼我！','浪费粮食可耻，必须吃完，不许有意见。','珍惜粮食和尊重一个人，可以同时做到。吃不下就少盛一点，没人有权羞辱你。'],
  ['领导当众批评你','真想当场摔门走人。','你就是不够好，被说是活该。','他说得有道理的地方我改；当众的方式让我不舒服，我可以私下和他谈。'],
  ['同事劝你学弗洛伊德','别跟我讲道理，我就是难受。','都多大了还走不出来，真没用。','难受是真的。理论能帮我看懂自己，我也可以找个专业的人陪我聊。']];
let tok=0;const box=$('#scn');
box.innerHTML=SC.map((s,i)=>`<button class="pill" data-i="${i}" aria-pressed="${i===0}">${s[0]}</button>`).join('');
async function play(i,anim){
  const my=++tok,s=SC[i];
  $$('.pill',box).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));
  $$('.who').forEach(w=>w.classList.remove('talk'));
  const parts=[['id',s[1]],['sup',s[2]],['ego',s[3]]];
  if(!anim||RM){parts.forEach(([w,t])=>$('#b-'+w).textContent=t);return}
  parts.forEach(([w])=>$('#b-'+w).textContent='');
  for(const [w,t] of parts){
    const who=$(`.who[data-w=${w}]`);who.classList.add('talk');
    for(let k=1;k<=t.length;k++){if(my!==tok)return;$('#b-'+w).textContent=t.slice(0,k);await sleep(32)}
    who.classList.remove('talk');await sleep(300);
  }
}
box.addEventListener('click',e=>{const b=e.target.closest('.pill');if(b)play(+b.dataset.i,true)});
play(0,false);
});

/* ---------- defence cards ---------- */
safe('defense',()=>{
const L='#cfe8f1',C='#ff7a59';
const DM=[
  ['压抑','Repression','把太痛的记忆推出意识，好像忘了。','平时不去想小时候挨打的事，直到一条新闻让它整个浮上来。',
   `<rect x="0" y="32" width="80" height="28" fill="rgba(0,0,0,.22)"/><path d="M4 32H76" stroke="${L}" stroke-width="2"/><path d="M28 4l8 7M52 4l-8 7" stroke="${L}" stroke-width="2" stroke-linecap="round"/><circle class="g-down" cx="40" cy="18" r="8" fill="${C}"/>`],
  ['否认','Denial','不承认事情发生过，或不承认它有多重。','“那时候老师都这样，没什么大不了。”',
   `<g class="g-blink"><path d="M14 30Q40 8 66 30Q40 52 14 30Z" fill="none" stroke="${L}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${C}"/></g>`],
  ['合理化','Rationalization','给痛苦找一个说得通的理由。','“老师打我是为我好，是我太调皮。”',
   `<path class="g-mess" d="M10 40C18 10 26 50 34 22S50 48 56 18 70 40 72 30" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/><path class="g-neat" d="M10 30H66M58 22l8 8-8 8" fill="none" stroke="${L}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`],
  ['置换','Displacement','把情绪从原来的对象转到别处。','对某几位老师的愤怒，扩散成对整个职业的反感。',
   `<circle cx="12" cy="30" r="6" fill="${L}"/><rect x="54" y="6" width="18" height="18" rx="3" fill="none" stroke="${L}" stroke-width="2"/><circle cx="63" cy="46" r="7" fill="none" stroke="${L}" stroke-width="2"/><circle class="g-move" cx="22" cy="30" r="4.5" fill="${C}"/>`],
  ['反向形成','Reaction formation','表现得和真实感受正相反。','心里很受伤，嘴上却说“被打习惯了，无所谓”。',
   `<circle cx="40" cy="30" r="22" fill="none" stroke="${L}" stroke-width="2.5"/><circle cx="32" cy="24" r="2.5" fill="${L}"/><circle cx="48" cy="24" r="2.5" fill="${L}"/><path class="g-flip" d="M31 40Q40 33 49 40" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>`],
  ['理智化','Intellectualization','用分析和知识把感受隔开。','能把自己的经历分析得头头是道，却很少允许自己难过。',
   `<path class="g-heart" d="M40 44C26 34 22 26 28 20C33 15 38 18 40 22C42 18 47 15 52 20C58 26 54 34 40 44Z" fill="${C}"/><path class="g-bl" d="M18 10H12V50H18" fill="none" stroke="${L}" stroke-width="2.5"/><path class="g-br" d="M62 10H68V50H62" fill="none" stroke="${L}" stroke-width="2.5"/>`],
  ['认同攻击者','Identification with the aggressor','变得像伤害自己的人，以摆脱无力感。','被打大的人，长大后也相信“不打不成器”。',
   `<circle cx="56" cy="30" r="17" fill="#0a2236" stroke="${L}" stroke-width="2"/><circle class="g-grow" cx="18" cy="34" r="6" fill="${L}"/>`],
  ['幽默','Humor','用玩笑把沉重的事轻轻托起，是成熟的防御。','说完一句很重的话，发一个表情包。',
   `<g class="g-rock"><path class="g-str" d="M41 46V70" stroke="${L}" stroke-width="1.5" opacity="0"/><path d="M24 40L28 22L42 14L56 20L58 38L46 46H30Z" fill="#7d93a3"/><path class="g-smile" d="M34 31Q41 37 48 31" fill="none" stroke="#11304a" stroke-width="2.5" stroke-linecap="round" opacity="0"/></g>`],
  ['升华','Sublimation','把痛苦的能量变成有价值的行动。','把对不公的愤怒，变成保护孩子的力量。',
   `<path class="g-star" d="M40 4l3.5 7 7.5 1-5.5 5 1.5 7.5L40 21l-7 3.5 1.5-7.5-5.5-5 7.5-1z" fill="${C}" opacity="0"/>${[24,12,0,-12,-24].map((dx,i)=>`<circle class="g-up" style="--dx:${dx}px" cx="${16+i*12}" cy="${i%2?54:52}" r="3" fill="${L}"/>`).join('')}`]];
const grid=$('#dmGrid');
grid.innerHTML=DM.map(d=>`<div class="dm" tabindex="0" data-name="${d[0]}"><svg viewBox="0 0 80 60" aria-hidden="true">${d[4]}</svg><h3>${d[0]}</h3><i>${d[1]}</i><p>${d[2]}</p><p class="ex">${d[3]}</p></div>`).join('');
$$('.dm',grid).forEach(el=>{
  el.addEventListener('mouseenter',()=>el.classList.add('on'));
  el.addEventListener('mouseleave',()=>el.classList.remove('on'));
  el.addEventListener('click',()=>el.classList.toggle('on'));
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.classList.toggle('on')}});
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;io.unobserve(el);setTimeout(()=>{el.classList.add('on');setTimeout(()=>el.classList.remove('on'),3000)},$$('.dm',grid).indexOf(el)%3*250)}}),{threshold:.6});
$$('.dm',grid).forEach(el=>io.observe(el));
});

/* ---------- loop vs spiral ---------- */
safe('loop',()=>{
const ls=$('#loopSvg'),lf=$('#loopFig');
const REP=['看到新闻','旧记忆涌上','身体警报','压下去'],WT=['看到新闻','说出来','感受它','理解它','新的选择'],WF=[.04,.28,.52,.76,1];
const CAP={rep:'左边是一个闭合的圈：触发、旧记忆涌上、身体拉响警报、把它压下去……然后等着下一次触发。圈一直在转，却没有往前走。',
  wt:'修通不是一下子跳出圈子。同样的话题还会出现，但每绕一圈，都比上一圈走得更远一点：说出来，感受它，理解它，最后多出一个新的选择。'};
let mode='rep',g=null,t0=performance.now(),vis=false;
function pill(t,x,y,i){const w=t.length*14+24;return `<g class="nd" data-i="${i}"><rect x="${(x-w/2).toFixed(1)}" y="${(y-15).toFixed(1)}" width="${w}" height="30" rx="15"/><text x="${x.toFixed(1)}" y="${(y+1).toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${t}</text></g>`}
function build(){
  const W=lf.clientWidth,H=lf.clientHeight;if(!W||!H)return;
  const cx=W/2,cy=H/2;let path='',nodes='';
  if(mode==='rep'){
    const R=Math.min(W*.3,H*.36);g={cx,cy,R};
    path=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="4 7"/>`;
    nodes=REP.map((t,i)=>{const a=-Math.PI/2+i*Math.PI/2;return pill(t,cx+R*Math.cos(a),cy+R*Math.sin(a),i)}).join('');
  }else{
    const Rm=Math.min(W*.42,H*.44),r0=14;g={cx,cy,Rm,r0};
    const pts=[];for(let k=0;k<=160;k++)pts.push(spi(k/160));
    path=`<polyline points="${P(pts)}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="4 7"/>`;
    nodes=WT.map((t,i)=>{const p=spi(WF[i]);return pill(t,p[0],p[1],i)}).join('');
  }
  ls.innerHTML=path+`<circle id="tokG" r="16" fill="#ff7a59" opacity=".25"/>`+nodes+`<circle id="tok" r="7" fill="#ff7a59"/>`;
  step(performance.now(),true);
}
function spi(f){const a=-Math.PI/2+f*Math.PI*2*1.6,r=g.r0+(g.Rm-g.r0)*f;return [g.cx+r*Math.cos(a),g.cy+r*Math.sin(a)]}
function step(t,once){
  if(!g)return;
  const el=t-t0;let x,y;const nds=$$('.nd',ls);
  if(mode==='rep'){
    const a=RM?-Math.PI/2:-Math.PI/2+el/6000*Math.PI*2;x=g.cx+g.R*Math.cos(a);y=g.cy+g.R*Math.sin(a);
    nds.forEach((n,i)=>{let d=Math.abs(((a-(-Math.PI/2+i*Math.PI/2))%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);n.classList.toggle('on',d<.45)});
  }else{
    const f=RM?1:Math.min(1,(el%9500)/7500);[x,y]=spi(f);
    nds.forEach((n,i)=>n.classList.toggle('on',f>=WF[i]-.01));
  }
  const tk=$('#tok',ls),tg=$('#tokG',ls);
  if(tk){tk.setAttribute('cx',x);tk.setAttribute('cy',y);tg.setAttribute('cx',x);tg.setAttribute('cy',y)}
  if(!once&&vis&&!RM)requestAnimationFrame(step);
}
function setL(m){mode=m;t0=performance.now();$('#lRep').setAttribute('aria-pressed',m==='rep');$('#lWt').setAttribute('aria-pressed',m==='wt');$('#loopCap').textContent=CAP[m];build()}
$('#lRep').addEventListener('click',()=>setL('rep'));$('#lWt').addEventListener('click',()=>setL('wt'));
const ro=new ResizeObserver(build);ro.observe(lf);
const io=new IntersectionObserver(es=>{const was=vis;vis=es[0].isIntersecting;if(vis&&!was)requestAnimationFrame(step)});io.observe(lf);
setL('rep');
});

/* ---------- transference slider ---------- */
safe('trans',()=>{
const r=$('#tr');
function upd(){const v=r.value/100;$('#trPast').style.opacity=v;$('#trNow').style.opacity=1-v*.82;
  $('#trCap').textContent=v<.25?'你看到的，是眼前这个人。':v<.75?'两个人的影子叠在了一起：此刻的情绪，一部分属于现在，一部分属于过去。':'你感受到的，更多是当年的那个人。'}
r.addEventListener('input',upd);upd();
});

/* ---------- sea floor ---------- */
safe('sea',()=>{
const ss=$('#sea'),sf=$('#seaFig');
function draw(){
  const W=sf.clientWidth,H=sf.clientHeight;if(!W||!H)return;
  const fy=H*.8,cx=W*(W<820?.5:.6);
  let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const dw=Math.min(Math.max(W*.2,120),190),dh=dw*.45,dx=cx-dw/2,dy=fy-dh-4;
  const desk=`<rect x="${dx+6}" y="${dy+10}" width="7" height="${dh}" fill="#3e3127"/><rect x="${dx+dw-13}" y="${dy+10}" width="7" height="${dh}" fill="#3e3127"/><rect x="${dx+10}" y="${dy+10}" width="${dw*.6}" height="${dh*.42}" fill="#4e3d2f"/><rect x="${dx}" y="${dy}" width="${dw}" height="11" rx="2" fill="#6f5640"/><rect x="${dx}" y="${dy}" width="${dw}" height="3" fill="#c09a6e"/>`;
  const cw=dw*.42,c0=dx+dw+dw*.1,cy0=fy-dh*.6;
  const chair=`<rect x="${c0+3}" y="${cy0}" width="6" height="${dh*.6}" fill="#3e3127"/><rect x="${c0+cw-9}" y="${cy0-dh*.75}" width="7" height="${dh*1.35}" fill="#3e3127"/><rect x="${c0}" y="${cy0-4}" width="${cw}" height="8" rx="2" fill="#5f4a37"/><rect x="${c0+cw*.25}" y="${cy0-dh*.72}" width="${cw*.75}" height="${dh*.26}" rx="3" fill="#5f4a37"/>`;
  const bw=dw*1.15,bh=bw*.62,bx=dx-bw-dw*.15;
  const board=`<g transform="rotate(-9 ${bx} ${fy+4})"><rect x="${bx}" y="${fy-bh+6}" width="${bw}" height="${bh}" fill="#1b3a31" stroke="#5a4636" stroke-width="6"/><path d="M${bx+14} ${fy-bh+30}h${bw*.4}M${bx+14} ${fy-bh+48}h${bw*.6}M${bx+14} ${fy-bh+66}h${bw*.3}" stroke="#eaf5fa" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></g>`;
  let weeds='';for(let k=0;k<9;k++){const x=rnd()*W,h=H*(.14+rnd()*.24),c=rnd()<.5?'#1d4f45':'#285f50';weeds+=`<path class="weed" style="animation-duration:${(3+rnd()*3).toFixed(1)}s;animation-delay:-${(rnd()*3).toFixed(1)}s" d="M${x} ${fy+8} Q${x-12} ${fy-h*.33} ${x} ${fy-h*.55} T${x+4} ${fy-h}" fill="none" stroke="${c}" stroke-width="${(4+rnd()*4).toFixed(1)}" stroke-linecap="round"/>`}
  let motes='';for(let k=0;k<44;k++)motes+=`<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*fy).toFixed(1)}" r="${(.6+rnd()*1.6).toFixed(1)}" fill="#d7eef8" opacity="${(.1+rnd()*.3).toFixed(2)}"/>`;
  let glows='';for(let k=0;k<7;k++)glows+=`<circle class="glow" style="animation-delay:-${(rnd()*2.6).toFixed(1)}s" cx="${(rnd()*W).toFixed(1)}" cy="${(H*.35+rnd()*H*.4).toFixed(1)}" r="2.6" fill="#ff9c84"/>`;
  ss.innerHTML=`<defs>
    <linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2236"/><stop offset="1" stop-color="#040d1a"/></linearGradient>
    <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#sw)"/>
    <polygon class="beam" points="${P([[cx-W*.04,0],[cx+W*.05,0],[cx+dw*1.4,fy+10],[cx-dw*1.3,fy+10]])}" fill="url(#bm)"/>
    ${motes}
    <path d="M0 ${fy-14} C${W*.3} ${fy-34} ${W*.6} ${fy-4} ${W} ${fy-24} V${H} H0Z" fill="#081a28"/>
    ${board}${desk}${chair}
    <path d="M${dx-dw*.5} ${fy+2}l22 -8 26 6 -22 8z" fill="#cfc3ad" opacity=".55"/>
    <path d="M0 ${fy} C${W*.25} ${fy-10} ${W*.5} ${fy+12} ${W} ${fy-6} V${H} H0Z" fill="#0d2535"/>
    <path d="M0 ${fy} C${W*.25} ${fy-10} ${W*.5} ${fy+12} ${W} ${fy-6}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${fy+4}" rx="${dw*1.2}" ry="10" fill="#fff" opacity=".07"/>
    ${weeds}${glows}`;
}
const ro=new ResizeObserver(draw);ro.observe(sf);
});

/* ---------- story pings + cross links ---------- */
safe('story',()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ping');io.unobserve(e.target)}}),{threshold:.5});
$$('.story li').forEach(li=>io.observe(li));
let saved=null;const back=$('#backBtn');
document.addEventListener('click',e=>{
  const b=e.target.closest('.go');if(!b)return;
  saved=scrollY;
  if(b.dataset.card){
    const c=$(`.dm[data-name="${b.dataset.card}"]`);if(!c)return;
    go(c,'center');c.classList.add('on','flash');setTimeout(()=>c.classList.remove('on','flash'),3200);
  }else go($(b.dataset.go));
  back.classList.add('show');
});
back.addEventListener('click',()=>{if(saved!==null)scrollTo({top:saved,behavior:RM?'auto':'smooth'});back.classList.remove('show')});
});

/* ---------- grounding ---------- */
safe('ground',()=>{
const n=new Date(),today=`${n.getFullYear()}年${n.getMonth()+1}月${n.getDate()}日`;
const G=[['5','看','说出你现在能看到的 5 样东西：屏幕的边框、一只杯子、窗外的光……'],['4','摸','感受 4 样你能触到的东西：脚下的地面、椅背、衣服的布料、手里的手机。'],['3','听','分辨 3 种声音：空调、远处的车、你自己的呼吸。'],['2','闻','找到 2 种气味，或回想两种你喜欢的味道。'],['1','尝','注意嘴里的 1 种味道，或者慢慢喝一口水。'],['✓','你在这里',`今天是${today}。你不在三年级的讲台前，也不在初一的教室里。你已经长大了，在自己的生活里。`]];
let i=0;
function r(){$('#gNum').textContent=G[i][0];$('#gText').innerHTML=`<b>${esc(G[i][1])}</b>${esc(G[i][2])}`;$('#gDots').innerHTML=G.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('');$('#gPrev').disabled=i===0;$('#gNext').textContent=i===G.length-1?'重新开始':'下一步'}
$('#gNext').addEventListener('click',()=>{i=i===G.length-1?0:i+1;r()});
$('#gPrev').addEventListener('click',()=>{if(i>0){i--;r()}});r();
});

/* ---------- breathing ---------- */
safe('breath',()=>{
const orb=$('#orb'),bl=$('#bLabel'),bb=$('#bBtn');let bt=null,n=0,on=false;
const inh=()=>{orb.className='orb in';bl.textContent='吸气';bt=setTimeout(exh,4000)};
const exh=()=>{orb.className='orb out';bl.textContent='呼气';bt=setTimeout(()=>{n++;$('#bCount').textContent=`已完成 ${n} 轮`;inh()},6000)};
bb.addEventListener('click',()=>{on=!on;clearTimeout(bt);if(on){n=0;$('#bCount').textContent='';bb.textContent='停止';inh()}else{orb.className='orb';bl.textContent=n?'做得很好':'准备好了吗';bb.textContent='开始'}});
});

/* ---------- letter in a bottle ---------- */
safe('letter',()=>{
const TO={
 '三年级的你':{ph:'写给三年级、站在讲台前的自己……',s:['我想告诉你：那不是你的错，丢人的是他。','那天你一定很疼，也很害怕，全班都在看。','如果我能回到那间教室，我会走上讲台，站在你前面，对他说……','你后来长成了一个会为别人心疼的人，我很为你骄傲。']},
 '初一的你':{ph:'写给初一、一米四几的自己……',s:['那些耳光不是你应得的。','你不矮，你只是还没长完。就算一直这么高，你也一样值得被尊重。','他嘲笑你的时候，丢脸的是他。','我知道你那时候觉得天旋地转，没人能帮你。现在我来了。']},
 '那一晚的你':{ph:'写给高中那一晚、跑去舅舅家的自己……',s:['你被冤枉了，我相信你。','那晚你一个人走去舅舅家，你做得对。','你不是“就你这样”，你只是太累了，又没人站在你这边。','那台 Switch 被摔的时候，我知道你有多难过。你喜欢的东西没有错。']},
 '不寄出的信':{ph:'写给当年伤害你的人，这封信永远不会寄出……',s:['你对我做的事，是错的。','我那时候不敢说的话，现在说给你听：','你让一个孩子在全班面前丢掉了尊严，你不配当老师。','我不再替你背那份羞耻了，它是你的。']}
};
let to='三年级的你',si=0,kept='';const lt=$('#letter'),lm=$('#lMsg'),bot=$('#bottle'),lb=$('#lBack'),tw=$('#lTo');
tw.innerHTML=Object.keys(TO).map(k=>`<button class="pill" aria-pressed="${k===to}" data-k="${esc(k)}">${esc(k==='不寄出的信'?'不寄出的信：给当年的老师':'写给'+k)}</button>`).join('');
tw.addEventListener('click',e=>{const b=e.target.closest('.pill');if(!b)return;to=b.dataset.k;si=0;$$('.pill',tw).forEach(x=>x.setAttribute('aria-pressed',x===b));lt.placeholder=TO[to].ph;
  lm.textContent=to==='不寄出的信'?'这封信只写给你自己看。把愤怒写出来是安全的，不需要原谅谁。':'你写的字只在这个页面里，不会被保存或上传。'});
$('#lStart').addEventListener('click',()=>{const s=TO[to].s;lt.value+=(lt.value&&!lt.value.endsWith('\n')?'\n':'')+s[si++%s.length];lt.focus()});
$('#lCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(lt.value);lm.textContent='已复制。'}catch(e){lt.select();lm.textContent='没能自动复制，已帮你选中，可以按 Ctrl+C。'}});
$('#lSend').addEventListener('click',()=>{
  if(!lt.value.trim()){lm.textContent='先写点什么吧，一句也可以。';lt.focus();return}
  kept=lt.value;lt.classList.add('seal');bot.classList.remove('go2');void bot.getBoundingClientRect();bot.classList.add('go2');
  setTimeout(()=>{lt.value='';lt.classList.remove('seal');lm.textContent='漂流瓶浮上去了。信没有被保存，也没有上传。';lb.hidden=false},RM?0:2200);
});
lb.addEventListener('click',()=>{lt.value=kept;lb.hidden=true;lm.textContent='信还在。想写多久都可以。'});
});

/* ---------- life depth chart ---------- */
safe('life',()=>{
const L=[
 {k:'一二年级',w:'农村',d:18,t:'很苦，但很快乐',
  what:'在农村上学，生活很苦，老师的样子都记不清了。但你记得，自己很快乐。',
  th:'这段记忆很重要。它说明“快乐的你”真实存在过，而且在伤害发生之前就在了。后来的事情把他盖住了，但没有把他删掉。走出来，某种意义上就是把他找回来。',
  say:'你本来的样子就很好。我会把你找回来。',go:[]},
 {k:'三年级',w:'镇上',d:215,t:'讲台前的那一次',
  what:'杜老师布置大量无意义的抄写和背诵，达不到就体罚，有时直接拿棍子打。有一次你一篇课文没背出来，他把你叫到讲台前，当着全班扒下你的裤子，只剩内裤，用棍子抽。很痛。你没有告诉家里。',
  th:'这不只是体罚，是当众羞辱一个孩子的身体。这种羞耻太重，常常被压抑到水面下，但会留下一个声音：“是我丢人”“是我不好”。被打时僵住，是身体的本能，不是懦弱。这件事里该羞耻的是他，不是你。',
  say:'丢人的不是你，是他。你那时候已经尽力了。',go:[['压抑','c'],['超我','#mind']]},
 {k:'初一',w:'县城',d:192,t:'耳光，还有“你太矮了”',
  what:'班主任张老师喜欢打人、打耳光。你被打到满脸通红、天旋地转，之后还一直挨打。那时你才一米四几，他嘲讽你，还踢你。你因为身高变得很自卑。',
  th:'正在长身体、本来就敏感的年纪，被权威拿身体羞辱，这种羞辱会被吸收进超我，变成对自己的评价。你对身高的自卑，有一部分其实是他的声音，还在你心里继续说话。',
  say:'你的价值从来不按厘米计算。',go:[['超我','#mind'],['认同攻击者','c']]},
 {k:'初二',w:'县城',d:108,t:'“自愿”补课',
  what:'开始补课，6 点半才放学，后来是早 7 点到晚 7 点半，常常单休。补课费先交给班长的父母，再转给老师，生怕被教育局发现。音乐、美术、体育课越来越少。',
  th:'你看得很清楚：大人嘴上说“为你好”，做的是另一套。看穿这种虚伪，是你后来那么讨厌“思想教育”的原因之一。这份清醒是真的，不是叛逆。',
  say:'你看得没错，那确实不对。',go:[['合理化','c']]},
 {k:'初三',w:'县城',d:150,t:'看着别人被打',
  what:'班主任脾气暴躁，会掀桌子，甚至把桌子扔飞出去。隔壁班语文课代表看见张老师来了，喊了一声，被他听到，从前面扇到后面，又从后面扇到前面。有的家长还感谢老师“管教”。',
  th:'目睹暴力本身就是创伤。今天你看到学生被欺负会那么心痛，就是认同：你在他们身上看见了当年的自己和同学。你恨那些家长，是因为本该保护孩子的大人，站到了打人的那一边。你的恨是正当的；只是它从那几个人扩散到了“大多数人”，这叫置换。',
  say:'你的愤怒是对的。你当时只是个孩子，不需要去救谁。',go:[['认同','#transfer'],['置换','c']]},
 {k:'高中',w:'衡水模式',d:165,t:'6:10 到 21:50',
  what:'刚进高中，作息和初中差不多，中午还能出去吃。不到两个月，一切都变了：早上 6 点 10 分到晚上 9 点 50 分，取消所有社团，练衡水体，中午考、晚上考，一大早挤着跑操，两周才休一天和一个下午。',
  th:'长期的高压和睡眠不足，会把任何人耗干。那不是你不够坚强，是环境本身就没把人当人。物理班主任突然叫醒全班午休这样的“制度”，会让人一直处在警报状态，没有一刻能放松。',
  say:'你撑过来了。现在可以好好睡一觉了。',go:[]},
 {k:'那一晚',w:'高中',d:200,t:'被冤枉，没人相信你',
  what:'一位老师冤枉了你。你回家说，家里人却说：“怎么就你这样，别人不这样？”那一刻你绝望了，跑到舅舅家过了一夜。还有一次，你带的 Switch 被老师发现，后来被爸爸直接摔了。',
  th:'这和三年级没说出口的那次连成了一条线：受了委屈，身边的大人不站在你这边。这就是强迫性重复的样子。但这一次你做了不一样的事：你离开了，去了一个可以待的地方。这就是反抗。那台被摔的 Switch，是你喜欢的东西，也是你自己的一部分，难怪那么绝望。',
  say:'那晚你做得对。你在保护自己。',go:[['强迫性重复','#repeat']]},
 {k:'战友',w:'高中',d:85,t:'只怀念同学',
  what:'那几年，你只怀念高中同学，怀念一起熬过来的战友们。',
  th:'创伤研究反复发现：帮人撑过黑暗的，最重要的是关系。你最怀念的是人，说明你身上一直有和别人连接、彼此照亮的能力。这是你复原的地基。',
  say:'你从来不是一个人。',go:[]},
 {k:'大学',w:'',d:70,t:'没人管了，但还是无趣',
  what:'终于没人管了，可很多课还是应试那一套，学一堆无趣的东西。你会想：要是生在别的地方，是不是就能学自己喜欢的。',
  th:'失望很正常，那些想象也很正常。但也是在这里，你重新拿起了编程，学 C#、Unity，进了游戏开发社团。你开始自己决定学什么。',
  say:'现在，学什么由你自己说了算。',go:[]},
 {k:'现在',w:'',d:16,t:'写代码，做游戏',
  what:'你在实习，写 Avalonia 软件；开源了好几个项目，有人给它们点了星；用 Godot 做自己的游戏；家里有一只刺猬和一只猫。',
  th:'从小喜欢游戏、喜欢电脑的那个孩子，被打过、被嘲笑过、被摔过 Switch，却没有被磨掉。应试教育没能拿走你的热爱。能工作，能热爱，能和人连接，这就是健康的样子。',
  say:'你已经快到水面了。剩下的，是回去把那个孩子接上来。',go:[]}
];
const MAX=220,fig=$('#lifeFig'),svg=$('#lifeSvg'),tabs=$('#lTabs'),card=$('#lCard');
let cur=1,drawn=false,pts=[];
tabs.innerHTML=L.map((s,i)=>`<button role="tab" aria-selected="false" data-i="${i}">${esc(s.k)}</button>`).join('');
function curve(p){let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
  d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d}
function draw(){
  const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;
  const wide=W>=760,l=wide?54:38,r=wide?24:16,t=26,b=wide?38:16;
  const X=i=>l+i*(W-l-r)/(L.length-1),Y=d=>t+d/MAX*(H-t-b);
  pts=L.map((s,i)=>[X(i),Y(s.d)]);
  const grid=[0,50,100,150,200].map(d=>`<line x1="${l-6}" x2="${W-r+6}" y1="${Y(d)}" y2="${Y(d)}" stroke="#fff" stroke-opacity="${d?.08:.3}" ${d?'stroke-dasharray="3 6"':''}/><text class="lax" x="${l-12}" y="${Y(d)+4}" text-anchor="end">${d}</text>`).join('');
  const xl=wide?L.map((s,i)=>`<text class="lax" x="${X(i)}" y="${H-10}" text-anchor="middle">${esc(s.k)}</text>`).join(''):'';
  const path=curve(pts);
  svg.innerHTML=`<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc3b1" stop-opacity=".2"/><stop offset="1" stop-color="#ffc3b1" stop-opacity=".02"/></linearGradient></defs>
   <text class="lax" x="${l-12}" y="12" text-anchor="end">m</text>
   ${grid}${xl}
   <path d="${path} L${pts.at(-1)[0]},${Y(0)} L${pts[0][0]},${Y(0)}Z" fill="url(#lg)"/>
   <path class="lpath" id="lPath" d="${path}" fill="none" stroke="#ffc3b1" stroke-width="2.5" stroke-linecap="round"/>
   ${pts.map((p,i)=>`<g class="lpt" data-i="${i}" tabindex="-1"><circle cx="${p[0]}" cy="${p[1]}" r="20" fill="transparent"/><circle class="ring" cx="${p[0]}" cy="${p[1]}" r="9"/><circle class="c" cx="${p[0]}" cy="${p[1]}" r="${wide?7:6}"/></g>`).join('')}
   <text class="lsel" id="lSel"></text>`;
  const lp=$('#lPath'),len=lp.getTotalLength();
  lp.style.strokeDasharray=len;
  if(!drawn&&!RM){lp.style.transition='none';lp.style.strokeDashoffset=len;void lp.getBoundingClientRect();lp.style.transition=''}
  else lp.style.strokeDashoffset=0;
  mark();
}
function mark(){
  $$('.lpt',svg).forEach(g=>g.classList.toggle('on',+g.dataset.i===cur));
  const s=$('#lSel'),p=pts[cur];
  if(s&&p){const W=fig.clientWidth,anchor=p[0]<W*.15?'start':p[0]>W*.85?'end':'middle';
    s.setAttribute('x',p[0]);s.setAttribute('y',p[1]<60?p[1]+34:p[1]-18);s.setAttribute('text-anchor',anchor);s.textContent=L[cur].k}
}
function show(i,instant){
  cur=(i+L.length)%L.length;const s=L[cur];
  $$('button',tabs).forEach((b,k)=>{b.setAttribute('aria-selected',k===cur);if(k===cur&&!instant){const tr=tabs.getBoundingClientRect(),br=b.getBoundingClientRect();tabs.scrollTo({left:tabs.scrollLeft+br.left-tr.left-(tr.width-br.width)/2,behavior:RM?'auto':'smooth'})}});
  mark();
  const fill=()=>{
    $('#lK').textContent=s.k+(s.w?' · '+s.w:'');$('#lT').textContent=s.t;$('#lD').textContent=`水深 ${s.d} m`;
    $('#lWhat').textContent=s.what;$('#lTheory').textContent=s.th;$('#lSay').textContent=s.say;
    $('#lGo').innerHTML=s.go.map(g=>g[1]==='c'?`<button class="go" data-card="${esc(g[0])}">${esc(g[0])} ↗</button>`:`<button class="go" data-go="${esc(g[1])}">${esc(g[0])} ↗</button>`).join('');
    card.classList.remove('fade');
  };
  if(instant||RM)fill();else{card.classList.add('fade');setTimeout(fill,220)}
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
tabs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){show(cur+1);$$('button',tabs)[cur].focus()}if(e.key==='ArrowLeft'){show(cur-1);$$('button',tabs)[cur].focus()}});
svg.addEventListener('click',e=>{const g=e.target.closest('.lpt');if(g)show(+g.dataset.i)});
$('#lPrev').addEventListener('click',()=>show(cur-1));$('#lNext').addEventListener('click',()=>show(cur+1));
new ResizeObserver(draw).observe(fig);
const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!drawn){drawn=true;const lp=$('#lPath');if(lp)lp.style.strokeDashoffset=0;io.disconnect()}},{threshold:.35});io.observe(fig);
show(cur,true);
});

/* ---------- refactor the inner code ---------- */
safe('code',()=>{
const C=[
 {s:'// 编译于：睢宁，几间教室'},
 {s:'// 作者：杜老师、张老师，以及那些说“谢谢老师管教”的大人'},
 {s:''},
 {s:'bool 我很懦弱 = !当时反抗了;',err:'CS0001 前提错误：九岁的孩子面对拿棍子的大人，没有“反抗”这个选项。',
  fix:'bool 我很懦弱 = false; // 僵住是身体在保护你；沉默，是因为身边没有可求助的大人',ok:'已修复：那叫自我保护，不叫懦弱。'},
 {s:'if (被打) 责任 = 我;',err:'CS0002 责任指向了错误的对象。',
  fix:'if (被打) 责任 = 打人的人; // 当时的法律就禁止体罚',ok:'已修复：责任回到了它该在的地方。'},
 {s:'bool 值得被尊重 = 身高 >= 170;',err:'CS0003 条件来自初一班主任的嘲讽，不是事实。',
  fix:'const bool 值得被尊重 = true; // 无条件，与身高无关',ok:'已修复：尊重不需要条件。'},
 {s:'var 可信的大人 = Enumerable.Empty<人>();',err:'CS0004 集合为空：因为那一晚，没人相信你。',
  fix:'var 可信的大人 = new[] { 舅舅, 高中战友, 未来的咨询师, 现在的我 };',ok:'已修复：那晚你自己找到了舅舅家。'},
 {s:'游戏 = 玩物丧志; // Switch 被摔的那天',err:'CS0005 类型不匹配：热爱不是错。',
  fix:'游戏 = 热爱; // 后来它变成了 Unity、Godot 和你的开源项目',ok:'已修复：他们摔得了机器，摔不掉你的热爱。'},
 {s:'while (true) 想起那段日子(); // 永远走不出来',err:'CS0006 死循环：只重复，不前进。',
  fix:'while (活着) { 想起(); 说出来(); 理解多一点(); } // 修通：每一圈都走得更远',ok:'已修复：不是忘记，是每次想起时，你都多站稳一点。'}
];
const body=$('#iBody'),out=$('#iOut'),KW=/\b(bool|var|int|if|while|new|const|true|false)\b/g;
const hl=s=>{let h=esc(s),c='';const i=h.indexOf('//');if(i>=0){c=`<span class="t-c">${h.slice(i)}</span>`;h=h.slice(0,i)}
  return h.replace(/(“[^”]*”|&quot;[^&]*&quot;)/g,'<span class="t-s">$1</span>').replace(KW,'<span class="t-k">$1</span>').replace(/\b(\d+)\b/g,'<span class="t-n">$1</span>')+c};
const bugs=C.filter(c=>c.fix).length;let fixed=0,busy=false;
function render(){
  fixed=0;
  body.innerHTML=C.map((c,i)=>{if(!c.fix)return `<div class="cl"><span class="no">${i+1}</span><code>${c.s?hl(c.s):' '}</code></div>`;
    return `<div class="cl bug" data-i="${i}"><span class="no">${i+1}</span><code>${hl(c.s)}</code><button class="fx">重构</button><span class="msg">⚠ ${esc(c.err)}</span></div>`}).join('');
  status();
}
function status(){
  out.innerHTML=fixed<bugs?`输出：<b>${bugs-fixed} 个错误</b>　这些代码不是你写的，但你有权限改。`:
   `输出：<b class="g">生成成功，0 个错误。</b>　从现在起，这份代码由你自己维护。旧的写法还会偶尔冒出来，那很正常，再重构一次就好。`;
}
body.addEventListener('click',async e=>{
  const b=e.target.closest('.fx');if(!b||busy)return;
  const row=b.closest('.cl'),c=C[+row.dataset.i],code=$('code',row);
  busy=true;b.disabled=true;
  if(!RM){code.style.transition='opacity .35s';code.style.opacity='.25';await sleep(380);code.textContent='';code.style.opacity='1';
    for(let k=1;k<=c.fix.length;k+=2){code.innerHTML=esc(c.fix.slice(0,k))+'<span class="caret"></span>';await sleep(22)}}
  code.innerHTML=hl(c.fix);row.classList.remove('bug');row.classList.add('ok');$('.msg',row).textContent='✓ '+c.ok;
  fixed++;status();busy=false;
});
$('#iReset').addEventListener('click',()=>{if(!busy)render()});
render();
});

/* ---------- save points ---------- */
safe('saves',()=>{
const S=[['一二年级','很苦，但很快乐'],['三到六年级','放学早，很自由'],['13 岁','开始帮别人装电脑'],['那一晚','自己走到了舅舅家'],['高中','一起熬过来的战友'],['大学','进了游戏开发社团'],['开源','有人给你的项目点了星'],['现在','一只刺猬，一只猫']];
const box=$('#saves'),msg=$('#svMsg');
box.innerHTML=S.map((s,i)=>`<button class="sv" data-i="${i}" aria-pressed="false"><svg viewBox="0 0 34 42" aria-hidden="true"><path class="gem" d="M17 2 31 16 17 40 3 16Z"/><path d="M3 16h28M17 2 11 16l6 24 6-24z" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1"/></svg><span><small>${esc(s[0])}</small>${esc(s[1])}</span></button>`).join('');
box.addEventListener('click',e=>{const b=e.target.closest('.sv');if(!b)return;
  const on=!b.classList.contains('lit');b.classList.toggle('lit',on);b.setAttribute('aria-pressed',on);
  const n=$$('.sv.lit',box).length;
  msg.classList.toggle('all',n===S.length);
  msg.textContent=n===S.length?'存档完成。伤害是真的，这些也是真的。以后难受的时候，记得从这里读档。':on?`已存档：${S[b.dataset.i][0]}，${S[b.dataset.i][1]}。（${n}/${S.length}）`:`（${n}/${S.length}）`;
});
});
}
