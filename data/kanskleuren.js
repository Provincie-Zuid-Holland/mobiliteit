// De tien kansen uit kansen/ met kleur (PZH-palet) en icoon, voor festival en kanspagina's.
// Kleuren en iconen vastgesteld 03-12-2026, rood en geel omgewisseld 09-12 (veilig = geel). Tegels tonen geen nummer meer. t = tekstkleur op de lichte tegels (anders wit).
// KANS_VB = eigen viewBox per icoon (alleen de brug is breder).
const KANS_ICONEN={
huis:'<path d="M8 22 24 9l16 13"/><path d="M12 19v20h24V19"/><path d="M20 39V28h8v11"/><circle cx="38" cy="10" r="0"/>',
fiets:'<circle cx="12" cy="32" r="7"/><circle cx="36" cy="32" r="7"/><path d="M12 32l7-13h12l5 13M19 19l7 13h6M17 15h6M31 19l-2-5h5"/>',
bus:'<rect x="10" y="7" width="28" height="30" rx="5"/><path d="M10 22h28M14 13h20"/><circle cx="17" cy="30" r="1.6"/><circle cx="31" cy="30" r="1.6"/><path d="M15 37v4M33 37v4"/>',
hub:'<path d="M24 42s-12-12-12-21a12 12 0 0 1 24 0c0 9-12 21-12 21z"/><circle cx="24" cy="21" r="4"/><path d="M24 9v-4M36 21h4M8 21h4"/>',
schild:'<path d="M24 6 39 11v11c0 10-7 17-15 20C16 39 9 32 9 22V11z"/><path d="m17 24 5 5 9-10"/>',
mensen:'<circle cx="14" cy="14" r="4"/><circle cx="34" cy="14" r="4"/><circle cx="24" cy="20" r="4"/><path d="M6 36c0-7 4-12 8-12M42 36c0-7-4-12-8-12M15 42c0-8 4-13 9-13s9 5 9 13"/>',
brug:'<path d="M-7 28h62"/><path d="M2 28Q24 6 46 28"/><path d="M7.5 23.2V28M13 19.8V28M24 17v11M35 19.8V28M40.5 23.2V28"/><path d="M2 28v8M46 28v8"/><path d="M-3 40c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0 6-2 9 0 6 2 9 0"/>',
blad:'<path d="M10 38C10 20 22 10 40 8c0 18-10 30-28 30z"/><path d="M10 38 28 20"/>',
slim:'<rect x="13" y="5" width="22" height="38" rx="4"/><path d="M21 38h6"/><circle cx="19" cy="14" r="2"/><circle cx="29" cy="28" r="2"/><path d="M19 16c0 6 10 4 10 10"/>',
hoofd:'<path d="M30 42v-7h4a3 3 0 0 0 3-3v-5l3-1-3-6C37 12 31 6 23 6 15 6 9 12 9 20c0 5 2 9 6 12v10"/><path d="M17 20h12m-4-4 4 4-4 4"/>'
};
const KANSEN=[
  {n:1,k:'Voorzieningen dichtbij',l:'Zorg voor voorzieningen dichtbij',c:'#b24a00',i:'huis',u:'kansen/nabijheid.html'},
  {n:2,k:'Lopen & fietsen',l:'Prioriteit voor lopen & fietsen',c:'#629623',i:'fiets',u:'kansen/actief.html'},
  {n:3,k:'Openbaar vervoer',l:'Ruim baan voor openbaar vervoer & publieke mobiliteit',c:'#281f6b',i:'bus',u:'kansen/ov.html'},
  {n:4,k:'Deelvervoer & hubs',l:'Deelvervoer & hubs',c:'#7badde',t:'#281f6b',i:'hub',u:'kansen/deelvervoer.html'},
  {n:5,k:'Veilig onderweg',l:'Minder verkeersdoden en -gewonden',c:'#efcc36',t:'#281f6b',i:'schild',u:'kansen/veilig.html'},
  {n:6,k:'Voor iedereen',l:'Mobiliteit voor iedereen',c:'#aa0067',i:'mensen',u:'kansen/voor-iedereen.html'},
  {n:7,k:'Goede infrastructuur',l:'Goed functionerende & circulaire infrastructuur',c:'#847062',i:'brug',u:'kansen/infra.html'},
  {n:8,k:'Duurzaam & schoon',l:'Duurzaam & schoon vervoer (mensen & goederen)',c:'#00804d',i:'blad',u:'kansen/duurzaam.html'},
  {n:9,k:'Slimme mobiliteit',l:'Slimme mobiliteit',c:'#503d90',i:'slim',u:'kansen/smart.html'},
  {n:10,k:'Gedrag',l:'Veranderingen draaien om gedrag',c:'#d11f3d',i:'hoofd',u:'kansen/gedrag.html'}
];
const KANS_VB={brug:'-8 4 64 40'};
function kansIcoon(i){return `<svg viewBox="${KANS_VB[i]||'0 0 48 48'}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${KANS_VB[i]?' class="breed"':''}>${KANS_ICONEN[i]}</svg>`;}
