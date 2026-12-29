// Dane strony. Zapisuje je zakładka Edycja, można też poprawiać ręcznie.
const USTAWIENIA = {
  "haslo": "Strona dla Prawdziwych Rozpierdalaczy Heweliusza 9",
};

const PRZEJSCIA = {
  "Kuboiks": ["UNKNOWN","Cobwebs","CITRA","Ploink","Arctic Lights","Wasureta","OVERKILL","Sonic Wave","Catalyze","Crystal","Black Blizzard","Dolos","WcropoliX","Sakupen Hell","Aura (Ka1sa)","moment","Azurite (royen)","gravity","Bloodbath","Prismatic Haze","Conical Depression","EKO","lunar","Digital Disarray","aftermath","Godspeed","Betelgeuse","Evangelion","SLAY MOMENT","Heartbeat (KrmaL)","Wacky McWhackface v2","Welcome To GD News","1330X","Convulsing Light","RIVERS OF NAZARETH","Shukufuku","Once Again","Falling Up","Quadratic Function","The Ultimate Phase","Broken Signal","Volume","reverence","Bored Walk","ZOOOOOOOOOOOOOOOOOOM","Clown Control","XtC","Extremoduro","JRJRJR","doradura","Crowd Control","UNG","CICADA3302","Allegiance","HyperSonic","Melon River","Phantasmagoria (Janucha)","Robi","AcropoliX","iridium","Uprise","Clarity","Disruption","Tung Tung Sahurcles","Dark Odyssey","Cerebral Torment","Final Round","Anya III","Forbidden Isle","The Lost Existence","XxXxXxXxXxX","Snowdrift","CONVOLVER","Cataclysm","2MYCORE","Voluto","goober land","GLISTEN","Cognitive Capacity","2 0","Azurite (Sillow)","TANTRUM","Mizureta","Misty Mountains","niwa","Prismatic","Bang Gang (2P)","Raindance","BRUTAL","troll level","Lone","PARADISE POINT","the super hotdog","Sweater Weather","squeak","Acu","Through The Decay","Precipitance","Red World","rauchkammer"],
  "Klapek": ["moment","Welcome To GD News","Crowd Control","UNG","Misty Mountains","Acu"],
  "Mikoezz": ["moment","Bloodbath","Backlights","Clarity","Cataclysm","Wavetrip","niwa","Acu"],
  "Roman": ["moment","Crowd Control","Cataclysm","niwa","Through The Decay","rauchkammer"],
  "Adamus2200": ["Digital Descent","Athanatos","Bloodbath","aftermath","Heartbeat (KrmaL)","Pumped Up Kicks","Broken Signal","Tech Manifestation","SHINE","Red World Rebirth","doradura","Robi","iridium","Tung Tung Sahurcles","Forbidden Isle","The Lost Existence","Cognitive Capacity","TANTRUM","Prismatic","Bang Gang (2P)","Sweater Weather","Acu","Through The Decay","Red World"],
  "Mixer": ["Shukketsu","Widestep","Nhelv","Fog","Hyper Paracosm","Wasureta","Erebus (BoldStep)","Chromatic Haze","ZAPHKIEL","vaenstep","Ethereal Artifice","Hyper Paradox","Ouroboros Startpos 2","SubSonic","ErebuS (Platnuu)","Athanatos","hot rod","DARKENED","Masochism","EXPLICIT","Infinite Inversion","Carbon Fiber","Carcano","moment","gravity","Down Bass","Prismatic Haze","Conical Depression","Inflective","WaveBreaker","Sigma Interface","Cat Planet","Deflective","Manic Machine","Heartbeat (KrmaL)","Death Sentence","Warning","Daydream","Reflective","sunburn","Grill Kill","sarthix","Convulsing Light","Retention","Fexty","Cyberstorm","Lonely Lights","The Ultimate Phase","Broken Signal","reverence","Napalm","Zettabyte","JRJRJR","Crowd Control","OXI","Polish Alphabet","Voided","Allegiance","HyperSonic","The Flawless","Robi","iridium","Incipient","robotchief exposal","Uprise","Disruption","Stop Breathing","Reverie","8o X","Final Round","Anya III","Forbidden Isle","Nove Cerchi","OVERDRIVE (smango23)","Snowdrift","Cataclysm","HeatSeeker","Twitch Denan","GLISTEN","Destination 19","9blue","Azurite (Sillow)","No Survivors","Decay","TANTRUM","Mizureta","niwa","Bang Gang (2P)","Raindance","BRUTAL","Sweater Weather","Acu","Through The Decay","Precipitance","Red World","rauchkammer"],
  "Toffitek": ["Zodiac","Crystal","Bloodbath","Daydream","Lone","the super hotdog","Sweater Weather","Acu"],
  "Elbediyz": [],
  "ReksioNET": ["moment","Evangelion","Once Again","Backlights","Acu"],
  "Mostagen": ["ECSTASY (Filqh)","Warning","JRJRJR","Crowd Control","OXI","Melon River","Cataclysm","9blue","niwa"],
  "Mr Pepco": ["Cat Planet","Sweater Weather","Acu"],
};

const SZCZEGOLY = {
  "Unknown": {"tworca":"NineDice","video":""},
  "moment": {"tworca":"Lexycat","video":""},
  "Crowd Control": {"tworca":"","video":""},
  "Cataclysm": {"tworca":"Ggb0y","video":""},
  "niwa": {"tworca":"","video":""},
  "Through The Decay": {"tworca":"spark","video":""},
  "rauchkammer": {"tworca":"Devilmine","video":""},
};

const PROGRES = [
  {"gracz":"Toffitek","level":"Slaughterhouse","runy":"0-89","info":""},
  {"gracz":"Roman","level":"Sakupen Circles","info":"","runy":"0-42, 49-70, 58-100"},
];

const PLANY = [
];

const DEATHLINK = [
  {"level":"Crazy II","trudnosc":"Insane Demon","ekipa":["Toffitek","ReksioNET"],"przeszli":true,"best":0,"proby":0,"kat":"","video":""},
];

const MEETUPY = [
  {"data":"2026-12-31","tytul":"SYLWESTER U ZDUNIAKA (PRZECINKA)","miejsce":"Dom Przecinka/Katowice","opis":""},
];

const FILMY = [
  {"tytul":"UNKNOWN 100%","autor":"Kuboiks","link":"https://www.youtube.com/watch?v=Cb4tAtvnY6g"},
];

const GRACZE = [
  {"nick":"Kuboiks","youtube":"https://www.youtube.com/@Kuboiks_GD"},
  {"nick":"Klapek","youtube":"https://www.youtube.com/@Klapek.."},
  {"nick":"Mikoezz","youtube":"https://www.youtube.com/@Mikooez"},
  {"nick":"Roman","youtube":""},
  {"nick":"Adamus2200","youtube":"https://www.youtube.com/@Adamus2200"},
  {"nick":"Mixer","youtube":"","aredl":"https://aredl.net/profile/user/mixergmd"},
  {"nick":"Toffitek","youtube":"https://www.youtube.com/@Toffitek"},
  {"nick":"Elbediyz","youtube":""},
  {"nick":"ReksioNET","youtube":"https://www.youtube.com/@ReksioNE7"},
  {"nick":"Mostagen","youtube":"https://www.youtube.com/@Mostagen"},
  {"nick":"Mr Pepco","youtube":"https://www.youtube.com/@xproqziomalll/videos"},
];

const DODANE = [
];

const HISTORIA = [
  {"nick":"Kuboiks","level":"JRJRJR","data":"2026-12-30"},
];
