/* FarmTale — ícones em pixel art das placas do modo Retrô, desenhados ponto a ponto em 13×13.
   Embutido no FARMTALE_V2.html por retro_embed.py (bloco RETRO). Cada letra é uma cor de RI_COR; "." é transparente. */
const RI_COR = { K: '#222034', W: '#ffffff', w: '#c9d3e0', S: '#9aa4b0', s: '#6a7686', R: '#e0433c', r: '#96262c', O: '#f58a2c', o: '#b9561a', Y: '#fbd63c', y: '#c8901c', G: '#6abe30', g: '#37813a', B: '#4aa3f0', b: '#2458b4', L: '#b4e6ff', P: '#f7b0b0', p: '#d4707c', N: '#a0683a', n: '#6b3f22', T: '#f0d49c', V: '#9a55d4', q: '#d0a4f6', v: '#5c2a8c' };
const RI = {
  /* ---- avisos ---- */
  praga: `...K.....K...
....K...K....
....KKKKK....
.K.KKWKWKK.K.
..KRRRKRRRK..
..KRKRKRKRK..
KKRRRRKRRRRKK
..KRKRKRKRK..
.KKRRRKRRRKK.
K.KRKRKRKRK.K
..KrRRKRRrK..
.K.KrRKRrK.K.
....KKKKK....`,
  doenca: `......KK.....
.....KGGK....
....KGGgGK...
...KGYYgGGK..
..KGYnnYGGGK.
..KGYnnYgYGK.
..KGGYYgYnYK.
..KGGGGgGYGK.
..KGYYGgGGGK.
...KnYGgYYK..
....KGGgnK...
.....KKNK....
......KNK....`,
  mato: `....KKKKK....
..KKYYYYYKK..
..KYYyYyYYK..
..KYyYyYyYK..
..KKYYYYYKK..
....KKGKK....
.KKK.KGK.KKK.
KGGGKKGKKGGGK
.KgGGKGKGGgK.
..KKGGGGGKK..
.KKKKGGGKKKK.
KGGGGgGgGGGGK
.KKKKKKKKKKK.`,
  agua: `......K......
.....KBK.....
.....KBK.....
....KBBBK....
...KBLBBBK...
...KBLBBBK...
..KBLLBBBBK..
..KBLLBBBBK..
..KBLBBBBbK..
..KBBBBBbbK..
...KBBBbbK...
....KKKKK....
.............`,
  pronto: `.............
..........KK.
.........KGGK
........KGGGK
.KK....KGGGK.
KGGK..KGGGK..
KGGGKKGGGK...
.KGGGGGGK....
..KgGGgK.....
...KggK......
....KK.......
.............
.............`,
  morta: `...KKKKKKK...
..KWWWWWWWK..
.KWWWWWWWWWK.
.KWWWWWWWWwK.
.KWKKWWWKKwK.
.KWKKWWWKKwK.
.KWWWWKWWWwK.
..KWWKKKWwK..
...KWWWWwK...
...KWKWKwK...
...KWKWKwK...
....KKKKK....
.............`,
  vazia: `.............
....KKKKK....
...KYYYYYK...
..KYYYYYYYK..
..KYKYYYKYK..
..KYYYOYYYK..
..KYYOOOYYK..
.KWKYYYYYKWK.
.KWWKWKWKWWK.
.KWWWWWWWWwK.
..KWWWWWWwK..
...KWWWwwK...
....KKKKK....`,
  doente: `.............
....KKKKK....
....KRRRK....
....KRRRK....
.KKKKRRRKKKK.
.KRRRRRRRRRK.
.KRRRRRRRRrK.
.KRRRRRRRrrK.
.KKKKRRrKKKK.
....KRRrK....
....KRrrK....
....KKKKK....
.............`,
  racao: `.............
....KKKKK....
..KKYYyYYKK..
.KYYyYYYyYYK.
.KYyYYyYYYyK.
KKKKKKKKKKKKK
KNNNNNNNNNNNK
KnNNNNNNNNNnK
.KnNNNNNNNnK.
.KnnnnnnnnnK.
..KKKKKKKKK..
..KK.....KK..
.............`,
  /* ---- identificação ---- */
  corte: `KK.........KK
KTK.......KTK
KTTKKKKKKKTTK
.KTKWWWWWKTK.
..KKWWWWWKK..
KKKWWWWWWWKKK
KPWKKWWWKKWPK
.KKKKWWWKKKK.
..KWWWWWWwK..
...KWWWWwK...
...KPKPKPK...
...KpPPPpK...
....KKKKK....`,
  leite: `....KKKKK....
....KbBBK....
....KKKKK....
....KWWwK....
...KWWWWwK...
..KWWWWWWwK..
..KKKKKKKKK..
..KBBBBBBbK..
..KBWBWBWbK..
..KBBWBWBbK..
..KKKKKKKKK..
..KWWWWWwwK..
..KKKKKKKKK..`,
  suino: `.KKK.....KKK.
.KPPK...KPPK.
.KpPPKKKPPpK.
..KPPPPPPPK..
.KPPPPPPPPPK.
.KPKKPPPKKPK.
.KPKKPPPKKPK.
.KPPKKKKKPPK.
.KPKpppppKPK.
.KPKpKpKpKPK.
..KKpppppKK..
....KKKKK....
.............`,
  frango: `....KK.......
...KRRK......
..KRRWWK.....
..KWWWWK.....
.KYWKWWK..KK.
KYYWWWWK.KWWK
.KKRWWWWKKWWK
..KRWWWWWWWWK
..KWWWWwwWWK.
..KWWWwwwWwK.
...KWWWWWwK..
....KKYKYK...
.....KYKYK...`,
  ovos: `.............
.....KKK.....
....KWWWK....
..KKKWWWKKK..
.KTTTKWKWWWK.
.KTTTKKWWWWK.
KKTTToKWWWwKK
KNKKKKKKKKKNK
KNYNYNYNYNYNK
KnNYNYNYNYNnK
.KnNNNNNNNnK.
..KKKKKKKKK..
.............`,
  peixe: `.............
.............
....KKKKK..KK
..KKBBBBBKKBK
.KBBBBBBBBBBK
KBBKBBBbBBBK.
KBBBBBBbBBBK.
KLLBBBBbBBBbK
.KLLLBBBBKKbK
..KKLLLLK..KK
....KKKKK....
.............
.............`,
  frio: `......b......
....b.b.b....
.b...bbb...b.
.bb...b...bb.
..bbb.b.bbb..
....bbbbb....
...bbBLBbb...
....bbbbb....
..bbb.b.bbb..
.bb...b...bb.
.b...bbb...b.
....b.b.b....
......b......`,
  caixa: `...KKK.KKK...
..KOOOKRRRK..
.KOYOOKRYRRK.
.KOOOOKRRRRK.
KKKKKKKKKKKKK
KTTTTTTTTTTTK
KNNNNNNNNNNNK
KKKKKKKKKKKKK
KTTTTTTTTTTTK
KNNNNNNNNNNNK
KKKKKKKKKKKKK
.............
.............`,
  cafe: `...s..s..s...
..s..s..s....
...s..s..s...
.............
.KKKKKKKKK...
.KnnnnnnnKKK.
.KWnnnnnwK.K.
.KWRWWWRwK.K.
.KWRRRRRwKK..
.KWWWWWwwK...
..KWWWwwK....
KKKKKKKKKKK..
.KKKKKKKKK...`,
  suco: `........KK...
.......KRK...
......KRK....
..KKKKKRKKK..
..KWWWWRWwK..
..KOOOOOOoK..
..KOYOOOOoK..
..KOYOOOOoK..
..KOYOOOOoK..
...KOOOOoK...
...KOOOooK...
...KKKKKKK...
.............`,
  uva: `......KK.....
.....KNKKKK..
.....KNKGGGK.
..KKKKKKKGK..
.KqVKqVKqVK..
.KVvKVvKVvK..
..KKKKKKKK...
..KqVKqVK....
..KVvKVvK....
...KKKKKK....
....KqVK.....
....KVvK.....
.....KK......`,
  frasco: `....KKKKK....
.....KWK.....
.....KWK.....
.....KWK.....
....KWWwK....
....KWWwK....
...KGGGGgK...
...KGWGGgK...
..KGGGGGGgK..
..KGGWGGGgK..
.KGGGGGWGggK.
.KgggggggggK.
.KKKKKKKKKKK.`,
};
/* letras 3×5 para as plaquinhas; cada linha é um número de 3 bits */
const RI_LETRA = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', '-': '00700', ' ': '00000', '0': '75557', '1': '26227', '2': '61247', '3': '61216', '4': '55711', '5': '74616', '6': '34757', '7': '71222', '8': '75757', '9': '75716' };

