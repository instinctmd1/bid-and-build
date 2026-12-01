/* Loadout Battle — inspired by the Fortnite loadout draft (lionsdenboys) and the robot auction (TMW).
   Auction rarity gear into your slots, dodge cursed traits, then an automatic battle tournament. */
(function(){
const RAR=[['Common','#9ca3af',1],['Uncommon','#4ade80',1.25],['Rare','#60a5fa',1.5],['Epic','#c084fc',1.8],['Legendary','#fbbf24',2.2]];
const RW=[34,28,20,12,6];
const P=a=>a.map(s=>{const[e,n,k,st]=s.split('|');return{e,n,k,st:st.split(',').map(Number)}});
const THEMES={
 robot:{label:'Battle Robots',emoji:'🤖',fist:'clanky robot fists',
  gear:P(['🔥|Flamethrower Arms|w|9,0,0,0','🔫|Rotating Miniguns|w|11,0,0,-1','⚡|Tesla Coil|w|8,0,0,1','🪚|Buzzsaw Hand|w|10,0,0,0','🚀|Rocket Pods|w|12,0,0,-2','🔨|Hydraulic Hammer|w|13,0,0,-3','🧲|Mega Magnet|w|6,3,0,0','🛡️|Force Field|d|0,8,0,0','🧱|Bulletproof Armor|d|0,6,15,0','🪨|Titanium Plating|d|0,5,25,-2','🦿|Rocket Boots|m|1,0,0,5','🛞|Tank Treads|m|0,3,0,2','🛸|Hover Jets|m|0,0,0,6','🔋|Backup Battery|h|0,0,30,0','🧰|Repair Drone|h|0,2,20,0']),
  curses:P(['🩷|Bright Pink Paint Job|c|0,-1,0,0','🐭|Every Step Squeaks|c|0,0,0,-2','🔌|Loose Wire|c|-2,0,0,0','🦆|Rubber Duck Head|c|0,-2,0,0','🎵|Plays Music Nonstop|c|0,-1,0,-1','🧻|Paper Armor|c|0,-3,0,0','🐌|Snail Mode|c|0,0,0,-4'])},
 glad:{label:'Gladiator Arena',emoji:'⚔️',fist:'bare fists',
  gear:P(['🗡️|Gladius Sword|w|10,0,0,0','🔱|Trident|w|11,0,0,-1','🪓|Battle Axe|w|13,0,0,-2','🏹|Longbow|w|9,0,0,1','🔨|War Hammer|w|14,0,0,-3','🔪|Twin Daggers|w|8,0,0,3','⛓️|Flail|w|11,0,0,0','🛡️|Tower Shield|d|0,9,0,-2','🪖|Bronze Helmet|d|0,4,10,0','🥋|Chainmail|d|0,6,10,0','🐎|War Horse|m|2,0,0,6','👟|Sandals of Speed|m|0,0,0,4','🍖|Victory Feast|h|0,0,30,0','🍷|Healing Potion|h|0,0,25,0','🦁|Pet Lion|w|9,0,10,1']),
  curses:P(['🍌|Banana Peel Sandals|c|0,0,0,-3','🧦|Wet Socks|c|0,-1,0,-1','🪳|Cockroach In Helmet|c|0,-2,0,0','🥄|Sword Is A Spoon|c|-3,0,0,0','😴|Has Not Slept|c|-1,0,0,-2','🎺|Trumpet Fanfare Every Step|c|0,-1,0,-1'])},
 wizard:{label:'Wizard Duel',emoji:'🧙',fist:'a wooden stick',
  gear:P(['🔥|Fireball Staff|w|11,0,0,0','❄️|Ice Wand|w|9,2,0,0','⚡|Lightning Rod|w|12,0,0,-1','🌪️|Tornado Spell|w|10,0,0,2','☠️|Curse Book|w|13,0,0,-2','🐉|Summon Dragon|w|15,0,0,-3','🌙|Moon Beam|w|9,0,0,1','🔮|Crystal Barrier|d|0,8,0,0','🧥|Enchanted Robe|d|0,5,10,0','🪞|Mirror Shield|d|0,7,0,0','🧹|Flying Broom|m|0,0,0,6','🦉|Owl Familiar|m|3,0,0,2','🧪|Health Potion|h|0,0,30,0','🍄|Magic Mushroom|h|0,0,20,1']),
  curses:P(['🐸|Turns Into A Frog Sometimes|c|-2,-1,0,0','🤧|Allergic To Magic|c|-2,0,0,0','🎩|Hat Too Big|c|0,0,0,-2','📖|Spellbook Upside Down|c|-3,0,0,0','🐈|Cat Sits On Every Spell|c|0,0,0,-2'])},
 mech:{label:'Space Mechs',emoji:'🚀',fist:'a robotic punch',
  gear:P(['🔫|Plasma Rifle|w|11,0,0,0','💥|Photon Cannon|w|14,0,0,-3','🗡️|Laser Sword|w|10,0,0,1','🛰️|Orbital Strike|w|13,0,0,-2','🌀|Gravity Bomb|w|12,0,0,-1','🎯|Homing Missiles|w|10,0,0,0','🛡️|Energy Shield|d|0,8,0,0','🧊|Ice Plating|d|0,5,20,-1','🌌|Cloaking Device|m|0,3,0,4','🚀|Warp Thrusters|m|0,0,0,7','⚙️|Nano Repair Bots|h|0,1,25,0','☢️|Fusion Core|h|2,0,30,0']),
  curses:P(['👽|Alien Stowaway|c|0,0,0,-2','🧃|Juice Spilled On Controls|c|-2,0,0,0','📡|Only Gets Radio Ads|c|0,-1,0,-1','🪟|Cracked Cockpit|c|0,-2,0,0','🐹|Hamster Powers The Engine|c|0,0,0,-3'])}
};
const rollR=()=>{let r=Math.random()*100;for(let k=0;k<RW.length;k++){if((r-=RW[k])<0)return k}return 0};
function mkGear(base,ri){const m=RAR[ri][2];return{e:base.e,n:base.n,k:base.k,ri,st:base.st.map(v=>Math.round(v*m))}}
const kindLbl={w:'Weapon',d:'Armor',m:'Movement',h:'Healing',c:'Curse'};
const stTxt=st=>['ATK','DEF','HP','SPD'].map((l,k)=>st[k]?`${l} ${st[k]>0?'+':''}${st[k]}`:'').filter(Boolean).join(' · ');
const rarDot=ri=>`<span class="rar" style="background:${RAR[ri][1]}"></span>`;
function stats(pl){const s=[6,1,100,4];pl.items.concat(pl.curses).forEach(x=>x.st.forEach((v,k)=>s[k]+=v));return{atk:Math.max(1,s[0]),def:Math.max(0,s[1]),hp:Math.max(30,s[2]),spd:Math.max(0,s[3])}}
const eligible=S=>S.players.map((p,k)=>p.online&&!p.spect&&S.g.pl[k]&&S.g.pl[k].items.length<S.g.slots);
function lot(S,H){
  const g=S.g,el=eligible(S),open=el.map((x,k)=>x?k:-1).filter(k=>k>=0);
  if(!open.length||g.lots>=g.maxLots)return battle(S,H);
  g.lots++;g.seq++;
  if(open.length===1){ // last player picks up the rest for free (like the reel)
    const it=mkGear(pick(THEMES[g.theme].gear),rollR());g.item=it;
    return give(S,H,open[0],it,0,'free');
  }
  if(Math.random()<.16&&g.curseCount<S.players.length*2){g.curseCount++;g.item={...pick(THEMES[g.theme].curses),ri:0,junk:true}}
  else g.item=mkGear(pick(THEMES[g.theme].gear),rollR());
  g.sub='auction';
  AU.start(S,H,{name:g.item.n,junk:!!g.item.junk},{starter:g.starter,elig:g.item.junk?null:el},{
    won:(i,p)=>give(S,H,i,g.item,p,'won'),
    nobody:()=>{if(g.item.junk)wheel(playing(),'Nobody wants the curse… the wheel decides!',t=>give(S,H,t,g.item,0,'forced'));
      else wheel(open,'Nobody bid… the wheel gives it away free!',t=>give(S,H,t,g.item,0,'wheel'))},
    take:i=>{g.pl[i].cash+=BOUNTY;give(S,H,i,g.item,0,'took')}});
}
function give(S,H,i,it,price,mode){
  const g=S.g,pl=g.pl[i];pl.cash-=price;
  if(it.junk)pl.curses.push({...it,fresh:true});else pl.items.push({...it,fresh:true});
  g.sub='sold';g.w={i,price,mode,it};
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;g.pl.forEach(p=>p&&p.items.concat(p.curses).forEach(x=>x.fresh=false));lot(S,H)},mode==='free'?2500:4500);
}
function weapon(S,i){const w=S.g.pl[i].items.filter(x=>x.k==='w');return w.length?pick(w).n:THEMES[S.g.theme].fist}
function duel(S,a,b){
  const A=stats(S.g.pl[a]),B=stats(S.g.pl[b]),st=[A,B],id=[a,b],hp=[A.hp,B.hp],log=[];
  let t=(A.spd+rnd(0,5))>=(B.spd+rnd(0,5))?0:1;
  const nm=k=>S.players[id[k]].name;
  for(let r=0;r<40&&hp[0]>0&&hp[1]>0;r++){
    const at=st[t],df=st[1-t];
    const dodge=Math.min(.3,Math.max(0,(df.spd-at.spd)*.03));
    if(Math.random()<dodge)log.push(`💨 ${nm(1-t)} dodges ${nm(t)}'s ${weapon(S,id[t])}!`);
    else{const crit=Math.random()<.12;const d=Math.max(2,Math.round(at.atk*rnd(.75,1.25)*(crit?2:1)-df.def*.5));hp[1-t]=Math.max(0,hp[1-t]-d);
      log.push(`${crit?'💥 CRIT! ':''}${nm(t)} hits with ${weapon(S,id[t])} for ${d}${hp[1-t]<=0?' — KO!':''}`)}
    t=1-t;
  }
  const win=hp[0]===hp[1]?(Math.random()<.5?0:1):hp[0]>hp[1]?0:1;
  return{a,b,hpA:hp[0],hpB:hp[1],maxA:A.hp,maxB:B.hp,w:id[win],log:log.length>7?[...log.slice(0,3),'…',...log.slice(-3)]:log};
}
function battle(S,H){
  const g=S.g,ps=playing(),all=[];
  for(let x=0;x<ps.length;x++)for(let y=x+1;y<ps.length;y++)all.push(duel(S,ps[x],ps[y]));
  H.duels=shuffle(all);g.duels=[];g.sub='battle';g.wins={};g.hpLeft={};S.deadline=0;H.next=null;
  const step=()=>{
    if(!H.duels.length){later(3500,()=>{
      const rank=ps.map(i=>({i,score:(g.wins[i]||0)*1000+(g.hpLeft[i]||0),label:`${g.wins[i]||0} win${g.wins[i]===1?'':'s'}`})).sort((a,b)=>b.score-a.score);
      finish(rank,{note:'Ranked by duels won, then health left over.',cards:ps.map(i=>({title:S.players[i].name+"'s loadout",sub:(()=>{const s=stats(g.pl[i]);return `ATK ${s.atk} · DEF ${s.def} · HP ${s.hp} · SPD ${s.spd}`})(),chips:g.pl[i].items.map(x=>chip(rarDot(x.ri)+x.e+' '+esc(x.n))).join('')+g.pl[i].curses.map(x=>chip(x.e+' '+esc(x.n),'t-junk')).join('')}))});
    });return}
    const d=H.duels.shift();g.duels.push(d);g.wins[d.w]=(g.wins[d.w]||0)+1;
    g.hpLeft[d.a]=(g.hpLeft[d.a]||0)+d.hpA;g.hpLeft[d.b]=(g.hpLeft[d.b]||0)+d.hpB;
    publish();later(ps.length>4?2200:3400,step);
  };
  later(600,step);
}
const newPl=S=>({cash:S.opts.cash,items:[],curses:[]});
regGame('loadout',{
  title:'Loadout Battle',emoji:'⚔️',tag:'Draft rarity gear into your slots, then everyone fights.',from:'From the Fortnite loadout + robot reels',
  how:'Gear comes up one piece at a time in rarity colours (grey → gold). Fill your slots before the money runs out. Cursed traits pay you $3 to take them but make you weaker. When everyone is full, every player fights every other player automatically. Most duels won takes it.',
  options:[{id:'theme',label:'Arena',choices:Object.entries(THEMES).map(([k,t])=>[k,t.emoji+' '+t.label]),def:'robot'},
    {id:'slots',label:'Slots each',choices:[[3,'3'],[5,'5']],def:5},{id:'cash',label:'Starting cash',choices:[[20,'$20'],[30,'$30']],def:20},STYLE_OPT],
  start(S,H){
    S.g={theme:S.opts.theme,slots:S.opts.slots,pl:S.players.map(()=>newPl(S)),starter:0,seq:0,lots:0,curseCount:0,maxLots:S.players.length*S.opts.slots*2+4};
    lot(S,H);
  },
  addPlayer(S,H,k){S.g.pl[k]=newPl(S);if(S.g.sub==='battle')return false},
  handle(S,H,i,a){if(S.g.sub==='auction')AU.handle(S,H,i,a)},
  timeout(S,H){if(S.g.sub==='auction')AU.timeout(S,H)},
  actor(S){return S.g.sub==='auction'?AU.actor(S):-1},
  status(S){const g=S.g;return g.sub==='battle'?`The battle · ${g.duels.length} duel${g.duels.length===1?'':'s'} fought`:`${THEMES[g.theme].emoji} ${THEMES[g.theme].label} · lot ${g.lots}`},
  timerLabel(S){const k=AU.actor(S);return k>=0&&S.players[k]?S.players[k].name+"'s turn":''},
  pline(S,i){const g=S.g,pl=g.pl[i],au=g.au;if(!pl)return{};const full=pl.items.length>=g.slots;
    return{right:g.sub==='battle'?`${g.wins[i]||0}W`:'$'+pl.cash,sub:`${pl.items.length}/${g.slots} slots${pl.curses.length?' · '+pl.curses.length+' curse'+(pl.curses.length>1?'s':''):''}${full&&g.sub!=='battle'?' · full':''}`,
      hl:g.sub==='auction'&&AU.actor(S)===i,dim:g.sub==='auction'&&au&&au.passed[i],lead:g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){
    const g=S.g,pl=g.pl[v];if(!pl)return;const s=stats(pl);
    const slots=Array.from({length:g.slots},(_,k)=>{const x=pl.items[k];return x?`<div class="slot"><span class="se">${x.e}</span><div>${rarDot(x.ri)}<b style="display:inline">${esc(x.n)}</b><small style="display:block">${RAR[x.ri][0]} ${kindLbl[x.k]} · ${stTxt(x.st)}</small></div></div>`:`<div class="slot empty"><span class="se">➕</span><div>Empty slot</div></div>`}).join('');
    paint($('#side'),'lo|'+v+'|'+pl.items.length+'|'+pl.curses.length+'|'+pl.cash,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div>
      <small>ATK ${s.atk} · DEF ${s.def} · HP ${s.hp} · SPD ${s.spd}</small><div class="slots">${slots}</div>
      ${pl.curses.length?`<small>Curses</small><div class="chips">${pl.curses.map(x=>chip(x.e+' '+esc(x.n)+' ('+stTxt(x.st)+')','t-junk')).join('')}</div>`:''}`);
  },
  render(S,i){
    const g=S.g,st=$('#stage');this.renderSide(S,viewIdx());
    const card=it=>it.junk?`<div class="item rise"><div class="em">${it.e}</div><h2>${esc(it.n)}</h2><span class="badge junk">Curse</span><p class="hint">${stTxt(it.st)}. Take it for +$${BOUNTY}, or pass. Doesn't use a slot.</p></div>`
      :`<div class="item rise"><div class="em" style="filter:drop-shadow(0 0 26px ${RAR[it.ri][1]})">${it.e}</div><h2>${esc(it.n)}</h2><span class="badge" style="border-color:${RAR[it.ri][1]};color:${RAR[it.ri][1]}">${RAR[it.ri][0]} ${kindLbl[it.k]}</span><p class="hint">${stTxt(it.st)}</p></div>`;
    if(g.sub==='auction'){paint(st,'lot'+g.seq,card(g.item)+'<div id="ctl"></div>');AU.controls(S,i,$('#ctl'));return}
    if(g.sub==='sold'){const w=g.w,nm=`<span>${esc(S.players[w.i].name)}</span>`;
      const who=w.mode==='free'?`${nm} picks it up for $0`:w.mode==='wheel'?`${nm} gets it free`:w.mode==='forced'?`${nm} is cursed 😬`:w.mode==='took'?`${nm} took the curse for +$${BOUNTY}`:`${nm} won it for $${w.price}`;
      if(paint(st,'sold'+g.seq,soldHTML(S,who,w.mode==='free'?'Everyone else is full, so the last player gets the rest of the gear free.':'',card(w.it)),bindNext))(w.it.junk?sfx.bad:w.it.ri>=3?sfx.big:sfx.sold)();return}
    if(g.sub==='battle'){
      const d=g.duels[g.duels.length-1],nm=k=>esc(S.players[k].name);
      const big=d?`<div class="duel"><div><b>${nm(d.a)}</b><div class="hp"><i style="width:${Math.round(d.hpA/d.maxA*100)}%"></i></div><small>${d.hpA} HP left</small></div><span class="vs">VS</span><div style="text-align:right"><b>${nm(d.b)}</b><div class="hp"><i style="width:${Math.round(d.hpB/d.maxB*100)}%"></i></div><small>${d.hpB} HP left</small></div></div>
        <p class="turn">🏆 <strong>${nm(d.w)}</strong> wins this duel</p><div class="log">${d.log.map(esc).join('<br>')}</div>`:'<p class="turn">Fighters entering the arena…</p>';
      const prev=g.duels.slice(0,-1).reverse().map(x=>`<div class="hint">${nm(x.a)} vs ${nm(x.b)} → <b>${nm(x.w)}</b></div>`).join('');
      if(paint(st,'bt'+g.duels.length,`<div class="item"><div class="em">${THEMES[g.theme].emoji}</div><h2>The battle</h2></div>${big}${prev}`))sfx.bid();
    }
  }
});
})();
