import { LevelConfig, DictionaryItem, UnderdogStory, WorldCupLegend, QuizQuestion, RecommendedTeam } from './types';

export const NOOB_LEVELS: LevelConfig[] = [
  {
    id: 'level0',
    title: 'The "What Is Offside?" Level',
    badge: '⚽ Toddler',
    subtitle: 'Absolute zero football knowledge.',
    description: 'You think "football" is only played with helmets, or you confuse the World Cup with the Super Bowl. No judgment here. Let\'s build your knowledge from scratch.'
  },
  {
    id: 'level1',
    title: 'The "I Know Messi" Level',
    badge: '🏆 Casual Fan',
    subtitle: 'You watch the finals for the drama.',
    description: 'You recognize Messi, Ronaldo, and maybe Neymar. You know the players run a lot but aren\'t sure why a referee suddenly blows a whistle and everyone starts crying.'
  },
  {
    id: 'level2',
    title: 'The "Watch Party Survivor" Level',
    badge: '🔥 Smart Tactician',
    subtitle: 'You want to sound like an expert.',
    description: 'You know the basic rules, but you want to understand the deeper tactical drama, historical rivalries, and have custom cheat-sheet facts to sound like a genius in front of your friends.'
  }
];

export const DICTIONARY_ITEMS: DictionaryItem[] = [
  {
    term: 'Offside Rule',
    pronunciation: '/ɒfˈsaɪd/',
    literalMeaning: 'Being nearer to the opponent\'s goal-line than both the ball and the second-last opponent.',
    noobTranslation: 'No "cherry-picking" or camping behind the defense. You cannot just stand right next to the goalie and wait for a long pass. When your teammate kicks the ball to you, there must be at least two defenders (usually the goalkeeper and one defender) between you and the goal.',
    category: 'Rules',
    example: '“Why is that goal cancelled? Ah, he was offside when the pass was made. He was too eager!”'
  },
  {
    term: 'Group of Death',
    pronunciation: '/ɡruːp ɒv dɛθ/',
    literalMeaning: 'A group in a multi-stage tournament which is unusually competitive because the number of strong teams exceeds the qualifying spots.',
    noobTranslation: 'The "Hunger Games" section of the tournament. When 3 or 4 powerhouse nations get randomly drawn into the same 4-team group (where only top 2 survive), meaning a world giant is guaranteed to go home crying within the first week.',
    category: 'Slang',
    example: '“Group E has Spain, Germany, Japan, and Costa Rica? That is absolute Group of Death material.”'
  },
  {
    term: 'Park the Bus',
    pronunciation: '/pɑːrk ðə bʌs/',
    literalMeaning: 'An ultra-defensive strategy where almost all outfield players stay behind the ball and defend.',
    noobTranslation: 'Imagine putting 10 giant guys in a wall right in front of your goal and refusing to attack. It is highly criticized for being "boring," but underdogs use it to survive against massive teams. They literally park an imaginary bus in front of the goal.',
    category: 'Tactics',
    example: '“Greece won the Euros by parking the bus for 90 minutes every single game, and it was glorious frustration.”'
  },
  {
    term: 'Clean Sheet',
    pronunciation: '/kliːn ʃiːt/',
    literalMeaning: 'A game in which a goalkeeper or team concedes zero goals.',
    noobTranslation: 'Nothing to do with laundry. It means keeping a perfect score of zero goals on the opponent\'s board. In the old days, reporters wrote scores on sheets of paper, and if you conceded no goals, the sheet stayed clean of ink.',
    category: 'Slang',
    example: '“Our goalkeeper made five incredible saves to keep a clean sheet today!”'
  },
  {
    term: 'Panenka',
    pronunciation: '/pəˈnɛŋkə/',
    literalMeaning: 'A technique used in penalty kicks where the kicker gives a subtle dink to the sub-center of the goal.',
    noobTranslation: 'The ultimate soccer "disrespect" move. During a high-pressure penalty kick, goalkeepers always dive left or right. Instead of blasting the ball, the kicker gently chips it right down the middle while the goalie is already flying sideways. High risk, maximum humiliation.',
    category: 'Tactics',
    example: '“Zidane scored a Panenka in a World Cup Final against Buffon. The absolute nerves of steel!”'
  },
  {
    term: 'Cap',
    pronunciation: '/kæp/',
    literalMeaning: 'An appearance of a player in an international game.',
    noobTranslation: 'Not a baseball cap. In the early days of football in Britain, players were given actual physical caps to wear for every international game they played. The physical caps are mostly gone, but the word stayed. 100 caps = played 100 times for their country.',
    category: 'Culture',
    example: '“Harry Kane has over 100 caps for England and has scored over 60 goals.”'
  },
  {
    term: 'The Brace',
    pronunciation: '/ðə breɪs/',
    literalMeaning: 'Scoring two goals in a single match.',
    noobTranslation: 'When a player scores twice in the same game. It comes from an old hunting term where a pair of shot birds was called a "brace".',
    category: 'Slang',
    example: '“Mbappé secured a brilliant brace in the first half to shock the defenders.”'
  },
  {
    term: 'Tiki-Taka',
    pronunciation: '/ˌtɪki ˈtɑːkə/',
    literalMeaning: 'A style of play characterized by short passing and movement.',
    noobTranslation: 'Hypnotizing the opponent with 1,000 short, rapid-fire passes. It looks like a giant game of "keep-away." The opponent gets so dizzy and exhausted from chasing the ball that they eventually fall asleep, allowing a stealthy strike.',
    category: 'Tactics',
    example: '“Spain dominated the world between 2008 and 2012 by boring opponents to death with Tiki-Taka.”'
  }
];

