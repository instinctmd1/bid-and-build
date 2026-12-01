/* Treasure Hunters — our own idea (storage-unit auction): bid on lockers from hints, some are jackpots, some are traps. Richest wins. */
(function(){
const I=a=>a.map(s=>{const[e,n,v,h1,h2]=s.split('|');return{e,n,v:+v,h:[h1,h2]}});
const ITEMS=I(['🎸|Signed electric guitar|28|a long hard case|stickers from a world tour','💍|Diamond ring|35|a tiny velvet box|something sparkles in the torchlight','🖼️|Old oil painting|30|a big flat frame wrapped in cloth|smells like old paint','🪙|Bag of gold coins|40|something very heavy for its size|it clinks when you shake it','⌚|Vintage Rolex|32|a small watch box|a receipt from 1978','🏍️|Classic motorbike|38|a huge shape under a tarp|a smell of petrol','🎮|Sealed retro console|18|a box with old-school graphics|still in plastic wrap','🃏|Rare trading card binder|22|a thick binder|plastic sleeves everywhere','👟|Unworn designer sneakers|16|a shoebox|tissue paper and a dust bag','📻|1950s radio|10|wood and dials|a crackly cable','🧸|Teddy bear|1|something soft|a missing eye','🪑|Broken chair|0|wooden legs sticking out|a wobble','📚|Old encyclopaedias|2|very heavy boxes of paper|dust everywhere','🧦|Bag of single socks|0|a soft lumpy bag|a faint smell','🐀|A family of rats|-6|scratching sounds inside|chewed cardboard','💩|Mystery smell|-4|a box nobody wants to open|flies around it','🧯|Expired fire extinguisher|1|a red metal cylinder|a heavy thing with a hose','🏆|Real gold trophy|26|something shiny and tall|an engraved plate','🎻|Antique violin|30|a curved wooden case|a label in Italian','🗿|Fake ancient statue|3|a heavy stone shape|a tag that says "souvenir"','🛹|Pro skateboard|8|a long flat board|grip tape','📦|Empty boxes|0|lots of cardboard|it feels light','🧳|Suitcase of cash|45|a locked suitcase|it is surprisingly heavy','💎|Raw gemstone|24|a small stone in cloth|it glows a little in the light','🍷|Rare old wine|20|a wooden crate|bottles clinking','🦷|Dentist chair|-3|a strange big seat|a smell of mint and fear','🤖|Old robot toy|12|tin and springs|a wind-up key','📺|Cracked TV|-2|a big black rectangle|a crack across the front','🎨|Banksy-style street art|36|a big flat piece of wall|spray paint smell','🪆|Russian dolls|4|little wooden figures|they fit inside each other']);
const SIZES=['a tiny locker','a small locker','a medium locker','a big locker','a huge garage'];
function makeLocker(){
  const n=ri(1,3),items=shuffle(ITEMS).slice(0,n);
  const hints=shuffle(items.map(x=>pick(x.h))).slice(0,Math.min(3,n+1));
  if(hints.length<2)hints.push(pick(['the door was rusted shut','the last owner left in a hurry','a neighbour says they heard music inside','the padlock is brand new']));
  return{items,value:items.reduce((a,x)=>a+x.v,0),size:SIZES[Math.min(4,n+ri(0,1))],hints};
}
const newPl=S=>({cash:S.opts.cash,won:[],value:0});
const net=pl=>pl.cash+pl.value;
function lot(S,H){
  const g=S.g;
  if(g.n>=g.max)return end(S,H);
  g.n++;g.seq++;H.loc=makeLocker();g.cur={size:H.loc.size,hints:H.loc.hints};g.sub='auction';
  AU.start(S,H,{name:'Locker '+g.n},{starter:g.starter},{won:(i,p)=>open(S,H,i,p),nobody:()=>open(S,H,-1,0)});
}
function open(S,H,i,price){
  const g=S.g,L=H.loc;
  if(i>=0){const pl=g.pl[i];pl.cash-=price;pl.value+=L.value;pl.won.push({n:g.n,v:L.value,price,items:L.items.map(x=>x.e+' '+x.n)})}
  g.sub='open';g.w={i,price,value:L.value,items:L.items.map(x=>({e:x.e,n:x.n,v:x.v}))};
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;lot(S,H)},REVEAL_MS+1500);
}
function end(S,H){const g=S.g;finish(playing().map(i=>({i,score:net(g.pl[i]),label:`$${net(g.pl[i])} net worth`})).sort((a,b)=>b.score-a.score),
  {note:'Net worth = cash left + value of everything in the lockers you won.',cards:playing().map(i=>({title:S.players[i].name+"'s haul",sub:`Cash $${g.pl[i].cash} + treasure $${g.pl[i].value}`,chips:g.pl[i].won.map(w=>chip(`Locker ${w.n}: paid $${w.price}, worth $${w.v}`,w.v>w.price?'on':'')).join('')||'<small>Won nothing.</small>'}))})}
