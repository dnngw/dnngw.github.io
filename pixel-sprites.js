(function () {
  const PIXEL_SCALE = 3; // 18x18 outlined grid * 3 = 54x54 crisp pixel sprite
  const GRID_SIZE = 16;
  const OUTLINED_SIZE = GRID_SIZE + 2;
  const OUTLINE_COLOR = '#070b14';

  const SPRITE_DEFS = [
    {
      id: 'cyber',
      speed: [54, 82],
      fps: 8.5,
      bobAmp: 1.5,
      messages: [
        '💻 Software Engineer — full-stack web apps',
        '⚛️ React, Node.js & PostgreSQL',
        '🚀 Building fast, interactive interfaces',
        '✨ Clean code, scalable systems'
      ],
      palettes: [
        { H: '#00f5d4', S: '#ffdfc4', V: '#ff4d8d', W: '#ffffff', J: '#1e293b', T: '#00f5d4', P: '#0f172a', B: '#ff4d8d' },
        { H: '#ff5e7e', S: '#ffdfc4', V: '#38bdf8', W: '#ffffff', J: '#1e1b4b', T: '#fbbf24', P: '#0f172a', B: '#38bdf8' }
      ],
      frames: [
        [
          '....HH..HH......',
          '...HHHHHHHH.....',
          '..HHHHHHHHHH....',
          '...SSSSSSSS.....',
          '...SVVVWVVVS....',
          '...SSSSSSSS.....',
          '....JJTTJJ......',
          '...JJJTTJJJ.....',
          '..SJJJTTJJJS....',
          '..S.JJJJJJ.S....',
          '....PPPPPP......',
          '....PP..PP......',
          '....PP..PP......',
          '....BB..BB......',
          '...BBB..BBB.....',
          '................'
        ],
        [
          '....HH..HH......',
          '...HHHHHHHH.....',
          '..HHHHHHHHHH....',
          '...SSSSSSSS.....',
          '...SVVVWVVVS....',
          '...SSSSSSSS.....',
          '....JJTTJJ......',
          '..SJJJTTJJJ.....',
          '..S.JJTTJJJS....',
          '....JJJJJJ.S....',
          '....PPPPPP......',
          '...PP....PP.....',
          '..PP......PP....',
          '..BBB.....BBB...',
          '................',
          '................'
        ],
        [
          '................',
          '....HH..HH......',
          '...HHHHHHHH.....',
          '..HHHHHHHHHH....',
          '...SSSSSSSS.....',
          '...SVVVWVVVS....',
          '...SSSSSSSS.....',
          '....JJTTJJ......',
          '...JJJTTJJJ.....',
          '..SJJJTTJJJS....',
          '....PPPPPP......',
          '....PP..PP......',
          '....PP..PP......',
          '....BB..BB......',
          '...BBB..BBB.....',
          '................'
        ],
        [
          '....HH..HH......',
          '...HHHHHHHH.....',
          '..HHHHHHHHHH....',
          '...SSSSSSSS.....',
          '...SVVVWVVVS....',
          '...SSSSSSSS.....',
          '....JJTTJJ......',
          '....JJTTJJJS....',
          '..SJJJTTJJ.S....',
          '..S.JJJJJJ......',
          '....PPPPPP......',
          '....PP..PP......',
          '.....PP..PP.....',
          '....BBB..BBB....',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'astro',
      speed: [44, 72],
      fps: 7.5,
      bobAmp: 2.2,
      floats: true,
      messages: [
        '🌌 Exploring AI & full-stack products',
        '🛰️ From idea to production-ready app',
        '📍 Based in Indonesia • Open to collaborate',
        '🪐 Complex problems → clean systems'
      ],
      palettes: [
        { W: '#f8fafc', G: '#cbd5e1', D: '#0f172a', V: '#38bdf8', L: '#ffffff', T: '#ff4d8d', K: '#64748b', F: '#fb923c', Y: '#fef08a' }
      ],
      frames: [
        [
          '....WWWWWW......',
          '...WWWWWWWW.....',
          '..WWDDDDDDWW....',
          '..WDVVLLVVDW....',
          '..WDVVVVVVDW....',
          '..WWDDDDDDWW....',
          '...GGGGGGGG.....',
          '..KKWWTTWW......',
          '..KKWWWWWWWW....',
          '..KKWWGGGGWW....',
          '..FFWWWWWW......',
          '..YYWW..WW......',
          '....WW..WW......',
          '....GG..GG......',
          '....TT..TT......',
          '................'
        ],
        [
          '....WWWWWW......',
          '...WWWWWWWW.....',
          '..WWDDDDDDWW....',
          '..WDVVLLVVDW....',
          '..WDVVVVVVDW....',
          '..WWDDDDDDWW....',
          '...GGGGGGGG.....',
          '..KKWWTTWWWW....',
          '..KKWWWWWW.W....',
          '..KKWWGGGG......',
          '..FFWWWWWW......',
          '.FYYWW...WW.....',
          '..F.GG....GG....',
          '....TT....TT....',
          '................',
          '................'
        ],
        [
          '....WWWWWW......',
          '...WWWWWWWW.....',
          '..WWDDDDDDWW....',
          '..WDVVLLVVDW....',
          '..WDVVVVVVDW....',
          '..WWDDDDDDWW....',
          '...GGGGGGGG.....',
          '..KKWWTTWW......',
          '..KKWWWWWWWW....',
          '..KKWWGGGGWW....',
          '..YFWWWWWW......',
          '....WW..WW......',
          '....WW..WW......',
          '....GG..GG......',
          '....TT..TT......',
          '................'
        ],
        [
          '....WWWWWW......',
          '...WWWWWWWW.....',
          '..WWDDDDDDWW....',
          '..WDVVLLVVDW....',
          '..WDVVVVVVDW....',
          '..WWDDDDDDWW....',
          '...GGGGGGGG.....',
          '..KKWWTTWW......',
          '..KKWWWWWWWW....',
          '..KKWWGGGG.W....',
          '..FFWWWWWW......',
          '.FYY.WW..WW.....',
          '.....GG..GG.....',
          '.....TT..TT.....',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'droid',
      speed: [46, 74],
      fps: 8,
      bobAmp: 1.2,
      messages: [
        '🤖 Software Engineer • Full-stack Developer',
        '🛠️ Stack: React, TypeScript, Go, SQL',
        '🔗 REST APIs • PostgreSQL • Docker',
        '✅ Available for hire — let\'s talk!'
      ],
      palettes: [
        { A: '#ff4d8d', M: '#94a3b8', L: '#e2e8f0', D: '#475569', S: '#090d16', E: '#00f5d4', C: '#fbbf24' }
      ],
      frames: [
        [
          '......AA........',
          '......MM........',
          '...LLLLLLLL.....',
          '..LMSSSSSSML....',
          '..LMSE..ESML....',
          '..LMSSSSSSML....',
          '...MMMMMMMM.....',
          '....DDDDDD......',
          '..MMMMMMMMMM....',
          '..MM..CC..MM....',
          '..MM.MMMM.MM....',
          '...DDDDDDDD.....',
          '....MM..MM......',
          '....DD..DD......',
          '...MMM..MMM.....',
          '................'
        ],
        [
          '......EE........',
          '......MM........',
          '...LLLLLLLL.....',
          '..LMSSSSSSML....',
          '..LMSE..ESML....',
          '..LMSSSSSSML....',
          '...MMMMMMMM.....',
          '....DDDDDD......',
          '..MMMMMMMMMM....',
          '..MM..CC..MM....',
          '....MMMMMM......',
          '...DDDDDDDD.....',
          '...MM....MM.....',
          '..DDD....DDD....',
          '................',
          '................'
        ],
        [
          '......AA........',
          '......MM........',
          '...LLLLLLLL.....',
          '..LMSSSSSSML....',
          '..LMSE..ESML....',
          '..LMSSSSSSML....',
          '...MMMMMMMM.....',
          '....DDDDDD......',
          '..MMMMMMMMMM....',
          '..MM..AA..MM....',
          '..MM.MMMM.MM....',
          '...DDDDDDDD.....',
          '....MM..MM......',
          '....DD..DD......',
          '...MMM..MMM.....',
          '................'
        ],
        [
          '......EE........',
          '......MM........',
          '...LLLLLLLL.....',
          '..LMSSSSSSML....',
          '..LMSE..ESML....',
          '..LMSSSSSSML....',
          '...MMMMMMMM.....',
          '....DDDDDD......',
          '..MMMMMMMMMM....',
          '..MM..CC..MM....',
          '....MMMMMM......',
          '...DDDDDDDD.....',
          '....MM..MM......',
          '...DDD..DDD.....',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'ninja',
      speed: [72, 104],
      fps: 10.5,
      bobAmp: 1.4,
      messages: [
        '🥷 Software Engineer Intern @ Rivolta',
        '⚡ Fullstack Developer Intern @ LLDIKTI V',
        '🎓 Lab Assistant @ Universitas AMIKOM',
        '💨 Fast, responsive web experiences'
      ],
      palettes: [
        { N: '#1e293b', D: '#0f172a', R: '#ff4d8d', S: '#ffdfc4', E: '#00f5d4', K: '#cbd5e1' }
      ],
      frames: [
        [
          '.....NNNNNN.....',
          '..RRNNNNNNNN....',
          '.R..RRRRRRRR....',
          '....NNSSSSNN....',
          '....NSE..ESN....',
          '....NNNNNNNN....',
          '...KDDDDDDDD....',
          '....DDNRRNDD....',
          '...NDDNNNNDDN...',
          '....DDDDDDDD....',
          '....NN....NN....',
          '...NN......NN...',
          '...RR......RR...',
          '................',
          '................',
          '................'
        ],
        [
          '.....NNNNNN.....',
          '.RRRNNNNNNNN....',
          '....RRRRRRRR....',
          '....NNSSSSNN....',
          '....NSE..ESN....',
          '....NNNNNNNN....',
          '...KDDDDDDDD....',
          '...NDDNRRNDDN...',
          '....DDNNNNDD....',
          '....DDDDDDDD....',
          '...NN......NN...',
          '..NN........NN..',
          '..RR........RR..',
          '................',
          '................',
          '................'
        ],
        [
          '.....NNNNNN.....',
          '..RRNNNNNNNN....',
          '.RR.RRRRRRRR....',
          '....NNSSSSNN....',
          '....NSE..ESN....',
          '....NNNNNNNN....',
          '...KDDDDDDDD....',
          '....DDNRRNDD....',
          '...NDDNNNNDDN...',
          '....DDDDDDDD....',
          '.....NN..NN.....',
          '.....NN..NN.....',
          '.....RR..RR.....',
          '................',
          '................',
          '................'
        ],
        [
          '.....NNNNNN.....',
          '...RNNNNNNNN....',
          '.RR.RRRRRRRR....',
          '....NNSSSSNN....',
          '....NSE..ESN....',
          '....NNNNNNNN....',
          '...KDDDDDDDD....',
          '....DDNRRNDDN...',
          '...NDDNNNNDD....',
          '....DDDDDDDD....',
          '....NN....NN....',
          '...NN......NN...',
          '...RR......RR...',
          '................',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'cat',
      speed: [52, 82],
      fps: 9.5,
      bobAmp: 1.5,
      hops: true,
      messages: [
        '🐱 Hi! I\'m Danang Wijayanto',
        '💻 Software Engineer & AI enthusiast',
        '✨ Let\'s build something fun together!',
        '🐾 Explore my portfolio below~'
      ],
      palettes: [
        { C: '#fb923c', L: '#fed7aa', I: '#fda4af', E: '#090d16', W: '#ffffff' }
      ],
      frames: [
        [
          '................',
          '.........CC..CC.',
          '..CC.....CI..IC.',
          '.CC......CCCCCC.',
          '.C.......CEWCEC.',
          '.CC......CCLLCC.',
          '..CC....CCCCCCC.',
          '...CCCCCCCCLLCC.',
          '...CCCCCCCCCCCC.',
          '...CCCCCCCCCCC..',
          '....CC.CC.CC.CC.',
          '....WW.WW.WW.WW.',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.........CC..CC.',
          '...CC....CI..IC.',
          '..CC.....CCCCCC.',
          '..C......CEWCEC.',
          '..CC.....CCLLCC.',
          '...CC...CCCCCCC.',
          '...CCCCCCCCLLCC.',
          '...CCCCCCCCCCCC.',
          '...CCCCCCCCCCC..',
          '...CC...CC..CC..',
          '...WW...WW...WW.',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.........CC..CC.',
          '.CC......CI..IC.',
          '..CC.....CCCCCC.',
          '..CC.....CEWCEC.',
          '..CC.....CCLLCC.',
          '...CC...CCCCCCC.',
          '...CCCCCCCCLLCC.',
          '...CCCCCCCCCCCC.',
          '...CCCCCCCCCCC..',
          '....CC..CC.CC...',
          '....WW..WW.WW...',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.........CC..CC.',
          '..CC.....CI..IC.',
          '..CC.....CCCCCC.',
          '..C......CEWCEC.',
          '..CC.....CCLLCC.',
          '...CC...CCCCCCC.',
          '...CCCCCCCCLLCC.',
          '...CCCCCCCCCCCC.',
          '...CCCCCCCCCCC..',
          '..CC..CC...CC...',
          '..WW..WW...WW...',
          '................',
          '................',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'slime',
      speed: [38, 62],
      fps: 7,
      bobAmp: 2.2,
      hops: true,
      messages: [
        '👋 Nice to meet you! Let\'s connect',
        '🌐 GitHub & LinkedIn: @dnngw',
        '📬 Open for freelance or full-time roles',
        '💡 Always learning something new'
      ],
      palettes: [
        { B: '#00f5d4', L: '#99f6e4', D: '#0d9488', W: '#ffffff', E: '#090d16' },
        { B: '#ff4d8d', L: '#fbcfe8', D: '#be185d', W: '#ffffff', E: '#090d16' }
      ],
      frames: [
        [
          '................',
          '................',
          '................',
          '......BBBB......',
          '....BBBBBBBB....',
          '...BBWWLLBBBB...',
          '..BBWWLLLLBBBB..',
          '..BBBBBBBBBBBB..',
          '..BBBEBBBBBEBB..',
          '..BBBEBBBBBEBB..',
          '..BBBBBBBBBBBB..',
          '..DDDDDDDDDDDD..',
          '...DDDDDDDDDD...',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '................',
          '......BBBB......',
          '....BBBBBBBB....',
          '...BBWWLLBBBB...',
          '...BWWLLLLBBB...',
          '...BBBBBBBBBB...',
          '...BBEBBBBEBB...',
          '...BBEBBBBEBB...',
          '...BBBBBBBBBB...',
          '...DDDDDDDDDD...',
          '....DDDDDDDD....',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '................',
          '................',
          '................',
          '.....BBBBBB.....',
          '...BBBBBBBBBB...',
          '..BBWWLLLLBBBB..',
          '.BBWWLLLLBBBBBB.',
          '.BBBBBBBBBBBBBB.',
          '.BBBBEBBBBBEBBB.',
          '.BBBBBBBBBBBBBB.',
          '.DDDDDDDDDDDDDD.',
          '..DDDDDDDDDDDD..',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '................',
          '......BBBB......',
          '....BBBBBBBB....',
          '...BBWWLLBBBB...',
          '...BWWLLLLBBB...',
          '...BBBBBBBBBB...',
          '...BBEBBBBEBB...',
          '...BBEBBBBEBB...',
          '...BBBBBBBBBB...',
          '...DDDDDDDDDD...',
          '....DDDDDDDD....',
          '................',
          '................',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'mage',
      speed: [42, 66],
      fps: 7,
      bobAmp: 1.6,
      messages: [
        '🔮 Turning ideas into interactive magic',
        '⚡ Interactive landing page builder'
      ],
      palettes: [
        { H: '#6d28d9', D: '#4c1d95', G: '#fbbf24', E: '#00f5d4', W: '#f8fafc', S: '#92400e', M: '#00f5d4' }
      ],
      frames: [
        [
          '.....HH.........',
          '....HHHH........',
          '....HHHHH.......',
          '...GGGGGGG......',
          '..HHHHHHHHH.....',
          '...DDDDDDD..MM..',
          '...DDE.EDD..MM..',
          '...DWWWWWD..SS..',
          '....WWWWW...SS..',
          '...HHHHHHH..SS..',
          '..HHHHGHHHH.SS..',
          '..HHHHHHHHH.SS..',
          '..DDDDDDDDD.SS..',
          '...DD...DD..SS..',
          '................',
          '................'
        ],
        [
          '.....HH.........',
          '....HHHH........',
          '....HHHHH...MM..',
          '...GGGGGGG..MM..',
          '..HHHHHHHHH.SS..',
          '...DDDDDDD..SS..',
          '...DDE.EDD..SS..',
          '...DWWWWWD..SS..',
          '....WWWWW...SS..',
          '...HHHHHHH..SS..',
          '..HHHHGHHHH.SS..',
          '..HHHHHHHHH.SS..',
          '..DDDDDDDDD.....',
          '..DD.....DD.....',
          '................',
          '................'
        ],
        [
          '.....HH.........',
          '....HHHH........',
          '....HHHHH.......',
          '...GGGGGGG......',
          '..HHHHHHHHH.....',
          '...DDDDDDD..GG..',
          '...DDE.EDD..MM..',
          '...DWWWWWD..SS..',
          '....WWWWW...SS..',
          '...HHHHHHH..SS..',
          '..HHHHGHHHH.SS..',
          '..HHHHHHHHH.SS..',
          '..DDDDDDDDD.SS..',
          '....DD.DD...SS..',
          '................',
          '................'
        ],
        [
          '.....HH.........',
          '....HHHH........',
          '....HHHHH.......',
          '...GGGGGGG......',
          '..HHHHHHHHH.MM..',
          '...DDDDDDD..MM..',
          '...DDE.EDD..SS..',
          '...DWWWWWD..SS..',
          '....WWWWW...SS..',
          '...HHHHHHH..SS..',
          '..HHHHGHHHH.SS..',
          '..HHHHHHHHH.SS..',
          '..DDDDDDDDD.SS..',
          '...DD...DD......',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'knight',
      speed: [48, 74],
      fps: 8,
      bobAmp: 1.5,
      messages: [
        '🛡️ Full-stack Software Engineer',
        '⚔️ Experienced in REST API integration',
        '🏰 Reliable, maintainable code',
        '🤝 Open to collaboration & new missions'
      ],
      palettes: [
        { P: '#ff4d8d', L: '#f8fafc', M: '#94a3b8', D: '#1e293b', G: '#fbbf24', B: '#00f5d4' }
      ],
      frames: [
        [
          '....PPPP........',
          '...PPPPPP.......',
          '....LLLLLL..B...',
          '...LMMMMMML.B...',
          '...LMDDDDML.B...',
          '...LMMMMMML.B...',
          '....MMMMMM..B...',
          '..PPMMMMMM.GGG..',
          '..PGLLLLMM..B...',
          '..PGMMMMMM......',
          '...GLLLLMM......',
          '....DDDDDD......',
          '....MM..MM......',
          '...MMM..MMM.....',
          '................',
          '................'
        ],
        [
          '....PPPP........',
          '...PPPPPP...B...',
          '....LLLLLL..B...',
          '...LMMMMMML.B...',
          '...LMDDDDML.B...',
          '...LMMMMMML.B...',
          '....MMMMMM.GGG..',
          '..PPMMMMMM..B...',
          '..PGLLLLMM......',
          '..PGMMMMMM......',
          '...GLLLLMM......',
          '....DDDDDD......',
          '...MM....MM.....',
          '..MMM....MMM....',
          '................',
          '................'
        ],
        [
          '....PPPP........',
          '...PPPPPP.......',
          '....LLLLLL..L...',
          '...LMMMMMML.B...',
          '...LMDDDDML.B...',
          '...LMMMMMML.B...',
          '....MMMMMM..B...',
          '..PPMMMMMM.GGG..',
          '..PGLLLLMM..B...',
          '..PGMMMMMM......',
          '...GLLLLMM......',
          '....DDDDDD......',
          '....MM..MM......',
          '...MMM..MMM.....',
          '................',
          '................'
        ],
        [
          '....PPPP........',
          '...PPPPPP.......',
          '....LLLLLL......',
          '...LMMMMMML.B...',
          '...LMDDDDML.B...',
          '...LMMMMMML.B...',
          '....MMMMMM..B...',
          '..PPMMMMMM..B...',
          '..PGLLLLMM.GGG..',
          '..PGMMMMMM..B...',
          '...GLLLLMM......',
          '....DDDDDD......',
          '....MM..MM......',
          '...MMM..MMM.....',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'dog',
      speed: [56, 86],
      fps: 10,
      bobAmp: 1.5,
      hops: true,
      messages: [
        '🐶 Woof! Let\'s build something great',
        '🦴 Full-stack • React • Node.js',
        '💛 Available for hire!',
        '🏃 Check out my Experience & Projects'
      ],
      palettes: [
        { F: '#f59e0b', W: '#fef3c7', E: '#090d16', C: '#ef4444' }
      ],
      frames: [
        [
          '................',
          '........FF...FF.',
          '..FF....FFF.FFF.',
          '.FF.F...FFFFFFF.',
          '.FF.....FFEWFEF.',
          '..FF....FFFFWEE.',
          '...FF..CCWWWWWW.',
          '...FFFFFFFFWWWW.',
          '...FFFFFFFFFFF..',
          '...WWWWFFFFFF...',
          '....FF.FF.FF.FF.',
          '....WW.WW.WW.WW.',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '........FF...FF.',
          '...FF...FFF.FFF.',
          '..FF....FFFFFFF.',
          '..FF....FFEWFEF.',
          '...FF...FFFFWEE.',
          '...FF..CCWWWWWW.',
          '...FFFFFFFFWWWW.',
          '...FFFFFFFFFFF..',
          '...WWWWFFFFFF...',
          '...FF...FF..FF..',
          '...WW...WW...WW.',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '........FF...FF.',
          '.FF.....FFF.FFF.',
          '.FF.F...FFFFFFF.',
          '..FF....FFEWFEF.',
          '..FF....FFFFWEE.',
          '...FF..CCWWWWWW.',
          '...FFFFFFFFWWWW.',
          '...FFFFFFFFFFF..',
          '...WWWWFFFFFF...',
          '....FF..FF.FF...',
          '....WW..WW.WW...',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '........FF...FF.',
          '..FF....FFF.FFF.',
          '..FF....FFFFFFF.',
          '..FF....FFEWFEF.',
          '...FF...FFFFWEE.',
          '...FF..CCWWWWWW.',
          '...FFFFFFFFWWWW.',
          '...FFFFFFFFFFF..',
          '...WWWWFFFFFF...',
          '..FF..FF...FF...',
          '..WW..WW...WW...',
          '................',
          '................',
          '................',
          '................'
        ]
      ]
    },
    {
      id: 'ufo',
      speed: [50, 80],
      fps: 9,
      bobAmp: 3.0,
      floats: true,
      messages: [
        '🛸 Greetings Earthlings! I\'m Danang',
        '👽 Software Engineer from Indonesia',
        '🤖 AI & full-stack enthusiast',
        '📡 Let\'s connect — GitHub & LinkedIn'
      ],
      palettes: [
        { G: '#38bdf8', W: '#ffffff', A: '#4ade80', E: '#090d16', M: '#94a3b8', D: '#334155', L: '#00f5d4', C: '#ff4d8d', B: '#00f5d4' }
      ],
      frames: [
        [
          '................',
          '.....GGGGGG.....',
          '....GWWGGGGGG...',
          '...GWGGAAAGGG...',
          '...GGGGEEEGGG...',
          '..MMMMMMMMMMMM..',
          '.MMLCCMLCCMLCCM.',
          '.DDDDDDDDDDDDDD.',
          '...DDDDDDDDDD...',
          '.....BBBBBB.....',
          '......BBBB......',
          '................',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.....GGGGGG.....',
          '....GWWGGGGGG...',
          '...GWGGAAAGGG...',
          '...GGGGEEEGGG...',
          '..MMMMMMMMMMMM..',
          '.MMCCLMMCCLMMCC.',
          '.DDDDDDDDDDDDDD.',
          '...DDDDDDDDDD...',
          '....BBBBBBBB....',
          '.....BB..BB.....',
          '................',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.....GGGGGG.....',
          '....GWWGGGGGG...',
          '...GWGGAAAGGG...',
          '...GGGGEEEGGG...',
          '..MMMMMMMMMMMM..',
          '.MCMLCCMLCCMLCC.',
          '.DDDDDDDDDDDDDD.',
          '...DDDDDDDDDD...',
          '......BBBB......',
          '.......BB.......',
          '................',
          '................',
          '................',
          '................',
          '................'
        ],
        [
          '................',
          '.....GGGGGG.....',
          '....GWWGGGGGG...',
          '...GWGGAAAGGG...',
          '...GGGGEEEGGG...',
          '..MMMMMMMMMMMM..',
          '.MLCCMLCCMLCCML.',
          '.DDDDDDDDDDDDDD.',
          '...DDDDDDDDDD...',
          '....BBBBBBBB....',
          '......BBBB......',
          '................',
          '................',
          '................',
          '................',
          '................'
        ]
      ]
    }
  ];

  // Bake an 18x18 pixel art frame with automatic 1px dark pixel outline
  function bakeSpriteFrame(rows, palette, scale) {
    const canvas = document.createElement('canvas');
    canvas.width = OUTLINED_SIZE * scale;
    canvas.height = OUTLINED_SIZE * scale;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const grid = Array.from({ length: OUTLINED_SIZE }, () =>
      Array(OUTLINED_SIZE).fill(null)
    );

    for (let r = 0; r < GRID_SIZE; r++) {
      const rowStr = (rows[r] || '').slice(0, GRID_SIZE).padEnd(GRID_SIZE, '.');
      for (let c = 0; c < GRID_SIZE; c++) {
        const ch = rowStr[c];
        if (ch !== '.' && palette[ch]) {
          grid[r + 1][c + 1] = palette[ch];
        }
      }
    }

    // 4-neighbor crisp 1px dark outline
    ctx.fillStyle = OUTLINE_COLOR;
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1]
    ];
    for (let r = 0; r < OUTLINED_SIZE; r++) {
      for (let c = 0; c < OUTLINED_SIZE; c++) {
        if (grid[r][c] !== null) continue;
        for (let d = 0; d < dirs.length; d++) {
          const nr = r + dirs[d][0];
          const nc = c + dirs[d][1];
          if (
            nr >= 0 &&
            nr < OUTLINED_SIZE &&
            nc >= 0 &&
            nc < OUTLINED_SIZE &&
            grid[nr][nc] !== null
          ) {
            ctx.fillRect(c * scale, r * scale, scale, scale);
            break;
          }
        }
      }
    }

    for (let r = 0; r < OUTLINED_SIZE; r++) {
      for (let c = 0; c < OUTLINED_SIZE; c++) {
        if (grid[r][c]) {
          ctx.fillStyle = grid[r][c];
          ctx.fillRect(c * scale, r * scale, scale, scale);
        }
      }
    }

    return canvas;
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // Smooth overshoot spring curve for message notification pop-in
  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function drawSparkle(ctx, x, y, size, color, alpha, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.26, -size * 0.26);
    ctx.lineTo(size, 0);
    ctx.lineTo(size * 0.26, size * 0.26);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.26, size * 0.26);
    ctx.lineTo(-size, 0);
    ctx.lineTo(-size * 0.26, -size * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPixelHeart(ctx, x, y, unit, color, alpha) {
    const pattern = [
      [1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0]
    ];
    const px = Math.max(1, Math.round(unit));
    const ox = Math.round(x - (5 * px) / 2);
    const oy = Math.round(y - (4 * px) / 2);
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = color;
    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < 5; c++) {
        if (pattern[r][c]) ctx.fillRect(ox + c * px, oy + r * px, px, px);
      }
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // PIXEL CHARACTER WORLD + PERIODIC OVERHEAD MESSAGE NOTIFICATIONS
  // --------------------------------------------------------------------------
  class PixelCharacterWorld {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.active = false;
      this.rafId = null;
      this.lastTs = 0;
      this.time = 0;
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.bakedVariants = [];
      this.characters = [];
      this.globalNotifCooldown = 0;
      this.mouse = { x: -9999, y: -9999 };

      this.bakeAllSprites();
      this.resize();
      this.spawnCrowd();
      this.bindEvents();

      this.loop = this.loop.bind(this);
    }

    bakeAllSprites() {
      this.bakedVariants = [];
      for (const def of SPRITE_DEFS) {
        let topRow = GRID_SIZE;
        let maxRow = 11;
        for (const f of def.frames) {
          for (let r = 0; r < GRID_SIZE; r++) {
            if (f[r] && f[r].replace(/\./g, '').length > 0) {
              if (r < topRow) topRow = r;
              if (r > maxRow) maxRow = r;
            }
          }
        }
        const footAnchorPx = (maxRow + 2) * PIXEL_SCALE + (def.floats ? 8 : 0);
        const spriteVisualHeight = (maxRow - topRow + 2) * PIXEL_SCALE + (def.floats ? 8 : 0);

        for (const pal of def.palettes) {
          const frames = def.frames.map((rows) => bakeSpriteFrame(rows, pal, PIXEL_SCALE));
          this.bakedVariants.push({
            def,
            frames,
            palette: pal,
            footAnchorPx,
            spriteVisualHeight,
            accent: pal.H || pal.B || pal.V || pal.A || pal.C || pal.G || pal.P || '#00f5d4'
          });
        }
      }
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());

      window.addEventListener('mousemove', (e) => {
        if (!this.active) return;
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      });

      window.addEventListener('click', (e) => {
        if (!this.active) return;
        if (e.target && e.target.closest && e.target.closest('button, a, .hud-top-bar')) {
          return;
        }
        const cx = e.clientX;
        const cy = e.clientY;
        for (const ch of this.characters) {
          const dx = ch.x - cx;
          const dy = ch.y - 20 - cy;
          if (dx * dx + dy * dy < 48 * 48) {
            ch.vz = 115;
            ch.fxBoost = 1;
            this.triggerNotification(ch);
          }
        }
      });
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = false;

      const bounds = this.getBounds();
      for (const ch of this.characters) {
        ch.x = Math.max(bounds.minX, Math.min(bounds.maxX, ch.x));
        ch.y = Math.max(bounds.minY, Math.min(bounds.maxY, ch.y));
      }
    }

    getBounds() {
      return {
        minX: 48,
        maxX: Math.max(96, this.width - 48),
        minY: 112,
        maxY: Math.max(160, this.height - 52)
      };
    }

    // Reduced, spacious count: 4 on mobile, 5 on tablet, 7 on desktop
    getDesiredCount() {
      if (this.width < 640) return 4;
      if (this.width < 1100) return 5;
      return 7;
    }

    spawnCrowd() {
      const count = this.getDesiredCount();
      const bounds = this.getBounds();
      this.characters = [];

      // Shuffle variants so every character on screen looks unique
      const pool = [...this.bakedVariants];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }

      const cols = count <= 4 ? 2 : 3;
      const rows = Math.ceil(count / cols);
      const cellW = (bounds.maxX - bounds.minX) / cols;
      const cellH = (bounds.maxY - bounds.minY) / rows;

      for (let i = 0; i < count; i++) {
        const variant = pool[i % pool.length];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = bounds.minX + cellW * (col + rand(0.18, 0.82));
        const y = bounds.minY + cellH * (row + rand(0.18, 0.82));

        const ch = {
          variant,
          x,
          y,
          z: 0,
          vz: 0,
          vx: 0,
          vy: 0,
          tx: x,
          ty: y,
          facing: Math.random() < 0.5 ? 1 : -1,
          state: 'walk',
          stateTimer: rand(2.0, 5.5),
          animTime: rand(0, 10),
          curveTurn: rand(-0.6, 0.6),
          baseSpeed: rand(variant.def.speed[0], variant.def.speed[1]),
          // Per-character skill effect state
          fxPhase: rand(0, 10),
          fxBoost: 0,
          fxHover: 0,
          fxTrail: [],
          fxPaws: [],
          fxNextPaw: 0,
          // Overhead Message Notification State (relaxed, staggered intervals)
          notifText: '',
          notifAge: 0,
          notifDuration: 3.2,
          notifActive: false,
          nextNotifTimer: 2.4 + i * 3.6 + rand(0.4, 1.8),
          lastMsgIdx: -1
        };
        this.pickNewTarget(ch);
        this.characters.push(ch);
      }
    }

    pickNewTarget(ch) {
      const bounds = this.getBounds();
      ch.tx = rand(bounds.minX, bounds.maxX);
      ch.ty = rand(bounds.minY, bounds.maxY);
      ch.curveTurn = rand(-0.6, 0.6);
      ch.state = 'walk';
      ch.stateTimer = rand(2.5, 6.2);

      if (ch.variant.def.hops && Math.random() < 0.4 && ch.z === 0) {
        ch.vz = rand(70, 105);
      }
    }

    triggerNotification(ch) {
      const msgs = ch.variant.def.messages;
      if (!msgs || !msgs.length) return;
      let idx = Math.floor(Math.random() * msgs.length);
      if (msgs.length > 1 && idx === ch.lastMsgIdx) {
        idx = (idx + 1) % msgs.length;
      }
      ch.lastMsgIdx = idx;
      ch.notifText = msgs[idx];
      ch.notifAge = 0;
      ch.notifDuration = rand(3.0, 3.7);
      ch.notifActive = true;
      // Longer, calmer pause before this character speaks again
      ch.nextNotifTimer = rand(13.5, 21.0);
      this.globalNotifCooldown = rand(2.6, 4.0);
    }

    setActive(isActive) {
      if (this.active === isActive) return;
      this.active = isActive;
      if (this.active) {
        if (this.characters.length !== this.getDesiredCount()) {
          this.spawnCrowd();
        }
        this.lastTs = performance.now();
        if (!this.rafId) {
          this.rafId = requestAnimationFrame(this.loop);
        }
      } else {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    update(dt) {
      this.time += dt;
      if (this.globalNotifCooldown > 0) {
        this.globalNotifCooldown -= dt;
      }
      const bounds = this.getBounds();

      for (const ch of this.characters) {
        const def = ch.variant.def;
        ch.stateTimer -= dt;
        if (ch.fxBoost > 0) ch.fxBoost = Math.max(0, ch.fxBoost - dt * 1.15);

        // Periodic Overhead Message Notification Timer (with calm spacing)
        if (ch.notifActive) {
          ch.notifAge += dt;
          if (ch.notifAge >= ch.notifDuration) {
            ch.notifActive = false;
          }
        } else {
          ch.nextNotifTimer -= dt;
          if (ch.nextNotifTimer <= 0 && this.globalNotifCooldown <= 0) {
            this.triggerNotification(ch);
            if (ch.z === 0 && !def.floats) {
              ch.vz = 68; // cute subtle hop when receiving/sending a notification!
            }
          }
        }

        // Gentle reaction if mouse hovers near character
        const mdx = ch.x - this.mouse.x;
        const mdy = ch.y - 18 - this.mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        ch.fxHover = mDistSq < 90 * 90 ? Math.max(0, 1 - Math.sqrt(mDistSq) / 90) : 0;
        if (mDistSq < 52 * 52 && mDistSq > 4) {
          const mDist = Math.sqrt(mDistSq);
          ch.vx += (mdx / mDist) * 115 * dt;
          ch.vy += (mdy / mDist) * 115 * dt;
        }

        if (ch.state === 'idle') {
          ch.vx *= Math.pow(0.05, dt);
          ch.vy *= Math.pow(0.05, dt);
          ch.animTime += dt * 2.2;
          if (Math.random() < 0.007) ch.facing *= -1;
          if (ch.stateTimer <= 0) {
            this.pickNewTarget(ch);
          }
        } else {
          const dx = ch.tx - ch.x;
          const dy = ch.ty - ch.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 22 || ch.stateTimer <= 0) {
            if (Math.random() < 0.36) {
              ch.state = 'idle';
              ch.stateTimer = rand(0.9, 2.1);
            } else {
              this.pickNewTarget(ch);
            }
          } else {
            const baseAngle =
              Math.atan2(dy, dx) + Math.sin(ch.animTime * 0.65) * ch.curveTurn * 0.35;
            const desiredVx = Math.cos(baseAngle) * ch.baseSpeed;
            const desiredVy = Math.sin(baseAngle) * ch.baseSpeed;

            ch.vx += (desiredVx - ch.vx) * Math.min(1, dt * 4.2);
            ch.vy += (desiredVy - ch.vy) * Math.min(1, dt * 4.2);

            ch.x += ch.vx * dt;
            ch.y += ch.vy * dt;

            if (Math.abs(ch.vx) > 7) {
              ch.facing = ch.vx >= 0 ? 1 : -1;
            }

            const moveRatio = Math.hypot(ch.vx, ch.vy) / Math.max(1, ch.baseSpeed);
            ch.animTime += dt * def.fps * Math.max(0.65, moveRatio);

            if (def.hops && ch.z === 0 && Math.random() < dt * 0.85) {
              ch.vz = rand(65, 100);
            }
          }
        }

        // Viewport boundary soft bounce
        if (ch.x < bounds.minX) {
          ch.x = bounds.minX;
          ch.vx = Math.abs(ch.vx);
          ch.tx = rand(this.width * 0.35, bounds.maxX);
        } else if (ch.x > bounds.maxX) {
          ch.x = bounds.maxX;
          ch.vx = -Math.abs(ch.vx);
          ch.tx = rand(bounds.minX, this.width * 0.65);
        }
        if (ch.y < bounds.minY) {
          ch.y = bounds.minY;
          ch.vy = Math.abs(ch.vy);
          ch.ty = rand(this.height * 0.35, bounds.maxY);
        } else if (ch.y > bounds.maxY) {
          ch.y = bounds.maxY;
          ch.vy = -Math.abs(ch.vy);
          ch.ty = rand(bounds.minY, this.height * 0.7);
        }

        // Hop gravity
        if (ch.z > 0 || ch.vz !== 0) {
          ch.z += ch.vz * dt;
          ch.vz -= 370 * dt;
          if (ch.z <= 0) {
            ch.z = 0;
            ch.vz = 0;
          }
        }
      }
    }

    // Draw animated message notification bubble above the character's head
    drawMessageNotification(ctx, ch, headX, headTopY) {
      if (!ch.notifActive) return;

      const age = ch.notifAge;
      const dur = ch.notifDuration;
      const enterDur = 0.28;
      const exitDur = 0.25;
      const typingDur = 0.46; // brief animated typing dots before message text appears

      let scale = 1;
      let alpha = 1;
      let liftY = 0;

      if (age < enterDur) {
        const t = age / enterDur;
        scale = Math.max(0.2, easeOutBack(t));
        alpha = Math.min(1, t * 1.4);
        liftY = (1 - t) * 8;
      } else if (age > dur - exitDur) {
        const t = Math.max(0, (dur - age) / exitDur);
        scale = 0.82 + 0.18 * t;
        alpha = t;
        liftY = -(1 - t) * 6;
      } else {
        // Gentle floating bob while notification is displayed
        liftY = Math.sin((age - enterDur) * 4.2) * 2;
      }

      const isTyping = age < typingDur;
      ctx.save();
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      const textWidth = isTyping ? 34 : Math.ceil(ctx.measureText(ch.notifText).width);
      const padX = 11;
      const dotSpace = 12; // glowing unread notification dot on the left
      const boxW = textWidth + padX * 2 + dotSpace;
      const boxH = 26;
      const tailH = 6;

      // Clamp bubble horizontally so it never clips off left/right screen edge
      const clampedCenterX = Math.max(
        boxW * 0.5 + 10,
        Math.min(this.width - boxW * 0.5 - 10, headX)
      );
      const tailOffsetX = Math.max(
        -boxW * 0.32,
        Math.min(boxW * 0.32, headX - clampedCenterX)
      );

      const anchorY = Math.max(boxH + tailH + 10, headTopY - 8 + liftY);

      ctx.globalAlpha = alpha;
      ctx.translate(Math.round(clampedCenterX), Math.round(anchorY));
      ctx.scale(scale, scale);

      const bx = -boxW / 2;
      const by = -boxH - tailH;
      const r = 8;
      const accent = ch.variant.accent;

      // Subtle outer glow
      ctx.shadowColor = accent;
      ctx.shadowBlur = 10;

      // Rounded notification pill + bottom pointer triangle pointing to character
      ctx.fillStyle = 'rgba(6, 15, 28, 0.92)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(bx + r, by);
      ctx.lineTo(bx + boxW - r, by);
      ctx.quadraticCurveTo(bx + boxW, by, bx + boxW, by + r);
      ctx.lineTo(bx + boxW, by + boxH - r);
      ctx.quadraticCurveTo(bx + boxW, by + boxH, bx + boxW - r, by + boxH);
      ctx.lineTo(tailOffsetX + 5, by + boxH);
      ctx.lineTo(tailOffsetX, 0);
      ctx.lineTo(tailOffsetX - 5, by + boxH);
      ctx.lineTo(bx + r, by + boxH);
      ctx.quadraticCurveTo(bx, by + boxH, bx, by + boxH - r);
      ctx.lineTo(bx, by + r);
      ctx.quadraticCurveTo(bx, by, bx + r, by);
      ctx.closePath();
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.stroke();

      // Glowing notification ping dot on left side of bubble
      const dotX = bx + 11;
      const dotY = by + boxH / 2;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3.2, 0, Math.PI * 2);
      ctx.fill();

      if (isTyping) {
        // 3 animated bouncing typing dots before message reveals
        for (let d = 0; d < 3; d++) {
          const bounce = Math.sin(age * 18 - d * 1.1) * 2.2;
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(bx + 24 + d * 8, dotY + bounce, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Crisp notification message text
        ctx.fillStyle = '#f8fafc';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.fillText(ch.notifText, bx + 20, dotY + 0.5);
      }

      ctx.restore();
    }

    getSkillColors(ch) {
      const p = ch.variant.palette || {};
      const white = '#ffffff';
      switch (ch.variant.def.id) {
        case 'cyber':
          return { a: p.H || '#00f5d4', b: p.B || p.V || '#ff4d8d', c: white };
        case 'astro':
          return { a: p.V || '#38bdf8', b: p.T || '#ff4d8d', c: p.L || white };
        case 'droid':
          return { a: p.E || '#00f5d4', b: p.C || '#fbbf24', c: p.A || '#ff4d8d' };
        case 'ninja':
          return { a: p.E || '#00f5d4', b: p.R || '#ff4d8d', c: p.K || '#cbd5e1' };
        case 'cat':
          return { a: p.C || '#fb923c', b: p.I || '#fda4af', c: p.W || white };
        case 'slime':
          return { a: p.B || '#00f5d4', b: p.L || '#99f6e4', c: p.W || white };
        case 'mage':
          return { a: p.M || '#00f5d4', b: p.G || '#fbbf24', c: p.W || white };
        case 'knight':
          return { a: p.G || '#fbbf24', b: p.B || '#00f5d4', c: p.L || white };
        case 'dog':
          return { a: p.F || '#f59e0b', b: p.C || '#ef4444', c: p.W || '#fef3c7' };
        case 'ufo':
          return { a: p.A || '#4ade80', b: p.B || '#00f5d4', c: p.L || white };
        default:
          return { a: ch.variant.accent || '#00f5d4', b: white, c: white };
      }
    }

    // Keep lightweight per-character skill FX state (ninja afterimages, cat pawprints)
    updateSkillFxState(ch, x, footY, groundY, frameIdx) {
      const def = ch.variant.def;
      const speed = Math.hypot(ch.vx, ch.vy);

      if (def.id === 'ninja') {
        if (!ch.fxTrail) ch.fxTrail = [];
        if (speed > 18) {
          const last = ch.fxTrail[ch.fxTrail.length - 1];
          if (!last || Math.hypot(x - last.x, footY - last.y) > 9) {
            ch.fxTrail.push({
              x,
              y: footY,
              facing: ch.facing,
              frameIdx,
              born: this.time
            });
            if (ch.fxTrail.length > 6) ch.fxTrail.shift();
          }
        }
        ch.fxTrail = ch.fxTrail.filter((tr) => this.time - tr.born < 0.34);
      } else if (def.id === 'cat') {
        if (!ch.fxPaws) ch.fxPaws = [];
        if (speed > 16 && ch.z < 4 && this.time >= (ch.fxNextPaw || 0)) {
          const moveAngle =
            speed > 1 ? Math.atan2(ch.vy, ch.vx) : ch.facing > 0 ? 0 : Math.PI;
          ch.fxPaws.push({
            x: x - ch.facing * 3,
            y: groundY + 4,
            angle: moveAngle,
            born: this.time
          });
          ch.fxNextPaw = this.time + 0.16;
          if (ch.fxPaws.length > 10) ch.fxPaws.shift();
        }
        ch.fxPaws = ch.fxPaws.filter((paw) => this.time - paw.born < 1.15);
      }
    }

    drawDogBall(ctx, x, y, power, col) {
      ctx.save();
      ctx.globalAlpha = 0.16 * power;
      ctx.fillStyle = col.a;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.96 * power;
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = col.a;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x - 1.2, y, 3.2, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 1.2, y, 3.2, Math.PI - 0.9, Math.PI + 0.9);
      ctx.stroke();
      ctx.restore();
    }

    drawSkillBackdrop(ctx, ch, x, footY, groundY, t, power, frames, frameIdx, anchorY) {
      const def = ch.variant.def;
      const col = this.getSkillColors(ch);
      ctx.save();

      if (def.id === 'cyber') {
        // Glitchy neon data bars
        for (let i = 0; i < 3; i++) {
          const wob = Math.sin(t * 9 + i * 2.1);
          const bw = 18 + (i % 2) * 8 + power * 4;
          const bx = x + Math.sin(t * 13 + i * 1.9) * (4 + power * 3) - bw / 2;
          const by = footY - 14 - i * 11 + Math.cos(t * 5 + i) * 2;
          ctx.globalAlpha = (0.14 + 0.12 * Math.abs(wob)) * power;
          ctx.fillStyle = i % 2 ? col.b : col.a;
          ctx.fillRect(Math.round(bx), Math.round(by), Math.round(bw), 2);
        }
        // Broken rotating neon rings
        for (let ring = 0; ring < 2; ring++) {
          const radius = 25 + ring * 6;
          ctx.globalAlpha = (0.32 - ring * 0.08) * power;
          ctx.strokeStyle = ring ? col.b : col.a;
          ctx.lineWidth = 1.6;
          ctx.setLineDash(ring ? [4, 6] : [10, 5]);
          ctx.lineDashOffset = ring ? -t * 22 : t * 16;
          ctx.beginPath();
          ctx.arc(x, footY - 24, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (def.id === 'astro') {
        // Tilted orbit rings + orbiting satellite dots
        ctx.translate(x, footY - 26);
        for (let ring = 0; ring < 2; ring++) {
          ctx.save();
          ctx.rotate((ring ? 0.55 : -0.35) + Math.sin(t * 0.5) * 0.08);
          const rx = 32 + ring * 5;
          const ry = 12 + ring * 2;
          ctx.globalAlpha = (ring ? 0.28 : 0.42) * power;
          ctx.strokeStyle = ring ? col.b : col.a;
          ctx.lineWidth = 1.5;
          ctx.setLineDash(ring ? [3, 5] : [8, 5]);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          const ang = t * (ring ? -1.3 : 1.8) + ring * 2.1;
          const ox = Math.cos(ang) * rx;
          const oy = Math.sin(ang) * ry;
          ctx.setLineDash([]);
          ctx.globalAlpha = 0.9 * power;
          ctx.fillStyle = ring ? col.b : col.a;
          ctx.beginPath();
          ctx.arc(ox, oy, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        // Twinkling stars around the astronaut
        for (let i = 0; i < 4; i++) {
          const sx = x + Math.cos(i * 1.9 + 0.5) * (30 + (i % 2) * 8);
          const sy = footY - 36 + Math.sin(i * 2.4 + 1) * 22;
          const tw = 0.5 + 0.5 * Math.sin(t * 3.2 + i * 1.8);
          if (tw > 0.15) {
            drawSparkle(
              ctx,
              sx,
              sy,
              2.2 + tw * 1.8,
              i % 2 ? col.b : col.a,
              (0.35 + 0.55 * tw) * power,
              t * 0.6 + i
            );
          }
        }
      } else if (def.id === 'droid') {
        // Ground radar ripples
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.55 + i * 0.5) % 1;
          ctx.globalAlpha = (1 - phase) * 0.55 * power;
          ctx.strokeStyle = i ? col.b : col.a;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(x, groundY + 2, 15 + phase * 28, 5 + phase * 9, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        // Rotating recon scanner arcs
        ctx.translate(x, footY - 26);
        const ang = t * 2.2;
        ctx.globalAlpha = 0.7 * power;
        ctx.strokeStyle = col.a;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 29, ang, ang + 0.85);
        ctx.stroke();
        ctx.globalAlpha = 0.35 * power;
        ctx.strokeStyle = col.b;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(0, 0, 34, -ang * 0.7, -ang * 0.7 + 0.45);
        ctx.stroke();
      } else if (def.id === 'ninja') {
        // Fading shadow-clone afterimages
        const trail = ch.fxTrail || [];
        for (const tr of trail) {
          const age = Math.max(0, Math.min(1, (this.time - tr.born) / 0.34));
          const trFrame = frames[tr.frameIdx] || frames[0];
          ctx.save();
          ctx.globalAlpha = (1 - age) * 0.28 * power;
          ctx.translate(tr.x, tr.y);
          ctx.scale(tr.facing, 1);
          ctx.drawImage(trFrame, -Math.floor(trFrame.width / 2), -anchorY);
          ctx.restore();
        }
      } else if (def.id === 'cat') {
        // Glowing pawprints left behind while walking
        const paws = ch.fxPaws || [];
        for (const paw of paws) {
          const age = Math.max(0, Math.min(1, (this.time - paw.born) / 1.15));
          ctx.save();
          ctx.translate(paw.x, paw.y);
          ctx.rotate(paw.angle);
          ctx.globalAlpha = (1 - age) * 0.6 * power;
          ctx.fillStyle = col.a;
          ctx.beginPath();
          ctx.ellipse(0, 0, 3.4, 2.7, 0, 0, Math.PI * 2);
          ctx.fill();
          for (let toe = 0; toe < 3; toe++) {
            ctx.beginPath();
            ctx.arc(4.3, -3.1 + toe * 3.1, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      } else if (def.id === 'slime') {
        // Gelatinous ground ripples + soft blob aura
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.6 + i * 0.5) % 1;
          ctx.globalAlpha = (1 - phase) * 0.45 * power;
          ctx.strokeStyle = i ? col.b : col.a;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(x, groundY + 2, 15 + phase * 22, 5 + phase * 7, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.08 * power;
        ctx.fillStyle = col.a;
        ctx.beginPath();
        ctx.arc(x, footY - 24, 28 + Math.sin(t * 2) * 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (def.id === 'mage') {
        // Rotating arcane sigil circle on the ground
        const gy = groundY + 3;
        ctx.save();
        ctx.translate(x, gy);
        for (let ring = 0; ring < 2; ring++) {
          const rx = 31 - ring * 9;
          const ry = 10 - ring * 3;
          ctx.save();
          ctx.globalAlpha = (ring ? 0.35 : 0.55) * power;
          ctx.strokeStyle = ring ? col.b : col.a;
          ctx.lineWidth = 1.6;
          ctx.setLineDash(ring ? [3, 4] : [10, 6]);
          ctx.lineDashOffset = ring ? t * 14 : -t * 20;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.setLineDash([]);
        // Orbiting rune diamonds
        for (let i = 0; i < 5; i++) {
          const ang = t * 1.1 + i * ((Math.PI * 2) / 5);
          const px = Math.cos(ang) * 30;
          const py = Math.sin(ang) * 9.5;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(Math.PI / 4);
          ctx.globalAlpha = (0.5 + 0.4 * Math.sin(t * 3 + i)) * power;
          ctx.fillStyle = i % 2 ? col.b : col.c;
          ctx.fillRect(-2, -2, 4, 4);
          ctx.restore();
        }
        // Inner star lattice
        ctx.globalAlpha = 0.28 * power;
        ctx.strokeStyle = col.a;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const ang = -Math.PI / 2 + i * ((Math.PI * 2) / 5);
          const px = Math.cos(ang) * 21;
          const py = Math.sin(ang) * 6.5;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      } else if (def.id === 'knight') {
        // Translucent aegis shield aura
        const top = footY - 56;
        const bottom = footY - 2;
        ctx.globalAlpha = (0.07 + 0.03 * Math.sin(t * 2)) * power;
        ctx.fillStyle = col.a;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x + 20, top + 8);
        ctx.lineTo(x + 18, top + 27);
        ctx.quadraticCurveTo(x + 14, bottom - 8, x, bottom);
        ctx.quadraticCurveTo(x - 14, bottom - 8, x - 18, top + 27);
        ctx.lineTo(x - 20, top + 8);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.38 * power;
        ctx.strokeStyle = col.a;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 0.28 * power;
        ctx.beginPath();
        ctx.moveTo(x - 9, top + 22);
        ctx.lineTo(x, top + 31);
        ctx.lineTo(x + 9, top + 22);
        ctx.stroke();
        // Ground pulse ring
        const pulse = 0.5 + 0.5 * Math.sin(t * 3);
        ctx.globalAlpha = (0.25 + 0.25 * pulse) * power;
        ctx.strokeStyle = col.b;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(x, groundY + 2, 24 + pulse * 4, 7 + pulse * 1.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (def.id === 'dog') {
        // Fetch ball orbit (behind half)
        const ang = t * 2.1 + 0.6;
        if (Math.sin(ang) < 0) {
          this.drawDogBall(ctx, x + Math.cos(ang) * 24, footY - 26 + Math.sin(ang) * 8, power, col);
        }
      } else if (def.id === 'ufo') {
        // Tractor beam cone + scan rings
        const gx = x + Math.sin(t * 1.8) * 3;
        const topY = footY - 12;
        const gy = groundY + 5;
        ctx.globalAlpha = 0.13 * power;
        ctx.fillStyle = col.a;
        ctx.beginPath();
        ctx.moveTo(x - 10, topY);
        ctx.lineTo(x + 10, topY);
        ctx.lineTo(gx + 26, gy);
        ctx.lineTo(gx - 26, gy);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.5 * power;
        ctx.strokeStyle = col.a;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x - 10, topY);
        ctx.lineTo(gx - 26, gy);
        ctx.moveTo(x + 10, topY);
        ctx.lineTo(gx + 26, gy);
        ctx.stroke();
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.7 + i * 0.5) % 1;
          ctx.globalAlpha = (1 - phase) * 0.55 * power;
          ctx.strokeStyle = i ? col.b : col.a;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(gx, gy, 12 + phase * 18, 4 + phase * 5.5, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.8 + i * 0.5) % 1;
          const ry = topY + phase * (gy - topY);
          const halfW = 10 + phase * 15;
          ctx.globalAlpha = Math.sin(Math.PI * phase) * 0.55 * power;
          ctx.strokeStyle = col.b;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.ellipse(x + (gx - x) * phase, ry, halfW, 2.6, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    drawSkillFront(ctx, ch, x, footY, groundY, t, power) {
      const def = ch.variant.def;
      const col = this.getSkillColors(ch);
      ctx.save();

      if (def.id === 'cyber') {
        // Rising pixel data motes
        for (let i = 0; i < 5; i++) {
          const phase = (t * 0.42 + i * 0.21) % 1;
          const px = x + Math.sin(t * 2.2 + i * 1.7) * 17 + (i - 2) * 2.5;
          const py = footY - 10 - phase * 46;
          const size = i % 2 ? 2 : 3;
          ctx.globalAlpha = (1 - phase) * 0.85 * power;
          ctx.fillStyle = i % 3 === 0 ? col.c : i % 2 ? col.a : col.b;
          ctx.fillRect(Math.round(px), Math.round(py), size, size);
        }
        // Occasional data surge lightning
        const bolt = Math.sin(t * 2.4);
        if (bolt > 0.72) {
          ctx.globalAlpha = ((bolt - 0.72) / 0.28) * 0.65 * power;
          ctx.strokeStyle = col.c;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x - 16, footY - 40);
          ctx.lineTo(x - 9, footY - 35);
          ctx.lineTo(x - 13, footY - 30);
          ctx.lineTo(x - 4, footY - 26);
          ctx.stroke();
        }
      } else if (def.id === 'astro') {
        // Jetpack thruster sparks
        for (let i = 0; i < 3; i++) {
          const phase = (t * 1.8 + i * 0.33) % 1;
          const px = x - ch.facing * (10 + phase * 4) + Math.sin(t * 8 + i) * 2;
          const py = footY - 16 + phase * 18;
          const size = Math.max(1, 3 - Math.round(phase * 1.6));
          ctx.globalAlpha = (1 - phase) * 0.75 * power;
          ctx.fillStyle = i === 0 ? col.c : i === 1 ? col.b : col.a;
          ctx.fillRect(Math.round(px), Math.round(py), size, size);
        }
      } else if (def.id === 'droid') {
        // Antenna beacon pulses + signal arcs
        const ax = x - ch.facing * 4;
        const topY = footY - 58;
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.8 + i * 0.5) % 1;
          ctx.globalAlpha = (1 - phase) * 0.75 * power;
          ctx.strokeStyle = i ? col.b : col.a;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(ax, topY, 6 + phase * 14, -2.25, -0.9);
          ctx.stroke();
        }
        const blink = 0.55 + 0.45 * Math.sin(t * 6.5);
        ctx.globalAlpha = 0.85 * blink * power;
        ctx.fillStyle = Math.sin(t * 3.25) > 0 ? col.b : col.a;
        ctx.fillRect(ax - 2, topY - 2, 4, 4);
      } else if (def.id === 'ninja') {
        // Twin crescent slash flash (follows facing)
        const sweep = Math.sin(t * 5.5);
        const speed = Math.hypot(ch.vx, ch.vy);
        const intensity = 0.55 + Math.min(1, speed / 70) * 0.45;
        ctx.save();
        ctx.translate(x, 0);
        ctx.scale(ch.facing, 1);
        ctx.globalAlpha = (0.3 + 0.35 * Math.max(0, sweep)) * power * intensity;
        ctx.strokeStyle = col.a;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, footY - 25, 29, -0.95 + sweep * 0.12, -0.18 + sweep * 0.12);
        ctx.stroke();
        ctx.globalAlpha *= 0.8;
        ctx.strokeStyle = col.c;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, footY - 25, 25, -0.85 + sweep * 0.12, -0.28 + sweep * 0.12);
        ctx.stroke();
        ctx.restore();
      } else if (def.id === 'cat') {
        // Floating pixel hearts
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.42 + i * 0.5) % 1;
          const hx = x + (i === 0 ? -12 : 12) + Math.sin(t * 2.4 + i * 2.2) * 5;
          const hy = footY - 46 - phase * 24;
          const alpha = Math.sin(Math.PI * phase) * 0.85 * power;
          drawPixelHeart(ctx, hx, hy, 2, i ? col.b : col.a, alpha);
        }
      } else if (def.id === 'slime') {
        // Rising soap bubbles
        for (let i = 0; i < 5; i++) {
          const phase = (t * 0.34 + i * 0.19) % 1;
          const bx = Math.round(x + Math.sin(t * 1.7 + i * 1.6) * 18 + (i - 2) * 2);
          const by = Math.round(footY - 12 - phase * 46);
          const radius = 2 + (i % 2) * 1.4 + (1 - phase) * 0.6;
          ctx.globalAlpha = (1 - phase) * 0.8 * power;
          ctx.strokeStyle = i % 2 ? col.b : col.c;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(bx, by, radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = (1 - phase) * 0.5 * power;
          ctx.fillStyle = col.c;
          ctx.beginPath();
          ctx.arc(bx - radius * 0.35, by - radius * 0.35, 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (def.id === 'mage') {
        // Orbiting arcane crystals
        for (let i = 0; i < 3; i++) {
          const ang = t * 1.7 + i * 2.1;
          const px = Math.round(x + Math.cos(ang) * 25);
          const py = Math.round(footY - 34 + Math.sin(ang) * 9);
          const size = 3.6 + Math.sin(t * 4 + i) * 0.8;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(Math.PI / 4 + t * 0.4);
          ctx.globalAlpha = 0.85 * power;
          ctx.fillStyle = i === 1 ? col.b : col.a;
          ctx.fillRect(-size / 2, -size / 2, size, size);
          ctx.globalAlpha = 0.9 * power;
          ctx.fillStyle = col.c;
          ctx.fillRect(-1, -1, 2, 2);
          ctx.restore();
        }
      } else if (def.id === 'knight') {
        // Golden glint sparkles
        for (let i = 0; i < 3; i++) {
          const ang = t * 0.9 + i * 2.1;
          const sx = x + Math.cos(ang) * (20 + i * 4);
          const sy = footY - 30 + Math.sin(ang * 1.3 + i) * 15;
          const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 2.2);
          if (tw > 0.25) {
            drawSparkle(
              ctx,
              sx,
              sy,
              2.2 + tw * 2.2,
              i % 2 ? col.b : col.c,
              (0.35 + 0.55 * tw) * power,
              ang * 0.6
            );
          }
        }
      } else if (def.id === 'dog') {
        // Fetch ball orbit (front half) + happy hearts
        const ang = t * 2.1 + 0.6;
        if (Math.sin(ang) >= 0) {
          this.drawDogBall(ctx, x + Math.cos(ang) * 24, footY - 26 + Math.sin(ang) * 8, power, col);
        }
        for (let i = 0; i < 2; i++) {
          const phase = (t * 0.42 + i * 0.5) % 1;
          const hx = x + (i === 0 ? -11 : 11) + Math.sin(t * 2.4 + i * 2) * 5;
          const hy = footY - 46 - phase * 24;
          const alpha = Math.sin(Math.PI * phase) * 0.8 * power;
          drawPixelHeart(ctx, hx, hy, 2, i ? col.b : col.a, alpha);
        }
      } else if (def.id === 'ufo') {
        // Abducted sparkles floating up inside the beam
        const gx = x + Math.sin(t * 1.8) * 3;
        const topY = footY - 12;
        const gy = groundY + 5;
        for (let i = 0; i < 4; i++) {
          const phase = (t * 0.5 + i * 0.25) % 1;
          const px = gx + Math.sin(t * 3 + i * 2.1) * (7 + phase * 9);
          const py = gy - phase * (gy - topY);
          ctx.globalAlpha = Math.sin(Math.PI * phase) * 0.85 * power;
          ctx.fillStyle = i % 2 ? col.b : col.c;
          ctx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 3, 3);
        }
      }

      ctx.restore();
    }

    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      const sorted = [...this.characters].sort((a, b) => a.y - b.y);

      // Pass 1: Draw shadows & 2D pixel sprites
      for (const ch of sorted) {
        const def = ch.variant.def;
        const frames = ch.variant.frames;
        const frameIdx =
          ch.state === 'idle'
            ? Math.floor(ch.animTime) % 2 === 0
              ? 0
              : 2
            : Math.floor(ch.animTime) % frames.length;
        const spriteCanvas = frames[frameIdx];
        const sw = spriteCanvas.width;
        const anchorY = ch.variant.footAnchorPx;

        const hoverBob = def.floats
          ? Math.sin(ch.animTime * 0.65) * def.bobAmp * 1.4
          : ch.state === 'idle'
          ? 0
          : Math.abs(Math.sin(ch.animTime * Math.PI * 0.5)) * def.bobAmp;

        const elevation = ch.z + hoverBob;
        const drawX = Math.round(ch.x);
        const drawY = Math.round(ch.y);
        const footY = Math.round(drawY - elevation);
        const fxTime = this.time + (ch.fxPhase || 0);
        const fxPower = 0.65 + 0.35 * Math.max(ch.fxBoost || 0, ch.fxHover || 0);

        // Crisp pixelated ground shadow
        const shadowScale = Math.max(0.45, 1 - elevation / 90);
        const shadowW = Math.round(24 * shadowScale);
        const shadowH = Math.round(6 * shadowScale);
        ctx.fillStyle = 'rgba(2, 6, 16, 0.52)';
        ctx.fillRect(
          drawX - Math.floor(shadowW / 2),
          drawY - Math.floor(shadowH / 2),
          shadowW,
          shadowH
        );

        // Signature skill FX behind the sprite (auras, sigils, trails, beams)
        this.updateSkillFxState(ch, drawX, footY, drawY, frameIdx);
        this.drawSkillBackdrop(
          ctx,
          ch,
          drawX,
          footY,
          drawY,
          fxTime,
          fxPower,
          frames,
          frameIdx,
          anchorY
        );

        // Crisp 2D Pixel Art Sprite
        ctx.save();
        ctx.translate(drawX, footY);
        ctx.scale(ch.facing, 1);
        ctx.drawImage(spriteCanvas, -Math.floor(sw / 2), -anchorY);
        ctx.restore();

        // Signature skill FX in front of the sprite (sparks, slashes, hearts, orbs)
        this.drawSkillFront(ctx, ch, drawX, footY, drawY, fxTime, fxPower);

        ch._renderHeadX = drawX;
        ch._renderHeadTopY = Math.round(footY - ch.variant.spriteVisualHeight);
      }

      // Pass 2: Draw overhead message notifications on top so another sprite never covers text
      for (const ch of sorted) {
        if (ch.notifActive) {
          this.drawMessageNotification(ctx, ch, ch._renderHeadX, ch._renderHeadTopY);
        }
      }
    }

    loop(ts) {
      if (!this.active) {
        this.rafId = null;
        return;
      }
      const rawDt = (ts - this.lastTs) * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));
      this.lastTs = ts;

      this.update(dt);
      this.draw();

      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  window.PixelCharacterWorld = PixelCharacterWorld;
})();