export const UNDERDOG_STORIES: UnderdogStory[] = [
  {
    year: '2026',
    host: 'USA, Canada & Mexico',
    team: 'Norway',
    nickname: 'The Talismanic Wildcard',
    achievement: 'Tested Individual vs. Untested Collective',
    narrative: 'Norway enters the tournament carrying the storyline of the "tested individual vs. the untested collective." Norway has spent a generation on the periphery of global football, suffering a generation-long tournament drought. However, they have entered a brand-new golden era. Their wildcard status is completely anchored by their superstar striker, Erling Haaland. While Haaland has shattered every imaginable scoring record at the club level with Manchester City, he has never played on the international tournament stage.',
    whyCare: 'Norway presents a fascinating study in narrative burden. They boast world-class individual brilliance but remain largely unproven as a collective against heavyweights like France. Their success hinges entirely on tactical synergy: can a team of mid-tier players mentally elevate themselves to match the standard of a singular, world-class leader?',
    interactiveAction: 'Haaland Shot Power Meter'
  },
  {
    year: '2022',
    host: 'Qatar',
    team: 'Morocco',
    nickname: 'The Atlas Lions',
    achievement: '4th Place (First African Semifinalist)',
    narrative: 'No African or Arab country had ever reached a World Cup semifinal. Facing a historic mountain, Morocco formed an unbreakable defensive fortress. Supported by a roaring, passionate stadium of fans that sounded like a colossal pride of lions, they defeated European titans Belgium, Spain, and Portugal, conceding only a single own-goal all the way to the Semis!',
    whyCare: 'It showed that football is no longer dominated solely by Europe and South America. They proved that heart, defensive organization, and global diaspora unity can rewrite football history books.',
    interactiveAction: 'Moroccan Stadium Wave'
  },
  {
    year: '2018',
    host: 'Russia',
    team: 'Croatia',
    nickname: 'Kockasti (The Checkereds)',
    achievement: 'Runners-up (Fought through three overtimes)',
    narrative: 'A nation of just 4 million people, Croatia had to play the equivalent of an extra whole game. In the knockouts, they went to extra-time (120 minutes) and penalty shootouts in THREE consecutive games back-to-back. While other teams were exhausted, the Croatians, led by general Luka Modrić, simply refused to stop running until they reached the Final.',
    whyCare: 'The ultimate tale of mental resilience. They proved that physical exhaustion is mostly in the mind when you are playing for the souls of your countrymen.',
    interactiveAction: 'Heartbeat Monitor'
  },
  {
    year: '2016-2018',
    host: 'France Euro & Russia WC',
    team: 'Iceland',
    nickname: 'Our Boys',
    achievement: 'Smallest nation to ever qualify (Pop. 330,000)',
    narrative: 'Iceland qualified for the World Cup with a population smaller than a minor city in other countries. Their manager, Heimir Hallgrímsson, was a part-time dentist! Their goalkeeper was a professional filmmaker who directed the Icelandic Eurovision entry. They shocked the world by drawing with Messi\'s Argentina, fueled by their terrifying, synchronized "Viking Clap!"',
    whyCare: 'It represents the pure romantic essence of amateur spirit beating multi-million dollar football systems. Friends, community members, and a dentist standing toe-to-toe with the world\'s billionaires.',
    interactiveAction: 'Viking Clap'
  },
  {
    year: '2002',
    host: 'South Korea & Japan',
    team: 'South Korea',
    nickname: 'The Red Devils',
    achievement: '4th Place (Unprecedented Asian Semis)',
    narrative: 'Under Coach Guus Hiddink, South Korea turned their home ground into a red-colored pressure cooker. Backed by "The Red Devils" (seven million citizens cheering in city plazas), they defeated giants Italy and Spain with extreme high-pressing stamina, running like athletes possessed. It remains the most raucous and energetic home campaign in sports history.',
    whyCare: 'It showed the absolute mind-altering superpower of home crowd energy, completely altering what was thought possible for Asian soccer.',
    interactiveAction: 'Red Devils Roar'
  }
];

