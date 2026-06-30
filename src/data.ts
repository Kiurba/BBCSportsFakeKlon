import { Match, Story, GroupData, PollOption, Comment, Player } from './types';

// Helper to create mock lineups
const createLineup = (players: string[], team: string): Player[] => {
  const positions: ('GK' | 'DEF' | 'MID' | 'FWD')[] = ['GK', 'DEF', 'DEF', 'DEF', 'DEF', 'MID', 'MID', 'MID', 'FWD', 'FWD', 'FWD'];
  return players.map((name, index) => ({
    name,
    number: index === 0 ? 1 : [10, 7, 9, 8, 11, 4, 5, 2, 3, 6, 14, 17, 18, 20, 21, 22][index] || index + 2,
    position: positions[index] || 'MID'
  }));
};

export const initialMatches: Match[] = [
  {
    id: 'm1',
    teamA: 'Argentina',
    teamB: 'France',
    teamACode: 'ARG',
    teamBCode: 'FRA',
    scoreA: 2,
    scoreB: 1,
    time: "74'",
    status: 'LIVE',
    group: 'Group C',
    events: [
      { id: 'e1', type: 'goal', minute: 23, player: 'Lionel Messi', detail: 'Penalty', team: 'A' },
      { id: 'e2', type: 'goal', minute: 36, player: 'Angel Di Maria', detail: 'Assist by Mac Allister', team: 'A' },
      { id: 'e3', type: 'card-yellow', minute: 55, player: 'Rodrigo De Paul', team: 'A' },
      { id: 'e4', type: 'goal', minute: 68, player: 'Kylian Mbappé', detail: 'Penalty', team: 'B' },
      { id: 'e5', type: 'sub', minute: 71, player: 'Marcus Thuram', detail: 'In for Giroud', team: 'B' }
    ],
    stats: {
      possession: [52, 48],
      shots: [14, 11],
      shotsOnTarget: [6, 4],
      fouls: [12, 14],
      yellowCards: [1, 2],
      redCards: [0, 0],
      passes: [480, 440]
    },
    lineups: {
      teamA: createLineup(['E. Martínez', 'N. Molina', 'C. Romero', 'N. Otamendi', 'N. Tagliafico', 'R. De Paul', 'E. Fernández', 'A. Mac Allister', 'L. Messi', 'J. Álvarez', 'A. Di María'], 'ARG'),
      teamB: createLineup(['H. Lloris', 'J. Koundé', 'R. Varane', 'D. Upamecano', 'T. Hernández', 'A. Tchouaméni', 'A. Rabiot', 'A. Griezmann', 'O. Dembélé', 'O. Giroud', 'K. Mbappé'], 'FRA')
    }
  },
  {
    id: 'm2',
    teamA: 'Spain',
    teamB: 'Japan',
    teamACode: 'ESP',
    teamBCode: 'JPN',
    scoreA: 0,
    scoreB: 0,
    time: 'HT',
    status: 'HT',
    group: 'Group E',
    events: [
      { id: 'e6', type: 'card-yellow', minute: 30, player: 'Ko Itakura', team: 'B' },
      { id: 'e7', type: 'card-yellow', minute: 42, player: 'Gavi', team: 'A' }
    ],
    stats: {
      possession: [68, 32],
      shots: [7, 3],
      shotsOnTarget: [2, 1],
      fouls: [6, 11],
      yellowCards: [1, 1],
      redCards: [0, 0],
      passes: [390, 180]
    },
    lineups: {
      teamA: createLineup(['Unai Simón', 'C. Azpilicueta', 'Rodri', 'Aymeric Laporte', 'Jordi Alba', 'Sergio Busquets', 'Gavi', 'Pedri', 'Ferran Torres', 'Alvaro Morata', 'Dani Olmo'], 'ESP'),
      teamB: createLineup(['Shuichi Gonda', 'Miki Yamane', 'Ko Itakura', 'Maya Yoshida', 'Yuto Nagatomo', 'Wataru Endo', 'Hidemasa Morita', 'Junya Ito', 'Daichi Kamada', 'Yuki Soma', 'Ayase Ueda'], 'JPN')
    }
  },
  {
    id: 'm3',
    teamA: 'England',
    teamB: 'USA',
    teamACode: 'ENG',
    teamBCode: 'USA',
    scoreA: 3,
    scoreB: 0,
    time: 'FT',
    status: 'FT',
    group: 'Group B',
    events: [
      { id: 'e8', type: 'goal', minute: 18, player: 'Marcus Rashford', detail: 'Freekick', team: 'A' },
      { id: 'e9', type: 'goal', minute: 51, player: 'Phil Foden', detail: 'Assist by Kane', team: 'A' },
      { id: 'e10', type: 'sub', minute: 65, player: 'Jordan Henderson', detail: 'In for Bellingham', team: 'A' },
      { id: 'e11', type: 'goal', minute: 68, player: 'Marcus Rashford', detail: 'Solo goal', team: 'A' }
    ],
    stats: {
      possession: [56, 44],
      shots: [15, 8],
      shotsOnTarget: [8, 2],
      fouls: [9, 10],
      yellowCards: [0, 1],
      redCards: [0, 0],
      passes: [520, 410]
    },
    lineups: {
      teamA: createLineup(['Jordan Pickford', 'Kyle Walker', 'John Stones', 'Harry Maguire', 'Luke Shaw', 'Declan Rice', 'Jude Bellingham', 'Mason Mount', 'Bukayo Saka', 'Harry Kane', 'Marcus Rashford'], 'ENG'),
      teamB: createLineup(['Matt Turner', 'Sergiño Dest', 'Walker Zimmerman', 'Tim Ream', 'Antonee Robinson', 'Tyler Adams', 'Yunus Musah', 'Weston McKennie', 'Timothy Weah', 'Josh Sargent', 'Christian Pulisic'], 'USA')
    }
  },
  {
    id: 'm4',
    teamA: 'Brazil',
    teamB: 'Germany',
    teamACode: 'BRA',
    teamBCode: 'GER',
    scoreA: 2,
    scoreB: 1,
    time: 'FT',
    status: 'FT',
    group: 'Final',
    events: [
      { id: 'e12', type: 'goal', minute: 31, player: 'Thomas Müller', detail: 'Assist by Kimmich', team: 'B' },
      { id: 'e13', type: 'goal', minute: 63, player: 'Neymar Jr', detail: 'Penalty', team: 'A' },
      { id: 'e14', type: 'card-yellow', minute: 82, player: 'Antonio Rüdiger', team: 'B' },
      { id: 'e15', type: 'goal', minute: 89, player: 'Vinícius Jr.', detail: 'Sensational Volley', team: 'A' }
    ],
    stats: {
      possession: [54, 46],
      shots: [18, 12],
      shotsOnTarget: [9, 5],
      fouls: [8, 15],
      yellowCards: [1, 3],
      redCards: [0, 0],
      passes: [540, 460]
    },
    lineups: {
      teamA: createLineup(['Alisson', 'Danilo', 'Thiago Silva', 'Marquinhos', 'Alex Sandro', 'Casemiro', 'Lucas Paquetá', 'Neymar Jr', 'Raphinha', 'Richarlison', 'Vinícius Jr.'], 'BRA'),
      teamB: createLineup(['Manuel Neuer', 'Thilo Kehrer', 'Niklas Süle', 'Antonio Rüdiger', 'David Raum', 'Joshua Kimmich', 'Leon Goretzka', 'Ilkay Gündogan', 'Serge Gnabry', 'Thomas Müller', 'Jamal Musiala'], 'GER')
    }
  },
  {
    id: 'm5',
    teamA: 'Portugal',
    teamB: 'Uruguay',
    teamACode: 'POR',
    teamBCode: 'URU',
    scoreA: 0,
    scoreB: 0,
    time: '18:00',
    status: 'UPCOMING',
    group: 'Group H',
    events: [],
    stats: {
      possession: [50, 50],
      shots: [0, 0],
      shotsOnTarget: [0, 0],
      fouls: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0],
      passes: [0, 0]
    },
    lineups: {
      teamA: createLineup(['Diogo Costa', 'João Cancelo', 'Pepe', 'Rúben Dias', 'Nuno Mendes', 'Rúben Neves', 'William Carvalho', 'Bruno Fernandes', 'Bernardo Silva', 'Cristiano Ronaldo', 'João Félix'], 'POR'),
      teamB: createLineup(['Sergio Rochet', 'José María Giménez', 'Diego Godín', 'Sebastián Coates', 'Guillermo Varela', 'Federico Valverde', 'Rodrigo Bentancur', 'Matías Vecino', 'Mathías Olivera', 'Darwin Núñez', 'Edinson Cavani'], 'URU')
    }
  }
];

