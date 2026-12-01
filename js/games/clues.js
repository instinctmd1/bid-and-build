/* Fewest Clues — inspired by "Guess the movie by one frame" (Phillips Fambam):
   players bid down on how FEW clues they need; the lowest bidder must guess. */
(function(){
const Q=(cat,ans,alts,...cl)=>({cat,ans,alts:alts?alts.split('|'):[],cl});
const PUZ=[
Q('🎬 Movie','Titanic','',"Came out in 1997","It won 11 Oscars","An iceberg ruins everything","\"I'm the king of the world!\"","Jack and Rose on a sinking ship"),
Q('🎬 Movie','The Lion King','lion king',"Came out in 1994","Set on the African savanna","An uncle betrays his brother","\"Hakuna Matata\"","Simba"),
Q('🎬 Movie','Toy Story','',"The first fully computer-animated feature film","A cowboy gets jealous of a new arrival","\"To infinity and beyond!\"","Woody","Buzz Lightyear"),
Q('🎬 Movie','Frozen','',"Set in the kingdom of Arendelle","Two royal sisters","A snowman who loves summer","\"Let It Go\"","Elsa and Anna"),
Q('🎬 Movie','Home Alone','',"Set in Chicago at Christmas","Two burglars called the Wet Bandits","Paint cans swing down the stairs","A family forgets their son at home","Kevin McCallister"),
Q('🎬 Movie','Harry Potter','harry potter and the philosophers stone|harry potter and the sorcerers stone',"A letter arrives by owl","Platform 9¾","A boy lives in a cupboard under the stairs","Hogwarts","A wizard with a lightning scar"),
Q('🎬 Movie','Spider-Man','spiderman|spider man',"Set in Queens, New York","\"With great power comes great responsibility\"","A radioactive bite","Peter Parker","Swings between buildings on webs"),
Q('🎬 Movie','Finding Nemo','nemo',"Set on the Great Barrier Reef","A forgetful blue tang called Dory","\"Just keep swimming\"","A dad clownfish searches the whole ocean","His son is called Nemo"),
Q('🎬 Movie','Jurassic Park','jurassic world',"A mosquito trapped in amber","Set on Isla Nublar","\"Life, uh, finds a way\"","A theme park goes very wrong","Dinosaurs brought back to life"),
Q('🎬 Movie','Star Wars','',"\"A long time ago in a galaxy far, far away\"","A farm boy on a desert planet","Lightsabers","\"I am your father\"","Darth Vader"),
Q('🎬 Movie','Shrek','',"A swamp is invaded by fairy-tale creatures","A talking donkey","Lord Farquaad","A princess who turns green at night","A big green ogre"),
Q('🎬 Movie','Avengers: Endgame','avengers endgame|endgame|avengers',"Five years after half of everyone vanished","Time travel through the quantum realm","\"I love you 3000\"","\"Avengers… assemble!\"","Thanos and the Infinity Stones"),
Q('🎬 Movie','Cars','',"Radiator Springs","A race car gets stuck in a tiny desert town","Mater the tow truck","\"Ka-chow!\"","Lightning McQueen"),
Q('🎬 Movie','Up','',"A grumpy old man and a young wilderness scout","Paradise Falls","A talking dog called Dug","A whole house flies away","Thousands of balloons"),
Q('🎬 Movie','The Incredibles','incredibles',"\"No capes!\"","A family of superheroes in hiding","A super-fast son called Dash","Mr. Incredible","A mum who can stretch"),
Q('🎬 Movie','Big Hero 6','',"Set in San Fransokyo","A 14-year-old robotics genius","Microbots","\"I am your personal healthcare companion\"","Baymax"),
Q('🎬 Movie','Despicable Me','minions',"A villain plans to steal the moon","Three orphan sisters","\"It's so fluffy!\"","Gru","Little yellow minions"),
Q('🎬 Movie','Kung Fu Panda','',"The Valley of Peace","The Furious Five","A tortoise master called Oogway","The Dragon Warrior","A panda who loves dumplings and kung fu"),
Q('🌍 Country','India','bharat',"Has the world's biggest population","Its national bird is the peacock","Cricket is almost a religion","The Taj Mahal","Mumbai and Delhi"),
Q('🌍 Country','Japan','',"Made of almost 7,000 islands","Bullet trains","Mount Fuji","Sushi and anime","Tokyo"),
Q('🌍 Country','Brazil','',"The biggest country in South America","People speak Portuguese","Most of the Amazon rainforest","Carnival in Rio","Five football World Cup wins"),
Q('🌍 Country','Egypt','',"The Nile runs through it","Its capital is Cairo","The Sphinx","Pharaohs and mummies","The Great Pyramids of Giza"),
Q('🌍 Country','Italy','',"Shaped like a boot","Canals in Venice","The Colosseum","Rome","Pizza and pasta"),
Q('🌍 Country','Australia','',"It is a country and a continent","The Great Barrier Reef","Sydney Opera House","Koalas","Kangaroos"),
Q('🌍 Country','France','',"The most visited museum in the world","Croissants","The Louvre","Paris","The Eiffel Tower"),
Q('🌍 Country','United Arab Emirates','uae|emirates',"Seven emirates","Its capital is Abu Dhabi","Islands shaped like palm trees","The Burj Khalifa","Dubai"),
Q('🌍 Country','United States','usa|us|america|united states of america',"50 states","Hollywood","The Statue of Liberty","New York City","The White House"),
Q('🌍 Country','United Kingdom','uk|england|britain|great britain',"People drive on the left","Big Ben","Fish and chips","The King lives here","London"),
Q('🐾 Animal','Penguin','',"Lives mostly in the southern half of the world","It is a bird that cannot fly","Huddles together to stay warm","Black and white","Waddles across the ice"),
Q('🐾 Animal','Giraffe','',"Has a dark blue tongue about 50 cm long","Sleeps only a few hours a day","Lives in Africa","A spotted coat","The longest neck of any animal"),
Q('🐾 Animal','Octopus','',"Has three hearts","Its blood is blue","Squirts ink","Very clever, can open jars","Eight arms"),
Q('🐾 Animal','Elephant','',"Can 'hear' through its feet","\"Never forgets\"","Biggest animal on land","Ivory tusks","A long trunk"),
Q('🐾 Animal','Kangaroo','',"Cannot walk backwards","A group is called a mob","Famous for boxing","From Australia","Carries its baby in a pouch"),
Q('🐾 Animal','Cheetah','',"Has black 'tear lines' on its face","It can't roar, it chirps","0 to 100 km/h in about 3 seconds","A spotted big cat","The fastest animal on land"),
Q('🐾 Animal','Panda','giant panda',"Spends around 12 hours a day eating","Lives in the mountains of China","Eats bamboo","A black and white bear","Kung Fu ___"),
Q('🐾 Animal','Shark','',"Has been around longer than trees","No bones, only cartilage","Smells blood from far away","The movie Jaws","A fin sticking out of the water"),
Q('🍽️ Food','Pizza','',"First sold in Naples","One kind is named after a queen called Margherita","Pepperoni is the top topping","Cut into slices","Round, cheesy, comes in a box"),
Q('🍽️ Food','Sushi','',"Rice seasoned with vinegar","Wasabi on the side","Often wrapped in seaweed","Raw fish","Eaten with chopsticks in Japan"),
Q('🍽️ Food','Biryani','',"Cooked slowly in layers ('dum')","Hyderabad is famous for it","Saffron and long-grain rice","Served with raita","A spicy rice dish with chicken or mutton"),
Q('🍽️ Food','Pani Puri','golgappa|gol gappa|panipuri|puchka|phuchka',"Has lots of names in different cities","Street food","A crisp hollow ball","Filled with spicy tangy water","Eaten in one bite at a chaat stall"),
Q('🍽️ Food','Chocolate','',"Comes from beans that grow on trees","The Aztecs once used it as money","Belgium and Switzerland are famous for it","Melts in your pocket","Dairy Milk"),
Q('🍽️ Food','Ice Cream','icecream',"The first cone is said to be from 1904","Gelato is a kind of it","Comes in a tub or a cone","Melts fast in summer","A cold sweet scoop"),
Q('🗺️ Landmark','Eiffel Tower','',"It was meant to be temporary","Built for the 1889 World's Fair","Repainted every 7 years","Made of iron","The symbol of Paris"),
Q('🗺️ Landmark','Taj Mahal','taj',"Took around 22 years to build","On the bank of the Yamuna river","Built by an emperor for his wife","White marble","In Agra"),
Q('🗺️ Landmark','Great Wall of China','great wall|the great wall',"Built over many dynasties","Stretches thousands of kilometres","Guarded against invaders from the north","Has watchtowers all along it","A huge wall in China"),
Q('🗺️ Landmark','Statue of Liberty','',"A gift from France","Her full name is 'Liberty Enlightening the World'","Turned green from copper","Holds up a torch","Stands in New York harbour"),
Q('🗺️ Landmark','Burj Khalifa','',"Opened in 2010","Over 160 floors","Tom Cruise climbed it in a movie","The tallest building in the world","In Dubai"),
Q('🗺️ Landmark','Gateway of India','gateway',"Built to welcome a British king","Finished in 1924","Looks out over the Arabian Sea","Next to the Taj hotel","An arch in Mumbai"),
Q('⚽ Sport','Football','soccer',"Played in more countries than any other sport","90 minutes long","The offside rule","The World Cup","Messi and Ronaldo"),
Q('⚽ Sport','Cricket','',"A match can last five days","Wickets, bails and stumps","An over has six balls","The IPL","Virat Kohli and Sachin Tendulkar"),
Q('⚽ Sport','Basketball','',"Invented with peach baskets","Five players on each side","A shot clock","Slam dunks","The NBA"),
Q('⚽ Sport','Formula 1','f1|formula one',"Pit stops under 3 seconds","DRS","Monaco Grand Prix","Ferrari, Red Bull, McLaren","The fastest racing cars in the world"),
Q('⚽ Sport','Tennis','',"Scores go 15, 30, 40","Love means zero","Wimbledon","Played with a racket and a yellow ball","Federer, Nadal and Djokovic"),
Q('🎮 Game/App','Minecraft','',"Created by a Swedish programmer","Creepers","Redstone","Everything is made of blocks","Steve with a pickaxe"),
Q('🎮 Game/App','Fortnite','',"Started as a zombie survival game","A battle bus","Building walls in a fight","A storm closes in","Victory Royale"),
Q('🎮 Game/App','Roblox','',"Its money is called Robux","Players make the games themselves","Brookhaven and Adopt Me!","Blocky avatars","An oof sound when you die"),
Q('🎮 Game/App','Instagram','insta',"Started as a photo app with filters","Bought by Facebook in 2012","Stories","Reels","A camera logo with a pink-orange gradient"),
Q('🎮 Game/App','YouTube','',"The first video was at a zoo","Owned by Google","Shorts","Subscribe and hit the bell","The biggest video website")];
const norm=s=>String(s||'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9 ]/g,'').replace(/\b(the|a|an)\b/g,'').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function correct(q,guess){
  const g=norm(guess);if(!g)return false;
  return [q.ans,...q.alts].map(norm).some(a=>{if(!a)return false;if(a===g)return true;const tol=a.length>=9?2:a.length>=5?1:0;if(lev(a,g)<=tol)return true;return a.length>=5&&(g.includes(a)||(g.length>=5&&a.includes(g)&&g.length>=a.length*.7))});
}
function round(S,H){
  const g=S.g;
  if(g.round>=g.max)return end(S,H);
  g.round++;g.seq++;
  if(!H.deck.length)H.deck=shuffle(PUZ);
  H.q=H.deck.shift();
  g.cat=H.q.cat;g.sub='bid';g.low=6;g.lowBy=null;g.shown=[];g.guess=null;g.ans=null;g.ok=null;
  g.passed=S.players.map(p=>!p.online||p.spect);
  g.turn=first(S,g.starter);
  setTimer(TURN_MS);
}
function first(S,st){const N=S.players.length;for(let k=0;k<N;k++){const j=(st+k)%N;if(!S.g.passed[j])return j}return -1}
function nextT(S,from){const g=S.g,N=S.players.length;for(let k=1;k<=N;k++){const j=(from+k)%N;if(!g.passed[j]&&j!==g.lowBy)return j}return -1}
function checkBid(S,H){
  const g=S.g,act=S.players.map((p,k)=>k).filter(k=>!g.passed[k]&&k!==g.lowBy);
  if(g.lowBy!=null&&!act.length)return startGuess(S,H,g.lowBy,g.low);
  if(g.lowBy==null&&act.length===0){const k=first(S,g.starter)>=0?first(S,g.starter):S.g.starter;return startGuess(S,H,playing().includes(g.starter)?g.starter:playing()[0],5)}
  if(g.low===1&&g.lowBy!=null)return startGuess(S,H,g.lowBy,1);
  if(g.turn<0||g.passed[g.turn]||g.turn===g.lowBy)g.turn=nextT(S,g.turn<0?g.starter:g.turn);
}
function startGuess(S,H,i,n){const g=S.g;g.sub='guess';g.guesser=i;g.low=n;g.shown=H.q.cl.slice(0,n);setTimer(30000)}
function judge(S,H,text){
  const g=S.g,i=g.guesser,ok=correct(H.q,text);
  g.guess=String(text||'').slice(0,60);g.ok=ok;g.ans=H.q.ans;g.allClues=H.q.cl;g.sub='result';
  if(ok)g.score[i]+=1;else playing().forEach(k=>{if(k!==i)g.score[k]+=1});
  setNext(()=>{g.starter=(g.starter+1)%S.players.length;round(S,H)},REVEAL_MS+1500);
}
function end(S,H){const g=S.g;finish(playing().map(i=>({i,score:g.score[i],label:g.score[i]+' point'+(g.score[i]===1?'':'s')})).sort((a,b)=>b.score-a.score),{note:'Right guess: +1 for you. Wrong guess: +1 for everyone else.'})}
regGame('clues',{
  title:'Fewest Clues',emoji:'🎬',tag:'"I can name it in 2 clues." Prove it.',from:'From the guess-the-movie-by-one-frame reel',
  how:'You see only the category. Take turns claiming you can guess it with fewer clues ("I need 4"… "I need 2"). When everyone else backs off, the lowest bidder sees just that many clues and must type the answer. Right: +1 for you. Wrong: +1 for everyone else.',
  options:[{id:'rounds',label:'Rounds',choices:[[5,'5'],[7,'7'],[10,'10']],def:7}],
  start(S,H){S.g={round:0,max:S.opts.rounds,starter:0,seq:0,score:S.players.map(()=>0)};H.deck=shuffle(PUZ);round(S,H)},
  addPlayer(S,H,k){S.g.score[k]=0;if(S.g.passed)S.g.passed[k]=true},
  handle(S,H,i,a){
    const g=S.g;
    if(g.sub==='bid'){
      if(g.turn!==i)return;
      if(a.t==='cb'){const n=Math.floor(+a.n);if(!(n>=1&&n<g.low))return;g.low=n;g.lowBy=i;g.passed[i]=false;g.turn=nextT(S,i);setTimer(TURN_MS);checkBid(S,H)}
      else if(a.t==='pass'){if(g.lowBy===i)return;g.passed[i]=true;g.turn=nextT(S,i);setTimer(TURN_MS);checkBid(S,H)}
    }else if(g.sub==='guess'&&a.t==='guess'&&i===g.guesser)judge(S,H,a.text);
  },
  timeout(S,H){const g=S.g;if(g.sub==='bid'&&g.turn>=0)this.handle(S,H,g.turn,g.lowBy===g.turn?{t:'cb',n:g.low-1}:{t:'pass'});else if(g.sub==='guess')judge(S,H,'')},
  onDrop(S,H,k){const g=S.g;if(g.sub==='bid'){g.passed[k]=true;if(g.turn===k)g.turn=nextT(S,k);checkBid(S,H)}else if(g.sub==='guess'&&g.guesser===k)judge(S,H,'')},
  actor(S){const g=S.g;return g.sub==='bid'?g.turn:g.sub==='guess'?g.guesser:-1},
  status(S){return `Round ${S.g.round} of ${S.g.max}`},
  timerLabel(S){const k=this.actor(S);return k>=0&&S.players[k]?S.players[k].name+(S.g.sub==='guess'?' is guessing':"'s turn"):''},
  pline(S,i){const g=S.g;return{right:g.score[i]??0,sub:g.sub==='bid'?(g.lowBy===i?`claims ${g.low}`:g.passed&&g.passed[i]?'backed off':''):'',hl:this.actor(S)===i,dim:g.sub==='bid'&&g.passed&&g.passed[i],lead:g.sub==='bid'&&g.lowBy===i}},
  renderSide(S){const g=S.g;paint($('#side'),'cs|'+g.score.join()+'|'+S.players.length,`<div class="pname">Scores</div>${S.players.map((p,k)=>`<div class="slot"><span class="se">${k===me?'⭐':'👤'}</span><div><b>${esc(p.name)}</b></div><b style="margin-left:auto;font-size:22px">${g.score[k]??0}</b></div>`).join('')}<p class="hint">Right guess +1 for you. Wrong guess +1 for everyone else.</p>`)},
  render(S,i){
    const g=S.g,st=$('#stage');this.renderSide(S);
    const clueList=(n,all)=>`<div class="cluebox">${Array.from({length:5},(_,k)=>k<n?`<div class="clue" style="animation-delay:${k*.15}s"><small>Clue ${k+1}</small><br>${esc((all||g.shown)[k])}</div>`:`<div class="clue locked">Clue ${k+1} 🔒</div>`).join('')}</div>`;
    if(g.sub==='bid'){
      const myTurn=g.turn===i,phys=S.mode==='physical';
      const head=`<div class="item rise"><div class="em">${g.cat.split(' ')[0]}</div><small>Round ${g.round}</small><h2>${esc(g.cat.split(' ').slice(1).join(' '))}</h2></div>
        <p class="turn">${g.lowBy==null?'Nobody has claimed it yet. 5 clues max.':`<strong>${esc(S.players[g.lowBy].name)}</strong> says they can do it in <strong>${g.low}</strong> clue${g.low===1?'':'s'}`}</p>`;
      paint(st,'b'+g.seq+'|'+g.low+'|'+g.turn+'|'+i+'|'+g.passed.join(),head+`<p class="turn">${i<0?'':myTurn?(phys?`<strong>${esc(S.players[i].name)}</strong>, your turn`:'<strong>Your turn!</strong>'):`Waiting for <strong>${g.turn>=0?esc(S.players[g.turn].name):'…'}</strong>`}</p>
        <div class="numrow">${[5,4,3,2,1].filter(n=>n<g.low).map(n=>`<button class="primary" data-n="${n}" ${myTurn?'':'disabled'}>${n===5?'I need all 5':'I can do it in '+n}</button>`).join('')}</div>
        <div class="btns" style="margin-top:10px"><button id="cPass" ${myTurn&&g.lowBy!==i?'':'disabled'}>${g.lowBy==null?'Pass':'Back off, let them try'}</button></div>
        <p class="hint" style="margin-top:8px">${g.lowBy==null?'If everyone passes, the first player has to guess with all 5 clues.':'Go lower, or back off. When everyone backs off, they must prove it.'}</p>`,
        el=>{el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{sfx.bid();act({t:'cb',n:+b.dataset.n})});const p=el.querySelector('#cPass');if(p)p.onclick=()=>{sfx.pass();act({t:'pass'})}});
      return;
    }
    if(g.sub==='guess'){const mine=i===g.guesser;
      if(paint(st,'g'+g.seq+'|'+mine,`<p class="turn"><strong>${esc(S.players[g.guesser].name)}</strong> must guess with ${g.low} clue${g.low===1?'':'s'}</p><small>${esc(g.cat)}</small>${clueList(g.low)}
        ${mine?`<div class="linkrow" style="width:100%;max-width:520px"><input id="gIn" placeholder="Type your answer" maxlength="60" autocomplete="off"><button class="primary" id="gBtn">Guess</button></div>`:'<p class="hint">They are typing their answer…</p>'}`,
        el=>{const b=el.querySelector('#gBtn');if(b){const go=()=>act({t:'guess',text:$('#gIn').value});b.onclick=go;$('#gIn').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>$('#gIn')&&$('#gIn').focus(),50)}}))sfx.spin();
      return;
    }
    if(g.sub==='result'){
      if(paint(st,'r'+g.seq,`<div class="sold">${g.ok?'✅ Correct!':'❌ Wrong!'}</div><p class="turn"><strong>${esc(S.players[g.guesser].name)}</strong> said "${esc(g.guess||'(nothing)')}". It was <strong>${esc(g.ans)}</strong>.</p><p class="hint">${g.ok?'+1 point for them.':'+1 point for everyone else.'}</p>${clueList(5,g.allClues)}`+((S.mode==='physical'||me===0)?'<button class="primary" id="nextBtn">Next round →</button>':''),bindNext))(g.ok?sfx.big:sfx.bad)();
    }
  }
});
})();
