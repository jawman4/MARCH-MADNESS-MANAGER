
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

const getNcaaBioUrl = (name: string) => {
  const slug = name.toLowerCase()
    .replace(/\./g, '') // Remove dots (e.g., Jr.)
    .replace(/[^a-z0-9]/g, '-') // Replace non-alphanumeric with hyphen
    .replace(/-+/g, '-'); // Remove duplicate hyphens
  return `https://www.ncaa.com/players/basketball-men/d1/${slug}`;
};

// Power teams for seed estimation (1-5 seeds)
const POWER_TEAMS = new Set([
  'Duke', 'Kansas', 'North Carolina', 'UConn', 'Houston', 'Auburn', 'Alabama', 
  'Purdue', 'Gonzaga', 'Arizona', 'Baylor', 'Iowa St.', 'Tennessee', 'Marquette', 
  'Creighton', 'Kentucky', 'Illinois', 'Michigan St.', 'Wisconsin', 'Ohio St.', 
  'UCLA', 'Arkansas', 'Indiana', 'Texas', 'Florida', 'Villanova', 'Virginia', 
  'St. John\'s (NY)', 'Miami (FL)'
]);

// Strong programs for mid seeds (6-11 seeds)
const STRONG_TEAMS = new Set([
  'Northwestern', 'Mississippi St.', 'Texas Tech', 'BYU', 'Clemson', 'TCU', 
  'Texas A&M', 'Oregon', 'Oklahoma', 'Rutgers', 'Maryland', 'Michigan', 'USC', 
  'Seton Hall', 'Providence', 'Xavier', 'Cincinnati', 'Memphis', 'San Diego St.', 
  'Dayton', 'Boise State', 'Utah St.', 'Saint Mary\'s (CA)', 'San Francisco', 
  'VCU', 'Nevada', 'New Mexico', 'UNLV', 'Wake Forest', 'Pittsburgh', 'Kansas St.'
]);

const getSeed = (teamName: string): number => {
  const clean = teamName.split('(')[0].trim();
  if (POWER_TEAMS.has(clean) || clean.includes('Duke') || clean.includes('Kansas')) return Math.floor(Math.random() * 5) + 1;
  if (STRONG_TEAMS.has(clean) || clean.includes('State')) return Math.floor(Math.random() * 6) + 6;
  return Math.floor(Math.random() * 5) + 12;
};

const getRegion = () => ['East', 'West', 'Midwest', 'South'][Math.floor(Math.random() * 4)];

const parsePosition = (pos: string): Position => {
  if (!pos) return Position.GUARD;
  if (pos.includes('G')) return Position.GUARD;
  if (pos.includes('F')) return Position.FORWARD;
  if (pos.includes('C')) return Position.CENTER;
  return Position.GUARD;
};

