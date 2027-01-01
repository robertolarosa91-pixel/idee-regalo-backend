// Gli argomenti del catalogo.
//   love    completa la frase "Per chi ama..."
//   why     la frase intera, per gli argomenti legati alla persona o all'occasione
//   words   riconosce gli interessi scritti a mano: * vale "qualunque finale", _ uno spazio
//   search  parola aggiunta quando si cercano cofanetti, se il nome dell'argomento non basta
//   closed  si propone solo a chi ha davvero questa passione, o quando l'occasione lo richiede
//           (una singola idea con la nota per-tutti fa eccezione)

export const THEMES = {
  // Gusto
  cucina: { love: "la cucina", words: "cucin* cuoc* ricett* chef fornelli gourmet cibo mangiare gastronom*" },
  dolci: { love: "i dolci", words: "dolci dolce pasticc* tort* cioccolat* biscott* gelat* cake" },
  vino: { love: "il vino", words: "vino vini sommelier enolog* enotec* cantine prosecco champagne bollicine", closed: true },
  birra: { love: "la birra", words: "birr* luppol* pub", closed: true },
  cocktail: { love: "i cocktail", words: "cocktail* gin whisky whiskey rum spritz mixolog* barman distillat* aperitiv* amari liquor*", closed: true },
  caffe: { love: "il caffè", search: "caffè", words: "caffe espresso moka cappuccino barista" },
  te: { love: "tè e tisane", search: "tè", words: "tisan* infusi matcha" },
  griglia: { love: "la griglia", search: "barbecue", words: "grigli* barbecue bbq brace", closed: true },
  vegetale: { love: "la cucina vegetale", words: "vegan* vegetarian* vegetal*", closed: true },

  // Casa e natura
  casa: { love: "la casa", words: "casa arredament* arredare decoraz* interior* design" },
  pratico: { love: "le cose utili", why: "Serve davvero, tutti i giorni", search: "", words: "util* pratic* organizz*" },
  giardino: { love: "il giardinaggio", search: "giardinaggio", words: "giardin* fiori fiore rose piante pianta bonsai balcon* orchide* botanic* succulent*", closed: true },
  orto: { love: "l'orto", words: "orto orti ortaggi verdur* coltivar* coltivaz* agricoltur*", closed: true },
  faidate: { love: "il fai da te", search: "fai da te", words: "fai_da_te bricolage falegnam* attrezz* riparar* restaur* legno officina", closed: true },
  animali: { love: "gli animali", words: "animal* acquari* coniglio conigli criceto criceti pappagall* tartarug* veterinari* zoo" },
  cani: { love: "i cani", words: "cane cani cagnolin* cucciol* labrador", closed: true },
  gatti: { love: "i gatti", words: "gatt* micio mici felin*", closed: true },
  ecologia: { love: "l'ambiente", words: "ecolog* sostenib* ambient* riciclo riuso zero_waste green plastic_free clima" },
  natura: { love: "la natura", words: "natur* bosc* birdwatching uccelli funghi passeggiat* aria_aperta campagna outdoor", closed: true },
  montagna: { love: "la montagna", words: "montagn* trekking escursion* camminat* camminare arrampicat* alpinis* rifugi* ferrat* dolomiti hiking", closed: true },
  campeggio: { love: "il campeggio", words: "campegg* camper tenda avventur* sopravvivenz* scout bushcraft", closed: true },
  mare: { love: "il mare", words: "mare spiaggi* surf windsurf kitesurf snorkeling sub subacque* immersion* vela barc* sup kayak canoa nautica" },

  // Sport e motori
  nuoto: { love: "il nuoto", words: "nuot* piscina acquagym pallanuoto tuffi", closed: true },
  neve: { love: "la neve", words: "sci sciare snowboard neve ciaspol* settimana_bianca", closed: true },
  pesca: { love: "la pesca", words: "pesca pescare pescator*", closed: true },
  calcio: { love: "il calcio", words: "calcio calcetto fantacalcio juventus juve milan inter stadio tifos*", closed: true },
  tennis: { love: "il tennis e il padel", words: "tennis padel ping_pong badminton squash racchett*", closed: true },
  bici: { love: "la bici", search: "bicicletta", words: "bici biciclett* ciclism* ciclist* mountain_bike mtb pedal* gravel cicloturism*", closed: true },
  corsa: { love: "la corsa", words: "corsa correre running runner maraton* mezza_maratona jogging trail", closed: true },
  fitness: { love: "allenarsi", words: "palestr* fitness pesi crossfit allenament* workout bodybuilding calisthenics ginnastica" },
  yoga: { love: "lo yoga", words: "yoga pilates meditaz* mindful* respiraz*" },
  danza: { love: "la danza", words: "danz* ballo ballare ballerin* salsa tango", closed: true },
  cavalli: { love: "i cavalli", words: "cavall* equitaz* ippic*", closed: true },
  basket: { love: "il basket", words: "basket pallacanestro nba", closed: true },
  pallavolo: { love: "la pallavolo", words: "pallavolo volley beach_volley", closed: true },
  lotta: { love: "gli sport da combattimento", search: "boxe", words: "arti_marziali boxe pugilato karate judo mma kickboxing taekwondo lotta autodifesa aikido", closed: true },
  golf: { love: "il golf", words: "golf minigolf", closed: true },
  sport: { love: "lo sport", words: "sport* atletic* rugby bocce skate* pattin* scherma" },
  auto: { love: "le auto", words: "auto automobil* macchine motori formula_1 formula_uno f1 ferrari rally kart tuning", closed: true },
  moto: { love: "le moto", words: "moto motocicl* vespa scooter ducati harley motogp enduro motocross", closed: true },

  // Cultura e arte
  lettura: { love: "la lettura", words: "leggere lettur* lettric* libr* romanz* gialli thriller noir narrativ* kindle" },
  cultura: { love: "la cultura", words: "storia storic* muse* mostr* filosof* archeolog* cultur* letteratur* psicolog* politic* attualita documentari*" },
  scrittura: { love: "la scrittura", words: "scriv* scrittur* scrittor* poesi* diari* calligraf* journaling" },
  arte: { love: "l'arte", words: "arte artist* disegn* pittur* dipin* pittor* acquerell* illustraz* graffiti" },
  creativita: { love: "i lavori creativi", search: "laboratorio creativo", words: "creativ* cucit* cucire uncinett* maglia ricam* ceramic* scrapbook* decoupage handmade bigiotter* origami macrame lavoretti hobbistic*" },
  musica: { love: "la musica", words: "music* concert* cantant* rock jazz rap trap pop metal blues vinil* hip_hop techno cantautor* reggae" },
  strumenti: { love: "suonare", search: "musica", words: "chitarr* pianofort* piano tastier* batteri* violin* basso ukulele sassofono flauto tromba suona* cantare canto dj strument* coro", closed: true },
  teatro: { love: "il teatro", words: "teatr* musical opera lirica balletto recitaz* recitare" },
  cinema: { love: "il cinema e le serie TV", words: "cinem* film serie_tv serie netflix attori registi hollywood televisione tv" },
  saghe: { love: "le grandi saghe", search: "", words: "harry_potter star_wars signore_degli_anelli fantasy tolkien trono_di_spade marvel hobbit stranger_things nerd", closed: true },
  fumetti: { love: "manga e fumetti", search: "fumetto", words: "manga anime fumett* comics cosplay one_piece naruto dragon_ball", closed: true },
  fotografia: { love: "la fotografia", words: "foto* reflex polaroid instagram", closed: true },
  viaggi: { love: "i viaggi", words: "viagg* vacanz* estero aereo backpack* giappone europa inglese spagnolo lingue" },
  astronomia: { love: "le stelle", search: "osservatorio", words: "astronom* stelle spazio pianet* universo luna nasa telescopi*" },
  astrologia: { love: "l'astrologia", words: "astrolog* oroscop* tarocc* zodiac* cristalli spiritual* esoter*", closed: true },
  collezioni: { love: "il collezionismo", search: "", words: "collezion* vintage antiquariat* monete numismatic* francoboll* filatel* modernariat* mercatini" },
  scienza: { love: "la scienza", words: "scienz* scientific* esperiment* chimic* fisica matematic* biolog*" },

  // Svago e cura di sé
  tecnologia: { love: "la tecnologia", words: "tecnolog* gadget informatic* computer pc programmaz* programmare coding domotic* elettronic* robot* droni drone smartphone hi_tech hitech intelligenza_artificiale stampa_3d" },
  videogiochi: { love: "i videogiochi", words: "videogioc* videogam* gaming gamer playstation ps4 ps5 xbox nintendo switch fortnite minecraft zelda pokemon steam esport*", closed: true },
  giochi: { love: "i giochi", search: "escape room", words: "giochi_da_tavolo gioco_da_tavolo giochi_di_societa boardgame carte burraco poker scacchi puzzle enigm* sudoku cruciverba parole_crociate escape_room dungeons giochi_di_ruolo rompicap* dama monopoly" },
  costruzioni: { love: "costruire", search: "", words: "lego modellin* modellism* trenin* gundam costruzion* mattoncin*" },
  umorismo: { love: "ridere", why: "Per farsi una risata", search: "divertente", words: "umorism* ironi* scherz* ridere risate comic* barzellett* cabaret divertent* meme" },
  sorprese: { love: "le sorprese", why: "Per sorprendere davvero", search: "", words: "sorpres* original* insolit* particolar*" },
  relax: { love: "il relax", search: "benessere", words: "relax rilass* benessere massagg* spa terme riposo dormire wellness" },
  bellezza: { love: "la cura di sé", words: "bellezza trucc* makeup make_up skincare beauty cosmetic* creme capelli profum* unghie estetic*" },
  moda: { love: "la moda", words: "moda vestit* abbigliament* shopping scarpe sneaker* borse stile fashion outfit accessori" },
  gioielli: { love: "i gioielli", words: "gioiell* orecchin* collan* braccial* anelli anello orolog*" },

  // Bambini
  dinosauri: { love: "i dinosauri", words: "dinosaur*" },
  fiabe: { love: "le fiabe", search: "bambini", words: "principess* unicorn* fata fate fiab* castell* frozen disney" },
  supereroi: { love: "i supereroi", search: "bambini", words: "supereroi supereroe spiderman spider batman superman marvel avengers" },
  mezzi: { love: "macchinine e treni", search: "bambini", words: "macchinin* trenin* treni trattor* camion ruspe pompieri" },
  bambole: { love: "le bambole", search: "bambini", words: "bambol* barbie" },

  // Legati alla persona, all'età o all'occasione
  generale: { why: "", search: "" },
  coppia: { why: "Per voi due", closed: true },
  famiglia: { why: "Un pensiero di famiglia", closed: true },
  comodita: { why: "Comodo ogni giorno", search: "", closed: true },
  ufficio: { why: "Adatto al lavoro", search: "", words: "ufficio scrivania smart_working lavoro studio studiare" },
  ragazzi: { why: "Adatto a questa età", search: "", closed: true },
  primi_anni: { why: "Adatto a questa età", search: "bambini", closed: true },
  bimbi: { why: "Adatto a questa età", search: "bambini", closed: true },
  laurea: { why: "Per festeggiare il traguardo", search: "", closed: true },
  battesimo: { why: "Un ricordo da conservare", search: "bambini", closed: true },
  nozze: { why: "Per gli sposi", search: "coppia", closed: true }
};