/* FarmTale — desenhos dos bichos do modo Retrô, ponto a ponto, de lado e virados para a direita.
   c = corpo, p = dois passos das pernas, cor = cores de cada letra (K é sempre o contorno). Usado por retro-bichos.js. */
const RB_CAPI = ['...........KK.KK', '..........KDKKDK', '...KKKKKKKLLLMMKKK', '..KLLLLLLLLMMKMMMMK', '.KLLLLMMMMMMMMMMMNK', '.KMMMMMMMMMMMMMMMNK', '.KMMMMMMMMMMMMDDDK', '.KDMMMMMMMMMMDKKK', '.KDDMMMMMMMDDK'];
const RB = {
  capivara: { c: RB_CAPI, p: [['..KDDKKKKKDDK', '..KDK...KKDK', '..KDK....KDK', '...K......K'], ['..KDDKKKKKDDK', '.KDK.KK.KDKKDK', '.KDK....KDK.KK', '..K......K']], cor: { L: '#d8a468', M: '#a8703c', D: '#774824', N: '#4a2a18' } },
  filhote: { c: ['.......KK', '..KKKKKDMKK', '.KLLLLMMKMMK', '.KMMMMMMMMNK', '.KMMMMMMMKK', '.KDDMMDDK'], p: [['..KDKKDK', '..KK..KK'], ['.KDK.KDK', '.KK...KK']], cor: { L: '#d8a468', M: '#a8703c', D: '#774824', N: '#4a2a18' } },
  lobo: { c: ['............K.K', '...........KMKMK', '...........KMMMK', '.KK.......KNMKMMKK', 'KWDK.KKKKKKNMMMWWNK', 'KWMMKLLLLLLNMWWKKK', '.KKKMLLLMMMMMWK', '...KMMMMMMMMMK', '...KDMMDDDMMDK'], p: [['...KNNKKKKKNNK', '...KNK....KNK', '...KNK....KNK', '...KNK....KNK', '...KKK....KKK'], ['..KNNKKKKKKKNNK', '..KNK......KNK', '.KNK.......KNK', '.KNK........KNK', '.KKK........KKK']], cor: { L: '#f5a04a', M: '#d8682a', D: '#a3441c', N: '#4c4258', W: '#f6ead2' } },
  onca: { c: ['.............K..K', 'KK..........KMKKMK', 'KMK..KKKKKKKKMMMMMK', '.KMKKLSLLSLLMSMKMMNK', '..KMLLMSMMSMLMMMWWK', '...KMSMMSMMSMMMWKK', '...KMMSMMSMMSMMK', '...KMMMWWWWWMMMK'], p: [['...KMDKKKKKKMDK', '...KMK.....KMK', '...KMMK....KMMK', '...KKKK....KKKK'], ['..KMDKKKKKKKKMDK', '.KMDK.......KMK', '.KMMK.......KMMK', '.KKKK.......KKKK']], cor: { L: '#f8c860', M: '#e49a34', D: '#b06a1e', S: '#4a2a18', W: '#fff0d0', N: '#8a4030' } },
  quati: { c: ['.KKK', 'KDLDK', 'KLDK', 'KDK.......KK.K', 'KLK..KKKKKMKMK', 'KDKKKLLLMMMMKMKKK', 'KLDKLLMMMMMMMWWWNK', '.KKMMMMMMMMMWWKKK', '..KMMMMMMMMMKK', '..KDMMDDDMMDK'], p: [['..KDDKKKKDDK', '..KDK...KDK', '..KKK...KKK'], ['.KDDKKKKKKDDK', '.KDK.....KDK', '.KKK.....KKK']], cor: { L: '#b8763e', M: '#8f5228', D: '#5a3018', W: '#f0dcb8', N: '#34344a' } },
  tatu: { c: ['.....KKKKKK', '...KKLLDLLLKK.K', '..KLLDLLDLLDKKPK', '.KLMDMMDMMDMDKPPKK', 'PKMMDMMDMMDMDKPKPPK', 'KKDDDDDDDDDDDKPPPK'], p: [['...KPKKKKKKPKKKK', '...KPPK...KPPK'], ['..KPKKKKKKKKPKKK', '..KPPK.....KPPK']], cor: { L: '#d8ccb4', M: '#ac9c84', D: '#74665a', P: '#e0a48c' } },
  tamandua: { c: ['..KKKK', '.KDDDDKK..KKKKK', 'KDLDDDDDKKLLLLLKK', 'KDDLDDDDDLLLLWWMMKKK', 'KDDDLDDDDMMMWBBWMMMKKK', 'KDLDDDKDMMMWBBWMMMKMMMKK', 'KDDLDDKMMMMBBWWMKKKKMMMNK', '.KDDDKKMMMMBWKKK...KKKKK', '..KKK.KMMDDDBBK'], p: [['......KDDKKKKWWK', '......KDDK..KWWK', '......KKKK..KKKK'], ['.....KDDKKKKKKWWK', '.....KDDK....KWWK', '.....KKKK....KKKK']], cor: { L: '#b4a494', M: '#8c7a6c', D: '#584a48', B: '#34303e', W: '#f4ecdc', N: '#e08080' } },
  veado: { c: ['.........K...K', '........KCK.KCK', '........KCKKCCK', '.........KCCKK', '........KKKMMKK', '.........KMMMMMK', '.........KMMKMMNK', '.KKKKKKKKKMMMWWK', 'KWLLLLLLLLMMWKK', 'KWLLLMMMMMMMK', '.KMMMMMMMMMMK', '.KDMMWWWWMMDK'], p: [['.KDDKKKKKKDDK', '.KDK.....KDK', '.KDK.....KDK', '.KNK.....KNK', '..K.......K'], ['KDDKKKKKKKKDDK', 'KDK.......KDK', '.KDK.....KDK', '.KNK.....KNK', '..K.......K']], cor: { L: '#d09468', M: '#a86a40', D: '#744428', C: '#e8d09a', W: '#fbeeda', N: '#3a2c34' } },
  garca: { c: ['.......KKKK', '......KWWKWKK', '......KWWWYYYYK', '......KWWKKKKK', '......KWK', '.....KWWK', '.KKKKKWWK', 'KWWWWWWWWK', 'KSWWWSWWWK', '.KSSSWWWK', '..KKKSSK'], p: [['.....N.N', '.....N.N', '.....N.N', '.....NNNN'], ['.....N.N', '....N...N', '....N...N', '....NN..NN']], cor: { W: '#ffffff', S: '#bcc8dc', Y: '#fbc42c', N: '#34344a' } },
  garcaBica: { c: ['.', '.', '.', '.', '.KKKKKKK', 'KWWWWWWWKKK', 'KSWWWSWWWWWK', '.KSSSWWWKKWWK', '..KKKSSK.KWWKK', '.....N.N.KWKWK', '.....N.N.KKYYK'], p: [['.....N.N..KYK', '.....N.N...K', '.....N.N', '.....NNNN']], cor: { W: '#ffffff', S: '#bcc8dc', Y: '#fbc42c', N: '#34344a' } },
  seriema: { c: ['........K.K', '........KLKK', '.......KMMMMKK', '.......KMMKMRRK', '.......KMMMKKK', 'KK.....KMMK', 'KMDKKKKKMMK', '.KDMLLLLMMK', '..KDMMMMMWK', '...KDMMWWK', '....KKKKK'], p: [['.....R.R', '.....R.R', '.....R.R', '.....RRRR'], ['.....R.R', '....R...R', '....R...R', '....RR..RR']], cor: { L: '#cbb9a4', M: '#988470', D: '#66564c', W: '#f0e4d0', R: '#e8503c' } },
  seriemaCanta: { c: ['........K..KK', '........KLKKRK', '.......KMMMRRK', '.......KMMKMK.K', '.......KMMMRRRK', 'KK.....KMMKKKK', 'KMDKKKKKMMK', '.KDMLLLLMMK', '..KDMMMMMWK', '...KDMMWWK', '....KKKKK'], p: [['.....R.R', '.....R.R', '.....R.R', '.....RRRR']], cor: { L: '#cbb9a4', M: '#988470', D: '#66564c', W: '#f0e4d0', R: '#e8503c' } },
  cagado: { c: ['....KKKKKK', '..KKLLDLLDKK', '.KLLDLLDLLDLK.KK', '.KLDMMDMMDMMKKGGK', 'KDMMDMMDMMDMDKGKGK', 'KKDDDDDDDDDDDKGGGK'], p: [['..KGGKKKKKKGGKKKK', '..KGGK....KGGK', '...KK......KK'], ['.KGGKKKKKKKKGGKKK', '.KGGK......KGGK', '..KK........KK']], cor: { L: '#b08a48', M: '#80602e', D: '#4e3a20', G: '#9ab04e' } },
  jacare: { c: ['................KK', '..K.K.K.K.K.K.KKYKKKKKKK', '.KDKDKDKDKDKDKDGGKGGGGDGK', 'KLLLLLLLLLLLLLGGGGGGGGGGK', '.KKMMMMMMMMMMMMMKWKWKWKK', '...KKYYYYYYYYYYKKKKKKK'], p: [['....KMMKKKKKKMMK', '....KKKK....KKKK'], ['...KMMKKKKKKKKMMK', '...KKKK......KKKK']], cor: { L: '#8ab050', M: '#567c34', D: '#37552a', G: '#6e9a42', Y: '#e8d070', W: '#ffffff' } },
  tucano: { c: ['...KKKK', '..KBBBBKKKKK', '.KBBWWKOYYYYK', '.KBWWEWOOOYYOK', '.KBBWWWOOOOKKK', '.KBBWWWKKKKK', '.KBBBWWK', 'KBBSBBBK', 'KBSSBBK', 'KBBSBK', '.KBKRKK', 'KDMMMMMMMDK', '.KBKKKKKKK', '..K'], cor: { B: '#34344a', S: '#5a5a78', W: '#fff8e8', E: '#3d9be9', O: '#f28a1e', Y: '#fbd63c', R: '#e0433c', M: '#a8703c', D: '#774824' } },
  arara: { c: ['...KKKKK', '..KMMMMMKK', '.KMMMWWWNNK', '.KMMMWKWNNK', '.KMMMMWWKNK', '.KDMMYYKKK', '.KDDMYYYK', '.KDDDYYYK', '.KADDYYK', '.KAADYK', '..KAAKNK', 'KPQQQQQQQPK', '.KKAAKKKKK', '..KAAK', '..KAK', '...K'], cor: { M: '#4aa3f0', D: '#2f72d0', A: '#1f4596', Y: '#fbc42c', W: '#fff8e8', N: '#5a5a6e', P: '#774824', Q: '#a8703c' } },
  vooSobe: { c: ['.....KKK', '....KAADK', '....KADDDK', '.....KADDDK', '......KDDDDKKKK', 'KKKKKKKMMMMMMWWKKK', 'KAAAAAMMMMMMMWKWNNK', '.KKKKKYMMMMMMMWWKNK', '......KYYYYYYKKKKK', '.......KKKKKK', '.', '.', '.'] },
  vooDesce: { c: ['.', '.', '.', '.', '...........KKKK', 'KKKKKKKKKKMMMWWKKK', 'KAAAAAMMMMMMMWKWNNK', '.KKKKKMDDDDMMMWWKNK', '......KDDDDDYKKKKK', '.......KDDDDK', '......KADDDK', '.....KAAADK', '.....KKKKK'] },
  vaca: { c: ['.............K..K', '............KNKKNK', '.KKKKKKKKKKKKWWWWK', 'KNWWWNNNNWWNNWWKWWK', 'KNWWNNNNNWWNNWWWWPPK', 'KKWWWNNNWWWNNNKWPPPK', 'KKWWWWNWWWWNNWKKKKK', 'KWKSWWWWWWWWWWK', '.KKSSWWWWWWSSSK'], p: [['..KSSKPPKKKSSK', '..KSK.KK..KSK', '..KSK.....KSK', '..KNK.....KNK', '...K.......K'], ['.KSSKKPPKKKKSSK', '.KSK..KK...KSK', '.KSK.......KSK', '.KNK........KNK', '..K..........K']], cor: { W: '#fbf8f2', S: '#b9bccb', N: '#3e3e50', P: '#f0a0a0' } },
  nelore: { c: ['..........KKK..K.K', '.........KLLLK.KCKCK', '.KKKKKKKKLLLLMKKLLLKK', 'KMLLLLLLLLLLMMKLLKLLK', 'KMLLLLLLLLLMMMMLLLLNNK', 'KKMLLLLLLLMMMMKKLLNNK', 'KKMMLLLLMMMMMLKKKKKK', 'KNKMMMMMMMMMMLLK', '.KKDMMMMMMMDDLK'], p: [['..KDDKKKKKDDKK', '..KDK.....KDK', '..KDK.....KDK', '..KNK.....KNK', '...K.......K'], ['.KDDKKKKKKKDDK', '.KDK.......KDK', '.KDK.......KDK', '.KNK........KNK', '..K..........K']], cor: { L: '#fbf8f2', M: '#d4d3da', D: '#a3a3b4', N: '#4a4656', C: '#d8c08a' } },
  bezerro: { c: ['..........K.K', '.........KMKMK', '.KKKKKKKKLLKLK', 'KMLLLLLLLLLLNNK', 'KMLLLLLMMMLLNK', 'KKMMMMMMMMKKK', '.KDMMMMMDMK'], p: [['..KDKKKKKDK', '..KDK...KDK', '..KNK...KNK', '...K.....K'], ['.KDKKKKKKKDK', '.KDK.....KDK', '.KNK.....KNK', '..K.......K']], cor: { L: '#fbf8f2', M: '#d4d3da', D: '#a3a3b4', N: '#4a4656' } },
  porco: { c: ['..........KK.KK', '..KKKKKKKKPDKDPK', '.KLLLLLLLLPPPPPK', 'KKLLLLLPPPPPKPPKK', 'DKPPPPPPPPPPPPDDNK', 'KKPPPPPPPPPPPPDDNK', '.KPPPPPPPPPPPPKKK', '.KDPPPDDDPPPDK'], p: [['..KDDKKKKKDDK', '..KDDK...KDDK', '..KKKK...KKKK'], ['.KDDKKKKKKKDDK', '.KDDK.....KDDK', '.KKKK.....KKKK']], cor: { L: '#ffd0cc', P: '#f2a4a4', D: '#cc7480', N: '#8c4454' } },
  galinha: { c: ['......KRRK', 'KK...KKRRK', 'KCK.KLCCK', 'KCCKKCCKCYK', 'KCCCCCCCRK', 'KDCLLLCCRK', '.KDCLLCCK', '.KDDCCCK', '..KKKKK'], p: [['...Y.Y', '...YYYY'], ['..Y..Y', '..YY.YY']], cor: { C: '#d98a3a', L: '#f5bc72', D: '#a3602a', Y: '#fbd63c', R: '#e0433c' } },
  galo: { c: ['..KKK..KRKRK', '.KGGGK.KRRRK', 'KGTTGGKKLLK', 'KGTKGGKLCKCYK', 'KTK.KGLLCCRK', 'KK.KKCCLLCRK', '..KDDCCCCCK', '..KDDDCCCCK', '...KDDDDDK', '....KKKKK'], p: [['.....Y.Y', '.....YYYY'], ['....Y..Y', '....YY.YY']], cor: { C: '#d98a3a', L: '#f5bc72', D: '#8a4a2a', G: '#2a6e5a', T: '#58b08a', Y: '#fbd63c', R: '#e0433c' } },
  borboleta: { c: ['.KK...KK', 'KCBK.KBCK', 'KBCBKBCBK', '.KBAKABK', 'KBAKKKABK', 'KAK.K.KAK', '.K.....K'], cor: { A: '#2458b4', B: '#4aa3f0', C: '#b4e6ff' } },
  borboletaMeio: { c: ['..KK.KK', '.KCBKBCK', '.KBCKCBK', '..KAKAK', '.KBKKKBK', '..K.K.K', '.'], cor: { A: '#2458b4', B: '#4aa3f0', C: '#b4e6ff' } },
  borboletaFecha: { c: ['....KK', '...KMNK', '..KMYMK', '..KMMNK', '...KNK', '...KK', '.'], cor: { M: '#c08850', N: '#774824', Y: '#fbd63c' } }
};
/* variações de cor */
const RB_COR = {
  onca_preta: { L: '#77728e', M: '#56516a', D: '#3e3a50', S: '#34303f', W: '#8a86a0', N: '#a05a60' },
  arara_vermelha: { M: '#f05040', D: '#c02c34', A: '#2458b4', Y: '#58b04a', N: '#d8c8a8' }, arara_verde: { M: '#6abe30', D: '#3f8a34', A: '#2458b4', Y: '#8ad048' },
  campeiro_macho: { L: '#f0b070', M: '#c87c3c', D: '#8c4c24' }, campeiro_femea: { L: '#f0b070', M: '#c87c3c', D: '#8c4c24' }, veado_jovem: { W: '#ffffff', L: '#dca070' },
  nelore_touro: { M: '#b4b4c2', D: '#7c7c90' }, galinha_branca: { C: '#fbf8f2', L: '#ffffff', D: '#b9bccb' }, galinha_carijo: { C: '#a4a4b4', L: '#eeeef4', D: '#62627a' }, galinha_caipira: { C: '#b4542c', L: '#e08848', D: '#743018' }, galinha_preta: { C: '#4c4a60', L: '#74728c', D: '#363446' }
};