export const initialStories: Story[] = [
  {
    id: 's-breaking',
    title: 'CHAMPIONS RISE: BRAZIL STUN GERMANY IN FINALS',
    summary: 'A late wonder-goal from Vinícius Jr. secures a historic 2-1 victory at the Lusail Stadium, sending fans into a frenzy across the globe.',
    category: 'BREAKING',
    time: 'Just now',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXqBYEKRjPR4SeZzuIn6AJQkAQGhEfisRkYNKNQV6KyH0ANMGiqBweIWBEk5W3bzXP-HN6dYKHjrhi4r7WwknGddM0Nw6_ZAfgibVJcWFLzJubXgXhOedWar6X-Rt9cFluy8GG9cgLCT0Pig7E5WFJb18BSBMh2BcPRemt_F1uHcGtrkA1y7jnDXIxHUSkHRYa6F4uRCFG2DIu_NZOzUzQembult30kJ__1SyTpyej2d7DHhdkSTBRBZZnsQpubiGSQKaxXFRBwqc',
    content: `Brazil have been crowned champions of the world for a record-extending sixth time after a dramatic 2-1 victory over Germany in a pulsating final at Lusail Stadium.

In what will be remembered as one of the most intense tactical battles in modern football history, it was Real Madrid star Vinícius Jr. who delivered the knockout blow in the 89th minute. Latched onto a chipped pass from Neymar Jr, Vinícius struck a sensational, high-precision volley that rocketed into the top-right corner, leaving German goalkeeper Manuel Neuer completely helpless.

Germany had taken an early lead in the 31st minute when Joshua Kimmich picked out Thomas Müller inside the box, who headed it into the bottom corner. Brazil found themselves frustrated by Germany's compact low block for much of the game.

The turning point came in the 63rd minute when Richarlison was brought down in the box by Antonio Rüdiger. Neymar Jr. stepped up under astronomical pressure and coolly dispatched the penalty, sending Neuer the wrong way to draw Brazil level.

From there, the momentum swung entirely in Brazil's favor. As the game looked destined for extra time, Vinícius Jr. wrote his name into World Cup folklore with an unforgettable piece of individual brilliance.

Brazil manager Dorival Júnior remarked after the match: "We showed the resilience of champions. This team has worked tirelessly for four years, and today they reap the ultimate reward. Vinícius's goal was pure Brazilian art."

German captain Joshua Kimmich was left devastated: "To lose it so late hurts incredibly. We played a disciplined game and had our opportunities, but we let them find a moment of space and they punished us."`,
    comments: [
      { id: 'c1', author: 'SambaFootball_99', avatar: '🇧🇷', text: 'HEXA!!! What a spectacular goal from Vini! The world is ours again!', time: '10m ago', likes: 254 },
      { id: 'c2', author: 'TacticalMinds', avatar: '⚽', text: 'Dorival got his substitutions exactly right. Rodrygo coming on opened up the space on the wings that allowed Neymar to operate.', time: '15m ago', likes: 112 },
      { id: 'c3', author: 'Kaiser_Franz', avatar: '🇩🇪', text: 'Unbelievable defensive error at the end to leave Vini with that much space. Neuer had no chance. Congrats Brazil, worthy winners.', time: '18m ago', likes: 89 }
    ]
  },
  {
    id: 's1',
    title: "Martinez's miracle save keeps Argentina's dream alive",
    summary: "Emiliano Martínez pulls off an impossible fingertip save in the final minutes to keep Argentina's World Cup journey alive.",
    category: 'NEWS',
    time: '2 HOURS AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjf2mgK7wYIqYZo22eoE_XDv579BkEOH5nD0mRLhyBb2trATP_PNPG8HWFlvhiDs3RmLS1TVzavwD6mdaYsCzIU3y0SQfUzkYzbAm8Mm2PEYYMSiNHijxhooeF8bxuN3wW-QNPBL2pakrr6336n9ar8nW59SckVlKzrLgbB-kLRk7gSFoPGGlVtzSgu9sHv9L9X62UrT4O3-uW6LExg_-gauk9V2sE4VRiadRMSfxqhGOr7QLY21kYRWXVV4ipFBnJZH1lgnfalMw',
    content: `Argentina owe their place in the semi-finals to another act of sheer magic from goalkeeper Emiliano "Dibu" Martínez.

With France pressing relentlessly in the closing minutes of a thrilling quarter-final match, Kolo Muani found himself clean through on goal. As the French bench stood prepared to celebrate, Martínez spread himself heroically, executing a stunning reflex save with his left leg that defied physics.

"I just did what I had to do," a emotional Martínez said. "I saw him look at the near post, so I gambled slightly on the angle. To see the ball deflect wide was the greatest feeling of my life."

The save preserved Argentina's 2-1 lead, setting up a blockbusting semi-final clash. Lionel Messi was full of praise for his shot-stopper: "We have the best goalkeeper in the world. He saves us when we need him most, and that save is worth a championship itself."`,
    comments: [
      { id: 'c4', author: 'AlbicelesteFan', avatar: '🇦🇷', text: 'Dibu is a god! My heart literally stopped for three seconds.', time: '1h ago', likes: 430 },
      { id: 'c5', author: 'LeBleu_9', avatar: '🇫🇷', text: 'I cannot believe Kolo Muani did not score that. Incredible reflex from Martinez though.', time: '1h ago', likes: 180 }
    ]
  },
  {
    id: 's2',
    title: 'Where will the trophy go? Predictions for the semi-finals',
    summary: 'A comprehensive statistical and tactical breakdown of the four remaining teams vying for the ultimate footballing crown.',
    category: 'PREDICTION',
    time: '5 HOURS AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7b_6wkVP_aCaHqwffwixoTBesS28PIGR8v50gE2cKmcAc6iyM3yQu3Tfkvn0ONPdFo6oKmU_ZAK-W3yUUYG_VgDbACM9PooQNyX15QelC77Bpz4EzYoHsnwLf65ujx5b_0WIDIrhEc1-527PLjBjbUjbpEPvTUPrqRTKcxIDSS-UKysH5odypmiiWv-OmIAqv155HBSkUFvgIiSOn-GIbUS85AAElahWdxT_SoXza2-DjE8hLzipY5K0n_4Yiy0J0NeHewi14zqw',
    content: `With only four teams remaining in the hunt for the iconic gold trophy, the tournament has reached its tactical pinnacle.

Our BBC Sport analytics team has crunched the numbers, tracking xG (expected goals), defensive stability indicators, and squad fatigue levels to forecast who will be lifting the trophy at Lusail Stadium.

Argentina, powered by the transcendent form of Lionel Messi, enter as narrow favorites. Messi's playmaking metrics are at an all-time tournament high, averaging 3.4 key passes per 90 minutes.

However, England's young lions represent a fierce threat. Powered by Bellingham's midfield engine and Bukayo Saka's electric wing play, the English squad boasts the highest goal-scoring efficiency in the tournament, converting 18.2% of their total shots.

Spain's ultra-possession style continues to suffocated opponents, but questions remain about their clinical edge in the final third. Meanwhile, Croatia's experience in navigating penalty shootouts makes them the ultimate tournament dark horses.`,
    comments: [
      { id: 'c6', author: 'ThreeLionsPride', avatar: '🦁', text: 'It’s coming home! This English squad has the perfect mix of youth and experience.', time: '4h ago', likes: 95 },
      { id: 'c7', author: 'CuléAnalytics', avatar: '📊', text: 'Spain’s possession is impressive (68% average) but without a true clinical striker, they will struggle against a low-block like Croatia.', time: '3h ago', likes: 154 }
    ]
  },
  {
    id: 's3',
    title: 'Fan fever hits boiling point in Doha as final looms',
    summary: 'From colorful murals to non-stop drumming, we capture the incredible human stories and carnival atmosphere in Qatar.',
    category: 'NEWS',
    time: '8 HOURS AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSWvldwG1RS7EEHXlpnEcNrTqqTDyTKeqvHCJWr1hoN-nzsJEEcWB_plRiGg6WLXBUP5nOoXnOk00aWZ39YVIo5S-DLIedszgXxmav0SdoD79NtLLG_brzdYu6-Apk73RXxn26z3uPV__hbvLzFur4Ylo93YxhjuXdWFMMgrzB4pR1mbPuYyy5GNQeY8xicb_OZ7OqLmCbjj-2WWa2mBAo7KxkYcOrxrun5eNzwe52o2OCGjDy86syxL5zqhHYhwrAXi06O18z3Kc',
    content: `Doha has been transformed into a global carnival. As the final matches approach, supporters from every corner of the earth have converged on Souq Waqif and the Corniche, creating a beautiful mosaic of cultures united by football.

"I sold my car to make it here," says Carlos, a supporter who traveled 14,000 kilometers from Buenos Aires. "But seeing Messi play in the flesh, hearing thirty thousand Argentinians chanting together... I would do it all over again in a heartbeat."

The street food stands, musical groups, and impromptu kickabouts have redefined the World Cup experience. Local residents have opened their homes, showcasing famous Qatari hospitality.

"The energy is infectious," says Al-Bayt stadium manager Ahmed Al-Thani. "This isn't just about ninety minutes on a pitch. This is about memories that will define a generation of football fans."`,
    comments: [
      { id: 'c8', author: 'GlobeTrotter', avatar: '🌍', text: 'This is what the World Cup is all about! Beautiful to see different countries celebrating together.', time: '7h ago', likes: 110 },
      { id: 'c9', author: 'DesertRose_QA', avatar: '🇶🇦', text: 'We are so proud to host everyone. Safe travels and have the time of your lives!', time: '6h ago', likes: 145 }
    ]
  },
  {
    id: 's-analysis',
    title: 'HOW THE CHAMPIONS BROKE THE WALL',
    summary: 'Gary Lineker and Alan Shearer analyze the tactical masterclass that defined the tournament finals.',
    category: 'ANALYSIS',
    time: '4 HOURS AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcQj0vkfZSKXkC4T3feU4K7a4KNwHrsJTrez9KYGPDPpc1hKzsAk7OH0XkLw0OgEwzM-_BQOT7kSd9wNocAFlWnbi69zKLi4onwVVmb9PBmseazF_0trK-S6694sIDgFcC1Nbb5_Ka7s9JiKsKhh-A2fYoNtM9DxHq7dEagYcAxOanrsFAfhH7WfRgJQ6QU4aH4S9Q4ftuAIpAciAa2-3teE1l0JLZSMmnyJlDw2jbjW3FJRsUIlVzGyYVGkT7tSgJo07W0-yLVaY',
    content: `Our experts Gary Lineker and Alan Shearer look back at the tactical decisions that turned the final on its head.

"Germany’s 4-2-3-1 was absolutely brilliant in the first half," Gary Lineker writes. "By pairing Joshua Kimmich and Leon Goretzka deep, they completely isolated Neymar Jr. and cut off the passing lanes into Richarlison. Brazil looked static, trying to pass through the eye of a needle."

Alan Shearer highlights the game-changing adjustments made in the second half:
"Dorival Júnior made a courageous tactical tweak. He instructed Vinícius Jr. and Raphinha to hug the touchlines, widening the pitch by a good ten yards. This forced Germany's full-backs, Kehrer and Raum, to drift wide, leaving massive gaps between the center-backs.

"When Rodrygo came on as a false nine, he dragged Rüdiger out of position, which led directly to the penalty incident. And of course, the volley from Vinícius is a masterclass in body positioning and ball striking. You can't coach that—it's pure instinct."`,
    comments: [
      { id: 'c10', author: 'Tactics101', avatar: '📝', text: 'Excellent write-up! Widening the pitch was crucial. Germany were too comfortable in their narrow shape during the first half.', time: '3h ago', likes: 198 },
      { id: 'c11', author: 'StrikerLegends', avatar: '👟', text: 'Shearer is spot on. Vini did not look at the goal once—he just knew where the net was.', time: '2h ago', likes: 74 }
    ]
  },
  // Extra stories for "Show More Stories"
  {
    id: 's4',
    title: "Morocco's fairy tale: How defensive masterclass shocked the world",
    summary: "A tactical look at Walid Regragui's legendary defensive setup that captured the hearts of millions.",
    category: 'ANALYSIS',
    time: '1 DAY AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcQj0vkfZSKXkC4T3feU4K7a4KNwHrsJTrez9KYGPDPpc1hKzsAk7OH0XkLw0OgEwzM-_BQOT7kSd9wNocAFlWnbi69zKLi4onwVVmb9PBmseazF_0trK-S6694sIDgFcC1Nbb5_Ka7s9JiKsKhh-A2fYoNtM9DxHq7dEagYcAxOanrsFAfhH7WfRgJQ6QU4aH4S9Q4ftuAIpAciAa2-3teE1l0JLZSMmnyJlDw2jbjW3FJRsUIlVzGyYVGkT7tSgJo07W0-yLVaY',
    content: `Morocco became the first African nation to reach a World Cup semi-final, doing so through a defensive organization that will be studied for decades.

Conceding only a single goal (an own goal) on their path to the final four, manager Walid Regragui designed an unbreakable mid-block. Sofyan Amrabat's tireless coverage in defensive midfield protected center-backs Romain Saïss and Nayef Aguerd, while Achraf Hakimi provided world-class speed in transition.

"We don't have the luxury of twenty superstars," Regragui explained. "But we have twenty-six brothers who are willing to run until their lungs burst for their flag."`,
    comments: [
      { id: 'c12', author: 'AtlasLions_Pride', avatar: '🇲🇦', text: 'Dima Maghrib! We made history and showed that heart wins football matches.', time: '23h ago', likes: 512 }
    ]
  },
  {
    id: 's5',
    title: 'Golden Boot race heated: Mbappé and Messi neck-and-neck',
    summary: 'With both superstars tied at 5 goals each, the final matches will decide the ultimate individual honor.',
    category: 'NEWS',
    time: '1 DAY AGO',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjf2mgK7wYIqYZo22eoE_XDv579BkEOH5nD0mRLhyBb2trATP_PNPG8HWFlvhiDs3RmLS1TVzavwD6mdaYsCzIU3y0SQfUzkYzbAm8Mm2PEYYMSiNHijxhooeF8bxuN3wW-QNPBL2pakrr6336n9ar8nW59SckVlKzrLgbB-kLRk7gSFoPGGlVtzSgu9sHv9L9X62UrT4O3-uW6LExg_-gauk9V2sE4VRiadRMSfxqhGOr7QLY21kYRWXVV4ipFBnJZH1lgnfalMw',
    content: `The race for the Golden Boot has turned into a legendary club-mate duel between PSG icons Kylian Mbappé and Lionel Messi.

Both enter the final stages tied at five goals. Messi leads the assist tiebreaker with three assists to Mbappé's two, meaning the French forward needs either a goal or multiple assists to claim the trophy outright.

"I don't think about individual awards," Mbappé told reporters. "I am here to bring a second star to my jersey. If I win the Golden Boot, great. If we win the World Cup and I don't score, that is even better."`,
    comments: [
      { id: 'c13', author: 'FutbolExpert', avatar: '⚽', text: 'Both players are playing at an otherworldly level. It is the perfect final showdown.', time: '20h ago', likes: 167 }
    ]
  }
];

