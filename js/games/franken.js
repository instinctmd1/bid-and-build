/* Frankenhero — inspired by "Build the best superhero" (TMW): win a hero, choose which body part of theirs you take. */
(function(){
const PARTS=['head','arms','chest','legs'];
const PART={head:['🧠','Head','smarts'],arms:['💪','Arms','attack'],chest:['🛡️','Chest','toughness'],legs:['🦵','Legs','speed']};
const C=a=>a.map(s=>{const[e,n,t,h,ar,c,l,mods]=s.split('|');return{e,n,t:+t,p:{head:h,arms:ar,chest:c,legs:l},mods:mods||''}});
const HEROES=C(['🦸|Caped Flyer|3|laser-beam eyes|arms that can lift a ship|a bulletproof chest that can fly|super-speed legs',
'🕷️|Spider Kid|2|a buzzing spider sense|web-shooting wrists|a wall-sticking body|super-jump legs',
'🤖|Iron Suit|3|an AI helmet with targeting|palm repulsor blasters|a glowing reactor chest|rocket boots',
'🟢|Rage Giant|3|a rage-mode brain|city-smashing fists|an unbreakable green body|earthquake-stomp legs',
'⚡|Thunder God|3|lightning eyes|a magic hammer arm|godly armoured chest|storm-walking legs',
'🦇|Night Detective|2|a genius planner brain|grappling-hook arms|an armoured bat chest|ninja legs',
'🛡️|Shield Captain|2|a battle-leader brain|an unbreakable shield arm|a super-soldier chest|marathon legs',
'💨|Speedster|2|lightning-fast reflexes|vibrating fists|a friction-proof body|faster-than-light legs',
'🐆|Cheetah|1|hunter eyes|razor claws|a sleek spotted body|100 km/h legs',
'🐙|Octopus|1|a camouflage brain|grabby tentacle arms|a squishy boneless body|jet-squirt legs',
'🦍|Gorilla|1|a clever ape brain|bone-crushing arms|a barrel chest|knuckle-walking legs',
'🦈|Shark|1|a nose that smells blood a mile away|fin arms|sandpaper skin|a torpedo tail',
'🐉|Dragon|3|a fire-breathing head|scaled claws|a dragon-scale chest|huge leathery wings',
'🧙|Wizard|2|an all-knowing mind|spell-casting hands|an enchanted robe|teleporting feet',
'🧛|Vampire|2|mind-control eyes|a hypnotic iron grip|an immortal heart|bat-transform legs',
'🥷|Ninja|1|a stealth mind|throwing-star hands|a shadow body|silent feet',
'🧊|Ice Queen|2|frost vision|ice-blast hands|a frozen-heart armour|ice-skate legs',
'🔥|Fire Phoenix|3|a flame crown|fireball hands|a heart that comes back to life|blazing talons',
'🪨|Stone Golem|2|an ancient rock brain|boulder fists|a mountain body|unshakeable legs',
'🦖|T-Rex|2|a roaring dino head|tiny useless arms|a huge armoured body|stomping legs|arms:-12',
'🐜|Ant-Size Hero|1|a shrink-tech brain|ant-strength arms|a tiny armoured body|shrink-and-grow legs',
'👽|Alien|2|a telepathic brain|ray-gun hands|a shape-shifting body|hover legs',
'🧟|Zombie|1|no brain at all|bitey arms|a body that will not die|slow shuffling legs|head:-8,legs:-6',
'🦄|Unicorn|2|a rainbow horn|sparkly hooves|a majestic glowing body|galloping legs',
'🐐|Mountain Goat|1|a stubborn headbutt head|hoof hands|a fluffy body|cliff-climbing legs',
'🐻|Grizzly Bear|1|a honey-finding nose|swiping bear paws|a thick fur coat|charging legs']);
function partVal(h,part){const m=(h.mods.match(new RegExp(part+':(-?\\d+)'))||[])[1];return Math.max(1,Math.round(10*h.t*rnd(.8,1.2)+(m?+m:0)))}
const newPl=S=>({cash:S.opts.cash,slots:{}});
const open=pl=>PARTS.filter(p=>!pl.slots[p]);
const eligible=S=>S.players.map((p,k)=>p.online&&!p.spect&&S.g.pl[k]&&open(S.g.pl[k]).length>0);
function lot(S,H){
  const g=S.g,el=eligible(S),ids=el.map((x,k)=>x?k:-1).filter(k=>k>=0);
  if(!ids.length)return battle(S,H);
  if(!H.deck.length)H.deck=shuffle(HEROES);
  const h=H.deck.shift();g.hero={...h,v:Object.fromEntries(PARTS.map(p=>[p,partVal(h,p)]))};g.seq++;
  if(ids.length===1)return place0(S,H,ids[0],0,'free');
  g.sub='auction';
  AU.start(S,H,{name:h.n},{starter:g.starter,elig:el},{
    won:(i,p)=>place0(S,H,i,p,'won'),
    nobody:()=>wheel(ids,'Nobody bid… the wheel hands the hero out free!',t=>place0(S,H,t,0,'wheel'))});
}
function place0(S,H,i,price,mode){const g=S.g;g.pl[i].cash-=price;g.sub='place';g.placer=i;g.w={i,price,mode};setTimer(TURN_MS)}
function place(S,H,i,part){
  const g=S.g,pl=g.pl[i];if(!open(pl).includes(part))part=open(pl)[0];
  pl.slots[part]={e:g.hero.e,n:g.hero.n,txt:g.hero.p[part],v:g.hero.v[part],fresh:true};
  g.sub='sold';g.w.part=part;
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;g.pl.forEach(p=>p&&Object.values(p.slots).forEach(x=>x.fresh=false));lot(S,H)},4500);
}
function power(pl){
  const parts=Object.values(pl.slots);let s=parts.reduce((a,x)=>a+x.v,0);
  const c={};parts.forEach(x=>c[x.n]=(c[x.n]||0)+1);Object.values(c).forEach(n=>{if(n>1)s+=10*(n-1)});
  return s;
}
function battle(S,H){
  const g=S.g,ps=playing();
  const fin=ps.map(i=>({i,p:Math.round(power(g.pl[i])*rnd(.85,1.15))})).sort((a,b)=>a.p-b.p);
  g.sub='battle';g.elim=[];S.deadline=0;H.next=null;
  const lines=(a,b)=>{const A=g.pl[a].slots,B=g.pl[b].slots,pa=pick(Object.keys(B)),pb=pick(Object.keys(A));
    return `${S.players[b].name}'s ${B[pa]?B[pa].txt:'bare hands'} beat ${S.players[a].name}'s ${A[pb]?A[pb].txt:'nothing'}.`};
  const step=()=>{
    if(fin.length<=1){const champ=fin[0];if(champ)g.elim.push({i:champ.i,p:champ.p,line:'Last hero standing! 👑'});publish();
      later(3500,()=>{const order=[...g.elim].reverse();
        finish(order.map((x,n)=>({i:x.i,score:1000-n,label:'power '+x.p})),{note:'Final battle: power from your four parts (plus 10 for each extra part from the same hero), with a bit of luck.',
          cards:order.map(x=>({title:S.players[x.i].name+"'s hero",sub:'Power '+x.p,chips:PARTS.map(p=>{const s=g.pl[x.i].slots[p];return s?chip(PART[p][0]+' '+s.e+' '+esc(s.txt)):''}).join(''),pre:prompt(S,x.i)}))})});return}
    const out=fin.shift(),by=pick(fin);g.elim.push({i:out.i,p:out.p,line:lines(out.i,by.i)});publish();later(2600,step);
  };
  publish();later(1500,step);
}
function prompt(S,i){const sl=S.g.pl[i].slots;
  return `Create one dramatic, ultra-detailed comic-book style image of a brand-new superhero made by ${S.players[i].name}, a mash-up of four characters:\n`+PARTS.map(p=>sl[p]?`- ${PART[p][1]}: ${sl[p].txt} (from the ${sl[p].n})`:'').filter(Boolean).join('\n')+`\nGive the hero a cool name on a banner. Heroic pose on a rooftop at night, lightning in the sky, 4K.`}