// Il primo argomento conta più degli altri.
export const PERSONALITY_THEMES = {
  "Creativo/a": ["creativita", "arte"],
  "Sportivo/a": ["sport", "fitness", "bici", "corsa"],
  "Tecnologico/a": ["tecnologia"],
  "Amante della natura": ["natura", "giardino", "montagna", "ecologia"],
  "Gourmet": ["cucina", "vino", "dolci"],
  "Viaggiatore/trice": ["viaggi"],
  "Casalingo/a": ["casa", "cucina"],
  "Lettore/trice": ["lettura", "scrittura"],
  "Gamer": ["videogiochi", "giochi"],
  "Musicista": ["musica", "strumenti"],
  "Amante animali": ["animali"],
  "Rilassato/a": ["relax", "yoga", "te"],
  "Elegante": ["moda", "gioielli", "bellezza"],
  "Ironico/a": ["umorismo", "giochi"],
  "Intellettuale": ["cultura", "lettura", "scrittura", "scienza"],
  "Pratico/a": ["pratico", "faidate"],
  "Appassionato/a motori": ["auto"],
  "Fitness": ["fitness", "yoga", "corsa"],
  "Fotografia": ["fotografia"],
  "Moda": ["moda", "gioielli", "bellezza"],
  "Caffè e relax": ["caffe", "te", "relax"],
  "Cinema e serie TV": ["cinema", "saghe"]
};

