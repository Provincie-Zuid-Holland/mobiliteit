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
    {
      session: "1",
      title: "De SportVerkeerScan in Dordrecht",
      spreker: "William Nederpelt (SportVerkeerScan)",
      details: "Hoe komen sporters en bezoekers veilig bij de sportclub? De SportVerkeerScan brengt gedrag, infrastructuur en verkeersveiligheid rond sportverenigingen samen. In Dordrecht wordt de scan nu echt ingevuld.",
      kans: 5
    },
    {
      session: "2",
      title: "De weerstand tegen autoluw beleid",
      spreker: "The Lab of Thought",
      details: "Onder voorbehoud. Fietsstraat, autoluw centrum, voetgangerszone: elke maatregel die de auto ruimte afneemt, stuit op verzet. Dat verzet volgt een voorspelbare curve. Het piekt rond de invoering en zakt daarna weg, zodra mensen merken dat het zo prettiger is. Amsterdam, Pontevedra en Parijs gingen je voor. Hoe kom je als bestuurder of beleidsmaker over de heuvel? [Lees het artikel](https://thelabofthought.co/library/the-hill-of-hysteria _blank)",
      kans: 10
    },
    {
      session: "3",
      title: "Revisie van het fietsknooppuntennetwerk",
      spreker: "Jacob Tiellemans (Royal HaskoningDHV) en John van Echtelt",
      details: "In opdracht van de provincie wordt het fietsknooppuntennetwerk van Zuid-Holland herzien. Daarvoor is eerst het volledige netwerk met data geanalyseerd. Wat laat die analyse zien? Begin februari begint het gesprek met stakeholders over routekeuzes en over knooppunten die erbij komen of verdwijnen.",
      kans: 2
    },
    {
      session: "4",
      title: "Metropolitane fietsroutes",
      spreker: "Willy Sweers (MRDH)",
      details: "Sinds 2018 werken de MRDH en de gemeenten aan zes doorfietsroutes, samen 108 kilometer. Gemeenten, provincie en waterschap leggen ze nu aan, en de eerste routes gaan open. Een korte presentatie, daarna in gesprek.",
      kans: 2
    },
    {
      session: "5",
      title: "Bereikbaarheid op Peil - de uitbreidingen",
      spreker: "Johan Weggeman (Ministerie van IenW)",
      details: "Een voorproefje van de vernieuwde versie van het dashboard Bereikbaarheid op Peil, gemaakt op basis van suggesties uit de regio's. Met nieuwe inzichten in de bereikbaarheid met publiek vervoer, de bereikbaarheid van bedrijventerreinen en die van sport- en recreatievoorzieningen. En nog scherper zicht op hoe dichtbij voorzieningen zijn, per provincie, subregio en gemeente.",
      kans: 1
    },
    {
      session: "7",
      title: "Beweegvriendelijke leefomgeving",
      spreker: "Provincie Zuid-Holland",
      kans: 2
    },
    {
      session: "8",
      title: "Bereikbaarheid van een mandje van voorzieningen als brede-welvaartsindicator",
      spreker: "Ronald Haverman (Provincie Zuid-Holland)",
      kans: 1
    },
    {
      session: "9",
      title: "Beter benutten met smart mobility",
      kans: 9
    },
    {
      session: "10",
      title: "Goederenvervoer in Zuid-Holland",
      kans: 7
    },
    {
      session: "11",
      title: "Kansen met gedragsverandering",
      kans: 10
    },
    {
      session: "12",
      title: "Verbreden van OV naar publiek vervoer",
      kans: 3
    },
    {
      session: "13",
      title: "Deelfiets x 10",
      details: "[idealedeelfiets.nl](https://idealedeelfiets.nl _blank)",
      kans: 4
    },
    {
      session: "14",
      title: "Laden van personenauto's en vrachtwagens",
      kans: 8
    },
    {
      session: "15",
      title: "Efficiënt beheren en onderhouden van wegen, fietspaden en bruggen",
      kans: 7
    },
    {
      session: "16",
      title: "Dashboard deelmobiliteit, open source van en voor overheden",
      details: "[dashboarddeelmobiliteit.nl](https://dashboarddeelmobiliteit.nl _blank)",
      kans: 4
    },
    {
      session: "17",
      title: "Gezond ontwerpen",
      spreker: "Rob de Wit e.a.",
      kans: 1
    },
    {
      session: "18",
      title: "Mobiliteitsscore: een bredere focus dan parkeren",
      spreker: "Natuur & Milieu, met CROW",
      details: "Bij gebiedsontwikkeling begint het gesprek over bereikbaarheid nu vaak bij de parkeernorm. De mobiliteitsscore draait dat om: je start bij het type gebied en richt het in volgens STOMP, met eerst lopen, fietsen en ov.",
      kans: 1
    },
    {
      session: "19",
      title: "De slimme & veilige bezorgfiets",
      spreker: "Oumar Sylla (Deelfiets Nederland)",
      details: "[deelfietsnederland.nl](https://deelfietsnederland.nl _blank)",
      kans: 5
    },
    {
      session: "20",
      title: "Gebruik gemeenschapskracht & zet in op commons",
      details: "Onder voorbehoud. [Maatschappelijke initiatieven bouwen mee](https://www.zuid-holland.nl/actueel/nieuws/november-2026/maatschappelijke-initiatieven-bouwen-mee-circulair/ _blank)"
    },
    {
      session: "21",
      title: "Fietsen top of mind bij bestuurders",
      spreker: "Fietsersbond",
      details: "Onder voorbehoud.",
      kans: 2
    },
  ]
};
