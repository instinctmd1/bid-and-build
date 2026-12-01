/* Bid & Build: item data (from v2) + game */
/* ================= ITEM DATA ================= */
const MODS={
 common:['Cozy|cozy','Sleek|sleek','Minimalist|minimalist','Rustic|rustic','Spacious|spacious','Modern|modern','Vintage|vintage','Sunny|sunny','Tidy|tidy','Comfy|comfy','Scandinavian|Scandinavian-style','Bright|bright','Classic|classic','Wooden|wooden','Pastel|pastel-coloured','Charming|charming'],
 rare:['Gold-Plated|gold-plated','Marble|marble','Neon-Lit|neon-lit','Crystal|crystal','Hand-Carved|hand-carved','Smart-Controlled|smart-controlled','Waterfall-Fed|waterfall-fed','Glass-Floored|glass-floored','Retro-Arcade|retro-arcade-style','Penthouse-Grade|penthouse-grade','Fire-Lit|fire-lit','Mirror-Finished|mirror-finished','Jungle-Themed|jungle-themed','Japanese-Zen|Japanese zen-style','Pink-Velvet|pink velvet','Racing-Striped|racing-striped','Holographic|holographic','Copper-Glow|glowing copper','Pearl-Inlaid|pearl-inlaid'],
 legendary:['Diamond-Studded|diamond-studded','Dragon-Scale|dragon-scale','Alien-Tech|alien-technology','Antigravity|antigravity-floating','Meteorite|meteorite-forged','Solid-Gold|solid gold','Laser-Guarded|laser-guarded','Cloud-Made|cloud-made','Volcano-Powered|volcano-powered','Rainbow-Glowing|rainbow-glowing','Time-Travelling|time-travelling','Royal Emerald|royal emerald','Lightning-Charged|lightning-charged','Moonlit Silver|moonlit silver','Phoenix-Fire|phoenix-fire','Starlit Obsidian|starlit obsidian','Ancient Golden|ancient golden']
};
const BAD=['Moldy|moldy','Leaking|leaking','Rusty|rusty','Smelly|smelly','Rat-Infested|rat-infested','Soggy|soggy','Burnt|burnt','Sagging|sagging','Cracked|badly cracked','Sticky|sticky','Flooded|flooded','Fly-Covered|fly-covered','Broken|broken','Slimy|slimy','Dusty|dust-covered and cobwebbed'];
const N=a=>a.map(s=>{const[e,n,p]=s.split('|');return{e,n,p}});