export const STYLE_THEMES = {
  Divertente: { tag: "divertente", theme: "umorismo" },
  Romantico: { tag: "romantico", theme: "coppia" },
  Utile: { tag: "utile", theme: "pratico" },
  Sorprendente: { tag: "originale", theme: "sorprese" }
};

export const RELATIONSHIPS = {
  Partner: { themes: ["coppia"] },
  Genitore: { themes: ["famiglia"], tag: "genitori" },
  "Fratello/Sorella": { themes: ["famiglia"] },
  Nipote: { themes: ["famiglia"] },
  "Figlio/a": { themes: ["famiglia"] },
  "Nonno/a": { themes: ["famiglia"], tag: "nonni" },
  Collega: { themes: ["ufficio"], tag: "collega" }
};

// perfect: motivo mostrato sulle idee segnate per quell'occasione.
// classics: argomenti da cui partire quando della persona non si sa ancora niente.
export const OCCASIONS = {
  Compleanno: { tag: "compleanno" },
  Natale: { tag: "natale", perfect: "Bella da trovare sotto l'albero" },
  "San Valentino": {
    tag: "valentino",
    perfect: "Perfetta per San Valentino",
    classics: ["gioielli", "relax", "dolci", "bellezza", "moda", "sorprese"],
    romantic: true
  },
  Anniversario: { tag: "anniversario", perfect: "Perfetta per un anniversario", romantic: true },
  Laurea: { tag: "laurea", themes: ["laurea"] },
  Battesimo: { tag: "battesimo", themes: ["battesimo"] },
  "Festa della Mamma": {
    tag: "mamma",
    gender: "f",
    perfect: "Perfetta per la Festa della Mamma",
    classics: ["relax", "casa", "giardino", "bellezza", "te", "gioielli", "cucina"]
  },
  "Festa del Papà": {
    tag: "papa",
    gender: "m",
    perfect: "Perfetta per la Festa del Papà",
    classics: ["griglia", "vino", "birra", "faidate", "pratico", "auto", "cucina"]
  },
  // Il regalo è per una coppia: solo idee da usare in due.
  Matrimonio: { tag: "nozze", themes: ["nozze"], also: ["casa", "cucina", "vino", "cocktail", "caffe", "giardino", "viaggi", "relax"], why: "Per la casa degli sposi", forTwo: true }
};

// Occasioni scritte a mano dopo aver scelto "Altro".
export const CUSTOM_OCCASIONS = [
  { words: "laure* diplom* maturita dottorato", tag: "laurea", themes: ["laurea"] },
  { words: "matrimoni* nozze sposi", ...OCCASIONS.Matrimonio },
  { words: "battesim* nascita neonat*", tag: "battesimo", themes: ["battesimo"] },
  { words: "comunione cresima", tag: "comunione" },
  { words: "casa_nuova nuova_casa trasloc* inaugurazion*", also: ["casa", "pratico"], why: "Per la casa nuova" },
  { words: "pension*", also: ["relax", "viaggi"], why: "Per il tempo libero che arriva" },
  { words: "nubilato celibato", also: ["umorismo", "sorprese"], why: "Per fare festa" }
];
