// TU ZMIENIASZ WSZYSTKO NA STRONIE. Po każdym wpisie w nawiasach [ ] musi być przecinek.

const USTAWIENIA = {
  haslo: "Nasze extremy, deathlinki, meetupy i filmiki w jednym miejscu.",
};

// KTO CO PRZESZEDŁ. Jedna linijka = jedna osoba, nazwy leveli jak na AREDL.
// Najwygodniej: na stronie Osoby > profil > "Wybierz przejścia" > zaznacz > Zapisz.
const PRZEJSCIA = {
  "Kuboiks": ["UNKNOWN", "Cobwebs", "CITRA", "Ploink", "Arctic Lights", "Wasureta", "OVERKILL", "Sonic Wave", "Catalyze", "Crystal", "Black Blizzard", "WcropoliX", "HyperSonic", "Melon River", "Phantasmagoria (Janucha)", "Robi", "AcropoliX", "iridium", "Uprise", "Clarity", "Disruption", "Tung Tung Sahurcles", "Dark Odyssey", "Cerebral Torment", "Final Round", "Anya III", "Forbidden Isle", "The Lost Existence", "XxXxXxXxXxX", "Snowdrift", "CONVOLVER", "Cataclysm", "2MYCORE", "Voluto", "goober land", "GLISTEN", "Cognitive Capacity", "2 0", "Azurite (Sillow)", "TANTRUM", "Mizureta", "Misty Mountains", "niwa", "Prismatic", "Bang Gang (2P)", "Raindance", "BRUTAL", "troll level", "Lone", "PARADISE POINT", "the super hotdog", "Sweater Weather", "squeak", "Acu", "Through The Decay", "Precipitance", "Red World", "rauchkammer"],
  "Klapek": ["moment", "Welcome To GD News", "Crowd Control", "UNG", "Misty Mountains", "Acu"],
  "Mikoezz": ["moment", "Bloodbath", "Backlights", "Clarity", "Cataclysm", "Wavetrip", "niwa", "Acu"],
  "Roman": ["moment", "Crowd Control", "Cataclysm", "niwa", "Through The Decay", "rauchkammer"],
  "Adamus2200": ["Digital Descent", "Athanatos"],
  "Mixer": ["Shukketsu", "Widestep", "JRJRJR"],
  "Toffitek": ["Zodiac", "Crystal", "Bloodbath", "Daydream", "Lone", "the super hotdog", "Sweater Weather", "Acu"],
  "Elbediyz": [],
  "ReksioNET": [],
  "Mostagen": ["ECSTASY (Filqh)", "Warning", "JRJRJR", "Crowd Control", "OXI", "Melon River", "Cataclysm", "9blue", "niwa"],
  "Mr Pepco": [],
};

// DODATKI do leveli (nieobowiązkowe): twórca i link do filmiku z przejścia.
const SZCZEGOLY = {
  "Unknown": { tworca: "NineDice", video: "" },
  "moment": { tworca: "Lexycat", video: "" },
  "Crowd Control": { tworca: "", video: "" },
  "Cataclysm": { tworca: "Ggb0y", video: "" },
  "niwa": { tworca: "", video: "" },
  "Through The Decay": { tworca: "spark", video: "" },
  "rauchkammer": { tworca: "Devilmine", video: "" },
};

// PROGRESY: kto co teraz grinduje. procent to sama liczba.
const PROGRES = [
  // { gracz: "Klapek", level: "Acheron", procent: 47, info: "runy 47-100" },
];

// DO PRZEJŚCIA: z tej listy losuje ruletka.
const PLANY = [
  // { level: "Nine Circles", trudnosc: "Demon", chetni: ["Roman"], info: "" },
];

// DEATHLINK: przeszli: true albo false. kat = kto najczęściej ginie (można zostawić "").
const DEATHLINK = [
  // { level: "Deadlocked", trudnosc: "Demon", ekipa: ["Mixer", "Toffitek"], przeszli: false, best: 62, proby: 340, kat: "", video: "" },
];

// MEETUPY: data w formacie "RRRR-MM-DD". Strona sama dzieli na nadchodzące i byłe.
// Dłuższy tekst z enterami pisz w `takich` apostrofach (klawisz nad Tab).
const MEETUPY = [
  // { data: "2027-01-16", tytul: "Meetup", miejsce: "Discord", opis: `Tu piszesz, co chcesz.` },
];

// GDTUBE: wklej link z YouTube (może być "niepubliczny"). Najnowsze dawaj na GÓRĘ.
// Przykład (usuń // na początku i wstaw swój link):
const FILMY = [
  // { tytul: "Mój pierwszy extreme!", autor: "Gracz1", link: "https://youtu.be/XXXXXXXXXXX" },
];


// OSOBY: każdy ma swój profil. youtube = link do kanału (może być "").
const GRACZE = [
  { nick: "Kuboiks", youtube: "https://www.youtube.com/@Kuboiks_GD" },
  { nick: "Klapek", youtube: "https://www.youtube.com/@Klapek.." },
  { nick: "Mikoezz", youtube: "https://www.youtube.com/@Mikooez" },
  { nick: "Roman", youtube: "" },
  { nick: "Adamus2200", youtube: "https://www.youtube.com/@Adamus2200" },
  { nick: "Mixer", youtube: "", aredl: "https://aredl.net/profile/user/mixergmd" },
  { nick: "Toffitek", youtube: "https://www.youtube.com/@Toffitek" },
  { nick: "Elbediyz", youtube: "" },
  { nick: "ReksioNET", youtube: "https://www.youtube.com/@ReksioNE7" },
  { nick: "Mostagen", youtube: "https://www.youtube.com/@Mostagen" },
  { nick: "Mr Pepco", youtube: "https://www.youtube.com/@xproqziomalll/videos" },
];