export const WORLD_CUP_LEGENDS: WorldCupLegend[] = [
  {
    name: 'Lionel Messi',
    country: 'Argentina',
    era: 'The Last Dance 🌅',
    trophies: 1,
    vibe: 'Completed Symphony 🐐',
    claimToFame: 'The undisputed modern GOAT seeking one final, heroic curtain call at age 39.',
    noobFact: 'He conquered the sport in 2022 by winning Qatar. If he plays in 2026, he will be the first player in history to participate in six different World Cups. This is truly the ultimate victory lap.',
    cheatSheetQuote: '“Messi has already completed football, but seeing him guide the next generation in the 2026 atmosphere is pure sport poetry.”'
  },
  {
    name: 'Cristiano Ronaldo',
    country: 'Portugal',
    era: 'The Last Dance 🌅',
    trophies: 0,
    vibe: 'Relentless Goal Machine 🤖',
    claimToFame: 'The greatest goalscoring machine in international soccer history seeking his missing crown at age 41.',
    noobFact: 'He has scored in 5 different World Cups but has never reached the final. He holds the record for most international goals in human history (over 130). He is the ultimate specimen of physical longevity.',
    cheatSheetQuote: '“Ronaldo at 41 is a scientific anomaly. He doesn\'t need to run 12km a game; his mere presence keeps two defenders frozen in fear.”'
  },
  {
    name: 'Bukayo Saka',
    country: 'England',
    era: 'Prime Contender ⚡',
    trophies: 0,
    vibe: 'Little Chilli 🌶️',
    claimToFame: 'England\'s electric right-winger and the heart of their new Golden Generation.',
    noobFact: 'His nickname is "Little Chilli" (given to him by a teammate because of his spicy dribbling). He overcame crushing penalty heartbreak in Euro 2020 to become England\'s most reliable big-game player.',
    cheatSheetQuote: '“Saka doesn\'t just hug the touchline; his spatial awareness in half-spaces is the reason England\'s attack is so lethal.”'
  },
  {
    name: 'Christian Pulisic',
    country: 'USA',
    era: 'The Host Star 🦅',
    trophies: 0,
    vibe: 'Captain America 🇺🇸',
    claimToFame: 'The undisputed talisman of the United States as they host the biggest tournament ever on home soil.',
    noobFact: 'Before turning 21, he became the most expensive North American player in history. He famously scored a goal for the USA while colliding full-body with the opposing goalkeeper, proving he will literally sacrifice his body for his country.',
    cheatSheetQuote: '“Pulisic playing on home soil with this energetic US squad is the exact kind of high-octane American dream sports movie we\'ve been waiting for.”'
  },
  {
    name: 'Florian Wirtz',
    country: 'Germany',
    era: 'Gen Z Maestro 🪄',
    trophies: 0,
    vibe: 'The Mind Palace 🧠',
    claimToFame: 'The futuristic playmaker who won a historic undefeated Bundesliga title with Bayer Leverkusen.',
    noobFact: 'He is famous for scoring a goal for Germany in just 7 seconds from kickoff! He plays with a level of calm, calculated IQ that makes professional veteran defenders look like they are playing in slow motion.',
    cheatSheetQuote: '“Wirtz\'s turn on the half-turn is soccer\'s version of absolute chess. He sees the third pass before his teammate has even kicked the first.”'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "It is Saturday, and your team is down 1-0 with 5 minutes left on the clock. What is your emotional vibe?",
    options: [
      { text: "Absolute hyper-passion. Scream, wave arms, cry, pray to football gods.", teamKey: "argentina", vibe: "passionate" },
      { text: "Cool, calm, collective. Trust the master system, we will score exactly at 89:30.", teamKey: "germany", vibe: "disciplined" },
      { text: "We do not mind losing, as long as we look absolutely beautiful trying to pass the ball.", teamKey: "brazil", vibe: "creative" },
      { text: "We are the underdogs. We will run until our lungs explode and steal a 91st-minute counter goal.", teamKey: "croatia", vibe: "resilient" },
      { text: "Clean up the stadium trash first, bow respectfully, then hit them with extreme tactical efficiency.", teamKey: "japan", vibe: "tactical" }
    ]
  },
  {
    id: 2,
    text: "Pick your ideal weekend aesthetic from below:",
    options: [
      { text: "Samba, carnival drums, sunshine, and wearing colorful jerseys.", teamKey: "brazil", vibe: "creative" },
      { text: "Organizing your desk, setting reminders, and checking off tasks perfectly.", teamKey: "germany", vibe: "disciplined" },
      { text: "High-octane opera, dramatic monologues, and eating an absolute mountain of grilled steak.", teamKey: "argentina", vibe: "passionate" },
      { text: "Sitting silently in a rocky coast, drinking coffee, knowing you can survive any storm.", teamKey: "croatia", vibe: "resilient" },
      { text: "Stealthy sushi bar, perfect etiquette, high technology, and futuristic neon signs.", teamKey: "japan", vibe: "tactical" }
    ]
  },
  {
    id: 3,
    text: "How do you respond when people criticize you or say you can't win?",
    options: [
      { text: "I smile and do a double backflip over their expectations.", teamKey: "brazil", vibe: "creative" },
      { text: "I do not care about opinions. My spreadsheet predicted I will succeed anyway.", teamKey: "germany", vibe: "disciplined" },
      { text: "I take it personally, write an angry anthem about them, and win to spite them.", teamKey: "argentina", vibe: "passionate" },
      { text: "I ignore it. We survived a war and three overtimes; your words cannot hurt me.", teamKey: "croatia", vibe: "resilient" },
      { text: "I study their weaknesses in silence, take detailed notes, and out-plan them.", teamKey: "japan", vibe: "tactical" }
    ]
  },
  {
    id: 4,
    text: "What is your stance on 'defending' in life or soccer?",
    options: [
      { text: "Defending? Boring. Attack is the only art form that exists.", teamKey: "brazil", vibe: "creative" },
      { text: "Defending must be coordinated like gears in a high-efficiency Mercedes-Benz factory.", teamKey: "germany", vibe: "disciplined" },
      { text: "Defending is an emotional blood bath. I will slide tackle anyone who looks at my keeper.", teamKey: "argentina", vibe: "passionate" },
      { text: "We will defend with a human wall for 120 minutes, then beat you in a cold penalty shootout.", teamKey: "croatia", vibe: "resilient" },
      { text: "Perform a chess-like offside trap that instantly intercepts the ball without physical combat.", teamKey: "japan", vibe: "tactical" }
    ]
  },
  {
    id: 5,
    text: "If you had a superpower, what would it be?",
    options: [
      { text: "Unbelievable gravity-defying dancing ankles (Unstoppable Dribbling).", teamKey: "brazil", vibe: "creative" },
      { text: "Predicting the future up to 10 seconds ahead (Tactical Telepathy).", teamKey: "japan", vibe: "tactical" },
      { text: "Infinite lung capacity and never feeling physical exhaustion.", teamKey: "croatia", vibe: "resilient" },
      { text: "Channelling divine energy to score from impossible distances, defying physics.", teamKey: "argentina", vibe: "passionate" },
      { text: "Operating perfectly under high-stress crisis without a single mistake.", teamKey: "germany", vibe: "disciplined" }
    ]
  }
];