regGame('treasure',{
  title:'Treasure Hunters',emoji:'🗝️',tag:'Bid on locked storage units from hints. Jackpots and traps inside.',from:'Our own idea',
  how:'Each locker comes with a size and a couple of hints. Bid without seeing inside. Some lockers hide a suitcase of cash or a diamond ring. Others hide rats (worth less than nothing). The richest player at the end wins: cash left plus everything you found.',
  options:[{id:'lockers',label:'Lockers',choices:[[6,'6'],[8,'8'],[10,'10']],def:8},{id:'cash',label:'Starting cash',choices:[[30,'$30'],[50,'$50']],def:30},STYLE_OPT],
  start(S,H){S.g={n:0,max:S.opts.lockers,starter:0,seq:0,pl:S.players.map(()=>newPl(S))};lot(S,H)},
  addPlayer(S,H,k){S.g.pl[k]=newPl(S)},
  handle(S,H,i,a){if(S.g.sub==='auction')AU.handle(S,H,i,a)},
  timeout(S,H){if(S.g.sub==='auction')AU.timeout(S,H)},
  actor(S){return S.g.sub==='auction'?AU.actor(S):-1},
  status(S){return `Locker ${S.g.n} of ${S.g.max}`},
  timerLabel(S){const k=AU.actor(S);return k>=0&&S.players[k]?S.players[k].name+"'s turn":''},
  pline(S,i){const g=S.g,pl=g.pl[i],au=g.au;if(!pl)return{};return{right:'$'+pl.cash,sub:`${pl.won.length} locker${pl.won.length===1?'':'s'}`,hl:g.sub==='auction'&&AU.actor(S)===i,dim:g.sub==='auction'&&au&&au.passed[i],lead:g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){const g=S.g,pl=g.pl[v];if(!pl)return;
    paint($('#side'),'tr|'+v+'|'+pl.won.length+'|'+pl.cash,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div><small>cash · treasure found: $${pl.value}</small>
      <div class="slots">${pl.won.length?pl.won.map(w=>`<div class="slot"><span class="se">${w.v>w.price?'💰':'😬'}</span><div><small>Locker ${w.n} · paid $${w.price} · worth $${w.v}</small><b>${esc(w.items.join(', '))}</b></div></div>`).join(''):'<small>No lockers yet.</small>'}</div>`)},
  render(S,i){
    const g=S.g,st=$('#stage');this.renderSide(S,viewIdx());
    if(g.sub==='auction'){paint(st,'lot'+g.seq,`<div class="item rise"><div class="em">🔒</div><small>Locker ${g.n} · ${esc(g.cur.size)}</small><h2>What's inside?</h2></div>
      <div class="cluebox">${g.cur.hints.map((h,k)=>`<div class="clue" style="animation-delay:${k*.15}s">🔎 ${esc(h)}</div>`).join('')}</div><div id="ctl"></div>`);
      AU.controls(S,i,$('#ctl'),{zeroHint:'If nobody bids, the locker gets opened anyway so you can see what you missed.'});return}
    if(g.sub==='open'){const w=g.w;
      const who=w.i<0?'Nobody bought it…':`<span>${esc(S.players[w.i].name)}</span> paid $${w.price}`;
      const verdict=w.i<0?`It was worth $${w.value}.${w.value>15?' Ouch.':''}`:w.value>w.price?`Worth $${w.value}. Profit $${w.value-w.price}! 🤑`:`Worth $${w.value}. Lost $${w.price-w.value}. 😬`;
      const html=`<div class="sold">${who}</div><div class="item shake"><div class="em">📦</div><h2>Opening the locker…</h2></div>`;
      if(st._key!=='op'+g.seq){st._key='op'+g.seq;st.innerHTML=html;sfx.spin();clearTimeout(st._t);
        st._t=setTimeout(()=>{st.innerHTML=soldHTML(S,who,'',`<div class="cluebox">${w.items.map((x,k)=>`<div class="clue" style="animation-delay:${k*.25}s">${x.e} <b>${esc(x.n)}</b> <span style="float:right">$${x.v}</span></div>`).join('')}</div><p class="turn"><strong>${verdict}</strong></p>`);bindNext(st);(w.value>=25?sfx.big:w.value<=2?sfx.bad:sfx.sold)()},1300)}
    }
  }
});
})();