export const groupsData: GroupData[] = [
  {
    groupName: 'Group A',
    standings: [
      { teamName: 'Netherlands', played: 3, won: 2, drawn: 1, lost: 0, goalsFor: 5, goalsAgainst: 1, goalDiff: 4, points: 7 },
      { teamName: 'Senegal', played: 3, won: 2, drawn: 0, lost: 1, goalsFor: 5, goalsAgainst: 4, goalDiff: 1, points: 6 },
      { teamName: 'Ecuador', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 4, goalsAgainst: 3, goalDiff: 1, points: 4 },
      { teamName: 'Qatar', played: 3, won: 0, drawn: 0, lost: 3, goalsFor: 1, goalsAgainst: 7, goalDiff: -6, points: 0 }
    ]
  },
  {
    groupName: 'Group B',
    standings: [
      { teamName: 'England', played: 3, won: 2, drawn: 1, lost: 0, goalsFor: 9, goalsAgainst: 2, goalDiff: 7, points: 7 },
      { teamName: 'USA', played: 3, won: 1, drawn: 2, lost: 0, goalsFor: 2, goalsAgainst: 1, goalDiff: 1, points: 5 },
      { teamName: 'Iran', played: 3, won: 1, drawn: 0, lost: 2, goalsFor: 4, goalsAgainst: 7, goalDiff: -3, points: 3 },
      { teamName: 'Wales', played: 3, won: 0, drawn: 1, lost: 2, goalsFor: 1, goalsAgainst: 6, goalDiff: -5, points: 1 }
    ]
  },
  {
    groupName: 'Group C',
    standings: [
      { teamName: 'Argentina', played: 3, won: 2, drawn: 0, lost: 1, goalsFor: 5, goalsAgainst: 2, goalDiff: 3, points: 6 },
      { teamName: 'Poland', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 2, goalDiff: 0, points: 4 },
      { teamName: 'Mexico', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 3, goalDiff: -1, points: 4 },
      { teamName: 'Saudi Arabia', played: 3, won: 1, drawn: 0, lost: 2, goalsFor: 3, goalsAgainst: 5, goalDiff: -2, points: 3 }
    ]
  },
  {
    groupName: 'Group D',
    standings: [
      { teamName: 'France', played: 3, won: 2, drawn: 0, lost: 1, goalsFor: 6, goalsAgainst: 3, goalDiff: 3, points: 6 },
      { teamName: 'Australia', played: 3, won: 2, drawn: 0, lost: 1, goalsFor: 3, goalsAgainst: 4, goalDiff: -1, points: 6 },
      { teamName: 'Tunisia', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 1, goalsAgainst: 1, goalDiff: 0, points: 4 },
      { teamName: 'Denmark', played: 3, won: 0, drawn: 1, lost: 2, goalsFor: 1, goalsAgainst: 3, goalDiff: -2, points: 1 }
    ]
  },
  {
    groupName: 'Group E',
    standings: [
      { teamName: 'Japan', played: 3, won: 2, drawn: 0, lost: 1, goalsFor: 4, goalsAgainst: 3, goalDiff: 1, points: 6 },
      { teamName: 'Spain', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 9, goalsAgainst: 3, goalDiff: 6, points: 4 },
      { teamName: 'Germany', played: 3, won: 1, drawn: 1, lost: 1, goalsFor: 6, goalsAgainst: 5, goalDiff: 1, points: 4 },
      { teamName: 'Costa Rica', played: 3, won: 1, drawn: 0, lost: 2, goalsFor: 3, goalsAgainst: 11, goalDiff: -8, points: 3 }
    ]
  }
];