const TYPES={
jet:{label:'Private Jet',emoji:'✈️',thing:'private jet',base:'a small, plain white private jet with a bare, empty cabin',shot:'Show the outside of the jet in flight with a cutaway so the interior is visible too.',
 nouns:N(['🛋️|Lounge Sofa|lounge sofa','🪑|Captain Chair|captain chair','🍸|Cocktail Bar|cocktail bar','📺|Cinema Screen|cinema screen','🛏️|Bedroom|bedroom','🚿|Shower|shower','🎮|Gaming Corner|gaming corner','🍳|Galley Kitchen|galley kitchen','💼|Office Desk|office desk','🍽️|Dining Table|dining table','🛁|Spa Tub|spa tub','🏋️|Gym Corner|gym corner','🎹|Piano|piano','🐠|Aquarium|aquarium','🔥|Fireplace|fireplace','🍷|Wine Rack|wine rack','📚|Library Wall|library wall','✨|Ceiling|ceiling','🧶|Carpet|carpet','🪟|Window|window','🪽|Wing Tip|wing tip','⚙️|Engine|engine','🛩️|Tail Fin|tail fin','🛫|Nose Cone|nose cone','🛞|Landing Gear|landing gear','🎨|Paint Job|paint job','🎛️|Cockpit Dashboard|cockpit dashboard','🪜|Boarding Stairs|boarding staircase','💡|Cabin Lighting|cabin lighting','🔊|Speaker System|speaker system','🧊|Mini Fridge|mini fridge','🚻|Bathroom|bathroom','🐱|Cat Cafe|cat-cafe corner','💃|Dance Floor|dance floor','🎤|Karaoke Booth|karaoke booth','🕹️|Arcade Machine|arcade machine','🎱|Pool Table|pool table','♨️|Hot Tub|hot tub','🍣|Sushi Counter|sushi counter','🍕|Pizza Oven|pizza oven','☕|Coffee Machine|coffee machine','🧳|Luggage Hold|luggage hold','📡|Antenna|antenna']),
 specials:[['🏊','Mini Pool','rare','a small glass-walled swimming pool inside the cabin'],['🚗','Supercar Garage','rare','a rear cargo garage holding a supercar'],['🏀','Mini Basketball Court','rare','a mini indoor basketball court'],['🚀','Twin Rocket Boosters','rare','twin rocket boosters strapped under the wings'],['🦚','Peacock Tail Mural','rare','a giant hand-painted peacock mural on the tail fin'],['🏰','Throne Room','legendary','a royal throne room with a golden throne'],['🌈','Rainbow Exhaust Trail','legendary','a shimmering rainbow exhaust trail behind it'],['🛸','UFO Engine','legendary','a glowing alien UFO engine ring'],['🪐','Spaceship Mode','legendary','retractable space-capable wings and a glowing cockpit dome']],
 duds:[['🪑','One Sad Plastic Chair','one lonely plastic garden chair bolted to the floor'],['🩹','Duct-Tape Wing Patch','a big strip of duct tape on the wing'],['🦆','Rubber Duck Co-pilot','a rubber duck sitting in the co-pilot seat'],['🥔','A Potato','a potato sitting in the cockpit'],['🎈','Balloon Add-on','a single balloon tied to the tail']],
 junk:[['🚽','Leaking Toilet Drainage','a leaking toilet drain dripping brown sludge down the fuselage'],['🪰','Swarm of Flies','a swarm of flies circling the jet'],['🧦','Damp Smelly Sock Carpet','a cabin carpet made of damp smelly socks'],['🐀','Rats in the Cabin','rats running around the cabin'],['🐦','Pigeon Nest in Engine','a giant pigeon nest and droppings all over an engine'],['🛢️','Greasy Oil Streaks','thick greasy black oil streaks across the body'],['🤢','Mystery Stained Seats','seats with huge mystery stains'],['🪳','Cockroach Galley','cockroaches crawling around the galley']],
 flaws:[{emoji:'🪟',name:'Cracked windshield',bad:'a badly cracked windshield',fixName:'New Windshield',fixPhrase:'a flawless brand-new windshield'},{emoji:'💨',name:'Smoking engine',bad:'a smoking left engine',fixName:'Engine Overhaul',fixPhrase:'two perfectly running engines'},{emoji:'🛞',name:'Flat tire',bad:'a flat landing-gear tire',fixName:'New Landing Gear',fixPhrase:'shiny new landing gear'},{emoji:'🎨',name:'Rusty peeling paint',bad:'rusty peeling paint',fixName:'Fresh Paint Job',fixPhrase:'fresh gleaming paint'},{emoji:'💧',name:'Leaking roof',bad:'a leaking cabin roof with a bucket catching drips',fixName:'Roof Seal Kit',fixPhrase:'a sealed, dry cabin'},{emoji:'🚪',name:'Taped-shut door',bad:'a cabin door held shut with duct tape',fixName:'Proper Cabin Door',fixPhrase:'a sleek proper cabin door'}]},
house:{label:'House',emoji:'🏠',thing:'house',base:'a small, plain, ordinary two-storey house with empty rooms',shot:'Show the house from outside with a few cutaway windows revealing the interior.',
 nouns:N(['🛋️|Living Room|living room','🍳|Kitchen|kitchen','🛁|Bathroom|bathroom','🛏️|Bedroom|bedroom','🪜|Staircase|staircase','🚪|Front Door|front door','🌳|Garden|garden','🚗|Garage|garage','🏊|Swimming Pool|swimming pool','🏙️|Roof Terrace|roof terrace','🌇|Balcony|balcony','🎬|Home Cinema|home cinema','🎮|Gaming Room|gaming room','📚|Library|library','🏋️|Gym|gym','🧖|Sauna|sauna','👗|Wardrobe|walk-in wardrobe','🍷|Wine Cellar|wine cellar','🔥|Fireplace|fireplace','🪟|Window|window','🛣️|Driveway|driveway','🚧|Gate|front gate','🏠|Roof|roof','💼|Study|study','🎧|Music Studio|music studio','🥫|Pantry|pantry','🧺|Laundry Room|laundry room','🧸|Playroom|playroom','🌲|Treehouse|treehouse','♨️|Hot Tub|hot tub','🏀|Basketball Court|basketball court','⛳|Mini Golf Course|mini golf course','🐟|Koi Pond|koi pond','🍖|BBQ Area|BBQ area','💡|Lighting|lighting','🪑|Dining Table|dining table','🕯️|Chandelier|chandelier','📬|Mailbox|mailbox','🔔|Doorbell|doorbell','🛗|Elevator|elevator','🖼️|Art Wall|art wall','🐠|Aquarium|aquarium','🛝|Waterslide|waterslide','🌅|Skylight|skylight','🧱|Fence|fence']),
 specials:[['🚁','Rooftop Helipad','rare','a rooftop helipad with a helicopter'],['🏎️','Supercar Garage','rare','a glass garage showing off supercars'],['🛝','Waterslide From Bedroom','rare','a giant waterslide from a bedroom window into the pool'],['🎳','Bowling Alley','rare','a private bowling alley'],['🏰','Castle Towers','legendary','huge castle towers with flags'],['🌋','Volcano Lair','legendary','a secret volcano lair behind the house'],['☁️','Floating On Clouds','legendary','the whole house floating on clouds'],['🌊','Underwater Glass Wing','legendary','an underwater glass wing with sharks swimming by'],['🦖','Pet Dinosaur Garden','legendary','a garden with a friendly pet dinosaur']],
 duds:[['🧌','Gnome With Gold Tooth','a garden gnome with a gold tooth by the door'],['🐐','A Goat','a goat standing on the roof'],['🚧','Wet Floor Sign','a wet-floor sign in the middle of the lawn'],['🪴','A Dying Plant','one sad dying plant'],['🧽','WELCOME-ISH Doormat','a doormat that says WELCOME-ISH']],
 junk:[['🚽','Leaking Sewage Pipe','a leaking sewage pipe flooding the garden'],['🐀','Rat Family','a family of rats living in the walls and running across the floor'],['🪰','Fly Swarm','a swarm of flies over the front door'],['🧱','Black Mold Walls','black mold creeping up the walls'],['🛋️','Stained Smelly Couch','a stained, smelly couch in the living room'],['🪳','Cockroach Kitchen','cockroaches crawling around the kitchen'],['🦟','Swamp Yard','a green swampy pond in the yard with mosquitoes'],['🚽','Toilet In Living Room','a toilet sitting in the middle of the living room']],
 flaws:[{emoji:'💧',name:'Leaky roof',bad:'a leaky roof with buckets catching drips',fixName:'New Roof',fixPhrase:'a perfect new roof'},{emoji:'🚪',name:'Broken door',bad:'a cracked, hanging front door',fixName:'New Front Door',fixPhrase:'a solid new front door'},{emoji:'🌱',name:'Jungle lawn',bad:'an overgrown jungle lawn',fixName:'Gardener Crew',fixPhrase:'a perfectly trimmed lawn'},{emoji:'🪟',name:'Broken windows',bad:'broken windows with cracks',fixName:'New Windows',fixPhrase:'spotless new windows'},{emoji:'🎨',name:'Peeling paint',bad:'peeling, stained paint on every wall',fixName:'Fresh Paint',fixPhrase:'fresh crisp paint'},{emoji:'💡',name:'Flickering lights',bad:'flickering, half-dead lights',fixName:'New Wiring',fixPhrase:'warm perfect lighting'}]},
island:{label:'Island',emoji:'🏝️',thing:'private island',base:'a small, bare, empty tropical island with just sand and a few scrawny palm trees',shot:'Show the island from a high aerial angle at golden hour.',
 nouns:N(['🏖️|Beach|beach','🌴|Palm Grove|palm grove','🏡|Villa|villa','⚓|Dock|dock','🗼|Lighthouse|lighthouse','🏨|Treehouse Hotel|treehouse hotel','🏞️|Lagoon|lagoon','💦|Waterfall|waterfall','♨️|Hot Spring|hot spring','🍹|Beach Bar|beach bar','🚁|Helipad|helipad','🛶|Boathouse|boathouse','🔥|Bonfire Pit|bonfire pit','🌋|Volcano|volcano','🕳️|Cave|cave','⛺|Campsite|campsite','🏄|Surf Break|surf break','🥾|Jungle Trail|jungle trail','🪢|Zipline|zipline','🏊|Cliff Pool|cliff pool','🌉|Jetty|jetty','🛌|Hammock Grove|hammock grove','🌇|Sunset Deck|sunset deck','🪸|Coral Reef|coral reef','🪨|Rock Arch|rock arch','🌺|Flower Garden|flower garden','🔭|Lookout Tower|lookout tower','🐠|Underwater Room|underwater room','🛩️|Seaplane Dock|seaplane dock','🍸|Swim-Up Bar|swim-up bar','⛲|Fountain|fountain','🌁|Rope Bridge|rope bridge','⛳|Mini Golf Course|mini golf course','⚽|Football Pitch|football pitch','🛖|Beach Cabana|beach cabana','🎣|Fishing Spot|fishing spot','🌬️|Windmill|windmill','🔥|Fire Show Stage|fire-show stage','🕵️|Secret Bunker|secret bunker','🛖|Bamboo Hut|bamboo hut','🎠|Swing Set|swing set','🏰|Sandcastle|sandcastle']),
 specials:[['🌋','Villain Volcano Lair','legendary','a glowing volcano with a villain-style lair inside'],['🐉','Pet Dragon Cave','legendary','a cave with a friendly sleeping dragon'],['🛸','UFO Landing Pad','legendary','a glowing UFO landing pad'],['🏰','Golden Palace','legendary','a golden palace on the hill'],['🦈','Shark Lagoon Show','rare','a lagoon with sharks circling in clear water'],['🦜','Parrot Choir','rare','hundreds of colourful parrots in the trees']],
 duds:[['🥥','One Coconut','a single lonely coconut on the sand'],['🪵','Driftwood Log','a driftwood log'],['🦀','Grumpy Crab','one grumpy crab glaring at you'],['🧴','Sunscreen Bottle','an old sunscreen bottle half buried in the sand'],['🏴‍☠️','Tiny Pirate Flag','a tiny pirate flag on a stick']],
 junk:[['🗑️','Washed-Up Garbage Heap','a giant heap of washed-up garbage on the beach'],['🪰','Seagull Poop Rock','a rock completely covered in seagull poop'],['🐀','Beach Rats','rats running all over the beach'],['🪼','Jellyfish-Infested Lagoon','a lagoon full of stinging jellyfish'],['🦟','Mosquito Swamp','a green mosquito-filled swamp in the middle of the island'],['🤢','Rotting Seaweed Mountain','a mountain of rotting seaweed'],['🚽','Leaking Beach Toilet','a leaking outdoor toilet on the beach'],['🛢️','Oil Spill','a black oil spill along the shoreline']],
 flaws:[{emoji:'⚓',name:'Half-sunk dock',bad:'a half-sunk, tilted dock',fixName:'Dock Repair Crew',fixPhrase:'a sturdy new dock'},{emoji:'🌴',name:'Dead palm trees',bad:'dead brown palm trees',fixName:'Palm Replanting',fixPhrase:'lush green palm trees'},{emoji:'🏖️',name:'Seaweed beach',bad:'a beach choked with seaweed',fixName:'Beach Cleaners',fixPhrase:'a clean white-sand beach'},{emoji:'🗼',name:'Broken lighthouse',bad:'a lighthouse with a broken lamp',fixName:'New Lighthouse Lamp',fixPhrase:'a bright working lighthouse'},{emoji:'🛖',name:'Leaking hut roof',bad:'a hut with a leaking roof',fixName:'New Thatch Roof',fixPhrase:'a perfect thatched roof'},{emoji:'🦟',name:'Mosquito cloud',bad:'a huge cloud of mosquitoes',fixName:'Bug Spray Fleet',fixPhrase:'a bug-free paradise'}]},
yacht:{label:'Yacht',emoji:'🛥️',thing:'superyacht',base:'a small, plain white motor yacht with an empty deck',shot:'Show the yacht at sea with a cutaway so the interior is visible.',
 nouns:N(['☀️|Sun Deck|sun deck','♨️|Jacuzzi|jacuzzi','🚁|Helipad|helipad','🎬|Cinema Lounge|cinema lounge','🧭|Captain Bridge|captain\'s bridge','🛏️|Master Suite|master suite','🍳|Galley|galley kitchen','🍸|Bar|bar','🚤|Jet-Ski Garage|jet-ski garage','🛝|Water Slide|water slide','⛵|Mast|mast','🚢|Hull|hull','⚓|Anchor|anchor','🍽️|Dining Deck|dining deck','🏋️|Gym|gym','🧖|Spa|spa','🛋️|Sky Lounge|sky lounge','🤿|Swim Platform|swim platform','🔱|Submarine Bay|submarine bay','🏊|Diving Board|diving board','🛞|Steering Wheel|steering wheel','🛟|Lifeboat|lifeboat','💡|Deck Lighting|deck lighting','🎧|DJ Booth|DJ booth','🏊|Plunge Pool|plunge pool','📚|Library|library','🎣|Fishing Deck|fishing deck','🛗|Elevator|elevator']),
 specials:[['🦈','Shark-Viewing Window','rare','an underwater window with sharks swimming past'],['🛸','UFO Tender','legendary','a small UFO that serves as the tender boat'],['🐙','Kraken Figurehead','legendary','a giant glowing kraken figurehead'],['🌈','Rainbow Wake','legendary','a shimmering rainbow wake behind it'],['🏝️','Mini Island On Deck','rare','a tiny sandy island with palm trees on the back deck']],
 duds:[['🦆','Rubber Duck Captain','a rubber duck in the captain\'s hat'],['🪣','A Bucket','a bucket sitting on deck'],['🧦','Lost Sock','one lost sock on the deck'],['🛶','Tiny Paddle','a tiny paddle tied to the railing'],['🎈','Balloon On The Mast','a balloon tied to the mast']],
 junk:[['🚽','Leaking Onboard Toilet','a leaking toilet pipe dripping down the side of the hull'],['🐟','Dead Fish Smell','dead fish piled in a corner with green stink lines'],['🪰','Seagull Poop Deck','a deck covered in seagull poop'],['🐀','Bilge Rats','rats scurrying across the deck'],['🛢️','Bilge Oil Leak','a black oil leak trailing behind'],['🪳','Cockroach Galley','cockroaches in the galley'],['🤢','Seasick Green Carpet','a sticky green carpet'],['🪸','Barnacle-Covered Hull','a hull covered in barnacles and slime']],
 flaws:[{emoji:'🚢',name:'Cracked hull',bad:'a cracked hull patched with tape',fixName:'Hull Repair',fixPhrase:'a flawless polished hull'},{emoji:'⛵',name:'Torn sail',bad:'a torn, flapping sail',fixName:'New Sails',fixPhrase:'crisp white sails'},{emoji:'⚓',name:'Rusty anchor',bad:'a rusty, broken anchor',fixName:'New Anchor',fixPhrase:'a shiny new anchor'},{emoji:'💨',name:'Smoking engine',bad:'an engine pouring out smoke',fixName:'Engine Overhaul',fixPhrase:'a clean powerful engine'},{emoji:'💧',name:'Leaking deck',bad:'a deck with puddles everywhere',fixName:'Deck Sealant',fixPhrase:'a dry polished teak deck'},{emoji:'🛟',name:'Missing lifeboat',bad:'an empty lifeboat rack with no lifeboat',fixName:'New Lifeboat',fixPhrase:'bright orange lifeboats'}]},
castle:{label:'Castle',emoji:'🏰',thing:'castle',base:'a small, plain stone castle keep with empty rooms',shot:'Show the castle from outside with cutaway views of the rooms.',
 nouns:N(['🗼|Tower|tower','🌉|Drawbridge|drawbridge','🌊|Moat|moat','👑|Throne Room|throne room','🕳️|Dungeon|dungeon','🍖|Great Hall|great hall','⚔️|Armory|armory','📚|Library|library','🍳|Kitchen|kitchen','🏰|Courtyard|courtyard','🧱|Outer Wall|outer wall','🚪|Gate|gate','🚩|Banner|banner','🌳|Garden Maze|garden maze','🐎|Stable|stable','🧙|Wizard Lab|wizard lab','🛏️|Bedchamber|bedchamber','🌇|Balcony|balcony','🔔|Bell Tower|bell tower','💰|Treasury|treasury','⛲|Fountain|fountain','🏹|Training Yard|training yard','🐉|Dragon Perch|dragon perch','🗝️|Secret Passage|secret passage','💣|Cannon|cannon','⛪|Chapel|chapel','🏠|Roof|roof','🪟|Window|window','🕯️|Chandelier|chandelier']),
 specials:[['🐉','Real Dragon','legendary','a huge friendly dragon curled around the tallest tower'],['🌋','Lava Moat','legendary','a moat filled with glowing lava'],['☁️','Floating Castle','legendary','the whole castle floating on a cloud'],['🦄','Unicorn Stable','rare','a stable with glowing unicorns'],['🛡️','Giant Knight Statues','rare','giant knight statues guarding the gate']],
 duds:[['🪣','A Rusty Bucket','a rusty bucket in the courtyard'],['🦆','Duck In The Moat','a single duck in the moat'],['🐓','One Angry Chicken','one angry chicken on the wall'],['🛡️','Cardboard Shield','a cardboard shield hanging on the wall'],['🧹','Broom Knight','a knight armed with a broom']],
 junk:[['🚽','Medieval Toilet Hole','a medieval toilet hole dumping onto the walls below'],['🐀','Dungeon Rats','giant rats pouring out of the dungeon'],['🪰','Flies Over The Moat','a cloud of flies over the moat'],['🦇','Bat Poop Tower','a tower covered in bat poop'],['🪳','Cockroach Kitchen','cockroaches swarming the kitchen'],['🤢','Sewer Moat','a brown stinking sewer-filled moat'],['🕸️','Giant Spider Webs','giant spider webs over every window'],['🧱','Mold-Covered Walls','green mould covering the walls']],
 flaws:[{emoji:'🗼',name:'Crumbling tower',bad:'a crumbling tower missing stones',fixName:'Tower Masons',fixPhrase:'a solid tall tower'},{emoji:'🌉',name:'Broken drawbridge',bad:'a drawbridge with a snapped chain',fixName:'New Drawbridge Chain',fixPhrase:'a working drawbridge'},{emoji:'🌊',name:'Swampy moat',bad:'a green swampy moat',fixName:'Moat Cleaners',fixPhrase:'a crystal-clear moat'},{emoji:'🧱',name:'Cracked wall',bad:'a huge crack in the outer wall',fixName:'Wall Repair',fixPhrase:'strong stone walls'},{emoji:'💧',name:'Leaking roof',bad:'a leaking roof with missing tiles',fixName:'New Roof Tiles',fixPhrase:'a perfect tile roof'},{emoji:'🚪',name:'Stuck gate',bad:'a gate stuck half open and hanging off its hinges',fixName:'New Gate',fixPhrase:'a mighty iron gate'}]}
,
court:{label:'Basketball Court',emoji:'🏀',thing:'basketball court',base:'a plain outdoor basketball court with a faded line and one rusty hoop',shot:'Show the whole court from a wide angle, crowd and arena included.',
 nouns:N(['🏀|Hoop|hoop','🪵|Floor|floor','🏟️|Stands|stands','💡|Floodlight|floodlight','📺|Scoreboard|scoreboard','🎨|Mural|mural','🪑|Bench|bench','🥤|Snack Bar|snack bar','🚿|Locker Room|locker room','🔊|Sound System|sound system','🏆|Trophy Case|trophy case','👟|Sneaker Wall|sneaker wall','🧊|Cooler|cooler','🎤|Commentary Booth|commentary booth','🚪|Tunnel|player tunnel','🪟|Roof|roof','🧱|Fence|fence','⛲|Water Fountain|water fountain','🛋️|VIP Box|VIP box','🏋️|Gym Corner|training gym','🚌|Team Bus|team bus','🎶|DJ Booth|DJ booth','🔥|Pyro Machine|pyrotechnics rig','📸|Camera Rig|camera rig']),
 specials:[['🐉','Dragon Mascot','legendary','a giant fire-breathing dragon mascot on the sideline'],['🪐','Zero-Gravity Court','legendary','a court where the players float'],['🌈','Rainbow Hoop','rare','a glowing rainbow hoop']],
 duds:[['🏀','One Flat Ball','one flat basketball'],['🧦','Lost Sock','a lost sock at centre court'],['🐓','Angry Chicken','one angry chicken on the sideline'],['🪣','A Bucket','a bucket sitting by the hoop']],
 junk:[['🚽','Leaking Locker Toilet','a leaking toilet overflowing across the locker room floor'],['🪰','Fly-Covered Bench','a bench covered in flies'],['🐀','Rats Under Stands','rats running under the stands'],['🤢','Puddle Court','a court with huge slimy puddles'],['🪳','Cockroach Snack Bar','cockroaches in the snack bar']],
 flaws:[{emoji:'🏀',name:'Bent hoop',bad:'a bent, sagging hoop with a torn net',fixName:'New Hoop',fixPhrase:'a perfect hoop with a fresh net'},{emoji:'🪵',name:'Cracked floor',bad:'a cracked, splintering floor',fixName:'Floor Refinish',fixPhrase:'a glossy polished floor'},{emoji:'💡',name:'Dead lights',bad:'half the floodlights dead',fixName:'New Floodlights',fixPhrase:'blazing floodlights'},{emoji:'📺',name:'Broken scoreboard',bad:'a scoreboard showing 000-000 with cracked glass',fixName:'New Scoreboard',fixPhrase:'a huge working scoreboard'},{emoji:'🏟️',name:'Rusty stands',bad:'rusty, wobbly stands',fixName:'New Stands',fixPhrase:'solid stands full of fans'},{emoji:'🎨',name:'Faded lines',bad:'faded, barely visible court lines',fixName:'Repaint Crew',fixPhrase:'crisp bright court lines'}]},
skate:{label:'Skatepark',emoji:'🛹',thing:'skatepark',base:'a plain concrete lot with one cracked ramp',shot:'Show the whole skatepark from a high angle with skaters in action.',
 nouns:N(['🛹|Half-Pipe|half-pipe','🪜|Stair Set|stair set','🛤️|Rail|handrail','🕳️|Bowl|bowl','🧱|Ledge|ledge','🏞️|Mega Ramp|mega ramp','🎨|Graffiti Wall|graffiti wall','🔊|Speaker Stack|speaker stack','🥤|Smoothie Stand|smoothie stand','💡|Floodlight|floodlight','🪑|Bench|bench','🚿|Water Station|water station','🛖|Pro Shop|pro shop','📸|Camera Tower|camera tower','🎤|Stage|stage','🌴|Palm Tree|palm tree','🔥|Fire Pit|fire pit','🧊|Foam Pit|foam pit','🌉|Bridge Gap|bridge gap','🏆|Trophy Wall|trophy wall','🚌|Skate Bus|skate bus','🪞|Mirror Wall|mirror wall']),
 specials:[['🌋','Lava Bowl','legendary','a bowl filled with glowing lava below the track'],['🚀','Rocket Launch Ramp','legendary','a ramp that launches skaters toward the sky'],['🐊','Alligator Moat','rare','a gap with an alligator pit']],
 duds:[['🛹','One Wheel','a single skateboard wheel'],['🩹','Band-Aid Dispenser','a band-aid dispenser'],['🥔','A Potato','a potato on a rail'],['🧦','Lost Sock','a lost sock']],
 junk:[['🚽','Leaking Porta-Potty','a leaking porta-potty tipping over'],['🪰','Flies Over Smoothie','flies swarming the smoothie stand'],['🤢','Puddle Bowl','a bowl full of green swamp water'],['🐀','Rat Ramp','rats living in the half-pipe'],['🧴','Broken Glass Field','shattered glass across the ground']],
 flaws:[{emoji:'🛹',name:'Cracked ramp',bad:'a ramp with a huge crack',fixName:'Ramp Repair',fixPhrase:'a smooth fresh ramp'},{emoji:'🛤️',name:'Bent rail',bad:'a badly bent rail',fixName:'New Rail',fixPhrase:'a straight shiny rail'},{emoji:'🎨',name:'Faded wall',bad:'a faded, peeling graffiti wall',fixName:'Mural Artists',fixPhrase:'a vivid fresh graffiti wall'},{emoji:'💡',name:'No lights',bad:'broken lights leaving the park dark',fixName:'New Lights',fixPhrase:'bright floodlights'},{emoji:'🌱',name:'Weeds',bad:'weeds growing through the concrete',fixName:'Concrete Crew',fixPhrase:'fresh clean concrete'},{emoji:'🪑',name:'Broken bench',bad:'a broken, collapsed bench',fixName:'New Benches',fixPhrase:'solid new benches'}]},
restaurant:{label:'Restaurant',emoji:'🍽️',thing:'restaurant',base:'a small, plain empty cafe with four wobbly tables',shot:'Show the restaurant interior with the street outside visible through the windows.',
 nouns:N(['🍳|Kitchen|open kitchen','🍷|Bar|bar','🪑|Table|dining table','🛋️|Booth|booth seating','💡|Chandelier|chandelier','🎹|Stage|live music stage','🍰|Dessert Counter|dessert counter','🌿|Patio|patio','🔥|Pizza Oven|pizza oven','🐟|Fish Tank|fish tank','🧑‍🍳|Chef Station|chef station','🍣|Sushi Belt|sushi conveyor belt','🪟|Window|window','🎨|Menu Board|menu board','🚪|Entrance|entrance','🌸|Flower Wall|flower wall','🔊|Sound System|sound system','🛗|Rooftop Lift|rooftop lift','🍾|Wine Wall|wine wall','🧊|Walk-in Fridge|walk-in fridge','🚗|Valet Stand|valet stand','📷|Photo Corner|photo corner']),
 specials:[['🤖','Robot Waiters','legendary','robot waiters gliding between tables'],['🐉','Dragon Grill','legendary','a grill powered by a real dragon'],['🎡','Rotating Dining Room','rare','a slowly rotating dining room']],
 duds:[['🍞','Stale Bread Basket','a basket of stale bread'],['🥄','One Spoon','a single spoon on every table'],['🪰','Single Fly','one fly'],['🥔','Potato Special','a plate with only a potato']],
 junk:[['🪳','Cockroach Kitchen','cockroaches running across the kitchen counters'],['🐀','Rat Chef','a rat in a chef hat on the counter'],['🚽','Leaking Toilet Wall','a leaking toilet pipe dripping onto the dining floor'],['🤢','Mystery Stain Tablecloths','tablecloths with huge mystery stains'],['🪰','Fly Buffet','a buffet swarming with flies']],
 flaws:[{emoji:'🍳',name:'Smoking stove',bad:'a stove pouring out black smoke',fixName:'New Stove',fixPhrase:'a gleaming professional stove'},{emoji:'🪑',name:'Wobbly tables',bad:'wobbly tables propped up with folded paper',fixName:'New Tables',fixPhrase:'solid elegant tables'},{emoji:'💡',name:'Flickering lights',bad:'flickering half-dead lights',fixName:'New Lighting',fixPhrase:'warm perfect lighting'},{emoji:'🪟',name:'Dirty windows',bad:'filthy, greasy windows',fixName:'Window Cleaners',fixPhrase:'spotless windows'},{emoji:'🎨',name:'Wrong menu',bad:'a handwritten menu full of crossed-out items',fixName:'Menu Designer',fixPhrase:'a beautiful printed menu'},{emoji:'🚪',name:'Sticky door',bad:'a front door that is stuck and hanging',fixName:'New Door',fixPhrase:'a grand welcoming door'}]},
park:{label:'Theme Park',emoji:'🎢',thing:'theme park',base:'a small, empty fairground with one tiny carousel',shot:'Show the whole park from a high angle with crowds and rides in motion.',
 nouns:N(['🎢|Roller Coaster|roller coaster','🎡|Ferris Wheel|Ferris wheel','🎠|Carousel|carousel','🌊|Water Ride|water ride','👻|Haunted House|haunted house','🏰|Castle Gate|castle gate','🍿|Snack Stand|snack stand','🎪|Big Top|big top tent','🚂|Park Train|park train','🪂|Drop Tower|drop tower','🛝|Giant Slide|giant slide','🎯|Arcade|arcade','🏊|Wave Pool|wave pool','🎆|Fireworks Stage|fireworks stage','🧸|Mascot Plaza|mascot plaza','🌳|Maze Garden|maze garden','🚤|Log Flume|log flume','🛍️|Gift Shop|gift shop','🎤|Concert Stage|concert stage','🚡|Cable Car|cable car','🪞|Mirror Maze|mirror maze','🏁|Go-Kart Track|go-kart track']),
 specials:[['🦖','Dinosaur Safari Ride','legendary','a ride through a valley of friendly animatronic dinosaurs'],['🚀','Space Launch Coaster','legendary','a coaster that launches through the clouds'],['🍭','Candy Land','rare','a land made entirely of candy']],
 duds:[['🎈','One Balloon','one lonely balloon'],['🎟️','Torn Ticket','a torn ticket'],['🧸','Sad Mascot','a very sad mascot'],['🍬','Single Candy','a single candy']],
 junk:[['🤢','Vomit Bucket Ride','a ride with buckets of sick everywhere'],['🪰','Fly Cotton Candy','a cotton candy stand covered in flies'],['🚽','Overflowing Park Toilets','overflowing park toilets with a river of sludge'],['🐀','Rats On The Carousel','rats riding the carousel'],['🪳','Cockroach Snack Stand','cockroaches on the snack stand']],
 flaws:[{emoji:'🎢',name:'Squeaky coaster',bad:'a coaster with a missing track piece',fixName:'Coaster Engineers',fixPhrase:'a smooth, safe coaster'},{emoji:'🎡',name:'Stuck wheel',bad:'a Ferris wheel stuck at a tilt',fixName:'New Wheel Motor',fixPhrase:'a perfectly turning Ferris wheel'},{emoji:'🎠',name:'Broken carousel',bad:'a carousel with headless horses',fixName:'Horse Restorers',fixPhrase:'a gleaming carousel'},{emoji:'💡',name:'Dead lights',bad:'dead lights across the park',fixName:'New Lights',fixPhrase:'a park glowing with lights'},{emoji:'🎟️',name:'Closed gate',bad:'a rusty ticket gate that will not open',fixName:'New Gate',fixPhrase:'a grand open gate'},{emoji:'🌧️',name:'Constant rain cloud',bad:'a small angry rain cloud over the park',fixName:'Weather Wizard',fixPhrase:'a perfect sunny sky'}]},
zoo:{label:'Zoo',emoji:'🦁',thing:'zoo',base:'a small, empty zoo with one tired goat and a fence',shot:'Show the whole zoo from a high angle with visitors and animals.',
 nouns:N(['🦁|Lion Den|lion den','🐘|Elephant Yard|elephant yard','🦒|Giraffe Tower|giraffe tower','🐧|Penguin Pool|penguin pool','🦜|Aviary|aviary','🐠|Aquarium Tunnel|aquarium tunnel','🦓|Savanna|savanna','🐒|Monkey Island|monkey island','🐊|Reptile House|reptile house','🌳|Rainforest Dome|rainforest dome','🚂|Safari Train|safari train','🍦|Ice Cream Stand|ice cream stand','🛍️|Gift Shop|gift shop','🧑‍⚕️|Animal Hospital|animal hospital','🐼|Panda Bamboo Forest|panda bamboo forest','🐻‍❄️|Arctic Zone|arctic zone','🌉|Treetop Walkway|treetop walkway','🎪|Show Arena|show arena','🐢|Petting Zoo|petting zoo','🦘|Outback Zone|outback zone']),
 specials:[['🐉','Real Dragon Enclosure','legendary','an enclosure with a real friendly dragon'],['🦖','Dinosaur Wing','legendary','a wing with living dinosaurs'],['🦄','Unicorn Meadow','rare','a meadow with glowing unicorns']],
 duds:[['🐐','One Tired Goat','one tired goat'],['🪣','Empty Cage','an empty cage'],['🥕','Single Carrot','a single carrot'],['🐌','A Snail','a snail on a rock']],
 junk:[['💩','Giant Poop Pile','a giant steaming pile of animal poop'],['🪰','Fly Cloud Enclosure','an enclosure swarming with flies'],['🤢','Smelly Mud Pit','a stinking brown mud pit'],['🐀','Rat Infestation','rats running through the visitor paths'],['🚽','Broken Zoo Toilets','overflowing broken toilets']],
 flaws:[{emoji:'🦁',name:'Broken fence',bad:'a broken fence with a hole in it',fixName:'New Fence',fixPhrase:'a strong secure fence'},{emoji:'🌳',name:'Dead trees',bad:'dead bare trees',fixName:'Tree Planters',fixPhrase:'lush green trees'},{emoji:'🐧',name:'Green pond',bad:'a green swampy pond',fixName:'Pond Cleaners',fixPhrase:'a crystal-clear pond'},{emoji:'🧑‍⚕️',name:'Hungry animals',bad:'grumpy hungry animals and empty bowls',fixName:'Feeding Crew',fixPhrase:'happy fed animals'},{emoji:'🚂',name:'Broken train',bad:'a safari train with no wheels',fixName:'Train Repair',fixPhrase:'a shiny working train'},{emoji:'🪧',name:'Wrong signs',bad:'signs with every animal labelled wrong',fixName:'Sign Painters',fixPhrase:'beautiful correct signs'}]},
stadium:{label:'Football Stadium',emoji:'⚽',thing:'football stadium',base:'a small, empty stadium with one stand and patchy grass',shot:'Show the stadium from a high angle on match day with a roaring crowd.',
 nouns:N(['🏟️|Stand|main stand','🌱|Pitch|pitch','📺|Big Screen|big screen','💡|Floodlight|floodlight','🪟|Roof|retractable roof','🛋️|VIP Lounge|VIP lounge','🏆|Trophy Room|trophy room','🚿|Changing Room|changing room','🍔|Food Court|food court','🎶|Fan Zone|fan zone','🚇|Tunnel|player tunnel','📸|Press Box|press box','🥁|Ultras Section|ultras section','⛲|Fountain Plaza|fountain plaza','🛍️|Club Shop|club shop','🚌|Team Bus|team bus','🎤|Announcer Booth|announcer booth','🔥|Flare Show|flare show','🧑‍⚕️|Medical Room|medical room','🪑|Seats|seats']),
 specials:[['🐉','Dragon Mascot','legendary','a fire-breathing dragon mascot above the tunnel'],['🛸','Hovering Pitch','legendary','a pitch that hovers above the ground'],['🌈','Rainbow Roof','rare','a glowing rainbow roof']],
 duds:[['⚽','One Flat Ball','one flat ball'],['🧤','Single Glove','a single goalkeeper glove'],['🥔','Potato','a potato on the centre spot'],['🪣','A Bucket','a bucket by the touchline']],
 junk:[['🤢','Muddy Swamp Pitch','a pitch that is half swamp'],['🚽','Overflowing Stadium Toilets','overflowing toilets leaking into the concourse'],['🪰','Fly Burger Stand','a burger stand covered in flies'],['🐀','Rats In The Stands','rats running under the seats'],['🪳','Cockroach Changing Room','cockroaches in the changing room']],
 flaws:[{emoji:'🌱',name:'Patchy pitch',bad:'a patchy, muddy pitch',fixName:'Groundskeepers',fixPhrase:'a perfect striped pitch'},{emoji:'📺',name:'Broken screen',bad:'a cracked big screen',fixName:'New Screen',fixPhrase:'a giant crystal-clear screen'},{emoji:'💡',name:'Dim lights',bad:'dim flickering floodlights',fixName:'New Floodlights',fixPhrase:'blazing floodlights'},{emoji:'🏟️',name:'Rusty stand',bad:'a rusty wobbly stand',fixName:'New Stand',fixPhrase:'a solid packed stand'},{emoji:'🥅',name:'Torn nets',bad:'goals with torn nets',fixName:'New Goals',fixPhrase:'perfect goals with fresh nets'},{emoji:'🚪',name:'Locked gates',bad:'locked rusty gates',fixName:'New Gates',fixPhrase:'wide open gates'}]}
};
const TYPE_KEYS=Object.keys(TYPES);
const poolSize=k=>TYPES[k].nouns.length*(MODS.common.length+MODS.rare.length+MODS.legendary.length)+TYPES[k].specials.length;
const totalPool=TYPE_KEYS.reduce((a,k)=>a+poolSize(k),0);


