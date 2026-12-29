// TOP 150 z pointercrate.com/demonlist, przepisane 29.12.2026. Format linijki: nazwa|publisher
// Swoich progresów NIE wpisujesz tutaj, tylko w dane.js (POINTERCRATE_PROGRESY).
const POINTERCRATE = `
GRIEF|icedcave
Artemis 13|Mvngo
Society|Neomarbilan
Thinking Space II|CairoX
Amethyst|iMist
Flamewall|Narwall
Tidal Wave|OniLink
Green Bullet|cherryteam
ORBIT|MindCap
Antarctic Lights|declanlc
Nullscapes|Kiba
BOOBAWAMBA|Akunakunn
Quanteuse processing|Renn241
The Bloop|[TARIQ] murkkat
Every End|MindCap
Ashley Wave Trials|oddmod
KILLSTEALER|rynoxious
Subsuming Vortex|[TCD] Cursed
Silent clubstep|TheRealSailent
Penumbral|cherryteam
Ultra Paracosm|declanlc
andromeda|Insxne97
Anathema|nikroplays
Defeated Circles|GXQ
Avernus|PockeWindfish
FOREST OF SPIKES|bims
Acheron|ryamu
METROPOLIS|KZLR
Spectre|xander
Menace|Arraegen
Abyss of Darkness|Exen
Tunnel of Despair|Exen
Kyouki|｛出見塩｝
Sacrifice|Laniakea
Based After Based|Akunakunn
cognitohazard|MercuryDT
The Lightning Rod|Lavatrex
Maniacal Chains|LordDivinity
Subterminal Point|SyQual
Slaughterhouse|icedcave
KOCMOC|cherryteam
BEING HOME|[FC] Turtl123
Deimos|ItsHybrid
zorin|태리
Prismline|ItsHarryy
Dajski|Nyataliee
CHIL|McCoco
Sakupen Circles|[TCD] Diamond
The Salt Factory|[UFA] Nickname09
Master of Puppets|TheZinkYT
Silentlocked|GDSkele
Eyes in the Water|hawkyre
CONVULSION|stellar
Snowbound|[JUICE] Amplitron
Firework|[TCD] Trick
Through The Gates|TeamTheDashers
Apocalyptic Trilogy|APTeamOfficial
Pinnacle of Life|skzyl
NervHell|ASVTeam
KOSETSU|fwe
BLAZEIT|RollTheDice
Voltage|ThePurgatory
NOMAD|ReeseVT
Loops of Fury|[TCC] Enfur
Fracture|Arrow
Calibrate|[SARK] Bamvie
poocubed|Liisp
MINUSdry|CDMusic
Deadlier Clubstep|HeroZombie80
The Hallucination|SyQual
COMBUSTION|[SKWAD] Cersia
Saul Goodman|Renn241
BRITNEY NO SCLEARS|wabas
Stellar Night|icedcave
Gaggatrondra|JCMoon
Sevvend Clubstep|cherryteam
Edge of Destiny|CDMusic
Losing Your Mind|GDgalaxygaming
Haunted Ship|awesomeme360
The Plunge|Dolabill
Solar Flare|Linear
The Catacombs|[SKWAD] Cersia
Mayhem|[DL] LordVadercraft
LIMBO|MindCap
Codependence|TCTeam
Collapse|[TSC] Nexel
Belladonna|cherryteam
CHROMACAVE|HappyMoby
Wavterminal|Skyavoxii
walter white|Renn241
Infinite Chaos|CairoX
Make Paul Dance|2800448
Operation Evolution|Halzion
Damascus|Dzeser
Decks Dark|[SKG] Madison Yuko
SARYYX NEVER CLEAR|artos
The Yangire|Dorami
ORDINARY|vit12
Climax|HushLC
Sinister Silence|Wahffle
THE JET ENGINE|[TARIQ] Billzer
Coalescence|[JUICE] Amplitron
Midnight|[SKG] Madison Yuko
Doppler|At424
Cimmerian Shade|spcreat
PSYCHOPATH|DeniPol
TrakineS|Laranjoo
Between Duality|[TSC] Nexel
arcturus|Maxfs
Diabolic ClubStep|Sevant
BEELINE|[DOOBY] Galaxxyss
DreamStep|[LARP] Blaster1337
Sonic Wave Infinity|APTeamOfficial
Tartarus|-
Delta|[FaZe] Drakosa
Waterfall|cherryteam
Jigsaw|NekonGames
Trickshot|[PSL] vonic
BPATA MPAKA|Inex
Natural Disaster|[LASER] Laysah
The Wonder of You|HangerLord
Dualist|SyncTM
Sanctity|[JUICE] Amplitron
The Golden|BoBoBoBoBoBoBo
frame reframe|[LAP] adumme6
Oblivion|[DLNW] Dice88
Viprin UFO|hawkyre
NETWORK|Agat3
ATOMIC CANNON Mk III|Lieb
Terminal Rampancy|Xyriak
Verdant Landscape|Nisha
Blood Echo|Farva
Levigo|Swib
idontknowwhatthisis|YeldA
Checked Steam|gruzy
UNKNOWN|NineDice
SPIRIT OVERCLOCK|TheRealXFuture
azure blast|[tq] AlbinoSnail
Shukketsu|[SKG] Madison Yuko
Breakcore|WoofelGD
Aerial Gleam|Endlevel
Critical Heat|Zeniux
Heavenly Sakupen|Youknowwho
WOBBLING MACHINE|Smarted
Crystal Crusher|Zeniux
limbo but uwu ig idk|Akunakunn
Graceful|[1319] D A G
paranoia|[JUICE] Amplitron
Henken|PLoLek
Starlit Stroll|[TCC] Enfur
`.trim().split('\n').map(l => { const [nazwa, tworca] = l.split('|'); return { nazwa, tworca }; });
