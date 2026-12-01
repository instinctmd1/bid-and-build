/* Perfect Build — inspired by "Build the perfect dress watch" auction (Gavin & Easton).
   Each lot: the winner gets the shown feature, everyone else gets a hidden alternative. Vote at the end. */
(function(){
const L=a=>a.map(s=>{const[e,cat,A,B]=s.split('|');return{e,cat,A,B}});
const THEMES={
 watch:{label:'Dress Watch',emoji:'⌚',thing:'luxury dress watch',shot:'Studio macro product shot on dark velvet, soft rim light.',lots:L(['⚙️|Movement|a hand-wound tourbillon|a basic quartz movement','🧵|Strap|a black alligator leather strap|a rubber sports strap','🔷|Case shape|a cushion-shaped case|a plain round case','🌙|Complication|a moon-phase window|a simple date window','🎨|Dial|a midnight-blue sunburst dial|a plain white dial','💎|Hour markers|diamond hour markers|printed number markers','🥇|Case metal|a rose-gold case|a brushed steel case','🔍|Case back|a sapphire display case back|a solid engraved case back','🕰️|Hands|blued steel hands|black stick hands','📏|Size|a slim 38 mm case|a chunky 44 mm case'])},
 sneaker:{label:'Sneaker',emoji:'👟',thing:'limited-edition sneaker',shot:'Floating product shot, clean studio background, dramatic shadow.',lots:L(['🧱|Sole|a translucent icy sole|a plain white foam sole','🎨|Colourway|a black and gold colourway|a beige and grey colourway','🧶|Upper|a premium suede upper|a canvas upper','✨|Detail|reflective 3M panels|a small printed logo','👠|Height|a high-top cut|a low-top cut','🎀|Laces|rope laces with metal tips|flat cotton laces','🔥|Collab|a luxury fashion-house collab tag|a supermarket own-brand tag','💡|Gimmick|self-lacing motors|velcro straps','🌈|Heel|a glowing heel bubble|a flat rubber heel','📦|Box|a glass display box|a crushed cardboard box'])},
 car:{label:'Supercar',emoji:'🏎️',thing:'supercar',shot:'Photographed on a coastal road at sunset, low angle, motion blur on the wheels.',lots:L(['⚙️|Engine|a screaming V12|a sensible 3-cylinder','🎨|Paint|a liquid-chrome paint job|a dusty beige paint job','🚪|Doors|butterfly doors|normal hinged doors','🛞|Wheels|forged carbon wheels|steel wheels with hubcaps','🪑|Interior|a red quilted leather interior|grey cloth seats','🏁|Spoiler|a giant active rear wing|no spoiler at all','🔊|Exhaust|quad titanium exhaust pipes|one small rusty exhaust','💡|Lights|laser headlights|round bulb headlights','🌌|Roof|a starlight roof lining|a plain fabric roof','🏎️|Body|a carbon-fibre widebody kit|a stock body with a dent'])},
 setup:{label:'Gaming Setup',emoji:'🎮',thing:'gaming room setup',shot:'Wide shot of the whole room at night, RGB glow, cinematic.',lots:L(['🖥️|Screen|a curved 49-inch OLED monitor|a 19-inch office monitor','🪑|Chair|a racing-style gaming chair|a wooden kitchen chair','⌨️|Keyboard|a custom mechanical keyboard|a free keyboard from a bank','🖱️|Mouse|a featherweight pro mouse|a mouse with a ball inside','🎧|Audio|studio headphones and a boom mic|cheap earbuds','💡|Lighting|full RGB wall panels|one desk lamp','🧊|Drink station|a mini fridge with energy drinks|a jug of tap water','🪟|View|a window over a city skyline|a view of a brick wall','🖼️|Wall|framed signed game posters|a calendar from 2019','🧸|Mascot|a life-size game character statue|a small rubber duck'])},
 pizza:{label:'Pizza',emoji:'🍕',thing:'pizza',shot:'Top-down food photo on a wooden board, steam rising.',lots:L(['🫓|Crust|a stuffed cheese crust|a thin cracker crust','🍅|Sauce|San Marzano tomato sauce|ketchup','🧀|Cheese|fresh buffalo mozzarella|processed cheese slices','🥩|Meat|spicy pepperoni cups|canned tuna','🌶️|Heat|chilli honey drizzle|a pinch of black pepper','🍄|Veg|wild mushrooms|tinned sweetcorn','🌿|Herbs|fresh basil leaves|dried oregano dust','🍍|Wild card|caramelised pineapple|gummy bears','🔥|Oven|a 900° wood-fired oven|a microwave','📏|Size|a giant 20-inch pie|a tiny personal pizza'])},
 burger:{label:'Burger',emoji:'🍔',thing:'burger',shot:'Close-up food photo, juicy, dramatic side light, dark background.',lots:L(['🥩|Patty|a double smashed wagyu patty|a frozen grey patty','🍞|Bun|a glossy brioche bun|a dry hotdog bun','🧀|Cheese|melted aged cheddar|one cold cheese slice','🥓|Extra|crispy maple bacon|a single pickle','🧅|Onions|caramelised onions|raw onion rings','🥫|Sauce|secret smoky burger sauce|mayonnaise sachet','🍟|Side|truffle parmesan fries|three cold fries','🥤|Drink|a thick milkshake|a warm glass of water','🔥|Cook|flame-grilled|boiled','🌶️|Kick|jalapeños and hot honey|no spice'])},
 room:{label:'Dream Bedroom',emoji:'🛏️',thing:'dream bedroom',shot:'Wide interior design photo, warm evening light.',lots:L(['🛏️|Bed|a floating king bed with LED underglow|a squeaky camp bed','🪟|Window|floor-to-ceiling windows over the ocean|a tiny window facing a wall','🎬|Screen|a projector cinema wall|a small old TV','👟|Wardrobe|a lit-up sneaker wall|a single plastic drawer','🛝|Exit|a slide down to the kitchen|normal stairs','🎮|Corner|a full gaming corner|a beanbag with a hole','🌿|Plants|an indoor jungle wall|one fake plant','🔊|Sound|hidden surround speakers|a phone in a cup','🧊|Snacks|a hidden snack fridge|an empty cereal box','🖼️|Ceiling|a starry night ceiling|a ceiling with a damp patch'])},
 suit:{label:'Superhero Suit',emoji:'🦸',thing:'superhero suit',shot:'Full-body heroic pose on a rooftop at night, cinematic lighting.',lots:L(['🦾|Armour|a nano-tech armour shell|a padded onesie','🧣|Cape|a cape that turns into wings|a towel tied around the neck','🪖|Helmet|a helmet with a heads-up display|a bicycle helmet','🥾|Boots|rocket boots|wellington boots','🧤|Gloves|gauntlets that shoot light|oven gloves','🎨|Colour|matte black with gold trim|bright yellow with brown spots','⚡|Power core|a glowing arc reactor chest core|a AA battery taped on','🦇|Logo|a sleek glowing emblem|a hand-drawn smiley face','🕶️|Mask|a sleek visor mask|swimming goggles','🔊|Theme music|an epic orchestra that plays when you arrive|a kazoo'])}
};
const newPl=()=>({cash:20,got:[]});
function lot(S,H){
  const g=S.g;
  if(g.n>=g.lots.length)return end(S,H);
  const L=g.lots[g.n];g.n++;g.seq++;H.B=L.B;
  g.cur={e:L.e,cat:L.cat,A:L.A};g.sub='auction';
  AU.start(S,H,{name:L.cat},{starter:g.starter},{
    won:(i,p)=>{g.pl[i].cash-=p;resolve(S,H,i,p)},
    nobody:()=>resolve(S,H,-1,0)});
}
function resolve(S,H,w,price){
  const g=S.g,L=g.cur;
  playing().forEach(k=>g.pl[k].got.push({e:L.e,cat:L.cat,v:k===w?L.A:H.B,won:k===w}));
  g.sub='sold';g.w={i:w,price,A:L.A,B:H.B,cat:L.cat,e:L.e};
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;lot(S,H)},REVEAL_MS);
}
function prompt(S,i){
  const T=THEMES[S.g.theme],pl=S.g.pl[i];
  return `Create one ultra-detailed, photorealistic image of ${S.players[i].name}'s ${T.thing}. It has:\n`+pl.got.map(x=>`- ${x.cat}: ${x.v}`).join('\n')+`\n${S.opts.twist?'Creative twist: '+S.opts.twist+'.\n':''}${T.shot} 4K, rich detail.`;
}
function end(S,H){
  const g=S.g,ps=playing();
  const rank=ps.map(i=>({i,score:g.pl[i].got.filter(x=>x.won).length,label:`won ${g.pl[i].got.filter(x=>x.won).length} feature${g.pl[i].got.filter(x=>x.won).length===1?'':'s'}`})).sort((a,b)=>b.score-a.score);
  finish(rank,{note:'Votes decide the winner. Features won break ties.',cards:ps.map(i=>({title:S.players[i].name+"'s "+THEMES[g.theme].label.toLowerCase(),sub:'$'+g.pl[i].cash+' left',chips:g.pl[i].got.map(x=>chip(x.e+' '+esc(x.v),x.won?'on':'')).join(''),pre:prompt(S,i)}))});
}
regGame('perfect',{
  title:'Perfect Build',emoji:'⌚',tag:'Win the feature, or get stuck with the hidden alternative.',from:'From the dress watch auction reel',
  how:'$20 each and a set of features. You only see the good option. Whoever wins it gets that feature. Everyone else gets the secret alternative, revealed after the sale (it might be awful). Everyone ends up with a full build. Then you vote for the best one.',
  vote:true,voteQ:'Who built the best one?',
  options:[{id:'theme',label:'What are you building?',choices:Object.entries(THEMES).map(([k,t])=>[k,t.emoji+' '+t.label]),def:'watch'},
    {id:'count',label:'Features',choices:[[6,'6'],[8,'8'],[10,'10']],def:8},STYLE_OPT,{id:'twist',label:'Twist for the image prompt (optional)',text:true,ph:'e.g. made of candy',def:''}],
  start(S,H){S.g={theme:S.opts.theme,lots:shuffle(THEMES[S.opts.theme].lots).slice(0,S.opts.count),n:0,seq:0,starter:0,pl:S.players.map(newPl)};lot(S,H)},
  addPlayer(S,H,k){const pl=newPl();S.g.pl[k]=pl;},
  handle(S,H,i,a){if(S.g.sub==='auction')AU.handle(S,H,i,a)},
  timeout(S,H){if(S.g.sub==='auction')AU.timeout(S,H)},
  actor(S){return S.g.sub==='auction'?AU.actor(S):-1},
  status(S){return `${THEMES[S.g.theme].emoji} ${THEMES[S.g.theme].label} · feature ${S.g.n} of ${S.g.lots.length}`},
  timerLabel(S){const k=AU.actor(S);return k>=0&&S.players[k]?S.players[k].name+"'s turn":''},
  pline(S,i){const g=S.g,pl=g.pl[i],au=g.au;if(!pl)return{};return{right:'$'+pl.cash,sub:`${pl.got.filter(x=>x.won).length} won`,hl:g.sub==='auction'&&AU.actor(S)===i,dim:g.sub==='auction'&&au&&au.passed[i],lead:g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){const g=S.g,pl=g.pl[v];if(!pl)return;
    paint($('#side'),'pf|'+v+'|'+pl.got.length+'|'+pl.cash,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div><small>Their ${THEMES[g.theme].label.toLowerCase()}</small>
     <div class="slots">${pl.got.length?pl.got.map(x=>`<div class="slot ${x.won?'':'empty'}" style="${x.won?'':'opacity:.8'}"><span class="se">${x.e}</span><div><small>${esc(x.cat)}${x.won?' · won':' · alternative'}</small><b>${esc(x.v)}</b></div></div>`).join(''):'<small>Nothing yet…</small>'}</div>`)},
  render(S,i){
    const g=S.g,st=$('#stage');this.renderSide(S,viewIdx());
    if(g.sub==='auction'){paint(st,'lot'+g.seq,`<div class="item rise"><div class="em">${g.cur.e}</div><small>${esc(g.cur.cat)}</small><h2>${esc(g.cur.A)}</h2></div>
      <div class="twin"><div><small>Winner gets</small><b style="display:block">${esc(g.cur.A)}</b></div><div class="q"><small>Everyone else gets</small><b style="display:block">❓ A secret alternative</b></div></div><div id="ctl"></div>`);
      AU.controls(S,i,$('#ctl'),{zeroHint:'If nobody bids, everyone gets the alternative.'});return}
    if(g.sub==='sold'){const w=g.w;
      const who=w.i<0?'Nobody bid!':`<span>${esc(S.players[w.i].name)}</span> won it for $${w.price}`;
      if(paint(st,'sold'+g.seq,soldHTML(S,who,'',`<div class="twin" style="margin:8px 0"><div><small>${w.i<0?'Nobody gets':esc(S.players[w.i].name)+' gets'}</small><b style="display:block">${esc(w.A)}</b></div><div><small>${w.i<0?'Everyone':'Everyone else'} gets</small><b style="display:block">${esc(w.B)}</b></div></div>`),bindNext))sfx.sold();}
  }
});
})();
