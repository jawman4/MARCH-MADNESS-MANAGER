
import { Position, Player } from './types';

export const APP_THEME = {
  primary: '#fb923c', // Orange for basketball
  secondary: '#1e293b',
  accent: '#38bdf8',
};

export const MAX_ROUNDS = 15;
export const SELECTION_SUNDAY_DATE = "2026-03-15T18:00:00Z";

const generateRecentGames = (avg: number) => {
  const opponents = ['Kansas', 'Houston', 'Gonzaga', 'Duke', 'Alabama', 'Purdue', 'UConn', 'Arizona', 'UNC', 'Baylor', 'Kentucky', 'Tennessee'];
  return Array.from({ length: 7 }).map((_, i) => ({
    opponent: opponents[Math.floor(Math.random() * opponents.length)],
    points: Math.max(5, Math.floor(avg + (Math.random() * 12 - 6))), // Variance based on average
    rebounds: Math.floor(Math.random() * 10 + 1),
    assists: Math.floor(Math.random() * 8),
    date: `2/${12 + i}/26`
  }));
};

// New 400 Player Dataset with URLs
const PLAYER_DATA_CSV = `Rank,Seed,Region,Player,Team,PPG,URL
1,1,East,Cooper Flagg G,Duke,19.6,https://www.espn.com/mens-college-basketball/player/_/id/5041939/cooper-flagg
2,1,South,Johni Broome F,Auburn,18,https://www.espn.com/mens-college-basketball/player/_/id/4433569/johni-broome
3,2,East,Mark Sears G,Alabama,19.1,https://www.espn.com/mens-college-basketball/player/_/id/4703530/mark-sears
4,2,MW,Chaz Lanier G,Tennessee,17.8,https://www.espn.com/mens-college-basketball/player/_/id/4700852/chaz-lanier
5,1,West,Walter Clayton Jr. G,Florida,16.9,https://www.espn.com/mens-college-basketball/player/_/id/4896372/walter-clayton-jr
6,1,MW,L.J. Cryer G,Houston,15,https://www.espn.com/mens-college-basketball/player/_/id/4433149/lj-cryer
7,1,East,Kon Knueppel G,Duke,13.6,https://www.espn.com/mens-college-basketball/player/_/id/5061575/kon-knueppel
8,1,West,Alijah Martin G,Florida,14.7,https://www.espn.com/mens-college-basketball/player/_/id/4702656/alijah-martin
9,3,East,John Tonje G,Wisconsin,19.2,https://www.espn.com/mens-college-basketball/player/_/id/4593043/john-tonje
10,2,West,RJ Luis Jr. G,St. Johns,17.8,https://www.espn.com/mens-college-basketball/player/_/id/5106035/rj-luis-jr
11,1,West,Will Richard G,Florida,13.6,https://www.espn.com/mens-college-basketball/player/_/id/4897262/will-richard
12,1,South,Chad Baker-Mazara G,Auburn,13.1,https://www.espn.com/mens-college-basketball/player/_/id/4897532/chad-baker-mazara
13,2,MW,Zakai Zeigler G,Tennessee,13.7,https://www.espn.com/mens-college-basketball/player/_/id/4883573/zakai-zeigler
14,1,East,Tyrese Proctor G,Duke,11.8,https://www.espn.com/mens-college-basketball/player/_/id/5023693/tyrese-proctor
15,1,MW,Emanuel Sharp G,Houston,11.8,https://www.espn.com/mens-college-basketball/player/_/id/5106058/emanuel-sharp
16,3,West,JT Toppin F,Texas Tech,17.3,https://www.espn.com/mens-college-basketball/player/_/id/5143604/jt-toppin
17,5,West,PJ Haggerty G,Memphis,21.3,https://www.espn.com/mens-college-basketball/player/_/id/5106275/pj-haggerty
18,4,MW,Trey Kaufman-Renn F,Purdue,19.4,https://www.espn.com/mens-college-basketball/player/_/id/4897438/trey-kaufman-renn
19,1,South,Miles Kelly G,Auburn,11.5,https://www.espn.com/mens-college-basketball/player/_/id/4696317/miles-kelly
20,1,MW,J'Wan Roberts F,Houston,11.1,https://www.espn.com/mens-college-basketball/player/_/id/4433068/jwan-roberts
21,5,South,Vladislav Goldin C,Michigan ,16.1,https://www.espn.com/mens-college-basketball/player/_/id/4700818/vladislav-goldin
22,1,South,Tahaad Pettiford G,Auburn,11.3,https://www.espn.com/mens-college-basketball/player/_/id/4873089/tahaad-pettiford
23,1,MW,Milos Uzan G,Houston,10.9,https://www.espn.com/mens-college-basketball/player/_/id/5106272/milos-uzan
24,3,East,John Blackwell G,Wisconsin,15.2,https://www.espn.com/mens-college-basketball/player/_/id/5103630/john-blackwell
25,2,West,Zuby Ejiofor F,St. Johns,14,https://www.espn.com/mens-college-basketball/player/_/id/5106262/zuby-ejiofor
26,2,East,Aden Holloway G,Alabama,12,https://www.espn.com/mens-college-basketball/player/_/id/4684276/aden-holloway
27,4,West,Derik Queen C,Maryland,15.9,https://www.espn.com/mens-college-basketball/player/_/id/4869780/derik-queen
28,2,East,Grant Nelson F,Alabama,11.8,https://www.espn.com/mens-college-basketball/player/_/id/4702670/grant-nelson
29,1,South,Denver Jones G,Auburn,10.7,https://www.espn.com/mens-college-basketball/player/_/id/4897493/denver-jones
30,7,South,Kam Jones G,Marquette,18.4,https://www.espn.com/mens-college-basketball/player/_/id/4697268/kam-jones
31,2,South,Jaden Akins G,Michigan St.,12.9,https://www.espn.com/mens-college-basketball/player/_/id/4683730/jaden-akins
32,5,MW,Chase Hunter G,Clemson,16.3,https://www.espn.com/mens-college-basketball/player/_/id/4592184/chase-hunter
33,3,South,Curtis Jones G,Iowa State,16.7,https://www.espn.com/mens-college-basketball/player/_/id/4898369/curtis-jones
34,4,East,Caleb Love G,Arizona,16.4,https://www.espn.com/mens-college-basketball/player/_/id/4433144/caleb-love
35,4,West,Ja'Kobi Gillespie G,Maryland,15.1,https://www.espn.com/mens-college-basketball/player/_/id/5107968/jakobi-gillespie
36,2,MW,Jordan Gainey G,Tennessee,10.8,https://www.espn.com/mens-college-basketball/player/_/id/4897649/jordan-gainey
37,1,West,Alex Condon F,Florida,10.5,https://www.espn.com/mens-college-basketball/player/_/id/5174657/alex-condon
38,3,West,Darrion Williams F,Texas Tech,14.9,https://www.espn.com/mens-college-basketball/player/_/id/4937074/darrion-williams
39,3,West,Chance McMillian G,Texas Tech,14.9,https://www.espn.com/mens-college-basketball/player/_/id/4702027/chance-mcmillian
40,2,West,Kadary Richmond G,St. Johns,12.8,https://www.espn.com/mens-college-basketball/player/_/id/4701845/kadary-richmond
41,1,South,Chaney Johnson F,Auburn,9.9,https://www.espn.com/mens-college-basketball/player/_/id/5174655/chaney-johnson
42,9,South,Ryan Kalkbrenner C,Creighton,19.1,https://www.espn.com/mens-college-basketball/player/_/id/4576060/ryan-kalkbrenner
43,4,MW,Braden Smith G,Purdue,16.3,https://www.espn.com/mens-college-basketball/player/_/id/5105854/braden-smith
44,2,MW,Igor Milicic Jr. F,Tennessee,10.2,https://www.espn.com/mens-college-basketball/player/_/id/4897404/igor-milicic-jr
45,2,East,Labaron Philon G,Alabama,10.4,https://www.espn.com/mens-college-basketball/player/_/id/4873090/labaron-philon
46,4,West,Rodney Rice G,Maryland,13.7,https://www.espn.com/mens-college-basketball/player/_/id/4684634/rodney-rice
47,3,MW,Otega Oweh G,Kentucky,16,https://www.espn.com/mens-college-basketball/player/_/id/5106270/otega-oweh
48,6,MW,Kasparas Jakucionis G,Illinois,15.4,https://www.espn.com/mens-college-basketball/player/_/id/5214640/kasparas-jakucionis
49,2,East,Chris Youngblood G,Alabama,10.2,https://www.espn.com/mens-college-basketball/player/_/id/4706557/chris-youngblood
50,8,MW,Graham Ike F,Gonzaga,17,https://www.espn.com/mens-college-basketball/player/_/id/4703396/graham-ike
51,4,West,Julian Reese F,Maryland,13.3,https://www.espn.com/mens-college-basketball/player/_/id/4683742/julian-reese
52,2,South,Jase Richardson G,Michigan St.,11,https://www.espn.com/mens-college-basketball/player/_/id/5239561/jase-richardson
53,1,West,Thomas Haugh F,Florida,9.1,https://www.espn.com/mens-college-basketball/player/_/id/5080489/thomas-haugh
54,3,South,Keshon Gilbert G,Iowa State,13.8,https://www.espn.com/mens-college-basketball/player/_/id/4585618/keshon-gilbert
55,8,South,Chucky Hepburn G,Louisville,16.3,https://www.espn.com/mens-college-basketball/player/_/id/4590360/chucky-hepburn
56,1,East,Sion James G,Duke,8.2,https://www.espn.com/mens-college-basketball/player/_/id/4602025/sion-james
57,1,East,Khaman Maluach C,Duke,8.2,https://www.espn.com/mens-college-basketball/player/_/id/5203685/khaman-maluach
58,5,South,Danny Wolf C,Michigan ,12.4,https://www.espn.com/mens-college-basketball/player/_/id/5107173/danny-wolf
59,6,East,Richie Saunders F,BYU,16.1,https://www.espn.com/mens-college-basketball/player/_/id/5105462/richie-saunders
60,9,South,Steven Ashworth G,Creighton,16.6,https://www.espn.com/mens-college-basketball/player/_/id/4701991/steven-ashworth
61,4,South,Wade Taylor IV G,Texas A&M,15.2,https://www.espn.com/mens-college-basketball/player/_/id/4683833/wade-taylor-iv
62,5,MW,Ian Schieffelin F,Clemson,13.1,https://www.espn.com/mens-college-basketball/player/_/id/4693954/ian-schieffelin
63,1,East,Isaiah Evans G,Duke,7.9,https://www.espn.com/mens-college-basketball/player/_/id/5061585/isaiah-evans
64,7,West,Hunter Dickinson C,Kansas,16.9,https://www.espn.com/mens-college-basketball/player/_/id/4432180/hunter-dickinson
65,4,MW,Fletcher Loyer G,Purdue,14.1,https://www.espn.com/mens-college-basketball/player/_/id/5105853/fletcher-loyer
66,5,South,Tre Donaldson G,Michigan ,11.9,https://www.espn.com/mens-college-basketball/player/_/id/4837356/tre-donaldson
67,6,South,Sean Pedulla G,Ole Miss,15.2,https://www.espn.com/mens-college-basketball/player/_/id/4709131/sean-pedulla
68,4,South,Zhuric Phelps G,Texas A&M,14.6,https://www.espn.com/mens-college-basketball/player/_/id/4699725/zhuric-phelps
69,4,West,Selton Miguel G,Maryland,11.9,https://www.espn.com/mens-college-basketball/player/_/id/4433187/selton-miguel
70,8,West,Liam McNeeley F,UConn,15.3,https://www.espn.com/mens-college-basketball/player/_/id/5239590/liam-mcneeley
71,8,South,Terrence Edwards Jr. G,Louisville,15.1,https://www.espn.com/mens-college-basketball/player/_/id/4702766/terrence-edwards-jr
72,1,West,Denzel Aberdeen G,Florida,8.3,https://www.espn.com/mens-college-basketball/player/_/id/5105527/denzel-aberdeen
73,3,South,Joshua Jefferson F,Iowa State,12.7,https://www.espn.com/mens-college-basketball/player/_/id/4870564/joshua-jefferson
74,8,West,Solo Ball G,UConn,14.9,https://www.espn.com/mens-college-basketball/player/_/id/4895737/solo-ball
75,6,West,Caleb Grill G,Missouri,14.3,https://www.espn.com/mens-college-basketball/player/_/id/4431973/caleb-grill
76,1,MW,Terrance Arceneaux G,Houston,7.6,https://www.espn.com/mens-college-basketball/player/_/id/5106059/terrance-arceneaux
77,7,South,David Joplin F,Marquette,13.4,https://www.espn.com/mens-college-basketball/player/_/id/4684306/david-joplin
78,2,West,Deivon Smith G,St. Johns,9.9,https://www.espn.com/mens-college-basketball/player/_/id/4433184/deivon-smith
79,8,East,Josh Hubbard G,Mississippi St.,18.3,https://www.espn.com/mens-college-basketball/player/_/id/4895740/josh-hubbard
80,6,West,Mark Mitchell G,Missouri,13.9,https://www.espn.com/mens-college-basketball/player/_/id/4433285/mark-mitchell
81,6,MW,Tomislav Ivisic C,Illinois,12.6,https://www.espn.com/mens-college-basketball/player/_/id/5214642/tomislav-ivisic
82,8,West,Alex Karaban F,UConn,14.3,https://www.espn.com/mens-college-basketball/player/_/id/4917149/alex-karaban
83,5,West,Tyrese Hunter G,Memphis,14,https://www.espn.com/mens-college-basketball/player/_/id/4683751/tyrese-hunter
84,5,MW,Viktor Lakhin C,Clemson,11.5,https://www.espn.com/mens-college-basketball/player/_/id/4701192/viktor-lakhin
85,8,South,Reyne Smith G,Louisville,13.8,https://www.espn.com/mens-college-basketball/player/_/id/4896994/reyne-smith
86,4,East,Jaden Bradley G,Arizona,11.6,https://www.espn.com/mens-college-basketball/player/_/id/4432737/jaden-bradley
87,6,West,Tamar Bates G,Missouri,13.3,https://www.espn.com/mens-college-basketball/player/_/id/4683933/tamar-bates
88,5,West,Dain Dainja F,Memphis,13.5,https://www.espn.com/mens-college-basketball/player/_/id/4432189/dain-dainja
89,7,East,Augustas Marciulionis G,St. Mary's,14.4,https://www.espn.com/mens-college-basketball/player/_/id/4897197/augustas-marciulionis
90,3,East,Nolan Winter F,Wisconsin,9.9,https://www.espn.com/mens-college-basketball/player/_/id/4895783/nolan-winter
91,6,MW,Will Riley F,Illinois,11.9,https://www.espn.com/mens-college-basketball/player/_/id/5144126/will-riley
92,2,MW,Felix Okpara F,Tennessee,7.6,https://www.espn.com/mens-college-basketball/player/_/id/5105841/felix-okpara
93,5,South,Roddy Gayle Jr. G,Michigan ,10.2,https://www.espn.com/mens-college-basketball/player/_/id/5105836/roddy-gayle-jr
94,5,MW,Jaeden Zackery G,Clemson,11,https://www.espn.com/mens-college-basketball/player/_/id/4896615/jaeden-zackery
95,3,South,Milan Momcilovic F,Iowa State,11.2,https://www.espn.com/mens-college-basketball/player/_/id/4848637/milan-momcilovic
96,3,East,Max Klesmit G,Wisconsin,9.7,https://www.espn.com/mens-college-basketball/player/_/id/4703885/max-klesmit
97,5,South,Nimari Burnett G,Michigan ,10.1,https://www.espn.com/mens-college-basketball/player/_/id/4433138/nimari-burnett
98,7,MW,Tyler Bilodeau F,UCLA,14.1,https://www.espn.com/mens-college-basketball/player/_/id/5105626/tyler-bilodeau
99,5,East,Jackson Shelstad G,Oregon,13.6,https://www.espn.com/mens-college-basketball/player/_/id/4845361/jackson-shelstad
100,2,South,Tre Holloman G,Michigan St.,8.6,https://www.espn.com/mens-college-basketball/player/_/id/5105816/tre-holloman
101,3,East,Steven Crowl F,Wisconsin,9.6,https://www.espn.com/mens-college-basketball/player/_/id/4588201/steven-crowl
102,3,MW,Lamont Butler G,Kentucky,12,https://www.espn.com/mens-college-basketball/player/_/id/4433183/lamont-butler
103,8,MW,Khalif Battle G,Gonzaga,12.9,https://www.espn.com/mens-college-basketball/player/_/id/4431719/khalif-battle
104,5,East,Nate Bittle C,Oregon,13.4,https://www.espn.com/mens-college-basketball/player/_/id/4432586/nate-bittle
105,3,West,Christian Anderson G,Texas Tech,10.2,https://www.espn.com/mens-college-basketball/player/_/id/5060701/christian-anderson
106,12,South,Aniwaniwa Tait-Jones G,UC San Diego,19.8,https://www.espn.com/mens-college-basketball/player/_/id/4711203/aniwaniwa-tait-jones
107,4,East,KJ Lewis G,Arizona,10.8,https://www.espn.com/mens-college-basketball/player/_/id/5174952/kj-lewis
108,11,West,Bennett Stirtz G,Drake,18.9,https://www.espn.com/mens-college-basketball/player/_/id/5241364/bennett-stirtz
109,3,South,Tamin Lipsey G,Iowa State,10.8,https://www.espn.com/mens-college-basketball/player/_/id/5106254/tamin-lipsey
110,7,West,Zeke Mayo G,Kansas,13.8,https://www.espn.com/mens-college-basketball/player/_/id/4897251/zeke-mayo
111,6,MW,Kylan Boswell G,Illinois,11.3,https://www.espn.com/mens-college-basketball/player/_/id/4684269/kylan-boswell
112,8,South,J'Vonne Hadley G,Louisville,12.3,https://www.espn.com/mens-college-basketball/player/_/id/4702784/jvonne-hadley
113,2,West,Aaron Scott G,St. Johns,8.4,https://www.espn.com/mens-college-basketball/player/_/id/4897517/aaron-scott
114,11(p/i,MW,Tre Johnson G,Texas,20.6,https://www.espn.com/mens-college-basketball/player/_/id/5238230/tre-johnson
115,2,South,Jaxon Kohler F,Michigan St.,7.9,https://www.espn.com/mens-college-basketball/player/_/id/5105815/jaxon-kohler
116,10,South,Donovan Dent G,New Mexico,20.4,https://www.espn.com/mens-college-basketball/player/_/id/5107782/donovan-dent
117,7,East,Paulius Murauskas F,St. Mary's,12.8,https://www.espn.com/mens-college-basketball/player/_/id/5174955/paulius-murauskas
118,2,East,Clifford Omoruyi C,Alabama,7.1,https://www.espn.com/mens-college-basketball/player/_/id/4433155/clifford-omoruyi
119,2,East,Derrion Reid F,Alabama,7.1,https://www.espn.com/mens-college-basketball/player/_/id/5095155/derrion-reid
120,7,South,Stevie Mitchell G,Marquette,11.1,https://www.espn.com/mens-college-basketball/player/_/id/4683840/stevie-mitchell
121,3,MW,Koby Brea G,Kentucky,11,https://www.espn.com/mens-college-basketball/player/_/id/4591259/koby-brea
122,2,South,Coen Carr F,Michigan St.,7.8,https://www.espn.com/mens-college-basketball/player/_/id/4872740/coen-carr
123,2,West,Simeon Wilcher G,St. Johns,8.2,https://www.espn.com/mens-college-basketball/player/_/id/4683785/simeon-wilcher
124,3,MW,Amari Williams C,Kentucky,10.9,https://www.espn.com/mens-college-basketball/player/_/id/4702745/amari-williams
125,1,MW,Mylik Wilson G,Houston,6.2,https://www.espn.com/mens-college-basketball/player/_/id/4432902/mylik-wilson
126,3,West,Elijah Hawkins G,Texas Tech,9.3,https://www.espn.com/mens-college-basketball/player/_/id/4897766/elijah-hawkins
127,9,East,Norchad Omier F,Baylor,15.7,https://www.espn.com/mens-college-basketball/player/_/id/4702134/norchad-omier
128,14,South,Jacob Ognacevic F,Lipscomb,20.3,https://www.espn.com/mens-college-basketball/player/_/id/4703983/jacob-ognacevic
129,9,West,Jeremiah Fears G,Oklahoma,16.4,https://www.espn.com/mens-college-basketball/player/_/id/5144091/jeremiah-fears
130,9,West,Jalon Moore F,Oklahoma,16.4,https://www.espn.com/mens-college-basketball/player/_/id/4701819/jalon-moore
131,7,South,Chase Ross G,Marquette,10.8,https://www.espn.com/mens-college-basketball/player/_/id/5105598/chase-ross
132,2,East,Mouhamed Dioubate F,Alabama,6.9,https://www.espn.com/mens-college-basketball/player/_/id/4895780/mouhamed-dioubate
133,8,MW,Nolan Hickman G,Gonzaga,11.4,https://www.espn.com/mens-college-basketball/player/_/id/4683737/nolan-hickman
134,2,South,Frankie Fidler F,Michigan St.,7.5,https://www.espn.com/mens-college-basketball/player/_/id/4897263/frankie-fidler
135,6,MW,Tre White G,Illinois,10,https://www.espn.com/mens-college-basketball/player/_/id/5105643/tre-white
136,6,South,Jaemyn Brakefield F,Ole Miss,11,https://www.espn.com/mens-college-basketball/player/_/id/4432169/jaemyn-brakefield
137,6,South,Matthew Murrell G,Ole Miss,11,https://www.espn.com/mens-college-basketball/player/_/id/4702442/matthew-murrell
138,1,MW,Joseph Tugler F,Houston,5.8,https://www.espn.com/mens-college-basketball/player/_/id/5060700/joseph-tugler
139,8,MW,Ryan Nembhard G,Gonzaga,10.9,https://www.espn.com/mens-college-basketball/player/_/id/4433629/ryan-nembhard
140,4,East,Henri Veesaar F,Arizona,9.3,https://www.espn.com/mens-college-basketball/player/_/id/5105571/henri-veesaar
141,5,West,Colby Rogers G,Memphis,10.9,https://www.espn.com/mens-college-basketball/player/_/id/4592921/colby-rogers
142,9,East,VJ Edgecombe G,Baylor,14.7,https://www.espn.com/mens-college-basketball/player/_/id/5124612/vj-edgecombe
143,3,MW,Andrew Carr F,Kentucky,10,https://www.espn.com/mens-college-basketball/player/_/id/4702743/andrew-carr
144,9,South,Jamiya Neal G,Creighton,11.3,https://www.espn.com/mens-college-basketball/player/_/id/4837237/jamiya-neal
145,7,MW,Eric Dailey Jr. G,UCLA,11.6,https://www.espn.com/mens-college-basketball/player/_/id/4610012/eric-dailey-jr
146,6,East,Egor Demin G,BYU,10.8,https://www.espn.com/mens-college-basketball/player/_/id/5243213/egor-demin
147,8,MW,Braden Huff F,Gonzaga,10.7,https://www.espn.com/mens-college-basketball/player/_/id/4894445/braden-huff
148,12,South,Tyler McGhie G,UC San Diego,16.5,https://www.espn.com/mens-college-basketball/player/_/id/4703883/tyler-mcghie
149,1,East,Caleb Foster G,Duke,5.4,https://www.espn.com/mens-college-basketball/player/_/id/4711256/caleb-foster
150,6,South,Dre Davis G,Ole Miss,10.5,https://www.espn.com/mens-college-basketball/player/_/id/4701318/dre-davis
151,1,West,Rueben Chinyelu C,Florida,5.9,https://www.espn.com/mens-college-basketball/player/_/id/5174971/rueben-chinyelu
152,6,South,Jaylen Murray G,Ole Miss,10.4,https://www.espn.com/mens-college-basketball/player/_/id/4683865/jaylen-murray
153,2,MW,Jahmai Mashack G,Tennessee,6,https://www.espn.com/mens-college-basketball/player/_/id/4683934/jahmai-mashack
154,5,MW,Chauncey Wiggins F,Clemson,8.7,https://www.espn.com/mens-college-basketball/player/_/id/5105448/chauncey-wiggins
155,6,South,Malik Dia F,Ole Miss,10.3,https://www.espn.com/mens-college-basketball/player/_/id/4712862/malik-dia
156,2,South,Jeremy Fears Jr. G,Michigan St.,6.8,https://www.espn.com/mens-college-basketball/player/_/id/4711255/jeremy-fears-jr
157,11,East,Max Shulga G,VCU,15.5,https://www.espn.com/mens-college-basketball/player/_/id/4701992/max-shulga
158,15,West,Marquel Sutton F,Omaha,18.8,https://www.espn.com/mens-college-basketball/player/_/id/5107264/marquel-sutton
159,8,West,Tarris Reed Jr. C,UConn,10.2,https://www.espn.com/mens-college-basketball/player/_/id/5105809/tarris-reed-jr
160,11,East,Joe Bamisile G,VCU,15.2,https://www.espn.com/mens-college-basketball/player/_/id/4432537/joe-bamisile
161,4,East,Tobe Awaka F,Arizona,8.5,https://www.espn.com/mens-college-basketball/player/_/id/5105555/tobe-awaka
162,4,South,Pharrel Payne F,Texas A&M,9.6,https://www.espn.com/mens-college-basketball/player/_/id/5105823/pharrel-payne
163,12,West,Nique Clifford G,Colorado St.,17.8,https://www.espn.com/mens-college-basketball/player/_/id/4702384/nique-clifford
164,3,West,Kevin Overton G,Texas Tech,7.9,https://www.espn.com/mens-college-basketball/player/_/id/5176314/kevin-overton
165,6,West,Anthony Robinson II G,Missouri,9.7,https://www.espn.com/mens-college-basketball/player/_/id/5054085/anthony-robinson-ii
166,8,MW,Ben Gregg F,Gonzaga,9.8,https://www.espn.com/mens-college-basketball/player/_/id/4711313/ben-gregg
167,5,East,TJ Bamba G,Oregon,10.2,https://www.espn.com/mens-college-basketball/player/_/id/4596365/tj-bamba
168,13,South,John Poulakidas G,Yale,18.9,https://www.espn.com/mens-college-basketball/player/_/id/4898238/john-poulakidas
169,3,South,Dishon Jackson C,Iowa State,8.3,https://www.espn.com/mens-college-basketball/player/_/id/4432926/dishon-jackson
170,5,East,Keeshawn Barthelemy G,Oregon,10.1,https://www.espn.com/mens-college-basketball/player/_/id/5105621/keeshawn-barthelemy
171,9,MW,Asa Newell F,Georgia,15.1,https://www.espn.com/mens-college-basketball/player/_/id/4873201/asa-newell
172,7,East,Mitchell Saxen C,St. Mary's,10.4,https://www.espn.com/mens-college-basketball/player/_/id/4701182/mitchell-saxen
173,11(p/i,South,RJ Davis G,North Carolina,17.2,https://www.espn.com/mens-college-basketball/player/_/id/4433176/rj-davis
174,1,South,Jahki Howard F,Auburn,5.2,https://www.espn.com/mens-college-basketball/player/_/id/4869769/jahki-howard
175,1,East,Mason Gillis F,Duke,4.8,https://www.espn.com/mens-college-basketball/player/_/id/4431753/mason-gillis
176,10,MW,Ian Martinez G,Utah St.,17,https://www.espn.com/mens-college-basketball/player/_/id/4601026/ian-martinez
177,4,East,Trey Townsend F,Arizona,8,https://www.espn.com/mens-college-basketball/player/_/id/4702721/trey-townsend
178,1,South,Dylan Cardwell C,Auburn,5.1,https://www.espn.com/mens-college-basketball/player/_/id/4433174/dylan-cardwell
179,2,East,Jarin Stevenson F,Alabama,5.6,https://www.espn.com/mens-college-basketball/player/_/id/4873181/jarin-stevenson
180,3,East,Kamari McGee G,Wisconsin,6.9,https://www.espn.com/mens-college-basketball/player/_/id/4897723/kamari-mcgee
181,6,MW,Ben Humrichous F,Illinois,8.3,https://www.espn.com/mens-college-basketball/player/_/id/5177736/ben-humrichous
182,5,South,Will Tschetter F,Michigan ,7.1,https://www.espn.com/mens-college-basketball/player/_/id/4684596/will-tschetter
183,6,East,Trevin Knell G,BYU,9.2,https://www.espn.com/mens-college-basketball/player/_/id/4593744/trevin-knell
184,16,West,Brian Moore Jr. G,Norfolk St.,18.9,https://www.espn.com/mens-college-basketball/player/_/id/5107895/brian-moore-jr
185,7,MW,Sebastian Mack G,UCLA,9.8,https://www.espn.com/mens-college-basketball/player/_/id/4711270/sebastian-mack
186,1,MW,Ja'Vier Francis F,Houston,4.8,https://www.espn.com/mens-college-basketball/player/_/id/4684301/javier-francis
187,11,West,Boogie Fland,Arkansas,15.1,https://www.espn.com/mens-college-basketball/player/_/id/4592495/hason-ward
188,10,East,Jason Edwards G,Vanderbilt,16.7,https://www.espn.com/mens-college-basketball/player/_/id/5175064/jason-edwards
189,7,East,Luke Barrett F,St. Mary's,9.7,https://www.espn.com/mens-college-basketball/player/_/id/4701184/luke-barrett
190,16,MW,Ray'Sean Taylor G,SIUE,19.3,https://www.espn.com/mens-college-basketball/player/_/id/4703380/raysean-taylor
191,8,East,KeShawn Murphy F,Mississippi St.,11.6,https://www.espn.com/mens-college-basketball/player/_/id/4683756/keshawn-murphy
192,4,East,Anthony Dell'Orso G,Arizona,7.6,https://www.espn.com/mens-college-basketball/player/_/id/5108141/anthony-dellorso
193,15,South,Rafael Pinzon G,Bryant,18.6,https://www.espn.com/mens-college-basketball/player/_/id/4683951/rafael-pinzon
194,9,East,Robert Wright III G,Baylor,12,https://www.espn.com/mens-college-basketball/player/_/id/5060709/robert-wright-iii
195,1,West,Sam Alexis,Florida,4.9,https://www.espn.com/mens-college-basketball/player/_/id/4431993/dj-horne
196,11(p/i,MW,Zach Freemantle F,Xavier,17.1,https://www.espn.com/mens-college-basketball/player/_/id/4432869/zach-freemantle
197,6,East,Fousseyni Traore C,BYU,8.7,https://www.espn.com/mens-college-basketball/player/_/id/4712348/fousseyni-traore
198,6,West,Tony Perkins G,Missouri,8.3,https://www.espn.com/mens-college-basketball/player/_/id/4433130/tony-perkins
199,2,MW,Cade Phillips F,Tennessee,4.8,https://www.espn.com/mens-college-basketball/player/_/id/4848640/cade-phillips
200,2,South,Xavier Booker F,Michigan St.,5.5,https://www.espn.com/mens-college-basketball/player/_/id/4711304/xavier-booker
201,9,MW,Silas Demary Jr. G,Georgia,13,https://www.espn.com/mens-college-basketball/player/_/id/5054083/silas-demary-jr
202,7,West,Dajuan Harris Jr. G,Kansas,9.1,https://www.espn.com/mens-college-basketball/player/_/id/4431983/dajuan-harris-jr
203,5,East,Brandon Angel F,Oregon,8.6,https://www.espn.com/mens-college-basketball/player/_/id/4590354/brandon-angel
204,7,West,KJ Adams Jr. F,Kansas,9,https://www.espn.com/mens-college-basketball/player/_/id/4433259/kj-adams-jr
205,11(p/i,MW,Ryan Conwell G,Xavier,16,https://www.espn.com/mens-college-basketball/player/_/id/5107157/ryan-conwell
206,7,South,Ben Gold F,Marquette,7.6,https://www.espn.com/mens-college-basketball/player/_/id/5105599/ben-gold
207,10,MW,Mason Falslev G,Utah St.,14.6,https://www.espn.com/mens-college-basketball/player/_/id/5107864/mason-falslev
208,13,South,Nick Townsend F,Yale,15.6,https://www.espn.com/mens-college-basketball/player/_/id/5107174/nick-townsend
209,6,MW,Morez Johnson Jr. F,Illinois,7.2,https://www.espn.com/mens-college-basketball/player/_/id/4873153/morez-johnson-jr
210,13,MW,Kezza Giffa G,High Point,14.6,https://www.espn.com/mens-college-basketball/player/_/id/4897575/kezza-giffa
211,7,East,Mikey Lewis G,St. Mary's,8.6,https://www.espn.com/mens-college-basketball/player/_/id/5240980/mikey-lewis
212,13,MW,D'Maurian Williams G,High Point,14.5,https://www.espn.com/mens-college-basketball/player/_/id/4702065/dmaurian-williams
213,8,West,Hassan Diarra G,UConn,8.1,https://www.espn.com/mens-college-basketball/player/_/id/4433160/hassan-diarra
214,7,East,Jordan Ross G,St. Mary's,8.5,https://www.espn.com/mens-college-basketball/player/_/id/4711402/jordan-ross
215,9,East,Jeremy Roach G,Baylor,10.7,https://www.espn.com/mens-college-basketball/player/_/id/4433135/jeremy-roach
216,4,South,Henry Coleman III F,Texas A&M,7.6,https://www.espn.com/mens-college-basketball/player/_/id/4432186/henry-coleman-iii
217,10,South,Nelly Junior Joseph C,New Mexico,13.4,https://www.espn.com/mens-college-basketball/player/_/id/4703015/nelly-junior-joseph
218,2,South,Carson Cooper C,Michigan St.,5.1,https://www.espn.com/mens-college-basketball/player/_/id/5105817/carson-cooper
219,6,MW,Dra Gibbs-Lawhorn G,Illinois,6.9,https://www.espn.com/mens-college-basketball/player/_/id/4711259/dra-gibbs-lawhorn
220,13,West,JaKobe Coles F,Grand Canyon,14.8,https://www.espn.com/mens-college-basketball/player/_/id/4432282/jakobe-coles
221,16(p/i,East,Matt Rogers F,American ,17.2,https://www.espn.com/mens-college-basketball/player/_/id/4575108/matt-rogers
222,4,East,Carter Bryant F,Arizona,6.5,https://www.espn.com/mens-college-basketball/player/_/id/5061568/carter-bryant
223,11(p/i,South,Ian Jackson G,North Carolina,13.5,https://www.espn.com/mens-college-basketball/player/_/id/4869770/ian-jackson
224,13,MW,Kimani Hamilton F,High Point,13.8,https://www.espn.com/mens-college-basketball/player/_/id/5105538/kimani-hamilton
225,6,East,Kanon Catchings F,BYU,7.6,https://www.espn.com/mens-college-basketball/player/_/id/5243212/kanon-catchings
226,13,West,Tyon Grant-Foster G,Grand Canyon,14.5,https://www.espn.com/mens-college-basketball/player/_/id/4700527/tyon-grant-foster
227,14,South,Will Pruitt G,Lipscomb,13.2,https://www.espn.com/mens-college-basketball/player/_/id/4590356/will-pruitt
228,7,MW,Kobe Johnson G,UCLA,8.1,https://www.espn.com/mens-college-basketball/player/_/id/4683857/kobe-johnson
229,2,South,Szymon Zapala C,Michigan St.,4.9,https://www.espn.com/mens-college-basketball/player/_/id/4701993/szymon-zapala
230,11(p/i,MW,Arthur Kaluma F,Texas,12.7,https://www.espn.com/mens-college-basketball/player/_/id/4433599/arthur-kaluma
231,11,West,Daniel Abreu F,Drake,11,https://www.espn.com/mens-college-basketball/player/_/id/5241368/daniel-abreu
232,13,East,Nate Johnson G,Akron,13.5,https://www.espn.com/mens-college-basketball/player/_/id/4898278/nate-johnson
233,6,East,Dallin Hall G,BYU,7.4,https://www.espn.com/mens-college-basketball/player/_/id/5105464/dallin-hall
234,6,East,Dawson Baker G,BYU,7.4,https://www.espn.com/mens-college-basketball/player/_/id/4702626/dawson-baker
235,15,East,Kam Woods G,Robert Morris,14.6,https://www.espn.com/mens-college-basketball/player/_/id/4702046/kam-woods
236,8,East,Claudell Harris Jr. G,Mississippi St.,9.5,https://www.espn.com/mens-college-basketball/player/_/id/4896985/claudell-harris-jr
237,6,West,Trent Pierce G,Missouri,7.2,https://www.espn.com/mens-college-basketball/player/_/id/5037881/trent-pierce
238,15,MW,Corey Tripp G,Wofford,14.4,https://www.espn.com/mens-college-basketball/player/_/id/4897355/corey-tripp
239,14,West,Donovan Newby G,UNC Wilm,14.6,https://www.espn.com/mens-college-basketball/player/_/id/4702932/donovan-newby
240,15,South,Earl Timberlake G,Bryant,15.2,https://www.espn.com/mens-college-basketball/player/_/id/4432193/earl-timberlake
241,8,East,Riley Kugel G,Mississippi St.,9.4,https://www.espn.com/mens-college-basketball/player/_/id/5105529/riley-kugel
242,12,South,Hayden Gray G,UC San Diego,11.2,https://www.espn.com/mens-college-basketball/player/_/id/5176420/hayden-gray
243,15,East,Alvaro Folgueiras F,Robert Morris,14.3,https://www.espn.com/mens-college-basketball/player/_/id/5177211/alvaro-folgueiras
244,11,East,Phillip Russell G,VCU,10.9,https://www.espn.com/mens-college-basketball/player/_/id/4701120/phillip-russell
245,7,MW,Skyy Clark G,UCLA,7.7,https://www.espn.com/mens-college-basketball/player/_/id/5105794/skyy-clark
246,8,South,James Scott F,Louisville,7.2,https://www.espn.com/mens-college-basketball/player/_/id/5102798/james-scott
247,5,East,Jadrian Tracey G,Oregon,7.4,https://www.espn.com/mens-college-basketball/player/_/id/4701030/jadrian-tracey
248,13,East,Tavari Johnson G,Akron,13,https://www.espn.com/mens-college-basketball/player/_/id/5108059/tavari-johnson
249,15,West,JJ White G,Omaha,13.2,https://www.espn.com/mens-college-basketball/player/_/id/5107260/jj-white
250,9,South,Jackson McAndrew F,Creighton,7.4,https://www.espn.com/mens-college-basketball/player/_/id/5061591/jackson-mcandrew
251,11,West,Mitch Mascari G,Drake,10.4,https://www.espn.com/mens-college-basketball/player/_/id/5241365/mitch-mascari
252,9,West,Duke Miles G,Oklahoma,9.9,https://www.espn.com/mens-college-basketball/player/_/id/4702049/duke-miles
253,8,West,Samson Johnson C,UConn,7.1,https://www.espn.com/mens-college-basketball/player/_/id/4683752/samson-johnson
254,5,MW,Dillon Hunter G,Clemson,5.8,https://www.espn.com/mens-college-basketball/player/_/id/5105445/dillon-hunter
255,8,MW,Michael Ajayi G,Gonzaga,6.9,https://www.espn.com/mens-college-basketball/player/_/id/5176517/michael-ajayi
256,13,South,Bez Mbeng G,Yale,13.4,https://www.espn.com/mens-college-basketball/player/_/id/4898237/bez-mbeng
257,3,West,Federiko Federiko F,Texas Tech,5.5,https://www.espn.com/mens-college-basketball/player/_/id/5105412/federiko-federiko
258,4,MW,C.J. Cox G,Purdue,6.3,https://www.espn.com/mens-college-basketball/player/_/id/5175591/cj-cox
259,5,West,Nicholas Jourdain F,Memphis,6.9,https://www.espn.com/mens-college-basketball/player/_/id/4701221/nicholas-jourdain
260,10,South,Mustapha Amzil F,New Mexico,11.7,https://www.espn.com/mens-college-basketball/player/_/id/4711607/mustapha-amzil
261,11(p/i,South,Miles Byrd G,San Diego St.,13,https://www.espn.com/mens-college-basketball/player/_/id/5107804/miles-byrd
262,11(p/i,South,Nick Boyd G,San Diego St.,13,https://www.espn.com/mens-college-basketball/player/_/id/4702654/nick-boyd
263,11,East,Zeb Jackson G,VCU,10.4,https://www.espn.com/mens-college-basketball/player/_/id/4433172/zeb-jackson
264,11(p/i,South,Seth Trimble G,North Carolina,12.1,https://www.espn.com/mens-college-basketball/player/_/id/4712836/seth-trimble
265,8,East,RJ Melendez F,Mississippi St.,8.8,https://www.espn.com/mens-college-basketball/player/_/id/4683738/rj-melendez
266,15,East,Amarion Dickerson G,Robert Morris,13.4,https://www.espn.com/mens-college-basketball/player/_/id/5241689/amarion-dickerson
267,14,South,Joe Anderson G,Lipscomb,11.8,https://www.espn.com/mens-college-basketball/player/_/id/4703811/joe-anderson
268,12,South,Nordin Kapic F,UC San Diego,10.4,https://www.espn.com/mens-college-basketball/player/_/id/5112189/nordin-kapic
269,14,South,Gyasi Powell G,Lipscomb,11.7,https://www.espn.com/mens-college-basketball/player/_/id/4897562/gyasi-powell
270,6,East,Keba Keita C,BYU,6.7,https://www.espn.com/mens-college-basketball/player/_/id/5105647/keba-keita
271,11,West,Tavion Banks G,Drake,9.9,https://www.espn.com/mens-college-basketball/player/_/id/5241363/tavion-banks
272,12,MW,Javohn Garcia G,McNeese St.,12.6,https://www.espn.com/mens-college-basketball/player/_/id/4701125/javohn-garcia
273,10,West,Johnell Davis G,Arkansas,11,https://www.espn.com/mens-college-basketball/player/_/id/4702655/johnell-davis
274,7,MW,Dylan Andrews G,UCLA,7.1,https://www.espn.com/mens-college-basketball/player/_/id/5105636/dylan-andrews
275,3,MW,Brandon Garrison F,Kentucky,6.1,https://www.espn.com/mens-college-basketball/player/_/id/4711306/brandon-garrison
276,12,MW,Sincere Parker G,McNeese St.,12.4,https://www.espn.com/mens-college-basketball/player/_/id/5105984/sincere-parker
277,9,East,Jayden Nunn G,Baylor,8.8,https://www.espn.com/mens-college-basketball/player/_/id/4896614/jayden-nunn
278,6,West,Marques Warrick G,Missouri,6.4,https://www.espn.com/mens-college-basketball/player/_/id/4702714/marques-warrick
279,15,West,Tony Osburn G,Omaha,12.1,https://www.espn.com/mens-college-basketball/player/_/id/5107268/tony-osburn
280,12,East,Kaden Metheny G,Liberty,13.2,https://www.espn.com/mens-college-basketball/player/_/id/4703572/kaden-metheny
281,3,MW,Ansley Almonor F,Kentucky,6,https://www.espn.com/mens-college-basketball/player/_/id/4897995/ansley-almonor
282,10,South,Tru Washington G,New Mexico,11,https://www.espn.com/mens-college-basketball/player/_/id/4845368/tru-washington
283,4,South,Manny Obaseki G,Texas A&M,6.2,https://www.espn.com/mens-college-basketball/player/_/id/4433277/manny-obaseki
284,9,East,Langston Love G,Baylor,8.7,https://www.espn.com/mens-college-basketball/player/_/id/4433265/langston-love
285,10,West,D.J. Wagner G,Arkansas,10.7,https://www.espn.com/mens-college-basketball/player/_/id/4683777/dj-wagner
286,12,West,Jalen Lake G,Colorado St.,11.5,https://www.espn.com/mens-college-basketball/player/_/id/4897514/jalen-lake
287,14,MW,Tayton Conerway G,Troy,14.1,https://www.espn.com/mens-college-basketball/player/_/id/5176737/tayton-conerway
288,12,East,Taelon Peter G,Liberty,12.8,https://www.espn.com/mens-college-basketball/player/_/id/4703421/taelon-peter
289,15,South,Barry Evans F,Bryant,13.1,https://www.espn.com/mens-college-basketball/player/_/id/5105987/barry-evans
290,9,MW,Dakota Leffew G,Georgia,9.7,https://www.espn.com/mens-college-basketball/player/_/id/4703167/dakota-leffew
291,16(p/i,South,CJ Hines G,Alabama St.,14.4,https://www.espn.com/mens-college-basketball/player/_/id/5177528/cj-hines
292,7,West,Rylan Griffen G,Kansas,6.8,https://www.espn.com/mens-college-basketball/player/_/id/4683682/rylan-griffen
293,11(p/i,MW,Jordan Pope G,Texas,10.6,https://www.espn.com/mens-college-basketball/player/_/id/5105624/jordan-pope
294,16(p/i,South,Amarr Knox G,Alabama St.,14.3,https://www.espn.com/mens-college-basketball/player/_/id/4812368/amarr-knox
295,3,West,Kerwin Walton G,Texas Tech,4.9,https://www.espn.com/mens-college-basketball/player/_/id/4567079/kerwin-walton
296,14,East,Money Williams G,Montana,13.5,https://www.espn.com/mens-college-basketball/player/_/id/5177694/money-williams
297,2,MW,Darlinstone Dubar G,Tennessee,3.5,https://www.espn.com/mens-college-basketball/player/_/id/4598640/darlinstone-dubar
298,9,MW,Blue Cain G,Georgia,9.5,https://www.espn.com/mens-college-basketball/player/_/id/5174661/blue-cain
299,15,MW,Kyler Filewich C,Wofford,11.9,https://www.espn.com/mens-college-basketball/player/_/id/4703923/kyler-filewich
300,13,West,Ray Harrison G,Grand Canyon,11.6,https://www.espn.com/mens-college-basketball/player/_/id/4702195/ray-harrison
301,10,West,Zvonimir Ivisic F,Arkansas,9.9,https://www.espn.com/mens-college-basketball/player/_/id/5174665/zvonimir-ivisic
302,11,East,Jack Clark F,VCU,9,https://www.espn.com/mens-college-basketball/player/_/id/4397152/jack-clark
303,1,East,Patrick Ngongba II C,Duke,3,https://www.espn.com/mens-college-basketball/player/_/id/4873209/patrick-ngongba-ii
304,16(p/i,South,Riley Parker G,St. Francis,13.4,https://www.espn.com/mens-college-basketball/player/_/id/5242402/riley-parker
305,6,East,Mawot Mag F,BYU,5.9,https://www.espn.com/mens-college-basketball/player/_/id/4602948/mawot-mag
306,5,East,Kwame Evans Jr. F,Oregon,6.1,https://www.espn.com/mens-college-basketball/player/_/id/4683769/kwame-evans-jr
307,9,West,Brycen Goodine G,Oklahoma,8.3,https://www.espn.com/mens-college-basketball/player/_/id/4431716/brycen-goodine
308,4,South,Andersson Garcia F,Texas A&M,5.6,https://www.espn.com/mens-college-basketball/player/_/id/4702431/andersson-garcia
309,14,East,Malik Moore G,Montana,12.8,https://www.espn.com/mens-college-basketball/player/_/id/5105454/malik-moore
310,14,West,Khamari McGriff F,UNC Wilm,11.6,https://www.espn.com/mens-college-basketball/player/_/id/4897715/khamari-mcgriff
311,7,South,Royce Parham F,Marquette,5.4,https://www.espn.com/mens-college-basketball/player/_/id/5101676/royce-parham
312,11(p/i,MW,Tramon Mark G,Texas,9.9,https://www.espn.com/mens-college-basketball/player/_/id/4432243/tramon-mark
313,16,West,Christian Ings G,Norfolk St.,11.9,https://www.espn.com/mens-college-basketball/player/_/id/4431996/christian-ings
314,16(p/i,East,Dola Adebayo F,Mt St Marys,13.1,https://www.espn.com/mens-college-basketball/player/_/id/4897976/dola-adebayo
315,4,MW,Myles Colvin G,Purdue,5.2,https://www.espn.com/mens-college-basketball/player/_/id/4894452/myles-colvin
316,12,West,Kyan Evans G,Colorado St.,10.2,https://www.espn.com/mens-college-basketball/player/_/id/5093253/kyan-evans
317,15,MW,Dillon Bailey G,Wofford,11.2,https://www.espn.com/mens-college-basketball/player/_/id/4741643/dillon-bailey
318,10,East,Devin McGlockton F,Vanderbilt,10.5,https://www.espn.com/mens-college-basketball/player/_/id/4791227/devin-mcglockton
319,10,East,Tyler Nickel G,Vanderbilt,10.5,https://www.espn.com/mens-college-basketball/player/_/id/4838721/tyler-nickel
320,7,MW,Aday Mara C,UCLA,6.1,https://www.espn.com/mens-college-basketball/player/_/id/5174983/aday-mara
321,8,East,Cameron Matthews F,Mississippi St.,7.3,https://www.espn.com/mens-college-basketball/player/_/id/4432394/cameron-matthews
322,5,West,Moussa Cisse C,Memphis,5.6,https://www.espn.com/mens-college-basketball/player/_/id/4701208/moussa-cisse
323,16,MW,Brian Taylor II G,SIUE,12,https://www.espn.com/mens-college-basketball/player/_/id/5106766/brian-taylor-ii
324,7,West,Flory Bidunga F,Kansas,6.1,https://www.espn.com/mens-college-basketball/player/_/id/5044426/flory-bidunga
325,13,West,Duke Brennan F,Grand Canyon,10.7,https://www.espn.com/mens-college-basketball/player/_/id/4870569/duke-brennan
326,8,South,Noah Waterman F,Louisville,5.6,https://www.espn.com/mens-college-basketball/player/_/id/4593355/noah-waterman
327,9,East,Jalen Celestine G,Baylor,7.5,https://www.espn.com/mens-college-basketball/player/_/id/4598611/jalen-celestine
328,12,MW,Christian Shumate F,McNeese St.,10.5,https://www.espn.com/mens-college-basketball/player/_/id/4701228/christian-shumate
329,9,West,Kobe Elvis G,Oklahoma,7.8,https://www.espn.com/mens-college-basketball/player/_/id/4683135/kobe-elvis
330,15,East,Josh Omojafo G,Robert Morris,10.9,https://www.espn.com/mens-college-basketball/player/_/id/5241690/josh-omojafo
331,10,East,AJ Hoggard G,Vanderbilt,10.1,https://www.espn.com/mens-college-basketball/player/_/id/4432206/aj-hoggard
332,9,MW,Tyrin Lawrence G,Georgia,8.5,https://www.espn.com/mens-college-basketball/player/_/id/4702530/tyrin-lawrence
333,11(p/i,South,Elliot Cadeau G,North Carolina,9.7,https://www.espn.com/mens-college-basketball/player/_/id/4869764/elliot-cadeau
334,15,South,Connor Withers F,Bryant,11.4,https://www.espn.com/mens-college-basketball/player/_/id/4592914/connor-withers
335,16(p/i,South,TJ Madlock G,Alabama St.,12.6,https://www.espn.com/mens-college-basketball/player/_/id/4898331/tj-madlock
336,16(p/i,East,Dallas Hobbs G,Mt St Marys,12.4,https://www.espn.com/mens-college-basketball/player/_/id/5177125/dallas-hobbs
337,3,South,Nate Heise G,Iowa State,4.6,https://www.espn.com/mens-college-basketball/player/_/id/4703912/nate-heise
338,6,West,Jacob Crews G,Missouri,5.3,https://www.espn.com/mens-college-basketball/player/_/id/4432515/jacob-crews
339,11(p/i,MW,Dailyn Swain G,Xavier,10.5,https://www.espn.com/mens-college-basketball/player/_/id/4848625/dailyn-swain
340,6,South,Davon Barnes G,Ole Miss,5.3,https://www.espn.com/mens-college-basketball/player/_/id/4897774/davon-barnes
341,5,South,L.J. Cason G,Michigan ,4.1,https://www.espn.com/mens-college-basketball/player/_/id/5214641/lj-cason
342,1,East,Maliq Brown,Duke,2.7,https://www.espn.com/mens-college-basketball/player/_/id/4593089/keegan-records
343,16,MW,Ring Malith F,SIUE,11.4,https://www.espn.com/mens-college-basketball/player/_/id/5242967/ring-malith
344,7,West,AJ Storr G,Kansas,5.8,https://www.espn.com/mens-college-basketball/player/_/id/5105603/aj-storr
345,14,MW,Myles Rigsby F,Troy,11.8,https://www.espn.com/mens-college-basketball/player/_/id/5176734/myles-rigsby
346,5,MW,Jake Heidbreder G,Clemson,4.4,https://www.espn.com/mens-college-basketball/player/_/id/4903264/jake-heidbreder
347,12,MW,DJ Richards Jr. G,McNeese St.,10,https://www.espn.com/mens-college-basketball/player/_/id/5106843/dj-richards-jr
348,8,West,Jaylin Stewart F,UConn,5.3,https://www.espn.com/mens-college-basketball/player/_/id/4685647/jaylin-stewart
349,5,West,PJ Carter G,Memphis,5.2,https://www.espn.com/mens-college-basketball/player/_/id/4702000/pj-carter
350,12,West,Jaylen Crocker-Johnson F,Colorado St.,9.3,https://www.espn.com/mens-college-basketball/player/_/id/4894462/jaylen-crocker-johnson
351,8,South,Aboubacar Traore F,Louisville,5.2,https://www.espn.com/mens-college-basketball/player/_/id/4897670/aboubacar-traore
352,14,East,Joe Pridgen G,Montana,11.3,https://www.espn.com/mens-college-basketball/player/_/id/4432092/joe-pridgen
353,12,East,Zach Cleveland F,Liberty,10.4,https://www.espn.com/mens-college-basketball/player/_/id/5107069/zach-cleveland
354,4,South,Solomon Washington F,Texas A&M,4.9,https://www.espn.com/mens-college-basketball/player/_/id/5105562/solomon-washington
355,13,East,Isaiah Gray G,Akron,9.3,https://www.espn.com/mens-college-basketball/player/_/id/4702973/isaiah-gray
356,11(p/i,MW,Dayvion McKnight G,Xavier,9.9,https://www.espn.com/mens-college-basketball/player/_/id/4574710/dayvion-mcknight
357,4,West,Tafara Gapare F,Maryland,4,https://www.espn.com/mens-college-basketball/player/_/id/5106034/tafara-gapare
358,4,MW,Caleb Furst F,Purdue,4.6,https://www.espn.com/mens-college-basketball/player/_/id/4433598/caleb-furst
359,3,East,Carter Gilmore F,Wisconsin,3.7,https://www.espn.com/mens-college-basketball/player/_/id/4702534/carter-gilmore
360,3,East,Xavier Amos F,Wisconsin,3.7,https://www.espn.com/mens-college-basketball/player/_/id/5108022/xavier-amos
361,10,South,CJ Noland G,New Mexico,8.5,https://www.espn.com/mens-college-basketball/player/_/id/4694228/cj-noland
362,4,South,Hayden Hefner G,Texas A&M,4.8,https://www.espn.com/mens-college-basketball/player/_/id/4433279/hayden-hefner
363,11(p/i,MW,Kadin Shedrick F,Texas,8.5,https://www.espn.com/mens-college-basketball/player/_/id/4431710/kadin-shedrick
364,9,South,Isaac Traudt F,Creighton,5.2,https://www.espn.com/mens-college-basketball/player/_/id/4712866/isaac-traudt
365,15,West,Lance Waddles G,Omaha,9.2,https://www.espn.com/mens-college-basketball/player/_/id/5107275/lance-waddles
366,16,West,Jalen Myers F,Norfolk St.,10.2,https://www.espn.com/mens-college-basketball/player/_/id/5107607/jalen-myers
367,8,MW,Dusty Stromer G,Gonzaga,4.9,https://www.espn.com/mens-college-basketball/player/_/id/4685662/dusty-stromer
368,13,East,Shammah Scott G,Akron,9,https://www.espn.com/mens-college-basketball/player/_/id/5106652/shammah-scott
369,5,East,Supreme Cook F,Oregon,5.1,https://www.espn.com/mens-college-basketball/player/_/id/4702946/supreme-cook
370,8,East,Michael Nwoko C,Mississippi St.,6.3,https://www.espn.com/mens-college-basketball/player/_/id/4895795/michael-nwoko
371,2,East,Aiden Sherrell F,Alabama,2.9,https://www.espn.com/mens-college-basketball/player/_/id/4873184/aiden-sherrell
372,14,East,Kai Johnson G,Montana,10.7,https://www.espn.com/mens-college-basketball/player/_/id/5241287/kai-johnson
373,7,West,David Coit G,Kansas,5.3,https://www.espn.com/mens-college-basketball/player/_/id/5108023/david-coit
374,10,MW,Dexter Akanno G,Utah St.,8.7,https://www.espn.com/mens-college-basketball/player/_/id/4431877/dexter-akanno
375,11(p/i,South,BJ Davis G,San Diego St.,9.1,https://www.espn.com/mens-college-basketball/player/_/id/5176241/bj-davis
376,5,MW,Del Jones G,Clemson,4,https://www.espn.com/mens-college-basketball/player/_/id/4873143/del-jones
377,11,West,Cam Manyawu F,Drake,7.1,https://www.espn.com/mens-college-basketball/player/_/id/5176283/cam-manyawu
378,16(p/i,East,Terrell Ard Jr. F,Mt St Marys,10.9,https://www.espn.com/mens-college-basketball/player/_/id/4703134/terrell-ard-jr
379,7,East,Harry Wessels C,St. Mary's,5.1,https://www.espn.com/mens-college-basketball/player/_/id/5105418/harry-wessels
380,13,East,Josiah Harris F,Akron,8.7,https://www.espn.com/mens-college-basketball/player/_/id/5106292/josiah-harris
381,10,West,Karter Knox F,Arkansas,7.9,https://www.espn.com/mens-college-basketball/player/_/id/4869777/karter-knox
382,15,MW,Justin Bailey G,Wofford,9.3,https://www.espn.com/mens-college-basketball/player/_/id/5107490/justin-bailey
383,12,MW,Joe Charles F,McNeese St.,9,https://www.espn.com/mens-college-basketball/player/_/id/4708075/joe-charles
384,16(p/i,East,Elijah Stephens G,American ,10.6,https://www.espn.com/mens-college-basketball/player/_/id/4897139/elijah-stephens
385,4,MW,Camden Heide F,Purdue,4.3,https://www.espn.com/mens-college-basketball/player/_/id/5105855/camden-heide
386,13,MW,Bobby Pettiford G,High Point,8.5,https://www.espn.com/mens-college-basketball/player/_/id/4683841/bobby-pettiford
387,1,West,Micah Handlogten C,Florida,2.6,https://www.espn.com/mens-college-basketball/player/_/id/5108992/micah-handlogten
388,14,West,Harlan Obioha F,UNC Wilm,9.3,https://www.espn.com/mens-college-basketball/player/_/id/4920142/harlan-obioha
389,7,South,Zaide Lowery G,Marquette,4.3,https://www.espn.com/mens-college-basketball/player/_/id/4895750/zaide-lowery
390,9,West,Sam Godwin F,Oklahoma,6.5,https://www.espn.com/mens-college-basketball/player/_/id/4703886/sam-godwin
391,16(p/i,East,Greg Jones F,American ,10.3,https://www.espn.com/mens-college-basketball/player/_/id/5176028/greg-jones
392,3,South,Brandton Chatfield F,Iowa State,3.9,https://www.espn.com/mens-college-basketball/player/_/id/4592671/brandton-chatfield
393,12,MW,Quadir Copeland G,McNeese St.,8.7,https://www.espn.com/mens-college-basketball/player/_/id/4683860/quadir-copeland
394,4,South,CJ Wilcher G,Texas A&M,4.4,https://www.espn.com/mens-college-basketball/player/_/id/4432590/cj-wilcher
395,10,East,Jaylen Carey F,Vanderbilt,8.4,https://www.espn.com/mens-college-basketball/player/_/id/4685687/jaylen-carey
396,7,MW,Lazar Stefanovic G,UCLA,4.9,https://www.espn.com/mens-college-basketball/player/_/id/4708167/lazar-stefanovic
397,14,West,Bo Montgomery G,UNC Wilm,9.1,https://www.espn.com/mens-college-basketball/player/_/id/4702509/bo-montgomery
398,15,MW,Jackson Sivills G,Wofford,8.9,https://www.espn.com/mens-college-basketball/player/_/id/4590401/jackson-sivills
399,12,East,Owen Aquino F,Liberty,9.2,https://www.espn.com/mens-college-basketball/player/_/id/5242131/owen-aquino
400,12,East,Colin Porter G,Liberty,9.2,https://www.espn.com/mens-college-basketball/player/_/id/5107070/colin-porter`;

