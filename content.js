/* ===== OBSAH WEBU flipt.cz =====
   Tady upravuješ texty, odkazy a data. Logika je v main.js. */
// Odkazy: doplň a všechna tlačítka se nastaví sama. Dokud tu je placeholder, tlačítka vedou na ceník.
const LINKS = {
  discord: 'https://discord.gg/[POZVÁNKA]',
  flipper: '[PLATEBNÍ ODKAZ FLIPPER]',
  pro:     '[PLATEBNÍ ODKAZ PRO]'
};

const WORDS = ['chytře.', 'první.', 'rychle.', 'dráž.'];

const FEED = [
  { src: 'RESTOCK',         name: 'Pokémon TCG – [produkt]',     chip: '[Kč]',       color: '#A78BFA' },
  { src: 'INSTORE · PRAHA', name: 'LEGO – [set]',                chip: '[počet] ks', color: '#F0ABFC' },
  { src: 'BAZOŠ',           name: '[Model telefonu] pod cenou',  chip: '[Kč]',       color: '#7CC4FF' },
  { src: 'RAFFLE',          name: '[Model sneakers]',            chip: 'otevřeno',   color: '#F0ABFC' },
  { src: 'SAUTO',           name: '[Auto] pod průměrem',         chip: '[Kč]',       color: '#FFC37A' },
  { src: 'VINTED',          name: '[Značka] – pod tržní cenou',  chip: '[Kč]',       color: '#7CC4FF' }
];

const TICKER = [
  ['RESTOCK', 'Pokémon TCG [produkt] · [obchod]', '#A78BFA'],
  ['INSTORE', 'LEGO [set] · Praha · [počet] ks', '#F0ABFC'],
  ['BAZOŠ', '[Model telefonu] · [Kč]', '#7CC4FF'],
  ['RAFFLE', '[Model sneakers] · otevřeno', '#F0ABFC'],
  ['SAUTO', '[Auto] · pod průměrem', '#FFC37A'],
  ['PREORDER', 'Pokémon [set] · [obchod]', '#A78BFA']
];

const NICHES = [
  { name: 'Pokémon & TCG', rgb: '167,139,250', level: 'Všechny úrovně', desc: 'Sealed produkty, preordery a nové sety. Kdy držet a kdy prodat.',
    monitors: ['Restocky e-shopů', 'Preordery', 'Instore stock', 'Ceny na Cardmarketu'], guides: ['Sealed vs. singles', 'Jak ocenit produkt', 'Hold, nebo prodat?', 'Prodej na Cardmarketu'] },
  { name: 'Elektronika', rgb: '124,196,255', level: 'Pokročilý', desc: 'Konzole, GPU a telefony. Cenové propady a limitované edice.',
    monitors: ['Cenové propady', 'Limitky', 'Bazoš inzeráty', 'Instore stock'], guides: ['Kontrola stavu zařízení', 'Záruky a reklamace', 'Výkup s marží', 'Kde prodávat'] },
  { name: 'Sneakers', rgb: '240,171,252', level: 'Všechny úrovně', desc: 'Release, raffle a restocky z obchodů po celé EU.',
    monitors: ['Release kalendář', 'Raffle', 'Restocky EU'], guides: ['Jak na raffle', 'Legit check', 'Velikosti, které se prodávají', 'Prodej přes platformy'] },
  { name: 'Bazoš & Vinted', rgb: '201,182,255', level: 'Začátečník', desc: 'Podhodnocené inzeráty hned po vložení, podle tvých filtrů.',
    monitors: ['Filtr podle ceny', 'Klíčová slova', 'Nové inzeráty 24/7'], guides: ['Jak najít podhodnocený kus', 'Vyjednávání', 'Bezpečné předání', 'Fotky, které prodávají'] },
  { name: 'Auta', rgb: '255,195,122', level: 'Pokročilý', desc: 'Modely pod průměrnou cenou a celý proces od prohlídky po přepis.',
    monitors: ['Sauto a bazary', 'Cena pod průměrem', 'Filtr značka a rok'], guides: ['Prověření auta', 'Stanovení ceny', 'Inzerce', 'Přepis vozidla'] },
  { name: 'Collectibles', rgb: '240,171,252', level: 'Začátečník', desc: 'LEGO, figurky a limitované edice, které rostou na hodnotě.',
    monitors: ['Retired sety', 'Limitky', 'Instore stock'], guides: ['Co sbírat', 'Skladování', 'Kdy prodat'] }
];

// Kalendář: měsíc je 0–11 (11 = prosinec). Kategorie: POKÉMON, ELEKTRONIKA, SNEAKERS.
const CALENDAR = {
  year: 2026, month: 11, selected: 9,
  drops: {
    4:  [{ cat: 'POKÉMON', time: '10:00', name: '[Název setu] – preorder', shop: '[obchod]' }],
    9:  [{ cat: 'POKÉMON', time: '09:00', name: '[Produkt] – restock', shop: '[obchod]' }, { cat: 'ELEKTRONIKA', time: '15:00', name: '[Konzole] – limitka', shop: '[obchod]' }],
    12: [{ cat: 'SNEAKERS', time: '10:00', name: '[Model] – raffle', shop: '[obchod]' }],
    16: [{ cat: 'ELEKTRONIKA', time: '12:00', name: '[Produkt] – drop', shop: '[obchod]' }],
    18: [{ cat: 'POKÉMON', time: '09:00', name: '[Název setu] – release', shop: '[obchod]' }, { cat: 'SNEAKERS', time: '11:00', name: '[Model] – release', shop: '[obchod]' }],
    23: [{ cat: 'SNEAKERS', time: '10:00', name: '[Model] – restock', shop: '[obchod]' }],
    29: [{ cat: 'POKÉMON', time: '10:00', name: '[Produkt] – restock', shop: '[obchod]' }]
  }
};
/* ===== KONEC OBSAHU ===== */