/* FarmTale — todos os bichos do modo Retrô: fauna, aves e criação, com os desenhos de retro-bichos-desenhos.js.
   Embutido por retro_embed.py. NÃO editar dentro do HTML.
   fauna-jogo.js chama RETRO_BICHO no lugar do desenho HD; andar, nadar, voar e pousar são os mesmos do HD. */
(function () {
  if (typeof FTS === 'undefined' || !FTS.anim || typeof ftsFaunaGleba !== 'function') return;
  const TINTA = '#222034', ESPUMA = { F: '#b4e6ff', A: '#3f86c8' };
  const VOO = { tucano: { M: '#34344a', D: '#4a4a66', A: '#34344a', Y: '#fff8e8', W: '#fff8e8', N: '#f28a1e' } };
  /* corpo dentro d'água: sem pernas, com uma linha de espuma que se mexe */
  function nada(c, p) {
    const l = c[c.length - 1], i = l.search(/[^.]/), n = l.trimEnd().length - i, v = '.'.repeat(i);
    return [...c, v + [...Array(n).keys()].map(x => (x + p * 2) % 4 < 2 ? 'F' : 'A').join(''), v + '.' + 'A'.repeat(Math.max(1, n - 2))];
  }
  /* escolhe o desenho e o passo: [linhas, cores] */
  function escolhe(id, q) {
    const p = q >> 1 & 1, agua = /_nadando|_agua|^jacare$|^cagado$/.test(id), de = (n, cor) => { const b = RB[n]; return [[...b.c, ...(b.p ? b.p[p % b.p.length] : [])], { ...b.cor, ...RB_COR[id], ...cor }]; };
    const m = n => { const b = RB[n]; return [nada(b.c, p), { ...b.cor, ...ESPUMA }]; };
    if (/^capivara/.test(id)) { const n = /filhote/.test(id) ? 'filhote' : 'capivara'; return agua ? m(n) : de(n); }
    if (/^garca/.test(id)) {
      const baixa = /_bica|_pega/.test(id) && q >= 4 && q < 10, r = de(baixa ? 'garcaBica' : 'garca'); if (!agua) return r;
      const l = r[0].slice(0, -2); l.push((p ? '...FAAFFA' : '..AFFAAFF') + (baixa ? 'FF' : '')); return [l, { ...r[1], ...ESPUMA }];
    }
    if (/^onca/.test(id)) {
      const pr = /^onca_preta/.test(id) ? RB_COR.onca_preta : {}; if (!/_ruge/.test(id)) return de('onca', pr);
      const c = [...RB.onca.c, '...KMMMKKKKKKMMMMK', '....KKK.....KKKKK'];   /* deitada; no rugido, boca aberta */
      if (q >= 4 && q < 12) { c[4] = '..KMLLMSMMSMLMMMWWWK'; c[5] = '...KMSMMSMMSMMMRRK'; c[6] = '...KMMSMMSMMSMMWWK'; }
      return [c, { ...RB.onca.cor, ...pr, R: '#d8404c' }];
    }
    if (/^seriema/.test(id)) return /_canto/.test(id) && q >> 1 & 1 ? de('seriemaCanta') : /_canto/.test(id) ? [[...RB.seriema.c, ...RB.seriema.p[0]], RB.seriema.cor] : de('seriema');
    if (/^jacare/.test(id)) return agua ? [nada(RB.jacare.c.slice(0, 4), p), { ...RB.jacare.cor, ...ESPUMA }] : de('jacare');
    if (/^cagado/.test(id)) return agua ? m('cagado') : de('cagado');
    if (/^galho/.test(id)) { const b = RB[id === 'galho' ? 'tucano' : 'arara'], i = b.c.length - (id === 'galho' ? 3 : 5); return [[b.c[i], b.c[i + 1].replace(/[^.]/g, 'K'), ...b.c.slice(i + 2).map(() => '.')], b.cor]; }
    const ave = /^(tucano|arara(?:_vermelha|_verde)?)(_voo|_decola|_pousa)?$/.exec(id);
    if (ave) {
      const tuc = ave[1] === 'tucano', cor = tuc ? RB.tucano.cor : { ...RB.arara.cor, ...RB_COR[ave[1]] };
      return ave[2] ? [RB[p ? 'vooSobe' : 'vooDesce'].c, tuc ? VOO.tucano : cor] : [RB[tuc ? 'tucano' : 'arara'].c, cor];
    }
    if (/^veado|^campeiro/.test(id)) { const r = de('veado'); return /femea|jovem/.test(id) ? [['.........K..K', '........KMKKMK', ...r[0].slice(5)], r[1]] : r; }
    if (/^nelore/.test(id)) return de(/bezerro/.test(id) ? 'bezerro' : 'nelore');
    if (/^galinha/.test(id)) return de('galinha');
    if (id === 'borboleta') return de(['borboleta', 'borboletaMeio', 'borboletaFecha', 'borboletaMeio'][q % 4]);
    if (id === 'borboleta_pousada') return de(q % 8 < 5 ? 'borboletaFecha' : 'borboletaMeio');
    return RB[id] ? de(id) : null;
  }

  const FEITOS = new Map();
  function monta(id, q, esq) {
    const ch = id + '|' + q + '|' + esq; let s = FEITOS.get(ch); if (s !== undefined) return s;
    const r = escolhe(id, q); if (!r) { FEITOS.set(ch, null); return null; }
    const [m, cor] = r, w = Math.max(...m.map(l => l.length)), c = document.createElement('canvas'); c.width = w; c.height = m.length; const g = c.getContext('2d');
    m.forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.') { g.fillStyle = l[x] === 'K' ? TINTA : cor[l[x]] || '#ff00ff'; g.fillRect(esq ? w - 1 - x : x, y, 1, 1); } });
    FEITOS.set(ch, c); return c;
  }
  /* com o mapa afastado, o mesmo desenho reduzido: cada ponto fica com a cor que mais aparece na área dele */
  function reduzido(c, z) {
    const R = c._z || (c._z = {}), k = z.toFixed(2); if (R[k]) return R[k];
    const w = Math.max(2, Math.round(c.width * z)), h = Math.max(2, Math.round(c.height * z)), d = new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer), o = document.createElement('canvas'); o.width = w; o.height = h;
    const g = o.getContext('2d'), im = g.createImageData(w, h), sai = new Uint32Array(im.data.buffer), tinta = 0xff342022;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const m = new Map(); let mais = 0, cor = 0;
      for (let j = Math.floor(y * c.height / h); j < Math.ceil((y + 1) * c.height / h); j++) for (let i = Math.floor(x * c.width / w); i < Math.ceil((x + 1) * c.width / w); i++) {
        const v = d[j * c.width + i], n = (m.get(v) || 0) + (v === 0 ? .7 : v === tinta ? .6 : 1); m.set(v, n); if (n > mais) { mais = n; cor = v; }
      }
      sai[y * w + x] = cor;
    }
    g.putImageData(im, 0, 0); return (R[k] = o);
  }

  const AR = /_voo|_decola|_pousa$|^galho|^tucano|^arara/, AGUA = /_nadando|_agua|^jacare$|^cagado$/;
  let fila = null;
  function bicho(id, f, d, x, y) {
    if (fila) { fila.push([id, f, d, x, y]); return true; }
    if (x < -tw || x > W + tw || y < -tw || y > H + tw) return true;
    const n = FTS.quadros(id), q = ((Math.floor(f) % n) + n) % n, sai = /_decola$/.test(id), chega = /_pousa$/.test(id);
    if (sai || chega) {   /* sai do galho e chega nele andando o mesmo tanto que o voo do HD espera */
      if (chega && q > n - 3) return bicho(id.replace('_pousa', ''), 0, d, x, y);
      const [dx, dy] = FTS.desloc(0, sai ? 17 : -17, 13), e = tw * FTS_ACTOR * .19, t = sai ? q / n : 1 - q / n;
      if (chega) bicho(/^arara/.test(id) ? 'galho_arara' : 'galho', 0, 0, x, y); x += dx * e * t; y += dy * e * t;
    }
    const c = monta(id, q, d & 1); if (!c) return false;
    const z = tw / 58; let s = c, k = 1; if (z < .8) s = reduzido(c, Math.max(.5, Math.round(z * 8) / 8)); else k = Math.max(1, Math.round(z));
    const l = s.width * k, a = s.height * k; x = Math.round(x); y = Math.round(y);
    if (!AR.test(id) && !AGUA.test(id)) {   /* sombra em degraus */
      const r = Math.max(2, Math.round(l * .4)), b = Math.max(1, Math.round(r * .3)); X.fillStyle = 'rgba(20,30,20,.32)';
      for (let j = -b; j <= b; j++) { const m = Math.round(r * Math.sqrt(1 - (j / (b + .5)) ** 2)); X.fillRect(x - m, y + j, m * 2, 1); }
    }
    const liso = X.imageSmoothingEnabled; X.imageSmoothingEnabled = false;
    X.drawImage(s, x - (l >> 1), y - a + (AGUA.test(id) ? a >> 2 : 1) - (id === 'borboleta' ? 3 * k : 0), l, a);
    X.imageSmoothingEnabled = liso; return true;
  }
  window.RETRO_BICHO = bicho;

  /* fauna livre no lugar dos 9 bichos parados de antes; na mata, entra na fila de profundidade junto com as árvores */
  const _wild = wildRetro, _bicho = drawWildlifeSprite;
  window.wildRetro = wildRetro = function (t, i, cx, cy, now, adia) {
    if (!FTS_ON) return _wild.apply(this, arguments);
    if (!adia) { ftsFaunaGleba(i, cx, cy, now); return null; }
    const l = fila = []; try { ftsFaunaGleba(i, cx, cy, now); } finally { fila = null; }
    return l.length ? { species: l, x: l[0][3], y: Math.max(...l.map(b => b[4])) } : null;
  };
  window.drawWildlifeSprite = drawWildlifeSprite = function (b) { if (!Array.isArray(b)) return _bicho.apply(this, arguments); for (const a of b) bicho(...a); };
  const FAZ = { 0: 'vaca', 1: 'nelore', 2: 'galinha', 5: 'porco', 6: 'galo' }, _spr = sprRetro;
  window.sprRetro = sprRetro = function (k, x, y) { return FTS_ON && FAZ[k] ? bicho(FAZ[k], DRAW_NOW / 170, 0, x, y) : _spr.apply(this, arguments); };
})();

