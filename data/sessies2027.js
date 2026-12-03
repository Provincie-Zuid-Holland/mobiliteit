// Deelsessies Festival Bereikbaar 9 februari 2027.
// Lege lijst = op de pagina staat "De deelsessies volgen".
// Alleen title is verplicht. Laat tijd en zaal weg zolang het blokkenschema er nog niet is:
// de pagina toont die kolommen pas als minstens één sessie ze heeft.
// details en rechts mogen [link](url), [link](url _blank) en ![alt|stijl](img/...) bevatten (zie scr/parse.js).
//
// Voorbeeld:
//   {
//     session: "1",
//     title: "Titel van de sessie",
//     spreker: "Naam (organisatie)",
//     details: "Wat gaan we doen? [Meer info](https://... _blank)",
//     rechts: "![|max-height: 250px](img/plaatje.jpg)",
//     tijd: "14:30",
//     zaal: "Tuinzaal",
//     kans: 3            (track: nummer van de kans 1-10, zie data/kanskleuren.js)
//   },
const data = {
  sessions: [
  ]
};
