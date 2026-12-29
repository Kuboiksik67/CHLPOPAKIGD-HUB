// TU ZMIENIASZ WSZYSTKO NA STRONIE. Po każdym wpisie w nawiasach [ ] musi być przecinek.

const USTAWIENIA = {
  haslo: "Nasze extremy, deathlinki, meetupy i filmiki w jednym miejscu.",
};

// NASZE EXTREMY. Kolejności NIE musisz pilnować: strona układa je sama według AREDL.
// Nazwę pisz tak jak na AREDL. Jeśli level przeszło kilka osób: gracze: ["Roman", "Mixer"].
// Nick pisz tak samo jak w EKIPIE na dole.
const AREDL = [
  { nazwa: "Unknown", tworca: "NineDice", gracze: ["Kuboiks"], video: "" },
  { nazwa: "moment", tworca: "Lexycat", gracze: ["Roman"], video: "" },
  { nazwa: "Crowd Control", tworca: "", gracze: ["Roman"], video: "" },
  { nazwa: "Cataclysm", tworca: "Ggb0y", gracze: ["Roman"], video: "" },
  { nazwa: "niwa", tworca: "", gracze: ["Roman"], video: "" },
  { nazwa: "Through The Decay", tworca: "spark", gracze: ["Roman"], video: "" },
  { nazwa: "rauchkammer", tworca: "Devilmine", gracze: ["Roman"], video: "" },
];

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


// POINTERCRATE: nasze progresy i przejścia. procent: 100 = przeszliśmy.
// Nazwa levelu tak jak na liście (wielkość liter bez znaczenia). Jedna linijka = jeden gracz na jednym levelu.
const POINTERCRATE_PROGRESY = [
  // { level: "Acheron", gracz: "Kuba", procent: 64 },
];

// EKIPA: każdy ma swój profil. youtube = link do kanału (może być "").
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
  { nick: "Mr Pepco", youtube: "" },
  { nick: "xproq", youtube: "https://www.youtube.com/@xproqziomalll/videos" },
];