// Top 250 Players included for functionality. Add more rows to this string to expand the pool.
const PLAYER_DATA_CSV = `Rank,Player,Cl,Ht,Pos,G,FGM,3FG,FT,PTS,PPG
1,"Dior Johnson, Tarleton St. (WAC)",Jr.,6-3,G,15,113,22,113,361,24.1
2,"Nick Martinelli, Northwestern (Big Ten)",Sr.,6-7,F,17,139,24,101,403,23.7
3,"Cameron Boozer, Duke (ACC)",Fr.,6-9,F,18,146,26,100,418,23.2
4,"PJ Haggerty, Kansas St. (Big 12)",Jr.,6-4,G,18,144,25,97,410,22.8
5,"AJ Dybantsa, BYU (Big 12)",Fr.,6-9,F,18,139,16,111,405,22.5
6,"Josh Hubbard, Mississippi St. (SEC)",Jr.,6-0,G,18,128,52,93,401,22.3
7,"Jordan Riley, East Carolina (American)",Sr.,6-4,G,17,140,16,82,378,22.2
8,"Ebuka Okorie, Stanford (ACC)",Fr.,6-2,G,17,116,32,112,376,22.1
9,"Cruz Davis, Hofstra (CAA)",Sr.,6-3,G,19,144,50,80,418,22
9,"Labaron Philon, Alabama (SEC)",So.,6-4,G,17,134,35,71,374,22
11,"Tai'Reon Joseph, Prairie View (SWAC)",Sr.,6-2,G,17,129,43,67,368,21.6
12,"Terrence Brown, Utah (Big 12)",Jr.,6-3,G,18,130,21,108,389,21.6
13,"Daeshun Ruffin, Jackson St. (SWAC)",Sr.,5-10,G,17,117,24,109,367,21.6
13,"JT Toppin, Texas Tech (Big 12)",Jr.,6-9,F,17,160,10,37,367,21.6
15,"Hamad Mousa, Cal Poly (Big West)",So.,6-8,G,18,111,55,111,388,21.6
16,"Chandler Cuthrell, Elon (CAA)",Sr.,6-8,F,19,141,21,101,404,21.3
17,"Cade Tyson, Minnesota (Big Ten)",Sr.,6-7,F,18,112,36,114,374,20.8
18,"Darin Smith, Jr., Central Conn. St. (NEC)",So.,6-7,F,17,120,36,77,353,20.8
19,"Isaac Bruns, South Dakota (Summit League)",Jr.,6-5,G,20,134,29,118,415,20.8
20,"Michael Jacobs, Southern U. (SWAC)",Sr.,6-2,G,16,109,24,89,331,20.7
21,"Nolan Minessale, St. Thomas (MN) (Summit League)",So.,6-5,G,20,143,23,104,413,20.7
22,"Cameron Carr, Baylor (Big 12)",So.,6-5,G,17,116,41,76,349,20.5
22,"Bruce Thornton, Ohio St. (Big Ten)",Sr.,6-2,G,17,122,35,70,349,20.5
24,"Tavari Johnson, Akron (MAC)",Sr.,5-11,G,18,140,43,45,368,20.4
25,"Daniel Freitag, Buffalo (MAC)",So.,6-2,G,18,100,45,122,367,20.4
26,"Michael James, Mississippi Val. (SWAC)",Jr.,6-1,G,19,136,47,68,387,20.4
27,"Dominique Daniels Jr., California Baptist (WAC)",Sr.,5-10,G,18,127,25,87,366,20.3
28,"D.J. Smith, Campbell (CAA)",Sr.,6-0,G,19,108,59,111,386,20.3
29,"Boopie Miller, SMU (ACC)",Sr.,6-0,G,17,100,32,113,345,20.3
30,"Simeon Cottle, Kennesaw St. (CUSA)",Sr.,6-2,G,17,95,55,99,344,20.2
31,"Keyshawn Hall, Auburn (SEC)",Sr.,6-7,G,17,94,30,125,343,20.2
32,"Juke Harris, Wake Forest (ACC)",So.,6-7,F,18,107,43,105,362,20.1
33,"Ethan Roberts, Penn (Ivy League)",Sr.,6-5,F,13,76,27,82,261,20.1
34,"Nick Boyd, Wisconsin (Big Ten)",Sr.,6-3,G,18,119,26,94,358,19.9
35,"Corey Hadnot II, Purdue Fort Wayne (Horizon)",Jr.,6-3,G,20,150,35,62,397,19.9
36,"Christian Anderson, Texas Tech (Big 12)",So.,6-3,G,18,119,60,59,357,19.8
36,"Delrecco Gillespie, Kent St. (MAC)",Sr.,6-8,F,18,133,11,80,357,19.8
36,"Malik Reneau, Miami (FL) (ACC)",Jr.,6-9,F,18,133,15,76,357,19.8
39,"Jadin Booth, Samford (SoCon)",Sr.,6-2,G,17,98,68,73,337,19.8
40,"Darius Acuff Jr., Arkansas (SEC)",Fr.,6-3,G,18,125,40,66,356,19.8
41,"Ryan Conwell, Louisville (ACC)",Sr.,6-3,G,17,101,64,70,336,19.8
42,"Nasir Whitlock, Lehigh (Patriot)",Jr.,6-2,G,20,129,39,98,395,19.8
43,"Caleb Wilson, North Carolina (ACC)",Fr.,6-10,F,18,127,4,97,355,19.7
44,"Money Williams, Montana (Big Sky)",Jr.,6-4,G,19,121,19,113,374,19.7
45,"Erik Pratt, Stony Brook (CAA)",Sr.,6-5,G,19,135,38,65,373,19.6
46,"Lamar Wilkerson, Indiana (Big Ten)",Sr.,6-6,G,18,116,62,59,353,19.6
47,"MJ Collins, Utah St. (Mountain West)",Sr.,6-4,G,17,113,46,61,333,19.6
47,"Cooper Noard, Cornell (Ivy League)",Sr.,6-2,G,17,110,48,65,333,19.6
49,"Dennis Parker, Jr., Radford (Big South)",Jr.,6-6,G,20,132,42,85,391,19.6
50,"Kamrin Oriol, North Florida (ASUN)",Sr.,6-2,G,19,129,58,55,371,19.5
51,"Jack Karasinski, Bellarmine (ASUN)",Jr.,6-7,F,16,102,31,77,312,19.5
52,"Paulius Murauskas, Saint Mary's (CA) (WCC)",Jr.,6-8,F,20,123,18,121,385,19.3
53,"Richie Saunders, BYU (Big 12)",Sr.,6-5,G,18,112,49,73,346,19.2
54,"Gavin Sykes, Long Beach St. (Big West)",Fr.,6-4,G,19,129,44,58,360,18.9
55,"Colby Garland, San Jose St. (Mountain West)",Jr.,6-0,G,15,101,16,66,284,18.9
56,"Chad Baker-Mazara, Southern California (Big Ten)",Sr.,6-7,F,18,103,38,96,340,18.9
56,"Rowan Brumbaugh, Tulane (American)",Jr.,6-4,G,18,94,38,114,340,18.9
56,"TJ Johnson, VMI (SoCon)",Jr.,6-7,F,18,97,61,85,340,18.9
59,"Terri Miller Jr., Portland St. (Big Sky)",Sr.,6-8,F,15,110,28,35,283,18.9
60,"Kyler D'Augustino, IU Indy (Horizon)",Jr.,6-1,G,21,158,30,46,392,18.7
61,"John Blackwell, Wisconsin (Big Ten)",Jr.,6-4,G,17,91,45,89,316,18.6
62,"Ja'Kobi Gillespie, Tennessee (SEC)",Sr.,6-1,G,18,111,51,61,334,18.6
63,"Larry Hughes II, CSUN (Big West)",Sr.,6-4,G,19,112,63,65,352,18.5
64,"Carson Johnson, Denver (Summit League)",So.,6-0,G,20,122,52,74,370,18.5
64,"Gage Lattimore, N.C. Central (MEAC)",So.,6-2,G,18,100,48,85,333,18.5
64,"Tyler Bilodeau, UCLA (Big Ten)",Sr.,6-9,F,16,95,29,77,296,18.5
67,"Jaylin Henderson, Portland St. (Big Sky)",Sr.,6-3,G,16,99,19,78,295,18.4
68,"Kareem Thomas, Dartmouth (Ivy League)",So.,6-5,G,16,86,32,90,294,18.4
69,"Austin Benigni, Navy (Patriot)",Sr.,5-10,G,19,102,30,115,349,18.4
70,"Davion Bailey, UIW (Southland)",Sr.,6-4,G,18,106,58,60,330,18.3
71,"Mostapha El Moutaouakkil, Jacksonville St. (CUSA)",Sr.,6-6,G,18,109,17,93,328,18.2
71,"Don McHenry, Utah (Big 12)",Sr.,6-1,G,18,110,45,63,328,18.2
71,"Bennett Stirtz, Iowa (Big Ten)",Sr.,6-4,G,18,107,42,72,328,18.2
74,"Baraka Okojie, Mercer (SoCon)",Jr.,6-3,G,18,95,20,117,327,18.2
75,"Milan Momcilovic, Iowa St. (Big 12)",Jr.,6-8,F,18,110,71,35,326,18.1
76,"Chaze Harris, South Alabama (Sun Belt)",Sr.,6-6,G,19,132,1,79,344,18.1
77,"Donovan Oday, Northern Ky. (Horizon)",Sr.,6-2,G,21,119,31,111,380,18.1
78,"Graham Ike, Gonzaga (WCC)",Sr.,6-9,F,18,121,9,74,325,18.1
79,"Keith Palek III, Missouri St. (CUSA)",Sr.,6-8,F,18,108,23,85,324,18
79,"Tounde Yessoufou, Baylor (Big 12)",Fr.,6-5,G,17,115,26,50,306,18
81,"Kenyon Giles, Wichita St. (American)",Sr.,5-10,G,19,120,65,36,341,17.9
81,"Tylik Weeks, Southern Miss. (Sun Belt)",Jr.,6-7,F,19,118,2,103,341,17.9
83,"Javontae Campbell, Bowling Green (MAC)",Sr.,6-2,G,18,106,9,102,323,17.9
84,"Anthony Roy, Oklahoma St. (Big 12)",Sr.,6-5,G,15,82,51,54,269,17.9
85,"Kameron Taylor, UNC Asheville (Big South)",So.,6-7,G,20,121,16,100,358,17.9
86,"Kahmare Holmes, Wofford (SoCon)",So.,6-3,G,18,110,26,76,322,17.9
86,"Isaiah Moses, Eastern Wash. (Big Sky)",Sr.,6-1,G,18,110,33,69,322,17.9
86,"Jeremiah Wilkinson, Georgia (SEC)",So.,6-1,G,18,102,43,75,322,17.9
89,"Robert Wright III, BYU (Big 12)",So.,6-1,G,18,117,33,54,321,17.8
90,"Hannes Steinbach, Washington (Big Ten)",Fr.,6-11,F,15,98,7,64,267,17.8
90,"Mikey Williams, Sacramento St. (Big Sky)",So.,6-3,G,15,85,17,80,267,17.8
92,"Brett Decker Jr., Liberty (CUSA)",So.,6-3,G,18,113,63,31,320,17.8
92,"Braden Huff, Gonzaga (WCC)",Jr.,6-10,F,18,145,7,23,320,17.8
92,"Amir Lindsey, UAlbany (America East)",So.,5-11,G,18,113,35,59,320,17.8
95,"Derrian Ford, Temple (American)",Sr.,6-3,G,17,87,27,101,302,17.8
96,"Camren Hunter, Central Ark. (ASUN)",Jr.,6-2,G,19,127,35,48,337,17.7
97,"Aden Holloway, Alabama (SEC)",Jr.,6-1,G,15,86,48,46,266,17.7
98,"Asjon Anderson, Alabama St. (SWAC)",Sr.,6-2,G,18,91,41,95,318,17.7
99,"Alex Wilkins, Furman (SoCon)",Fr.,6-5,G,19,123,31,57,334,17.6
100,"Lewis Walker, N.C. A&T (CAA)",Fr.,6-6,F,16,83,14,101,281,17.6
101,"Quinn Denker, Northern Colo. (Big Sky)",Sr.,6-3,G,18,113,25,65,316,17.6
101,"Jake Heidbreder, Fresno St. (Mountain West)",Sr.,6-5,G,18,102,40,72,316,17.6
103,"Brycen Blaine, Charleston So. (Big South)",Jr.,6-5,G,20,114,61,62,351,17.6
104,"Tahj Staveskie, UIW (Southland)",Jr.,6-0,G,19,118,41,56,333,17.5
105,"Jaquan Johnson, Bradley (MVC)",So.,5-9,G,20,107,31,105,350,17.5
106,"Corey Stephenson, FIU (CUSA)",Sr.,6-6,F,17,97,38,65,297,17.5
107,"Braden Sparks, Fairfield (MAAC)",Sr.,6-0,G,20,114,60,61,349,17.5
108,"Thomas Haugh, Florida (SEC)",Jr.,6-9,F,18,104,33,73,314,17.4
108,"DeJour Reaves, Fordham (Atlantic 10)",Sr.,6-0,G,18,126,21,41,314,17.4
108,"Sonny Wilson, Toledo (MAC)",Jr.,6-1,G,18,116,22,60,314,17.4
111,"Jackson Paveletzke, Ohio (MAC)",Sr.,6-2,G,18,108,22,75,313,17.4
111,"Tyler Tanner, Vanderbilt (SEC)",So.,6-0,G,18,104,31,74,313,17.4
113,"Dai Dai Ames, California (ACC)",Jr.,6-1,G,19,120,36,54,330,17.4
114,"Skylar Wicks, Saint Francis (NEC)",Sr.,6-6,G,17,107,35,46,295,17.4
115,"Logan Duncomb, Winthrop (Big South)",Sr.,6-10,C,20,121,0,105,347,17.4
116,"Duke Miles, Vanderbilt (SEC)",Sr.,6-2,G,16,81,27,88,277,17.3
117,"Justin Wright, UNC Asheville (Big South)",Sr.,6-2,G,20,118,33,77,346,17.3
118,"Joshua Jefferson, Iowa St. (Big 12)",Sr.,6-9,F,18,104,18,85,311,17.3
118,"Mark Mitchell, Missouri (SEC)",Sr.,6-9,F,18,107,6,91,311,17.3
120,"Javon Jackson, Murray St. (MVC)",Sr.,6-3,G,19,104,36,84,328,17.3
120,"Jalen Quinn, Drake (MVC)",Sr.,6-3,G,19,109,22,88,328,17.3
122,"Frank Mitchell, St. Bonaventure (Atlantic 10)",Sr.,6-8,F,18,134,0,42,310,17.2
122,"Henri Veesaar, North Carolina (ACC)",Jr.,7-0,C,18,117,24,52,310,17.2
124,"Jason Edwards, Providence (Big East)",Sr.,6-1,G,16,90,36,59,275,17.2
125,"Ryan Sabol, Buffalo (MAC)",Jr.,6-2,G,18,99,58,53,309,17.2
126,"Dylan Faulkner, Samford (SoCon)",Jr.,6-9,F,17,107,0,77,291,17.1
127,"Teagan Moore, Western Ky. (CUSA)",So.,6-5,G,18,97,14,100,308,17.1
127,"Jaron Pierre Jr., SMU (ACC)",Sr.,6-6,G,18,114,34,46,308,17.1
129,"Jakobi Heady, Bethune-Cookman (SWAC)",Sr.,6-6,G,17,89,23,89,290,17.1
130,"Travis Harper II, Tennessee St. (OVC)",Sr.,6-6,G,18,101,47,58,307,17.1
130,"Honor Huff, West Virginia (Big 12)",Sr.,5-10,G,18,83,68,73,307,17.1
132,"Elias Ralph, Pacific (WCC)",Sr.,6-7,F,21,122,33,80,357,17
132,"Leonardo Bettiol, Massachusetts (MAC)",Sr.,6-9,F,19,115,1,92,323,17
132,"Nick Townsend, Yale (Ivy League)",Sr.,6-7,F,17,97,30,65,289,17
135,"Quion Williams, Ark.-Pine Bluff (SWAC)",Jr.,6-5,G,19,117,18,70,322,16.9
136,"Gus Yalden, Vermont (America East)",So.,6-9,F,16,104,22,41,271,16.9
137,"Micah Thomas, Northwestern St. (Southland)",Sr.,6-0,G,19,101,31,88,321,16.9
137,"Keon Thompson, SFA (Southland)",Sr.,6-1,G,19,118,15,70,321,16.9
139,"Jaden Henley, Grand Canyon (Mountain West)",Sr.,6-7,G,17,94,15,84,287,16.9
140,"Christian Hammond, Santa Clara (WCC)",So.,6-4,G,20,123,30,61,337,16.9
141,"A'lahn Sumler, Charleston So. (Big South)",Jr.,6-4,G,18,113,30,47,303,16.8
142,"Dra Gibbs-Lawhorn, UNLV (Mountain West)",Jr.,6-1,G,17,99,35,53,286,16.8
143,"Javon Bennett, Dayton (Atlantic 10)",Sr.,5-10,G,18,94,42,72,302,16.8
143,"Aaron Nkrumah, Tennessee St. (OVC)",Sr.,6-6,F,18,105,25,67,302,16.8
145,"Jake Fiegen, Cornell (Ivy League)",Jr.,6-4,G,13,78,32,30,218,16.8
146,"Johnathan Lawson, Little Rock (OVC)",Sr.,6-7,G,19,100,53,65,318,16.7
146,"Krystian Lewis, ULM (Sun Belt)",So.,6-3,G,19,90,37,101,318,16.7
148,"Mason Falslev, Utah St. (Mountain West)",Jr.,6-4,G,17,101,23,59,284,16.7
149,"Prophet Johnson, Sacramento St. (Big Sky)",Sr.,6-3,G,16,88,25,66,267,16.7
150,"Andrew Henderson, UC Riverside (Big West)",Sr.,6-5,G,19,110,50,47,317,16.7
151,"Tre Carroll, Xavier (Big East)",Sr.,6-7,F,18,119,24,38,300,16.7
151,"David Green, Tulsa (American)",Sr.,6-7,F,18,107,33,53,300,16.7
151,"Pryce Sandfort, Nebraska (Big Ten)",So.,6-7,F,18,106,60,28,300,16.7
154,"Cris Carroll, Youngstown St. (Horizon)",Sr.,6-6,F,20,112,59,50,333,16.7
154,"Bryce Harris, Howard (MEAC)",Sr.,6-4,G,20,103,24,103,333,16.7
154,"Kevair Kennedy, Merrimack (MAAC)",Fr.,6-2,G,20,104,7,118,333,16.7
157,"Justin McBride, James Madison (Sun Belt)",So.,6-7,F,19,109,26,72,316,16.6
158,"Nils Machowski, Wofford (SoCon)",Jr.,6-3,G,19,98,52,67,315,16.6
159,"Finley Bizjack, Butler (Big East)",Jr.,6-4,G,18,97,43,61,298,16.6
160,"Larry Johnson, McNeese (Southland)",Fr.,6-4,G,19,112,9,81,314,16.5
161,"Ismail Habib, Southern Ind. (OVC)",Sr.,6-0,G,18,100,45,52,297,16.5
162,"Anthony McComb III, Norfolk St. (MEAC)",Sr.,6-3,G,21,103,37,103,346,16.5
163,"Brody Robinson, Oakland (Horizon)",Sr.,5-11,G,20,81,40,127,329,16.5
163,"Toyaz Solomon, UNC Asheville (Big South)",Sr.,6-9,F,20,121,19,68,329,16.5
165,"Kenny Noland, Columbia (Ivy League)",Sr.,6-4,G,18,101,44,50,296,16.4
165,"Je'Shawn Stevenson, North Texas (American)",So.,6-2,G,18,89,41,77,296,16.4
167,"Michael McNair, Boston U. (Patriot)",Jr.,6-5,G,19,105,62,40,312,16.4
167,"Kory Mincy, George Mason (Atlantic 10)",Jr.,6-2,G,19,99,43,71,312,16.4
169,"Ethan Potter, Utah Tech (WAC)",Sr.,6-8,F,20,131,1,65,328,16.4
170,"Rafael Castro, George Washington (Atlantic 10)",Sr.,6-11,C,19,114,0,83,311,16.4
171,"Robert Hinton, Harvard (Ivy League)",So.,6-5,G,18,115,13,51,294,16.3
171,"Maurice Odum, Arizona St. (Big 12)",Sr.,6-2,G,18,90,45,69,294,16.3
171,"Nate Bittle, Oregon (Big Ten)",Sr.,7-0,C,15,82,24,57,245,16.3
174,"Jadis Jones, Lindenwood (OVC)",So.,6-5,G,16,100,0,61,261,16.3
175,"Gavin Doty, Siena (MAAC)",So.,6-5,G,20,117,26,66,326,16.3
176,"Michael Ajayi, Butler (Big East)",Sr.,6-7,F,18,102,12,77,293,16.3
176,"Tre Donaldson, Miami (FL) (ACC)",Sr.,6-3,G,18,102,27,62,293,16.3
178,"Tyler Tejada, Towson (CAA)",Jr.,6-8,G,19,110,24,65,309,16.3
179,"Zuby Ejiofor, St. John's (NY) (Big East)",Sr.,6-9,F,18,91,9,101,292,16.2
180,"Nick Janowski, St. Thomas (MN) (Summit League)",Fr.,6-4,G,20,114,38,58,324,16.2
180,"Tavarus Webb, Ga. Southern (Sun Belt)",Sr.,6-4,G,20,106,19,93,324,16.2
182,"Jlynn Counter, Col. of Charleston (CAA)",Sr.,6-3,G,18,93,19,86,291,16.2
182,"Tarence Guinyard, Duquesne (Atlantic 10)",Sr.,6-2,G,18,94,39,64,291,16.2
184,"Marcus Banks, Massachusetts (MAC)",Sr.,6-3,G,19,103,60,41,307,16.2
185,"Ace Glass lll, Washington St. (WCC)",Fr.,6-3,G,20,108,42,65,323,16.2
186,"Ezra Ausar, Southern California (Big Ten)",Sr.,6-9,F,18,95,0,100,290,16.1
186,"Jalen Cox, Colgate (Patriot)",Jr.,6-3,G,18,114,13,49,290,16.1
186,"Kowacie Reeves Jr., Georgia Tech (ACC)",Sr.,6-6,F,18,99,39,53,290,16.1
186,"Keaton Wagler, Illinois (Big Ten)",Fr.,6-6,G,18,85,40,80,290,16.1
190,"Jackson Holcombe, Utah Valley (WAC)",So.,6-7,G,19,115,3,73,306,16.1
190,"Justin Neely, UNC Greensboro (SoCon)",Sr.,6-6,F,19,96,9,105,306,16.1
192,"Corey Camper Jr., Nevada (Mountain West)",Sr.,6-5,G,14,75,29,46,225,16.1
193,"Thijs De Ridder, Virginia (ACC)",Fr.,6-9,F,18,105,21,58,289,16.1
194,"Brock Wisne, Northern Colo. (Big Sky)",Sr.,6-9,F,19,126,21,32,305,16.1
195,"Del Jones, Radford (Big South)",So.,6-3,G,20,111,28,71,321,16.1
196,"Xzayvier Brown, Oklahoma (SEC)",Jr.,6-2,G,18,99,29,61,288,16
196,"Adam Olsen, South Alabama (Sun Belt)",Jr.,6-8,F,18,87,54,60,288,16
196,"Jemel Jones, New Mexico St. (CUSA)",Sr.,6-4,G,17,92,24,64,272,16
196,"Jamie Phillips Jr., Stetson (ASUN)",So.,6-5,G,17,94,26,58,272,16
200,"Joshua Beadle, Coastal Carolina (Sun Belt)",Sr.,6-3,G,20,119,18,63,319,16
201,"Victor Valdes, Troy (Sun Belt)",Jr.,6-7,F,18,91,19,86,287,15.9
202,"Jaylin Sellers, Providence (Big East)",Sr.,6-5,G,19,98,37,69,302,15.9
202,"Caleb Williams, Lafayette (Patriot)",So.,6-0,G,19,93,53,63,302,15.9
204,"Jamal Fuller, LIU (NEC)",Sr.,6-5,F,18,96,33,61,286,15.9
204,"Emanuel Sharp, Houston (Big 12)",Sr.,6-3,G,18,92,49,53,286,15.9
206,"Ernest Shelton, Merrimack (MAAC)",Jr.,6-5,G,20,86,60,85,317,15.9
207,"Malachi Davis, LIU (NEC)",Sr.,6-4,G,19,113,26,49,301,15.8
207,"Thomas Dowd, Troy (Sun Belt)",Jr.,6-8,F,19,109,45,38,301,15.8
207,"Bradyn Hubbard, Abilene Christian (WAC)",Sr.,6-7,F,19,98,22,83,301,15.8
210,"Isaiah Johnson, Colorado (Big 12)",Fr.,6-1,G,18,80,27,98,285,15.8
211,"Jeremiah Burke, Denver (Summit League)",Sr.,6-7,F,20,117,41,41,316,15.8
211,"Jonah Pierce, Presbyterian (Big South)",Sr.,6-10,F,20,130,0,56,316,15.8
213,"Jurian Dixon, UC Irvine (Big West)",So.,6-5,G,19,105,42,48,300,15.8
213,"Dontae Horne, Prairie View (SWAC)",Sr.,6-4,G,19,99,23,79,300,15.8
215,"Amani Hansberry, Virginia Tech (ACC)",Jr.,6-8,F,18,103,17,61,284,15.8
215,"Jamir Simpson, UTSA (American)",Sr.,6-5,G,18,95,38,56,284,15.8
217,"Dan Gherezgher, Northern Ky. (Horizon)",Sr.,6-4,G,21,114,55,48,331,15.8
218,"Leo Beath, UC San Diego (Big West)",Jr.,6-8,F,19,106,33,54,299,15.7
218,"Ty Harper, Oral Roberts (Summit League)",Sr.,6-3,G,19,93,32,81,299,15.7
218,"MJ Russell, ULM (Sun Belt)",Jr.,6-3,G,19,108,37,46,299,15.7
221,"Kintavious Dozier, Alabama A&M (SWAC)",Sr.,6-1,G,18,90,21,82,283,15.7
221,"Anias Futrell, Lindenwood (OVC)",Sr.,6-5,G,18,96,41,50,283,15.7
221,"Dailyn Swain, Texas (SEC)",So.,6-8,F,18,103,11,66,283,15.7
224,"J.R. Konieczny, FGCU (ASUN)",Sr.,6-7,F,18,100,27,55,282,15.7
224,"Izaiyah Nelson, South Fla. (American)",Jr.,6-10,F,18,102,3,75,282,15.7
224,"Jaquan Scott, Ark.-Pine Bluff (SWAC)",Sr.,6-8,F,18,99,11,73,282,15.7
227,"Chase Ross, Marquette (Big East)",Sr.,6-5,G,20,99,23,92,313,15.7
228,"Leroy Blyden Jr., Toledo (MAC)",Fr.,6-1,G,18,90,41,60,281,15.6
228,"Kingston Flemings, Houston (Big 12)",Fr.,6-4,G,18,107,21,46,281,15.6
228,"Otega Oweh, Kentucky (SEC)",Sr.,6-4,G,18,94,22,71,281,15.6
228,"Brian Waddell, Bellarmine (ASUN)",Sr.,6-7,F,18,104,14,59,281,15.6
232,"Dontrez Williams, Lindenwood (OVC)",So.,6-5,G,15,87,17,43,234,15.6
233,"Coleton Benson, New Orleans (Southland)",Sr.,6-2,G,19,87,54,67,295,15.5
233,"Lateef Patrick Jr, SFA (Southland)",Jr.,6-2,G,19,104,41,46,295,15.5
233,"Jason Rivera-Torres, Monmouth (CAA)",Jr.,6-7,G,19,99,27,70,295,15.5
236,"Nijel Pack, Oklahoma (SEC)",Sr.,5-10,G,18,102,57,18,279,15.5
236,"Jayden Epps, Mississippi St. (SEC)",Sr.,6-2,G,16,86,32,44,248,15.5
238,"Brant Byers, Miami (OH) (MAC)",So.,6-8,F,19,92,47,63,294,15.5
239,"Nate Ament, Tennessee (SEC)",Fr.,6-10,F,18,82,20,94,278,15.4
240,"Jaden Winston, Manhattan (MAAC)",Jr.,6-0,G,21,112,28,72,324,15.4
241,"Nolan Hodge, UNCW (CAA)",Sr.,6-7,G,19,88,48,69,293,15.4
242,"Collin Parker, Austin Peay (ASUN)",Sr.,6-8,F,17,97,32,36,262,15.4
243,"David Coit, Maryland (Big Ten)",Sr.,5-11,G,18,86,52,53,277,15.4
243,"Amani Lyles, Akron (MAC)",Sr.,6-7,F,18,103,24,47,277,15.4
243,"Devin Vanterpool, Fla. Atlantic (American)",So.,6-4,G,18,93,36,55,277,15.4
246,"Ketron Shaw, Old Dominion (Sun Belt)",Sr.,6-4,G,16,89,2,66,246,15.4
247,"Ronnie Harrison, East Texas A&M (Southland)",Jr.,6-6,F,19,110,27,45,292,15.4
247,"Stefan Vaaks, Providence (Big East)",Fr.,6-7,G,19,94,54,50,292,15.4
249,"Meleek Thomas, Arkansas (SEC)",Fr.,6-5,G,18,93,46,44,276,15.3
249,"Jimmie Williams, Duquesne (Atlantic 10)",Jr.,6-5,G,18,100,34,42,276,15.3`;

