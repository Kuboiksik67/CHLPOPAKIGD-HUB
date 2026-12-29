// TU ZMIENIASZ WSZYSTKO NA STRONIE. Po każdym wpisie w nawiasach [ ] musi być przecinek.

const USTAWIENIA = {
  haslo: "Nasze extremy, deathlinki, meetupy i filmiki w jednym miejscu.",
};

// LISTA EXTREMÓW: kolejność = trudność (na górze NAJTRUDNIEJSZY).
// Numery miejsc, punkty i ranking liczą się same.
// Nowy level: skopiuj linijkę, wklej w dobre miejsce i zmień dane. Nie zgub przecinka na końcu.
// Nick pisz zawsze tak samo (Kuba i kuba to dwie różne osoby).
const AREDL = [
  // PRZYKŁADY, podmień na swoje:
  { nazwa: "Acheron",   tworca: "ryamu",   gracze: ["Gracz1"],           video: "" },
  { nazwa: "Bloodbath", tworca: "Riot",    gracze: ["Gracz1", "Gracz2"], video: "" },
  { nazwa: "Cataclysm", tworca: "Ggb0y",   gracze: ["Gracz3"],           video: "" },
];

// PROGRESY: kto co teraz grinduje. procent to sama liczba.
const PROGRES = [
  { gracz: "Gracz2", level: "Acheron", procent: 47, info: "przykład: runy 47-100" },
];

// DO PRZEJŚCIA: z tej listy losuje ruletka.
const PLANY = [
  { level: "Nine Circles", trudnosc: "Demon",         chetni: ["Gracz3"], info: "przykład" },
  { level: "Cataclysm",    trudnosc: "Extreme Demon", chetni: ["Gracz2"], info: "przykład" },
];

// DEATHLINK: przeszli: true albo false. kat = kto najczęściej ginie (można zostawić "").
const DEATHLINK = [
  { level: "Deadlocked", trudnosc: "Demon (przykład)", ekipa: ["Gracz1", "Gracz2", "Gracz3"],
    przeszli: false, best: 62, proby: 340, kat: "Gracz3", video: "" },
];

// MEETUPY: data w formacie "RRRR-MM-DD". Strona sama dzieli na nadchodzące i byłe.
// Dłuższy tekst z enterami pisz w `takich` apostrofach (klawisz nad Tab).
const MEETUPY = [
  { data: "2027-01-16", tytul: "Przykładowy meetup", miejsce: "Discord",
    opis: `Tu piszesz, co chcesz.
Można w kilku linijkach.` },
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