export const INITIAL_PLAYER_POOL: Player[] = PLAYER_DATA_CSV.trim().split('\n').slice(1).map(row => {
  const parts = row.split(',');
  if (parts.length < 7) return null;

  const rank = parseInt(parts[0]);
  const seedStr = parts[1];
  const seed = parseInt(seedStr.replace(/\D/g, '')) || 16;
  const region = parts[2];
  const rawName = parts[3].trim();
  const team = parts[4].trim();
  const ppg = parseFloat(parts[5]);
  const url = parts[6].trim();

  // Extract position from name
  let name = rawName;
  let position = Position.FORWARD; // Default

  if (rawName.endsWith(' G')) {
    position = Position.GUARD;
    name = rawName.slice(0, -2);
  } else if (rawName.endsWith(' F')) {
    position = Position.FORWARD;
    name = rawName.slice(0, -2);
  } else if (rawName.endsWith(' C')) {
    position = Position.CENTER;
    name = rawName.slice(0, -2);
  }
  
  // Clean special characters from name like non-breaking spaces if any
  name = name.replace(/\u00A0/g, ' ').trim();

  // Generate ID based on rank to ensure uniqueness
  const id = `p${rank}`;

  // Extract ESPN ID from URL for headshot
  // Matches .../id/5041939/...
  const espnIdMatch = url.match(/\/id\/(\d+)\//);
  const espnId = espnIdMatch ? espnIdMatch[1] : null;
  
  // Construct photo URL using the college basketball path which is standard for NCAA players
  const photoUrl = espnId 
    ? `https://a.espncdn.com/combiner/i?img=/i/headshots/mens-college-basketball/players/full/${espnId}.png&w=350&h=254` 
    : undefined;

  return {
    id,
    name,
    team,
    seed,
    region,
    position,
    pointsPerGame: ppg,
    totalPoints: 0,
    roundPoints: [0, 0, 0, 0, 0, 0],
    isDrafted: false,
    rank,
    isFavorite: false,
    height: "6'7\"", // Placeholder
    weight: "220 lbs", // Placeholder
    highSchool: "N/A", // Placeholder
    recentGames: generateRecentGames(ppg),
    photoUrl: photoUrl, 
    profileUrl: url // Use the exact URL from CSV column G
  };
}).filter(p => p !== null) as Player[];