regGame('franken',{
  title:'Frankenhero',emoji:'🦸',tag:'Win a hero, steal one body part. Build a monster.',from:'From the build-a-superhero reel',
  how:'Heroes and creatures go up for auction. Whoever wins picks which part to keep: head, arms, chest or legs. Fill all four slots. Two parts from the same hero give a combo bonus. Then everyone fights a battle royale.',
  options:[{id:'cash',label:'Starting cash',choices:[[20,'$20'],[30,'$30']],def:20},STYLE_OPT],
  start(S,H){S.g={pl:S.players.map(()=>newPl(S)),starter:0,seq:0};H.deck=shuffle(HEROES);lot(S,H)},
  addPlayer(S,H,k){if(S.g.sub==='battle')return false;S.g.pl[k]=newPl(S)},
  handle(S,H,i,a){const g=S.g;if(g.sub==='auction')AU.handle(S,H,i,a);else if(g.sub==='place'&&a.t==='place'&&i===g.placer)place(S,H,i,a.part)},
  timeout(S,H){const g=S.g;if(g.sub==='auction')AU.timeout(S,H);else if(g.sub==='place')place(S,H,g.placer,null)},
  actor(S){const g=S.g;return g.sub==='auction'?AU.actor(S):g.sub==='place'?g.placer:-1},
  status(S){const g=S.g;return g.sub==='battle'?'Battle royale':`${g.pl.reduce((a,p)=>a+(p?Object.keys(p.slots).length:0),0)} parts taken`},
  timerLabel(S){const k=this.actor(S);return k>=0&&S.players[k]?S.players[k].name+(S.g.sub==='place'?' is choosing a part':"'s turn"):''},
  pline(S,i){const g=S.g,pl=g.pl[i],au=g.au;if(!pl)return{};return{right:g.sub==='battle'?'':'$'+pl.cash,sub:`${Object.keys(pl.slots).length}/4 parts`,hl:this.actor(S)===i,dim:g.sub==='auction'&&au&&au.passed[i],lead:g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){const g=S.g,pl=g.pl[v];if(!pl)return;
    paint($('#side'),'fh|'+v+'|'+Object.keys(pl.slots).join()+'|'+pl.cash,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div><small>Their hero · power ${power(pl)}</small>
     <div class="slots">${PARTS.map(p=>{const s=pl.slots[p];return s?`<div class="slot"><span class="se">${s.e}</span><div><small>${PART[p][0]} ${PART[p][1]} · from ${esc(s.n)} · +${s.v}</small><b>${esc(s.txt)}</b></div></div>`:`<div class="slot empty"><span class="se">${PART[p][0]}</span><div>${PART[p][1]}: empty</div></div>`}).join('')}</div>`)},
  render(S,i){
    const g=S.g,st=$('#stage');this.renderSide(S,viewIdx());
    const h=g.hero;
    const card=()=>`<div class="item rise"><div class="em">${h.e}</div><h2>${esc(h.n)}</h2><span class="badge ${h.t===3?'legendary':h.t===2?'rare':''}">${h.t===3?'Legendary':h.t===2?'Rare':'Common'}</span></div>
      <div class="slots" style="width:100%;max-width:520px;grid-template-columns:1fr 1fr">${PARTS.map(p=>`<div class="slot"><span class="se">${PART[p][0]}</span><div><small>${PART[p][1]} · +${h.v[p]} ${PART[p][2]}</small><b>${esc(h.p[p])}</b></div></div>`).join('')}</div>`;
    if(g.sub==='auction'){paint(st,'lot'+g.seq,card()+'<div id="ctl"></div>');AU.controls(S,i,$('#ctl'),{zeroHint:'If nobody bids, the wheel gives this hero to someone free.'});return}
    if(g.sub==='place'){const w=g.w,pl=g.pl[w.i],mine=i===w.i;
      const who=w.mode==='free'?`<span>${esc(S.players[w.i].name)}</span> gets it free`:w.mode==='wheel'?`<span>${esc(S.players[w.i].name)}</span> gets it free`:`<span>${esc(S.players[w.i].name)}</span> won it for $${w.price}`;
      paint(st,'pl'+g.seq+'|'+mine,`<div class="sold">${who}</div>${card()}<p class="turn">${mine?'<strong>Pick the part you want</strong>':'Waiting for '+esc(S.players[w.i].name)+' to pick a part…'}</p>
        <div class="btns">${mine?open(pl).map(p=>`<button class="primary" data-p="${p}">${PART[p][0]} Take the ${PART[p][1].toLowerCase()}</button>`).join(''):''}</div>`,
        el=>el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{sfx.sold();act({t:'place',part:b.dataset.p})}));return}
    if(g.sub==='sold'){const w=g.w,s=g.pl[w.i].slots[w.part];
      paint(st,'sold'+g.seq,soldHTML(S,`<span>${esc(S.players[w.i].name)}</span> took the ${PART[w.part][1].toLowerCase()}`,'',`<div class="item rise"><div class="em">${s.e}</div><h2>${esc(s.txt)}</h2><small>+${s.v} ${PART[w.part][2]}</small></div>`),bindNext);return}
    if(g.sub==='battle'){
      const rows=g.elim.map((x,n)=>`<div class="clue"><b>${n===g.elim.length-1&&x.line.includes('👑')?'👑 ':'❌ '}${esc(S.players[x.i].name)}</b> <small>(power ${x.p})</small><br><small>${esc(x.line)}</small></div>`).reverse().join('');
      if(paint(st,'bt'+g.elim.length,`<div class="item"><div class="em">🌆</div><h2>Battle royale</h2><p class="hint">Weakest heroes fall first…</p></div><div class="cluebox">${rows}</div>`))g.elim.length?sfx.bad():null;
    }
  }
});
})();