/* FarmTale — modo Retrô: paleta expandida + filtro CRT já ligados e construções da versão anterior (pixel art das
   pranchas antigas, pranchas/buildings*.js, que já estão no bloco FTS). Embutido no FARMTALE_V2.html por retro_embed.py,
   no bloco RETRO. NÃO editar dentro do HTML.
   Só as construções mudam: plantações, chão, matas, gente, veículos e ruas continuam sendo os do Retrô. */
(function () {
  if (typeof FTS === 'undefined' || typeof ftsCanvas !== 'function' || typeof townRetro !== 'function') return;

  /* ---------- paleta e CRT ---------- */
  const CH_HD = 'fchCRT_HD', CH_OK = 'fchRetroPadrao';
  const grava = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  function liga() {
    expandedRetroPalette = true; grava('fchRetroExpandedPalette', '1');
    setCRT(true); grava(CH_OK, '1');
  }
  /* sty() troca entre HD e Retrô: ao entrar no Retrô liga os dois; ao voltar para o HD devolve o CRT que o HD tinha */
  const _sty = sty;
  window.sty = sty = function () {
    if (spriteMode === 'hd') { grava(CH_HD, CRT_ON ? '1' : '0'); liga(); }
    else { let v = null; try { v = localStorage.getItem(CH_HD); } catch (e) { } if (v !== null) setCRT(v === '1'); }
    return _sty.apply(this, arguments);
  };
  /* quem já estava no Retrô com algum dos dois desligado: liga uma única vez, depois vale a escolha da pessoa */
  let feito = null; try { feito = localStorage.getItem(CH_OK); } catch (e) { }
  if (spriteMode === 'retro' && !feito) { grava(CH_HD, CRT_ON ? '1' : '0'); liga(); applyRetroPalette(); updatePaletteButton(); }

  /* ---------- construções ---------- */
  /* O Retrô tem poucos pontos na tela, e com o mapa afastado o sprite é reduzido. Pular pontos (vizinho mais próximo)
     come janelas e telhados; aqui cada ponto reduzido recebe a cor que mais aparece na área dele, sem borrar nem
     criar cor nova. Feito uma vez por tamanho, só com o zoom parado e até 8 ms por quadro. */
  let zTw = 0, zT = 0, gQ = -1, gMs = 0;
  function reduz(c, w, h) {
    const R = c._ret || (c._ret = new Map()), k = w + 'x' + h, r = R.get(k); if (r) return r;
    if (tw !== zTw) { zTw = tw; zT = performance.now(); }
    if (DRAW_NOW !== gQ) { gQ = DRAW_NOW; gMs = 0; }
    const t0 = performance.now(); if (t0 - zT < 160 || gMs > 8) return null;
    const L = c.width, A = c.height, d = c._ret32 || (c._ret32 = new Uint32Array(c.getContext('2d').getImageData(0, 0, L, A).data.buffer));
    const o = document.createElement('canvas'); o.width = w; o.height = h;
    const g = o.getContext('2d'), im = g.createImageData(w, h), sai = new Uint32Array(im.data.buffer), sx = L / w, sy = A / h, m = new Map();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const x0 = x * sx, x1 = x0 + sx, y0 = y * sy, y1 = y0 + sy; let mais = 0, cor = 0; m.clear();
      for (let j = y0 | 0; j < y1 && j < A; j++) for (let i = x0 | 0; i < x1 && i < L; i++) {
        const v = d[j * L + i], q = v >>> 24 < 128 ? 0 : v, p = (m.get(q) || 0) + (Math.min(i + 1, x1) - Math.max(i, x0)) * (Math.min(j + 1, y1) - Math.max(j, y0));
        m.set(q, p); if (p > mais) { mais = p; cor = q; }
      }
      sai[y * w + x] = cor;
    }
    g.putImageData(im, 0, 0); if (R.size > 5) R.clear(); R.set(k, o); gMs += performance.now() - t0;
    return o;
  }
  const _draw = ftsDraw;
  function pinta(c, x, y, ax, ay, sc) {
    if (!c) return false;
    const r = sc < 1 ? reduz(c, Math.max(1, Math.round(c.width * sc)), Math.max(1, Math.round(c.height * sc))) : null;
    if (!r) return _draw(c, x, y, ax, ay, sc);
    X.drawImage(r, Math.round(x - ax * sc), Math.round(y - ay * sc));
    if (c.smk) ftsSmoke(x - ax * sc, y - ay * sc, sc, c.smk);
    return true;
  }
  /* sprites antigos: gleba de 64 pontos, centro da gleba em (36,64) */
  const poe = (grupo, chave, v, cx, cy) => pinta(ftsCanvas((grupo === 'T' ? 'T_' : 'B_') + chave + (v == null ? '' : v), () => FTS.building(grupo, chave, v == null ? undefined : v)), cx, cy, 36, 64, tw / 64);

  const FAZ = { 3: 'silo', 4: 'barn', 5: 'sede', 6: 'windmill', 11: 'lab', 13: 'agro13', 14: 'agro14', 15: 'agro15', 16: 'agro16', 17: 'agro17' };
  const _faz = drawFarmStructure;
  window.drawFarmStructure = drawFarmStructure = function (s, t, cx, cy, now) {
    if (!FTS_ON) return _faz.apply(this, arguments);
    if (s === 8) return pecuaria(t, cx, cy, now);
    if (!FAZ[s] || !poe('B', FAZ[s], null, cx, cy)) return _faz.apply(this, arguments);
    if (s === 4 && S.o.t) veh('tractor', cx + tw * .22, cy + th * .3, { ax: 'y', sg: 1 }, 0, now);
    if (s === 5) { const a = now / 1800; spr(4, ...P(cx, cy, Math.sin(a) * .35, .4), Math.cos(a) >= 0 ? 'east' : 'west', (now / 180 | 0) & 1); }
  };

  /* pecuária: o desenho antigo da instalação com os bichos de retro-bichos.js; o Retrô não tinha nenhum dos dois */
  function pecuaria(t, cx, cy, now) {
    const novo = window.prdPredio;
    window.prdPredio = null;
    window.ftsDraw = ftsDraw = function (c, x, y, ax, ay, sc) { return ax === 36 && ay === 64 ? pinta(c, x, y, ax, ay, sc) : _draw(c, x, y, ax, ay, sc); };
    try { ftsFarm(8, t, cx, cy, now); } finally { window.ftsDraw = ftsDraw = _draw; window.prdPredio = novo; }
  }

  const _cidade = townRetro;
  window.townRetro = townRetro = function (t, i, cx, cy, now) {
    const x = i % N, y = i / N | 0, tx = x - 17;
    if (!FTS_ON || tx === 3 || y === 4 || y === 8) return _cidade.apply(this, arguments);   /* ruas: as do Retrô */
    const b = (y < 4 ? y : y - 1) * 6 + (tx < 3 ? tx : tx - 1), sp = TS[tx + ',' + y], hv = hs(i, 5), L = S.tl, k = sp && L >= sp[1] ? sp[0] : null;
    let ok;
    if (k && FTS_TOWN[k]) ok = poe('T', k, null, cx, cy);
    else if (b >= 12 + L * 6) return;
    else if (hv > .8 && L >= 3 && tx >= 2 && tx <= 4) ok = poe('T', 'predio', (hs(i, 11) * 12) | 0, cx, cy);
    else if (hv > .58 && L >= 1) ok = poe('T', 'casa2', (hs(i, 12) * 12) | 0, cx, cy);
    else ok = poe('T', 'casa1', (hs(i, 13) * 12) | 0, cx, cy);
    if (!ok) return _cidade.apply(this, arguments);
  };

  /* feira agropecuária: 3×3 glebas */
  const _feira = fairDrawRetro;
  window.fairDrawRetro = fairDrawRetro = function (now) {
    if (!S.fair || S.d > S.fair.e) return;
    const x0 = 14, y0 = 3, cx = ox + (x0 - y0) * tw / 2, cy = oy + (x0 + y0) * th / 2 - T[y0 * N + x0].e * es, f = ((Math.floor(now / 260) % 4) + 4) % 4;
    if (cx < -tw * 4 || cx > W + tw * 4 || cy < -tw * 4 || cy > H + tw * 4) return;
    if (!FTS_ON || !pinta(ftsCanvas('feira' + f, () => FTS.feira(f)), cx, cy, 100, 104, tw / 64)) return _feira.apply(this, arguments);
  };

  /* ---------- placas em pixel art (avisos, identificação e plaquinha da Lupa) ---------- */
  /* Ícones de retro-icones.js. Tudo é montado uma vez em pontos inteiros e desenhado em escala inteira (1×, 2×, 3×...),
     sem suavizar: cada ponto do ícone é um ponto do Retrô, como nos prédios. */
  const MOLD = {   /* moldura: cor, luz, sombra, fundo */
    atencao: ['#fbd63c', '#fff3b0', '#c8901c', '#fff4d6'], grave: ['#e0433c', '#ff9a8c', '#96262c', '#fff4d6'],
    agua: ['#4aa3f0', '#b4e6ff', '#2458b4', '#fff4d6'], colher: ['#6abe30', '#b8f080', '#37813a', '#fff4d6'],
    morta: ['#6a7686', '#c9d3e0', '#3f4858', '#565f74'], id: ['#a0683a', '#d8a468', '#6b3f22', '#fff4d6']
  };
  const FEITAS = new Map(), LADO = 17, POSTE = 5, TINTA = '#222034';
  function tela(k, w, h, f) {
    let c = FEITAS.get(k); if (c) return c;
    c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    f((x, y, l, a, cor) => { g.fillStyle = cor; g.fillRect(x, y, l, a); });
    if (FEITAS.size > 400) FEITAS.clear(); FEITAS.set(k, c); return c;
  }
  function icone(r, nome, x0, y0) { RI[nome].split('\n').forEach((l, y) => { for (let x = 0; x < l.length; x++) if (l[x] !== '.') r(x0 + x, y0 + y, 1, 1, RI_COR[l[x]]); }); }
  /* tábua de 17×17 com cantos cortados, moldura com luz e sombra e o ícone de 13×13 dentro; aviso tem um poste, identificação tem dois */
  const placa = (nome, tipo) => tela(nome + tipo, LADO, LADO + POSTE, r => {
    const [cor, luz, som, fundo] = MOLD[tipo], L = LADO;
    for (const x of tipo === 'id' ? [2, 12] : [7]) { r(x, L - 1, 3, POSTE + 1, TINTA); r(x + 1, L - 1, 1, POSTE, '#a0683a'); }
    r(1, 0, L - 2, L, TINTA); r(0, 1, L, L - 2, TINTA);
    r(1, 1, L - 2, L - 2, cor); r(1, 1, L - 3, 1, luz); r(1, 1, 1, L - 3, luz); r(2, L - 2, L - 3, 1, som); r(L - 2, 2, 1, L - 3, som);
    r(2, 2, 13, 13, fundo); icone(r, nome, 2, 2);
  });
  /* no celular cada ponto do Retrô é pequeno (PS ~1,4): as placas dobram de tamanho mais cedo que a plaquinha */
  const escala = () => Math.max(1, Math.round(tw / (PS < 2 ? 50 : 60))), escalaPl = () => Math.max(1, Math.round(tw / 60));
  function finca(c, x, pe, k) { X.drawImage(c, Math.round(x - c.width * k / 2), Math.round(pe - c.height * k), c.width * k, c.height * k); }
  /* contorno da gleba em degraus 2:1, o traço isométrico do pixel art */
  function contorno(cx, cy, cor, now, i) {
    const m = Math.round(tw * .235), e = Math.max(1, Math.round(3 / PS));
    X.globalAlpha = .6 + .4 * Math.sin(now / 260 + i);
    for (const [c, f] of [[TINTA, 1], [cor, 0]]) { X.fillStyle = c; for (let q = 0; q <= m; q++) { const x = q * 2, y = m - q; for (const sx of [-1, 1]) for (const sy of [-1, 1]) X.fillRect(sx < 0 ? cx - x - 2 : cx + x, cy + sy * y - f, 2, e + 2 * f); } }
    X.globalAlpha = 1;
  }

  /* plaquinha da Lupa: manômetro de sanidade, maturação, água e, se couber, o nome em letras de 3×5 */
  const nomes = new Map();
  function letras(txt) { let v = nomes.get(txt); if (!v) nomes.set(txt, v = [...txt.toUpperCase().normalize('NFD')]); return v; }
  function escreve(r, txt, x, y, cor) {
    let px = x - 4;
    for (const ch of letras(txt)) {
      const a = { '́': [[1, -1], [2, -2]], '̂': [[0, -1], [1, -2], [2, -1]], '̃': [[0, -1], [1, -2], [2, -1]], '̧': [[1, 5]] }[ch];
      if (a) { for (const [dx, dy] of a) r(px + dx, y + dy, 1, 1, cor); continue; }
      px += 4; const g = RI_LETRA[ch]; if (!g) continue;
      for (let j = 0; j < 5; j++) for (let b = 0; b < 3; b++) if (+g[j] >> (2 - b) & 1) r(px + b, y + j, 1, 1, cor);
    }
  }
  const largura = txt => letras(txt).filter(c => !/[̀-ͯ]/.test(c)).length * 4 - 1;
  const MANO = '..KKKKK..\n.KGYYYRK.\nKGGWWWRRK\nKGWWWWWRK\nKWWWKWWWK\nKKKKKKKKK', AGULHA = [[[3, 3], [2, 2]], [[4, 3], [4, 2]], [[5, 3], [6, 2]]];
  function plaquinha(t, cx, cy, k) {
    const nome = CR[t.k][1], cabe = tw >= 64 * k && (largura(nome) + 6) * k <= tw * .92,   /* nome só de perto */
      mini = tw < 44 * k;
    const l = Math.max(mini ? 18 : 27, cabe ? largura(nome) + 6 : 0), nm = cabe ? 8 : 0, a = 10 + nm, bx = mini ? 3 : 14, bl = l - bx - 3;
    const mat = Math.min(1, Number(t.g) || 0), ag = clamp01(t.w), nM = Math.max(0, Math.round(mat * bl)), nA = Math.round(ag * bl), s = san(t);
    const c = tela(['pl', nome, l, nm, nM, nA, s, mat >= 1, ag > .5, ag > .3].join(), l, a, r => {
      r(1, 0, l - 2, a, TINTA); r(0, 1, l, a - 2, TINTA); r(1, 1, l - 2, a - 2, '#6b3f22'); r(1, 1, l - 2, 1, '#a0683a'); r(1, a - 2, l - 2, 1, '#4a2a18');
      if (nm) escreve(r, nome, (l - largura(nome)) >> 1, 4, '#fff4d6');
      if (!mini) { MANO.split('\n').forEach((q, y) => { for (let x = 0; x < 9; x++) if (q[x] !== '.') r(3 + x, nm + 2 + y, 1, 1, RI_COR[q[x]]); }); for (const [x, y] of AGULHA[s]) r(3 + x, nm + 2 + y, 1, 1, TINTA); }
      const barra = (y, n, [luz, cor]) => { r(bx, y, bl, 2, TINTA); if (n) { r(bx, y, n, 1, luz); r(bx, y + 1, n, 1, cor); } };
      const AM = ['#fff09a', '#fbd63c'], AZ = ['#b4e6ff', '#4aa3f0'], VD = ['#b8f080', '#6abe30'], VM = ['#ff9a8c', '#e0433c'];
      barra(nm + 2, nM, mat >= 1 ? VD : AM); barra(nm + 6, nA, ag > .5 ? AZ : ag > .3 ? AM : VM);
    });
    finca(c, cx, cy + th * .5 - 1, k);
    return cy + th * .5 - 1 - a * k;   /* topo da tábua */
  }

  const ID_CRIA = ['corte', 'leite', 'suino', 'frango', 'ovos', 'peixe'], ID_OBRA = { 11: 'frasco', 13: 'frio', 14: 'caixa', 15: 'cafe', 16: 'suco', 17: 'uva' };
  function placasDaGleba(t, i, cx, cy, now, k) {
    if (t.s === 8 || ID_OBRA[t.s]) {
      const id = t.s === 8 ? ID_CRIA[t.sp] : ID_OBRA[t.s]; if (!id) return;
      let av = null;
      if (t.s === 8 && t.lv) {
        const v = t.lv;
        av = !v.n ? ['vazia', 'atencao'] : v.sick > 0 ? ['doente', 'grave'] : v.fed < 1 ? ['racao', 'grave'] : window.livPronto && livPronto(t) ? ['pronto', 'colher'] : null;
        if (av && av[0] === 'pronto') contorno(cx, cy, MOLD.colher[0], now, i);
      }
      if (LUPA_ON && !ov) finca(placa(id, 'id'), cx - tw * .33, cy + th * .1, k);   /* identificação só com a Lupa, como a plaquinha das culturas */
      if (av) finca(placa(...av), cx + tw * .33, cy + th * .1 - (Math.sin(now / 300 + i) > 0 ? k : 0), k);
      return;
    }
    if (t.s !== 2 || !t.o || t.z >= 3) return;
    const al = [];   /* as mesmas regras dos avisos do HD, do mais ao menos urgente */
    if (t.dead) al.push(['morta', 'morta']);
    else {
      if (t.pe === 1 || t.pe === 2) al.push([t.pe === 1 ? 'praga' : 'doenca', (t.pl || 0) < .6 ? 'atencao' : 'grave']);
      if ((t.wd || 0) > .5) al.push(['mato', t.wd < .75 ? 'atencao' : 'grave']);
      if (t.w < SOIL_READILY_AVAILABLE_FRACTION) al.push(['agua', 'agua']);
      if (Number(t.g) >= 1) al.push(['pronto', 'colher']);
    }
    if (al.length) contorno(cx, cy, MOLD[ALV_ORD.find(o => al.some(a => a[1] === o))][0], now, i);
    let pe = cy + th * .04;   /* com a plaquinha, o poste do aviso apoia em cima dela, sem tampar o nome */
    if (LUPA_ON && !ov && !t.dead && tw > 26) pe = Math.min(pe, plaquinha(t, cx, cy, escalaPl()) + 2 * k);
    const vao = al.length > 1 ? Math.max(9 * k, Math.min(18 * k, (tw - LADO * k) / (al.length - 1))) : 0;
    for (let j = al.length - 1; j >= 0; j--) finca(placa(...al[j]), cx + (j - (al.length - 1) / 2) * vao, pe - (al[j][1] === 'grave' && Math.sin(now / 220 + i) > 0 ? k : 0), k);
  }
  const ORDEM = [...Array(N * N).keys()].sort((a, b) => (a % N + (a / N | 0)) - (b % N + (b / N | 0)));
  window.RETRO_PLACAS = true;   /* pecuaria.js deixa de escrever o emoji de estado por cima da instalação */
  /* extras-jogo.js chama no lugar das placas do HD quando o Retrô está ligado */
  window.RETRO_AVISOS = function (now) {
    if (ov) drawGlebaInfo(now);   /* números das camadas do mapa */
    X.save();
    try {
      X.imageSmoothingEnabled = false; const k = escala();
      for (const i of ORDEM) {
        const t = T[i]; if (!t || !(t.s === 2 || t.s === 8 || ID_OBRA[t.s])) continue;
        const x = i % N, y = i / N | 0, cx = Math.round(ox + (x - y) * tw / 2), cy = Math.round(oy + (x + y) * th / 2 - (t.e || 0) * es);
        if (cx < -tw || cx > W + tw || cy < -tw || cy > H + tw) continue;
        placasDaGleba(t, i, cx, cy, now, k);
      }
    } finally { X.restore(); }
  };
})();