export const INITIAL_PLAYER_POOL: Player[] = (() => {
  const lines = PLAYER_DATA_CSV.trim().split('\n');
  const players: Player[] = [];
  
  // Skip header line
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Regex to split by comma, but ignore commas inside quotes
    const parts = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    
    // Rank,Player,Cl,Ht,Pos,G,FGM,3FG,FT,PTS,PPG
    if (parts.length < 11) continue;

    const rank = parseInt(parts[0]);
    // Remove quotes from name field: "Dior Johnson, Tarleton St. (WAC)"
    const nameField = parts[1].replace(/^"|"$/g, '');
    
    // Split name and team by the last comma in the name field
    const lastCommaIndex = nameField.lastIndexOf(',');
    let name = nameField;
    let team = 'Unknown';
    
    if (lastCommaIndex !== -1) {
      name = nameField.substring(0, lastCommaIndex).trim();
      team = nameField.substring(lastCommaIndex + 1).trim();
    }

    const cl = parts[2];
    const ht = parts[3];
    const posStr = parts[4];
    const ppg = parseFloat(parts[10]);

    players.push({
      id: `p${rank}-${Math.random().toString(36).substring(2, 7)}`,
      name: name,
      team: team,
      seed: getSeed(team),
      region: getRegion(),
      position: parsePosition(posStr),
      pointsPerGame: ppg || 0,
      totalPoints: 0,
      roundPoints: [0, 0, 0, 0, 0, 0],
      isDrafted: false,
      isEliminated: false,
      rank: rank,
      height: ht,
      // Generate some mock history based on stats
      recentGames: generateRecentGames(ppg || 10),
      ncaaUrl: getNcaaBioUrl(name)
    });
  }
  
  return players;
})();