export const initialPollOptions: PollOption[] = [
  { id: 'p1', name: 'Kylian Mbappé', votes: 4200, percentage: 42 },
  { id: 'p2', name: 'Lionel Messi', votes: 3800, percentage: 38 },
  { id: 'p3', name: 'Vinícius Jr.', votes: 1200, percentage: 12 },
  { id: 'p4', name: 'Antoine Griezmann', votes: 800, percentage: 8 }
];

export const initialFanComments: Comment[] = [
  { id: 'fc1', author: 'QatarSpectator', avatar: '🇶🇦', text: 'This tournament has surpassed all expectations! Every match is full of drama.', time: 'Just now', likes: 12 },
  { id: 'fc2', author: 'MessiMagician', avatar: '🇦🇷', text: 'Messi is playing his absolute best football. The goat debate is permanently settled.', time: '5m ago', likes: 45 },
  { id: 'fc3', author: 'EuroGaffer', avatar: '⚽', text: 'Mbappe’s speed is completely indefensible in the final third. France has an amazing future.', time: '12m ago', likes: 21 },
  { id: 'fc4', author: 'NeymarGolden', avatar: '🇧🇷', text: 'That assist from Neymar to Vini Jr. was sensational. O jogo bonito lives!', time: '22m ago', likes: 38 }
];
