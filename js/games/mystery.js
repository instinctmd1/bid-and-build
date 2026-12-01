/* Mystery Draft — inspired by the Marvel Colours Draft (Woo Boys): you only see a clue, the real thing is revealed at the end. */
(function(){
const M=a=>a.map(s=>{const[c,e,n,p]=s.split('|');return{c,e,n,p:+p}});
const THEMES={
 animals:{label:'Animal Squad',emoji:'🐾',clue:'Colour',battle:'a jungle survival battle',items:M(['⬜ White|🐻‍❄️|Polar Bear|90','⬜ White|🐑|Sheep|12','⬜ White|🕊️|Dove|6','⬛ Black|🦍|Gorilla|88','⬛ Black|🐜|Ant|4','⬛ Black|🐈‍⬛|Black Cat|18','🟧 Orange|🐅|Tiger|93','🟧 Orange|🦊|Fox|40','🟧 Orange|🐠|Clownfish|5','🟫 Brown|🐻|Grizzly Bear|85','🟫 Brown|🐿️|Squirrel|10','🟫 Brown|🐎|Horse|50','🩶 Grey|🐘|Elephant|91','🩶 Grey|🐺|Wolf|68','🩶 Grey|🐭|Mouse|3','🟩 Green|🐊|Crocodile|84','🟩 Green|🐸|Frog|7','🟩 Green|🦎|Chameleon|15','🟨 Yellow|🦁|Lion|92','🟨 Yellow|🐤|Chick|2','🟨 Yellow|🐝|Bee Swarm|45','🟦 Blue|🐋|Blue Whale|80','🟦 Blue|🦜|Parrot|14','🩷 Pink|🦩|Flamingo|16','🩷 Pink|🐷|Pig|30','🩷 Pink|🐙|Octopus|42'])},
 cars:{label:'Garage Draft',emoji:'🏎️',clue:'Country',battle:'a street race',items:M(['🇮🇹 Italy|🏎️|Ferrari SF90|96','🇮🇹 Italy|🚗|Fiat Panda|18','🇮🇹 Italy|🛵|Vespa Scooter|8','🇩🇪 Germany|🏎️|Porsche 911 Turbo S|92','🇩🇪 Germany|🚙|VW Beetle|20','🇩🇪 Germany|🚐|VW Camper Van|15','🇯🇵 Japan|🏎️|Nissan GT-R|85','🇯🇵 Japan|🚗|Honda Jazz|22','🇯🇵 Japan|🏁|Toyota Supra|80','🇺🇸 USA|🏎️|Ford Mustang|70','🇺🇸 USA|🚌|School Bus|9','🇺🇸 USA|⚡|Tesla Model S Plaid|88','🇬🇧 UK|🏎️|McLaren 720S|94','🇬🇧 UK|🚗|Mini Cooper|35','🇬🇧 UK|🚕|London Black Cab|19','🇸🇪 Sweden|🚀|Koenigsegg Jesko|99','🇸🇪 Sweden|🚙|Volvo Estate|28','🇮🇳 India|🚙|Mahindra Thar|45','🇮🇳 India|🚗|Maruti Alto|14','🇮🇳 India|🛺|Auto Rickshaw|10','🇫🇷 France|🏎️|Bugatti Chiron|98','🇫🇷 France|🚗|Citroën 2CV|11'])},
 powers:{label:'Superpower Draft',emoji:'⚡',clue:'Symbol',battle:'a superhero showdown',items:M(['⚡ Lightning|⚡|Control lightning|88','⚡ Lightning|🔋|Charge your phone with your finger|9','🕐 Time|⏸️|Stop time|98','🕐 Time|⌚|Always know the exact time|3','👁️ Eyes|🩻|X-ray vision|60','👁️ Eyes|🔦|Glowing eyes like a torch|12','🔥 Fire|☄️|Throw meteors|92','🔥 Fire|🍞|Toast bread with your hands|8','💨 Wind|🌪️|Make tornadoes|82','💨 Wind|🌬️|Blow out every candle in a room|6','🧠 Mind|🧠|Read minds|85','🧠 Mind|🎵|Always know the song playing|10','🌊 Water|🌊|Control the ocean|90','🌊 Water|💧|Never need to drink water|15','🦵 Speed|💨|Super speed|86','🦵 Speed|🐢|Walk at a slightly faster pace|5','🫥 Invisible|🫥|Turn invisible|78','🫥 Invisible|🧦|Make socks invisible|4','🌍 Gravity|🪐|Control gravity|94','🌍 Gravity|🪶|Jump 10 cm higher|7'])},
 snacks:{label:'Snack Night',emoji:'🍿',clue:'First letter',battle:'a snack-night taste test',items:M(['P|🍕|Pizza|90','P|🥨|Pretzel|45','P|🫛|Peas|5','C|🍫|Chocolate|88','C|🥒|Celery|4','C|🍪|Cookies|80','N|🍜|Noodles|75','N|🌰|Nuts (plain)|30','F|🍟|Fries|86','F|🐟|Fish paste|6','D|🍩|Doughnuts|82','D|🥬|Dry lettuce|2','S|🍣|Sushi|78','S|🥫|Sardines|12','I|🍦|Ice cream|92','I|🧊|Ice cubes|3','B|🍔|Burger|89','B|🥦|Boiled broccoli|8','M|🍿|Movie popcorn|70','M|🥭|Mango|60','T|🌮|Tacos|84','T|🍅|A tomato|9'])}
};
const newPl=S=>({cash:S.opts.cash,got:[]});
const eligible=S=>S.players.map((p,k)=>p.online&&!p.spect&&S.g.pl[k]&&S.g.pl[k].got.length<S.g.slots);
function lot(S,H){
  const g=S.g,el=eligible(S),ids=el.map((x,k)=>x?k:-1).filter(k=>k>=0);
  if(!ids.length||!H.deck.length)return reveal(S,H);
  H.cur=H.deck.shift();g.clue=H.cur.c;g.seq++;
  if(ids.length===1)return give(S,H,ids[0],0,'free');
  g.sub='auction';
  AU.start(S,H,{name:g.clue},{starter:g.starter,elig:el},{won:(i,p)=>give(S,H,i,p,'won'),nobody:()=>wheel(ids,'Nobody bid… the wheel gives it away!',t=>give(S,H,t,0,'wheel'))});
}
function give(S,H,i,price,mode){
  const g=S.g;g.pl[i].cash-=price;g.pl[i].got.push({c:g.clue,price});H.hidden[i].push(H.cur);
  g.sub='sold';g.w={i,price,mode,c:g.clue};
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;lot(S,H)},3500);
}
function reveal(S,H){
  const g=S.g,ps=playing();g.sub='reveal';g.shown=[];S.deadline=0;H.next=null;
  const queue=[];const maxN=Math.max(...ps.map(i=>H.hidden[i].length));
  for(let n=0;n<maxN;n++)ps.forEach(i=>{if(H.hidden[i][n])queue.push({i,n})});
  g.totals={};
  const step=()=>{
    if(!queue.length){later(3000,()=>{
      const rank=ps.map(i=>({i,score:g.totals[i]||0,label:'power '+(g.totals[i]||0)})).sort((a,b)=>b.score-a.score);
      finish(rank,{note:`Highest total power wins ${THEMES[g.theme].battle}.`,cards:ps.map(i=>({title:S.players[i].name+"'s squad",sub:'Total power '+(g.totals[i]||0),chips:H.hidden[i].map(x=>chip(`${x.e} ${esc(x.n)} (${x.p})`)).join('')}))});
    });return}
    const q=queue.shift(),x=H.hidden[q.i][q.n];
    g.pl[q.i].got[q.n]={...g.pl[q.i].got[q.n],e:x.e,n:x.n,p:x.p};g.totals[q.i]=(g.totals[q.i]||0)+x.p;g.shown.push({i:q.i,e:x.e,n:x.n,p:x.p,c:x.c});
    publish();later(1800,step);
  };
  publish();later(1200,step);
}
regGame('mystery',{
  title:'Mystery Draft',emoji:'🎨',tag:'Bid on a clue only. Find out what you bought at the very end.',from:'From the Marvel colours draft reel',
  how:'You only see a clue, like a colour or a country flag. Behind it could be a tiger or a chick, a Bugatti or a school bus. Fill your slots. At the end everything is revealed one by one, and the squad with the most total power wins.',
  options:[{id:'theme',label:'Theme',choices:Object.entries(THEMES).map(([k,t])=>[k,t.emoji+' '+t.label]),def:'animals'},{id:'slots',label:'Slots each',choices:[[3,'3'],[4,'4'],[5,'5']],def:4},{id:'cash',label:'Starting cash',choices:[[20,'$20'],[30,'$30']],def:20},STYLE_OPT],
  start(S,H){S.g={theme:S.opts.theme,slots:S.opts.slots,pl:S.players.map(()=>newPl(S)),starter:0,seq:0};H.deck=shuffle(THEMES[S.opts.theme].items);H.hidden=S.players.map(()=>[]);lot(S,H)},
  addPlayer(S,H,k){if(S.g.sub==='reveal')return false;S.g.pl[k]=newPl(S);H.hidden[k]=[]},
  handle(S,H,i,a){if(S.g.sub==='auction')AU.handle(S,H,i,a)},
  timeout(S,H){if(S.g.sub==='auction')AU.timeout(S,H)},
  actor(S){return S.g.sub==='auction'?AU.actor(S):-1},
  status(S){const g=S.g;return g.sub==='reveal'?'The big reveal':`${THEMES[g.theme].emoji} ${THEMES[g.theme].label} · ${g.pl.reduce((a,p)=>a+(p?p.got.length:0),0)} drafted`},
  timerLabel(S){const k=AU.actor(S);return k>=0&&S.players[k]?S.players[k].name+"'s turn":''},
  pline(S,i){const g=S.g,pl=g.pl[i],au=g.au;if(!pl)return{};return{right:g.sub==='reveal'?(g.totals[i]||0):'$'+pl.cash,sub:`${pl.got.length}/${g.slots}`,hl:g.sub==='auction'&&AU.actor(S)===i,dim:g.sub==='auction'&&au&&au.passed[i],lead:g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){const g=S.g,pl=g.pl[v];if(!pl)return;
    paint($('#side'),'my|'+v+'|'+pl.got.map(x=>x.n||'?').join()+'|'+pl.cash,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div><small>${THEMES[g.theme].clue}s drafted</small>
     <div class="slots">${Array.from({length:g.slots},(_,k)=>{const x=pl.got[k];return x?`<div class="slot"><span class="se">${x.e||'❓'}</span><div><small>${esc(x.c)} · paid $${x.price}</small><b>${x.n?esc(x.n)+' · '+x.p:'Hidden until the end'}</b></div></div>`:'<div class="slot empty"><span class="se">➕</span><div>Empty</div></div>'}).join('')}</div>`)},
  render(S,i){
    const g=S.g,st=$('#stage'),T=THEMES[g.theme];this.renderSide(S,viewIdx());
    const card=c=>`<div class="item rise"><div class="em">❓</div><small>${T.clue}</small><h2>${esc(c)}</h2><p class="hint">What's behind it? Could be the best thing in the game… or the worst.</p></div>`;
    if(g.sub==='auction'){paint(st,'lot'+g.seq,card(g.clue)+'<div id="ctl"></div>');AU.controls(S,i,$('#ctl'),{zeroHint:'If nobody bids, the wheel gives it to someone free.'});return}
    if(g.sub==='sold'){const w=g.w,nm=`<span>${esc(S.players[w.i].name)}</span>`;
      if(paint(st,'sold'+g.seq,soldHTML(S,w.mode==='won'?`${nm} took it for $${w.price}`:`${nm} gets it free`,'Stays secret until the end…',card(w.c)),bindNext))sfx.sold();return}
    if(g.sub==='reveal'){const last=g.shown[g.shown.length-1];
      const rows=g.shown.slice(0,-1).reverse().map(x=>`<div class="hint">${esc(S.players[x.i].name)}: ${esc(x.c)} → ${x.e} ${esc(x.n)} (${x.p})</div>`).join('');
      if(paint(st,'rv'+g.shown.length,last?`<p class="turn"><strong>${esc(S.players[last.i].name)}</strong>'s ${esc(last.c)} was…</p><div class="item rise"><div class="em">${last.e}</div><h2>${esc(last.n)}</h2><span class="badge ${last.p>=80?'legendary':last.p>=40?'rare':''}">Power ${last.p}</span></div>${rows}`:`<div class="item"><div class="em">🥁</div><h2>The big reveal</h2></div>`))last&&(last.p>=80?sfx.big():last.p<20?sfx.bad():sfx.sold());
    }
  }
});
})();