/* ================= GAME: Bid & Build ================= */
(function(){
const PTS={common:1,rare:3,legendary:6,dud:0,repair:0,junk:-3};
const art=p=>(/^[aeiou]/i.test(p)?'an ':'a ')+p;
function genItem(S,H,tier){
  const T=TYPES[S.g.build];
  if(Math.random()<.12){
    const sp=T.specials.filter(s=>s[2]===tier&&!H.usedSpecial.has(s[1]));
    if(sp.length){const s=pick(sp);H.usedSpecial.add(s[1]);return{id:'s'+Math.random(),emoji:s[0],name:s[1],tier,phrase:s[3]}}
  }
  let nouns=T.nouns.filter(n=>!H.usedBase.has(n.n));if(!nouns.length){H.usedBase.clear();nouns=T.nouns}
  const n=pick(nouns);
  let mods=MODS[tier].filter(m=>(H.modCount[m]||0)<2);if(!mods.length)mods=MODS[tier];
  const m=pick(mods),[mn,mp]=m.split('|');
  H.usedBase.add(n.n);H.modCount[m]=(H.modCount[m]||0)+1;
  return{id:'g'+Math.random(),emoji:n.e,name:mn+' '+n.n,tier,phrase:art(mp)+' '+n.p};
}
function genJunk(S,H){
  const T=TYPES[S.g.build];
  const left=T.junk.filter(j=>!H.usedJunk.has(j[1]));
  if(left.length&&Math.random()<.5){const j=pick(left);H.usedJunk.add(j[1]);return{id:'j'+Math.random(),emoji:j[0],name:j[1],tier:'junk',junk:true,phrase:j[2]}}
  const n=pick(T.nouns),[bn,bp]=pick(BAD).split('|');
  return{id:'j'+Math.random(),emoji:n.e,name:bn+' '+n.n,tier:'junk',junk:true,phrase:art(bp)+' '+n.p};
}
const pickTier=()=>{const r=Math.random();return r<.5?'common':r<.82?'rare':'legendary'};
function drawItem(S,H){
  const g=S.g;
  if(g.noWant>=3){g.noWant=0;return genJunk(S,H)}
  if(H.repairRounds.length&&g.round>=H.repairRounds[0]&&H.repSkip!==g.round)return{id:'rep'+Math.random(),emoji:'🔧',name:'Repair Crew',tier:'repair',phrase:''};
  if(Math.random()<.2)return genJunk(S,H);
  if(Math.random()<.28)return{id:'box'+Math.random(),box:true,tier:pickTier(),emoji:'🎁',name:'Mystery Box'};
  return genItem(S,H,pickTier());
}
function openBox(S,H,tier){
  const r=Math.random(),T=TYPES[S.g.build];
  if(r<.12){const d=pick(T.duds);return{emoji:d[0],name:d[1],tier:'dud',phrase:d[2]}}
  if(r<.24)return genJunk(S,H);
  return genItem(S,H,tier);
}
const hype=pl=>pl.items.reduce((a,i)=>a+(i.wasted?0:(PTS[i.tier]||0)),0)+(pl.flaw.fixed?3:-3);
function newPl(S,fl){return{cash:S.opts.cash,spins:2,items:[],flaw:{...fl,fixed:false}}}
function lot(S,H){
  const g=S.g;
  g.item=drawItem(S,H);g.seq++;g.sub='auction';
  if(g.pl.every(p=>p.cash<1))return end(S,H);
  AU.start(S,H,{...g.item,forceTurns:false},{starter:g.starter},{
    won:(i,price)=>won(S,H,i,price),
    nobody:()=>{if(g.item.junk)wheel(playing(),'Nobody wants it… the wheel picks who is stuck with it!',t=>take(S,H,t,true));else respin(S,H,true)},
    take:i=>take(S,H,i,false),
    spin:()=>respin(S,H,false)});
}
function respin(S,H,auto){
  const g=S.g;if(g.item.tier==='repair')H.repSkip=g.round;
  if(auto)g.noWant++;
  g.sub='spinning';g.spinAuto=auto;S.deadline=0;publish();
  later(1400,()=>{lot(S,H);publish()});
}
function take(S,H,i,forced){
  const g=S.g,pl=g.pl[i],got={...g.item,fresh:true};
  if(!forced)pl.cash+=BOUNTY;
  pl.items.push(got);
  sold(S,H,{i,price:0,got,box:null,mode:forced?'forced':'took'});
}
function won(S,H,i,price){
  const g=S.g,pl=g.pl[i],it=g.item;
  pl.cash-=price;
  let got={...it},box=null;
  if(it.box){box=it.tier;got=openBox(S,H,it.tier)}
  if(it.tier==='repair'){
    H.repairRounds.shift();
    if(!pl.flaw.fixed){pl.flaw.fixed=true;got={emoji:pl.flaw.emoji,name:'Repair: '+pl.flaw.fixName,tier:'repair',phrase:pl.flaw.fixPhrase}}
    else got={emoji:'🔧',name:'Repair Crew (nothing to fix)',tier:'repair',wasted:true,phrase:''};
  }
  got.fresh=true;pl.items.push(got);
  sold(S,H,{i,price,got,box,mode:null});
}
function sold(S,H,w){S.g.sub='sold';S.g.w=w;setNext(()=>nextRound(S,H),REVEAL_MS+(w.box?1400:0))}
function nextRound(S,H){
  const g=S.g;
  if(g.round>=g.max)return end(S,H);
  g.round++;g.starter=(g.starter+1)%S.players.length;
  g.pl.forEach(p=>p&&p.items.forEach(x=>x.fresh=false));
  lot(S,H);
}
function prompt(S,i){
  const pl=S.g.pl[i],name=S.players[i].name,T=TYPES[S.g.build],order={legendary:0,rare:1,common:2};
  const junk=pl.items.filter(x=>x.tier==='junk');
  const feats=pl.items.filter(x=>!x.wasted&&!['dud','repair','junk'].includes(x.tier)).sort((a,b)=>order[a.tier]-order[b.tier]);
  const duds=pl.items.filter(x=>x.tier==='dud');
  let t=`Create one ultra-detailed, photorealistic image of ${name}'s dream ${T.thing}. It started as ${T.base}, and was upgraded with these features:\n`;
  t+=feats.length?feats.map(x=>`- ${x.phrase}${x.tier==='legendary'?' (the showpiece, make it dramatic)':''}`).join('\n')+'\n':'- nothing fancy at all, it stayed basic\n';
  if(duds.length)t+=`Also, for comedy, it includes: ${duds.map(x=>x.phrase).join('; ')}.\n`;
  if(junk.length)t+=`It is also disgusting in places, and these must be clearly and funnily visible: ${junk.map(x=>x.phrase).join('; ')}.\n`;
  t+=pl.flaw.fixed?`The ${pl.flaw.name.toLowerCase()} was repaired, so it has ${pl.flaw.fixPhrase}.\n`:`One flaw was never fixed and must be clearly visible: ${pl.flaw.bad}.\n`;
  if(S.opts.twist)t+=`Creative twist for the whole scene: ${S.opts.twist}.\n`;
  return t+`${T.shot} Cinematic golden-hour lighting, rich detail, 4K, wide 3:2 composition.`;
}
function end(S,H){
  const g=S.g;
  const rank=playing().map(i=>({i,score:hype(g.pl[i]),label:'hype '+hype(g.pl[i])})).sort((a,b)=>b.score-a.score);
  const cards=playing().map(i=>({title:S.players[i].name+"'s "+TYPES[g.build].label.toLowerCase(),sub:`$${g.pl[i].cash} left · ${esc(g.pl[i].flaw.name)}: ${g.pl[i].flaw.fixed?'fixed ✓':'still broken'}`,chips:g.pl[i].items.map(x=>chip(x.emoji+' '+esc(x.name),'t-'+x.tier)).join(''),pre:prompt(S,i)}));
  finish(rank,{cards,note:'Votes decide the winner. Hype score breaks ties.'});
}
const badge=it=>`<span class="badge ${it.tier}">${it.tier==='repair'?'Repair':it.tier}</span>`;
regGame('build',{
  title:'Bid & Build',emoji:'🏗️',tag:'Bid on mystery upgrades to build the best jet, house, island, zoo…',from:'Our original',
  how:'Every round one upgrade goes up for auction. Mystery boxes hide their contents, junk pays you $3 to take it, and repair crews fix your flaw. At the end everyone votes for the best build and gets an image prompt.',
  vote:true,voteQ:'Whose build is the best?',
  options:[{id:'type',label:'What are you building?',choices:[...TYPE_KEYS.map(k=>[k,TYPES[k].emoji+' '+TYPES[k].label]),['random','🎲 Surprise']],def:'jet'},
    {id:'rounds',label:'Items',choices:[[8,'8'],[12,'12'],[16,'16']],def:12},{id:'cash',label:'Starting cash',choices:[[10,'$10'],[20,'$20'],[50,'$50']],def:20},STYLE_OPT,
    {id:'twist',label:'Twist for the image prompt (optional)',text:true,ph:'e.g. everything is Minecraft style',def:''}],
  start(S,H){
    const build=S.opts.type==='random'?pick(TYPE_KEYS):S.opts.type,T=TYPES[build],fl=shuffle(T.flaws);
    S.g={build,round:1,max:S.opts.rounds,starter:0,seq:0,noWant:0,pl:S.players.map((p,i)=>newPl(S,fl[i%fl.length]))};
    const n=S.players.length,nrep=Math.max(1,Math.min(Math.round(n*.7),Math.floor(S.opts.rounds/2)));
    Object.assign(H,{usedBase:new Set(),modCount:{},usedSpecial:new Set(),usedJunk:new Set(),repSkip:0,repairRounds:Array.from({length:nrep},(_,k)=>2+Math.floor(k*(S.opts.rounds-3)/nrep))});
    lot(S,H);
  },
  addPlayer(S,H,k){S.g.pl[k]=newPl(S,pick(TYPES[S.g.build].flaws));if(S.g.round+2<=S.g.max)H.repairRounds.push(S.g.round+2)},
  handle(S,H,i,a){if(S.g.sub==='auction')AU.handle(S,H,i,a)},
  timeout(S,H){if(S.g.sub==='auction')AU.timeout(S,H)},
  actor(S){return S.g.sub==='auction'?AU.actor(S):-1},
  status(S){return `Item ${S.g.round} of ${S.g.max} · ${TYPES[S.g.build].emoji} ${TYPES[S.g.build].label}`},
  timerLabel(S){const k=AU.actor(S);return k>=0&&S.players[k]?S.players[k].name+(S.g.au.style==='sealed'?' still choosing':"'s turn"):''},
  pline(S,i){const pl=S.g.pl[i],au=S.g.au;if(!pl)return{};return{right:'$'+pl.cash,sub:`${pl.items.length} item${pl.items.length===1?'':'s'} · ${pl.flaw.fixed?'✅':'❌'+pl.flaw.emoji}`,hl:S.g.sub==='auction'&&AU.actor(S)===i,dim:S.g.sub==='auction'&&au&&au.passed[i],lead:S.g.sub==='auction'&&au&&au.bidder===i}},
  renderSide(S,v){
    const pl=S.g.pl[v];if(!pl)return;const f=pl.flaw;
    paint($('#side'),'b|'+v+'|'+pl.items.length+'|'+pl.cash+'|'+pl.spins+'|'+f.fixed,`<div class="pname">${esc(S.players[v].name)}</div><div class="big">$${pl.cash}</div><small>🌀 ${pl.spins} spin${pl.spins===1?'':'s'} left</small>
      <div class="flaw ${f.fixed?'ok':''}">${f.emoji} ${esc(f.name)} — <b>${f.fixed?'fixed ✓':'unfixed'}</b></div><small>Their ${TYPES[S.g.build].label.toLowerCase()} so far</small>
      <div class="chips">${pl.items.length?pl.items.map(x=>chip(x.emoji+' '+esc(x.name)+(x.wasted?' (not needed)':''),'t-'+x.tier+(x.fresh?' new':''))).join(''):'<small>Nothing yet…</small>'}</div>`);
  },
  render(S,i){
    const g=S.g,st=$('#stage');
    this.renderSide(S,viewIdx());
    if(g.sub==='spinning'){
      if(paint(st,'spin'+g.seq,`<div class="item spinning"><div class="em" id="itemEm">🎁</div><h2>${g.spinAuto?'Nobody wanted it…':'Spinning for a new item…'}</h2></div>`)){
        sfx.spin();const pool=TYPES[g.build].nouns.map(n=>n.e);clearInterval(st._iv);st._iv=setInterval(()=>{const e=$('#itemEm');if(e)e.textContent=pick(pool);else clearInterval(st._iv)},90)}
      return;
    }
    if(g.sub==='sold'){
      const w=g.w,nm=`<span>${esc(S.players[w.i].name)}</span>`;
      const who=w.mode==='forced'?`${nm} is stuck with it 😬`:w.mode==='took'?`${nm} took it for +$${BOUNTY}`:`${nm} won it for $${w.price}`;
      const fin=()=>{const x=w.got;const rep=x.tier==='repair'?(x.wasted?'<p class="hint">Flaw was already fixed, so that was wasted.</p>':'<p class="hint">Flaw fixed! ✓</p>'):'';
        st.innerHTML=soldHTML(S,who,'',`<div class="item rise"><div class="em">${x.emoji}</div><h2>${esc(x.name)}</h2>${badge(x)}${rep}</div>`);bindNext(st);
        x.tier==='legendary'?sfx.big():x.tier==='junk'?sfx.bad():sfx.sold()};
      if(st._key!=='sold'+g.seq){st._key='sold'+g.seq;clearInterval(st._iv);
        if(w.box){st.innerHTML=`<div class="sold">${who}</div><div class="item shake"><div class="em">🎁</div><h2>Opening the box…</h2></div>`;sfx.spin();clearTimeout(st._t);st._t=setTimeout(fin,1200)}else fin()}
      return;
    }
    const it=g.item;
    const hint=it.junk?`<p class="hint">💩 Nobody wants this. Take it for a $${BOUNTY} bounty, or pass. If everybody passes, the wheel picks a victim.</p>`
      :it.tier==='repair'?`<p class="hint">Fixes the <b>winner's</b> flaw. Useless if yours is already fixed.</p>`
      :it.box?`<p class="hint">Contents hidden until someone wins it. ${it.tier==='legendary'?'Could be a legend…':it.tier==='rare'?'Probably good.':'Maybe a dud, maybe junk.'}</p>`:'';
    paint(st,'lot'+g.seq,`<div class="item rise"><div class="em">${it.emoji}</div><h2>${esc(it.name)}</h2>${badge(it)}${hint}</div><div id="ctl"></div>`);
    clearInterval(st._iv);
    AU.controls(S,i,$('#ctl'),{zeroHint:'Nobody has bid. Open the bidding, pass, or spin. If everybody passes it re-spins free.'});
  }
});
})();