export const RECOMMENDED_TEAMS: RecommendedTeam[] = [
  {
    key: "brazil",
    name: "The Samba Artists (Brazil)",
    nickname: "Seleção Canarinha",
    vibeDescription: "You play with joy, flair, and beautiful chaos. You hate boring defensive sports; for you, football is a samba dance on grass.",
    whySupport: "They have won 5 World Cups (more than anyone else). They are the spiritual heart of football. If you support Brazil, you support soccer as a beautiful art form.",
    signaturePlayer: "Vinícius Júnior / Neymar / Pelé",
    colors: "from-yellow-400 to-green-600 border-yellow-500",
    bgGradient: "bg-radial from-yellow-100 to-yellow-550 dark:from-yellow-950 dark:to-green-950",
    badge: "🇧🇷 Samba"
  },
  {
    key: "germany",
    name: "The Machine (Germany)",
    nickname: "Die Mannschaft",
    vibeDescription: "You are disciplined, ruthless, and highly structured. You don't rely on luck or messy emotions; you rely on systemic perfection.",
    whySupport: "They are 4-time champions and famous for being absolute tournament powerhouses. If you support Germany, you represent reliability, legendary efficiency, and terrifying focus.",
    signaturePlayer: "Jamal Musiala / Thomas Müller",
    colors: "from-gray-100 to-neutral-900 border-white",
    bgGradient: "bg-radial from-neutral-800 to-black",
    badge: "🇩🇪 Die Maschine"
  },
  {
    key: "argentina",
    name: "The Drama & Passion Kings (Argentina)",
    nickname: "La Albiceleste",
    vibeDescription: "You represent pure, raw, poetic emotion. Every game is a theatrical opera of tears, fights, genius plays, and ultimate redemption arches.",
    whySupport: "The reigning champions of Messi and Maradona. The fans are the loudest in the world, treating every match like a sacred religion. Perfect if you love high-stakes cinematic stories.",
    signaturePlayer: "Lionel Messi / Diego Maradona",
    colors: "from-sky-450 to-sky-600 border-sky-400",
    bgGradient: "bg-radial from-sky-950 to-neutral-950",
    badge: "🇦🇷 Albiceleste"
  },
  {
    key: "croatia",
    name: "The Iron Survivors (Croatia)",
    nickname: "Vatreni (The Blazers)",
    vibeDescription: "You are tough, unbreakable, and perform best when your back is completely against the wall. You refuse to surrender, no matter the odds.",
    whySupport: "A tiny nation that punches way above its weight. They survived three consecutive extra-times in 2018. Perfect if you love a team that out-works and out-grits multi-billion dollar rosters.",
    signaturePlayer: "Luka Modrić",
    colors: "from-red-600 to-white border-red-500",
    bgGradient: "bg-radial from-rose-950 to-neutral-950",
    badge: "🇭🇷 Vatreni"
  },
  {
    key: "japan",
    name: "The Respectful Samurai (Japan)",
    nickname: "Samurai Blue",
    vibeDescription: "You are tactical, incredibly organized, polite, and respect your rivals. You strike with lightning speed when others underestimate you.",
    whySupport: "Known for brilliant clinical counterattacks, defeating Germany and Spain in 2022. Their fans are world-famous for cleaning up the stadiums after games. High speed, high honor, great tactics.",
    signaturePlayer: "Kaoru Mitoma",
    colors: "from-blue-600 to-teal-500 border-blue-400",
    bgGradient: "bg-radial from-blue-950 to-slate-950",
    badge: "🇯🇵 Samurai Blue"
  }
];
