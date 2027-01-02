//#region ../idee-regalo/src/config.js
var e = "https://idee-regalo-backend.onrender.com", t = "ideeregalo26-21", n = /^(corso|lezion[ei]|bigliett[oi]|voucher|weekend|cena|degustazione|ingresso|giornata|tour|visita|volo|escursione|laboratorio|masterclass)\b/i, r = (e) => e.experience ?? (/esperienz/i.test(e.category || "") || n.test(e.name || ""));
function i(e) {
	let t = String(e.price || "").trim().replace(/\s*-\s*/g, "–");
	return t ? `Budget ${t}` : "";
}
var a = (e) => encodeURIComponent(e).replace(/%20/g, "+");
function o(e) {
	let [t, n] = String(e.price || "").replaceAll(".", "").match(/\d+/g) || [];
	return n ? `&rh=p_36%3A${t}00-${n}00` : "";
}
function s(e) {
	let n = /esperienz/i.test(e.category || "") ? "" : e.category || "";
	return `https://www.amazon.it/s?k=${a(r(e) ? `cofanetto regalo esperienza ${n}`.trim() : e.searchQuery || e.name)}${o(e)}&tag=${t}`;
}
var c = (e) => `https://www.google.com/search?q=${a(e.searchQuery || e.name)}`, l = "\n@ casa 18+\nDiffusore di profumo per ambienti | Una fragranza delicata che accoglie chi entra. | 15-60 | diffusore profumo ambiente bastoncini | collega mamma\nPlaid in lana morbida | Per le sere sul divano, bello anche solo appoggiato. | 25-120 | plaid lana morbido divano | natale nonni mamma\nLampada da tavolo di design | Cambia l'atmosfera di una stanza con una luce calda. | 30-180 | lampada da tavolo design | nozze\nCandela profumata grande | Cera vegetale e un barattolo da riutilizzare. | 12-45 | candela profumata grande cera soia | collega mamma\nLenzuola in cotone percalle | Fresche d'estate e piacevoli come in hotel. | 45-180 | lenzuola percalle cotone matrimoniali | utile nozze\nVaso in vetro soffiato | Un pezzo artigianale, diverso da ogni altro. | 30-150 | vaso vetro soffiato artigianale | nozze\nRobot aspirapolvere | Pulisce i pavimenti mentre in casa si fa altro. | 150-900 | robot aspirapolvere lavapavimenti | utile nozze +tecnologia +generale\nCuscini decorativi per il divano | Tessuti e colori nuovi senza cambiare arredamento. | 18-60 | cuscini decorativi divano set |\nQuadro su tela da una foto | Un ricordo che diventa arredamento. | 18-90 | foto su tela personalizzata | +fotografia\nSpecchio da parete particolare | Dà luce alla stanza e si fa notare. | 40-200 | specchio da parete design |\nServizio di piatti in gres | Colori della terra, per tutti i giorni e per gli ospiti. | 50-250 | servizio piatti gres 6 persone | nozze +cucina\nAccappatoio in cotone spesso | La sensazione di una spa, ogni mattina. | 35-110 | accappatoio cotone spugna pesante | +relax\nUmidificatore con luce soffusa | Rende l'aria più piacevole e la camera più accogliente. | 25-90 | umidificatore ambiente luce | utile +relax\nOrologio da parete di design | Utile, ma prima di tutto bello. | 25-120 | orologio da parete design |\nPoltrona da lettura | Comoda, con braccioli larghi: diventa subito il posto preferito. | 150-700 | poltrona lettura | +lettura\nPurificatore d'aria silenzioso | Riduce polvere e pollini in camera e in soggiorno. | 80-400 | purificatore aria hepa | utile\nAsciugamani in cotone egiziano | Morbidi, grandi e fatti per durare. | 30-110 | asciugamani cotone egiziano set | utile nozze\nStampa d'arte con cornice | Un'opera da appendere subito, senza cercare la cornice. | 25-120 | stampa artistica incorniciata | +arte +cultura\nTovaglia in lino ricamata | Per le tavolate della domenica e delle feste. | 30-140 | tovaglia lino ricamata | nozze nonni natale\nContenitori in vetro per la dispensa | Pasta, legumi e biscotti in ordine e bene in vista. | 18-50 | barattoli vetro dispensa set | utile +cucina\nAspirapolvere senza fili | Leggera, sempre carica e pronta in un attimo. | 100-600 | aspirapolvere senza fili | utile nozze\nDivano o poltrona nuova | Il pezzo che cambia il soggiorno. | 400-2000 | divano 3 posti | 25+ +generale\nConsulenza con un arredatore | Idee e disegni per rinnovare una stanza di casa. | 100-500 | consulenza arredatore interni online | esperienza originale\nVisita a una fiera del design | Novità, colori e idee da rubare per casa propria. | 15-45 | biglietti fiera arredamento design | esperienza\n\n@ pratico 14+\nColtellino multiuso | Forbici, cacciavite e lama in tasca, per ogni piccolo imprevisto. | 20-90 | coltellino multiuso victorinox | 18+ utile +campeggio +faidate papa\nTorcia ricaricabile potente | Sempre pronta in auto, in cantina o in campeggio. | 15-60 | torcia led ricaricabile potente | utile +campeggio papa\nBorraccia termica in acciaio | Acqua fresca o tè caldo per tutta la giornata. | 14-45 | borraccia termica acciaio | 8+ utile +sport +fitness +montagna +bici\nBatteria esterna per il telefono | Salva la giornata quando la presa è lontana. | 18-60 | power bank ricarica rapida | utile +tecnologia +viaggi\nLocalizzatore per chiavi e borse | Il telefono dice dove sono finite. | 12-40 | localizzatore chiavi bluetooth | utile +tecnologia +viaggi\nCustodia per cavi e caricabatterie | Basta grovigli nella borsa e nei cassetti. | 10-30 | organizzatore cavi custodia | utile +viaggi +tecnologia\nOmbrello antivento | Resiste alle raffiche e si apre con un tasto. | 16-60 | ombrello antivento automatico | utile collega\nZaino da città impermeabile | Spazio per il computer e tasche dove servono. | 35-130 | zaino impermeabile porta pc | utile +ufficio +viaggi\nCassetta degli attrezzi completa | Tutto quello che serve per le riparazioni di casa. | 30-150 | cassetta attrezzi completa casa | 18+ utile papa +faidate\nAvviatore d'emergenza per auto | Fa ripartire il motore con la batteria a terra, senza chiamare nessuno. | 45-130 | avviatore batteria auto portatile | 18+ utile papa +auto\nCompressore portatile | Gonfia gomme e palloni e si spegne da solo. | 30-90 | compressore portatile gomme batteria | 18+ utile +auto +bici +moto\nBilancia pesa valigia | Niente sorprese al check-in. | 10-20 | bilancia pesa valigia digitale | utile +viaggi\nMini aspirapolvere da auto e divano | Via le briciole in pochi secondi. | 25-90 | aspirapolvere portatile auto | 18+ utile +casa +auto\nStiratrice verticale a vapore | Toglie le pieghe senza tirare fuori l'asse. | 30-100 | stiratrice verticale vapore portatile | 18-75 utile +casa +moda\nPortafoglio sottile con protezione | Carte in ordine e al sicuro, in pochissimo spazio. | 16-60 | portafoglio sottile rfid | utile\nKit di pronto soccorso | Compatto e ordinato, per casa, auto e viaggi. | 15-35 | kit pronto soccorso completo | utile +viaggi +montagna +campeggio\nLuce da lettura con clip | Si aggancia al libro e non disturba chi dorme. | 12-28 | lampada lettura ricaricabile clip | 8+ utile +lettura\nEtichettatrice | Barattoli, quaderni e scatole con il loro nome. | 25-70 | etichettatrice portatile | utile +casa +ufficio\nSet di contenitori per il pranzo | Il pasto pronto, diviso bene e senza perdite. | 14-40 | contenitori pranzo scomparti ermetici | utile +ufficio +cucina\nGeneratore portatile a batteria | Corrente in campeggio, in giardino o quando salta la luce. | 180-900 | power station portatile | 25+ utile +campeggio +faidate\nCorso di primo soccorso | Poche ore per imparare gesti che possono fare la differenza. | 30-90 | corso primo soccorso | esperienza 16+ utile\nCorso per piccole riparazioni in casa | Rubinetti, prese e tapparelle: le basi per cavarsela. | 30-120 | corso fai da te base | esperienza 18+ utile +faidate +casa\nCorso di guida sicura | Frenate e sbandate controllate, con un istruttore accanto. | 90-300 | corso guida sicura | esperienza 18+ utile +auto\nTagliando o lavaggio completo dell'auto | Un pensiero in meno e l'auto come nuova. | 25-250 | lavaggio auto completo interni | esperienza 18+ utile +auto\n\n@ giardino 18+\nCesoie da potatura professionali | Taglio netto e poca fatica, anche con i rami più duri. | 25-75 | cesoie potatura professionali felco | utile\nAttrezzi da giardino in legno e acciaio | Paletta, forchetta e trapiantatore fatti per durare. | 18-60 | set attrezzi giardinaggio acciaio legno | utile +orto\nSgabello inginocchiatoio da giardino | Si usa da seduti o in ginocchio, con le tasche per gli attrezzi. | 30-60 | sgabello inginocchiatoio giardinaggio | utile nonni +orto\nRosa da giardino in vaso | Una varietà profumata che torna a fiorire ogni anno. | 18-45 | pianta rosa inglese profumata vaso | mamma romantico\nBonsai con guida alla cura | Un piccolo albero che insegna la pazienza. | 25-90 | bonsai pianta vera guida cura | originale +casa per-tutti\nAnnaffiatoio in metallo | Bello da lasciare in vista tra una bagnata e l'altra. | 15-45 | annaffiatoio metallo design |\nIrrigazione automatica per vasi | Le piante stanno bene anche durante le vacanze. | 25-80 | irrigazione automatica vasi balcone | utile +tecnologia\nSerra da balcone | Protegge le piante dal freddo e anticipa la primavera. | 30-120 | serra da balcone | utile +orto\nLibro sul giardino in ogni stagione | Cosa piantare, potare e raccogliere, mese per mese. | 16-40 | libro giardinaggio stagioni | +lettura\nTerrario in vetro da comporre | Un piccolo bosco in bottiglia, da creare in un pomeriggio. | 20-70 | terrario vetro kit piante | originale +casa +creativita per-tutti\nBulbi da fiore misti | Tulipani, narcisi e crochi da vedere spuntare in primavera. | 10-30 | bulbi tulipani narcisi misti |\nOrchidea in vaso decorativo | Elegante, dura mesi e chiede poca acqua. | 18-50 | orchidea vera vaso ceramica | mamma collega nonni per-tutti +casa\nGuanti e grembiule da giardino | Spine e terra restano fuori. | 14-40 | guanti giardinaggio pelle grembiule | utile +orto\nTagliaerba robot | Tiene il prato in ordine da solo. | 400-1500 | robot tagliaerba | 25+ utile +tecnologia\nArredo per il terrazzo | Un tavolino, due sedie e il caffè all'aperto. | 70-400 | set balcone tavolo sedie | nozze +casa per-tutti\nVisita a un grande giardino storico | Aiuole, serre e alberi secolari da vedere con calma. | 10-40 | giardini storici da visitare biglietti | esperienza nonni mamma +natura per-tutti\nCorso di giardinaggio | Potature, terriccio e malattie delle piante spiegate dal vivo. | 30-120 | corso di giardinaggio | esperienza\n\n@ orto 18+\nOrto in cassetta da balcone | Insalate e aromatiche a portata di mano, anche in città. | 25-90 | orto da balcone cassetta legno | +giardino\nSemi di varietà antiche | Pomodori, zucche e fagioli che non si trovano al supermercato. | 10-30 | semi antichi orto biologici | originale +giardino\nCompostiera da giardino | Trasforma gli scarti della cucina in terriccio. | 35-120 | compostiera giardino | utile +ecologia +giardino\nOrto da cucina con luce | Basilico e lattuga crescono in casa tutto l'anno. | 50-200 | orto idroponico da interno luce led | originale +tecnologia +cucina per-tutti\nCesto in vimini per il raccolto | Per portare in cucina quello che è appena stato colto. | 18-45 | cesto vimini raccolta ortaggi |\nCalendario delle semine | Cosa fare nell'orto, un mese dopo l'altro. | 10-22 | calendario semine orto | utile +giardino\nKit per coltivare funghi in casa | Si bagna, si aspetta qualche giorno e si raccoglie. | 14-30 | kit coltivazione funghi | 8+ originale divertente +cucina +natura per-tutti\nMisuratore di umidità e pH del terreno | Dice quando bagnare e cosa manca alle piante. | 12-30 | misuratore ph umidità terreno | utile +giardino\nMotozappa elettrica leggera | Prepara la terra senza spezzarsi la schiena. | 90-300 | motozappa elettrica | utile\nEssiccatore per erbe e verdure | Il raccolto dell'estate si usa anche in inverno. | 35-130 | essiccatore alimenti | utile +cucina\nGiornata in una fattoria biologica | Si raccoglie, si assaggia e si impara da chi coltiva. | 15-60 | giornata fattoria biologica esperienza | esperienza 6+ +natura per-tutti\n\n@ faidate 18+\nTrapano avvitatore a batteria | Leggero e potente: quello che si usa ogni settimana. | 50-200 | trapano avvitatore batteria | utile papa\nSet di punte e inserti | Per non cercare più la misura giusta. | 18-60 | set punte inserti avvitatore | utile papa\nUtensile rotante di precisione | Taglia, leviga e incide: ottimo per i lavori piccoli. | 40-150 | utensile rotante multifunzione dremel | utile +costruzioni per-tutti\nBracciale magnetico porta viti | Viti e chiodi sempre al polso, senza perderli. | 10-25 | bracciale magnetico porta viti | utile papa divertente\nMisuratore laser di distanze | Misura una stanza intera con un clic. | 20-90 | misuratore laser distanza | utile +tecnologia papa\nBanco da lavoro pieghevole | Un piano robusto che sparisce dietro la porta. | 40-150 | banco da lavoro pieghevole | utile\nManuale delle riparazioni di casa | Soluzioni illustrate per i guasti più comuni. | 14-35 | manuale riparazioni casa fai da te | utile +lettura papa\nKit per intagliare il legno | Sgorbie, coltelli e legno tenero per iniziare. | 20-60 | kit intaglio legno principianti | originale +creativita per-tutti\nPirografo con accessori | Per disegnare sul legno con il calore. | 20-50 | pirografo kit legno | +arte +creativita per-tutti\nLevigatrice per restaurare mobili | Riporta a nuovo un tavolo o una vecchia sedia. | 35-140 | levigatrice orbitale | utile\nSeghetto o sega circolare | Tagli dritti e puliti per i progetti più grandi. | 45-200 | sega circolare | utile\nCorso di falegnameria | Si costruisce un oggetto e lo si porta a casa. | 60-250 | corso falegnameria | esperienza originale\n\n@ animali 8+\nMangiatoia per uccelli | Pettirossi e cince arrivano a farsi guardare da vicino. | 12-45 | mangiatoia uccelli giardino | nonni +natura +giardino\nRitratto illustrato del proprio animale | Da una foto nasce un disegno da incorniciare. | 20-90 | ritratto personalizzato animale domestico | originale +cani +gatti +arte\nAdozione a distanza di un animale selvatico | Arrivano certificato e peluche, e si aiuta chi li protegge. | 30-60 | adozione simbolica wwf peluche | 4+ originale +ecologia +natura\nTelecamera per guardare gli animali da lontano | Si vede cosa combinano a casa quando si è fuori. | 25-120 | telecamera per animali domestici | 16+ utile +cani +gatti +tecnologia\nFontanella d'acqua per animali | Acqua sempre in movimento, che invoglia a bere. | 18-50 | fontanella acqua gatti cani | 16+ utile +gatti +cani\nLibro fotografico sugli animali | Immagini spettacolari da sfogliare più volte. | 18-50 | libro fotografico animali selvaggi | +fotografia +natura +lettura\nCasetta per ricci e insetti utili | Un rifugio per gli ospiti del giardino. | 15-50 | casetta insetti ricci giardino | originale +giardino +natura\nCalzini con il muso del proprio animale | Si manda una foto e il risultato fa sorridere tutti. | 14-28 | calzini personalizzati foto cane gatto | divertente +cani +gatti +umorismo\nAcquario completo per iniziare | Con filtro e luce, pronto per i primi pesci. | 50-250 | acquario completo filtro led |\nMangiatore automatico | La pappa arriva puntuale anche quando si fa tardi. | 40-130 | distributore automatico cibo gatti cani | 18+ utile +cani +gatti +tecnologia\nTazza a tema animali | Per iniziare la giornata in buona compagnia. | 10-20 | tazza animali | divertente +gatti +cani\nPasseggiata con gli alpaca | Animali buffi e tranquilli, perfetti per staccare la spina. | 15-45 | passeggiata con alpaca | esperienza 4+ divertente originale +natura\nVisita a un parco faunistico | Una giornata a vedere da vicino animali di tutto il mondo. | 15-50 | biglietti parco faunistico zoo safari | esperienza 3+ +natura\nCorso sul comportamento degli animali | Si impara a capire cosa vogliono dirci. | 50-180 | corso etologia comportamento animali | esperienza 16+\nSafari fotografico in Africa | Leoni, elefanti e tramonti dal vero. | 1800-5000 | safari africa viaggio organizzato | esperienza 16+ originale +viaggi +natura +fotografia\n\n@ cani 12+\nCollare GPS per cani | Se scappa, si vede subito dov'è sul telefono. | 35-120 | collare gps cane | utile +tecnologia\nCuccia ortopedica | Morbida e sfoderabile, per sonni lunghi. | 30-120 | cuccia ortopedica cane | utile\nGioco di attivazione mentale per cani | Cerca il premio e si stanca divertendosi. | 12-40 | gioco attivazione mentale cane | divertente\nMedaglietta incisa con nome | Piccola, utile e personalizzata. | 10-25 | medaglietta cane incisa personalizzata | utile\nZaino per le passeggiate con il cane | Ciotola, acqua e premi sempre a portata di mano. | 25-60 | zaino accessori cane passeggiata | utile\nScatola a sorpresa per cani | Giochi e biscotti diversi ogni mese. | 20-90 | box mensile cane | originale divertente\nLibro per capire il cane | Come pensa, cosa comunica e come giocare insieme. | 14-28 | libro comportamento cane | +lettura\nServizio fotografico con il cane | Ritratti veri, anche se non sta mai fermo. | 60-250 | servizio fotografico cane | esperienza originale +fotografia\nCorso di educazione cinofila | Un istruttore aiuta cane e famiglia a capirsi. | 50-250 | corso educazione cinofila | esperienza utile\n\n@ gatti 12+\nTiragraffi alto a più piani | Salta, si arrampica e lascia in pace il divano. | 40-150 | tiragraffi alto gatto | utile\nLettiera autopulente | Pensa a tutto da sola e avvisa sul telefono. | 150-500 | lettiera autopulente gatto | 18+ utile +tecnologia\nPercorso da parete per gatti | Mensole e ponticelli per guardare tutti dall'alto. | 40-150 | mensole gatti parete | originale\nGioco elettronico per gatti | Si muove da solo e tiene occupati i più annoiati. | 12-35 | gioco interattivo gatto elettronico | divertente\nAmaca da finestra per gatti | Il posto migliore per prendere il sole. | 14-35 | amaca gatto finestra |\nTazza e calzini a tema gatti | Per chi ha già ceduto il divano al gatto. | 14-30 | tazza calzini gatto regalo | divertente +umorismo\nLibro illustrato sui gatti | Storie e curiosità da leggere con le fusa accanto. | 12-28 | libro illustrato gatti | +lettura\nColazione in un cat café | Un caffè in mezzo a gatti in cerca di coccole. | 10-30 | cat café | esperienza 8+ divertente originale\n\n@ ecologia 14+\nKit per una casa con meno plastica | Spugne, saponi e contenitori che si riusano a lungo. | 15-45 | kit zero waste casa | utile +casa\nUn albero piantato a suo nome | Cresce davvero e si segue online con le foto. | 15-60 | regala un albero treedom | 0+ originale +natura\nPannello solare da viaggio | Ricarica il telefono con il sole, anche in cammino. | 25-80 | caricabatterie solare pieghevole | utile +campeggio +montagna\nBorsa in materiali riciclati | Vele, teloni o bottiglie che diventano una borsa unica. | 25-120 | borsa materiali riciclati artigianale | originale +moda\nKit per fare saponi naturali | Olio d'oliva, erbe e stampi per il primo sapone. | 18-45 | kit sapone naturale fai da te | +creativita\nOrologio in legno | Leggero, insolito e diverso da tutti gli altri. | 35-120 | orologio in legno | originale +moda\nLaboratorio di riuso creativo | Si impara a dare una seconda vita alle cose. | 12-60 | laboratorio riciclo creativo | esperienza 6+ +creativita\n", u = "\n@ lettura 12+\nLettore di e-book | Una libreria intera che pesa meno di un quaderno. | 90-300 | kindle ebook reader | +tecnologia +viaggi\nBuono per una libreria | Il piacere di scegliere tra gli scaffali. | 15-100 | buono regalo libreria | 8+ utile collega\nEdizione illustrata di un classico | Un romanzo amato, con copertina e tavole speciali. | 18-60 | classico edizione illustrata |\nMesi di audiolibri | Storie da ascoltare in auto o camminando. | 25-120 | abbonamento audiolibri regalo | +viaggi\nCuscino da lettura con braccioli | A letto come in poltrona. | 30-70 | cuscino lettura braccioli | utile +relax\nLibro a sorpresa incartato | Si conosce solo il genere: il titolo si scopre aprendolo. | 12-30 | libro a sorpresa appuntamento al buio | originale divertente\nFermalibri di design | Tengono in piedi i libri e si fanno notare. | 16-60 | fermalibri design | +casa\nDiario di lettura | Per ricordare trame, frasi e voti. | 10-25 | diario di lettura | +scrittura\nTimbro con il proprio nome per i libri | Una firma su ogni volume, con un disegno su misura. | 18-50 | timbro ex libris personalizzato | originale\nIl romanzo di cui parlano tutti | Da leggere prima che esca il film. | 12-24 | romanzi più venduti | 16+\nPoster da grattare con cento libri | Si scoprono le copertine man mano che si leggono. | 14-30 | poster 100 libri da grattare | originale divertente\nScatola di libri in abbonamento | Un romanzo scelto e piccole sorprese ogni mese. | 25-150 | book box abbonamento | originale\nLampada a forma di libro | Si apre e illumina la stanza. | 18-45 | lampada a forma di libro | originale +casa\nSegnalibri in metallo o pelle | Sottili, eleganti e con le iniziali. | 8-22 | segnalibro personalizzato metallo pelle | collega\nLibreria di design | Mensole che valorizzano ogni volume. | 60-400 | libreria design scaffale | 20+ +casa\nRaccolta completa di un autore | Tutti i romanzi in un cofanetto da tenere in vista. | 40-180 | cofanetto romanzi completi autore | 16+\nFestival letterario o incontro con l'autore | Una giornata tra libri, voci e firme. | 8-60 | festival letterario biglietti | esperienza +cultura\nWeekend in una città di scrittori | Librerie storiche, caffè letterari e passeggiate. | 120-400 | weekend città letteraria | esperienza 18+ +viaggi +cultura\n\n@ cultura 14+\nTessera annuale per i musei | Mostre e collezioni per un anno intero. | 30-90 | abbonamento musei | esperienza originale\nVisita guidata a una mostra | Le opere raccontate da una guida esperta. | 12-40 | biglietti mostra visita guidata | esperienza +arte\nCatalogo d'arte illustrato | Grandi immagini da guardare con calma. | 20-90 | catalogo arte libro illustrato | +arte +lettura\nRivista di storia o di scienza | Un numero nuovo ogni mese a casa. | 25-90 | abbonamento rivista storia scienza | +scienza +lettura\nMappamondo da scrivania | Fa viaggiare con il pensiero e arreda lo studio. | 20-130 | mappamondo design | 8+ +viaggi +ufficio\nGioco di quiz di cultura generale | Per sfidare anche chi sa sempre tutto. | 16-45 | gioco quiz cultura generale | divertente +giochi\nMappa antica della propria città | Le strade come le vedevano secoli fa. | 18-80 | mappa antica stampa città | originale nonni +casa +collezioni\nScacchiera in legno | Bella da giocare e da lasciare sul tavolo. | 25-200 | scacchiera legno pregiata | 8+ +giochi\nSaggio di un grande divulgatore | Idee complesse spiegate in modo chiaro. | 12-30 | saggio divulgazione bestseller | +lettura +scienza\nCorso online su un tema a scelta | Filosofia, storia dell'arte o psicologia, con i propri tempi. | 15-150 | corso online storia arte filosofia | esperienza utile\nVisita a un sito archeologico | Pompei, Paestum o una città romana, con una guida. | 18-70 | visita guidata sito archeologico | esperienza +viaggi\nPuzzle di un'opera d'arte | Mille pezzi per conoscere un quadro da vicino. | 12-35 | puzzle 1000 pezzi opere d'arte | 10+ +giochi +arte\nWeekend in una città d'arte | Musei al mattino, trattorie la sera. | 120-400 | weekend città d'arte hotel | esperienza 18+ romantico +viaggi\nStoria del mondo illustrata | Date, mappe e volti delle civiltà del passato. | 20-60 | grande storia illustrata libro | 10+ +lettura\nBusto o statua in miniatura | Un pezzo di museo per la libreria. | 20-90 | busto statua miniatura replica | originale +casa +collezioni\nCrociera sul Nilo o tour della Grecia | Templi, musei e una guida che li racconta. | 900-3000 | tour archeologico egitto grecia | esperienza 18+ originale +viaggi\n\n@ scrittura 12+\nPenna stilografica | Scorre bene e fa venire voglia di scrivere a mano. | 18-180 | penna stilografica | laurea collega +ufficio\nTaccuino in pelle con iniziali | Pagine avorio e una copertina che invecchia bene. | 15-55 | taccuino pelle personalizzato iniziali | collega\nSet per calligrafia | Pennini, inchiostri e guida per i primi alfabeti. | 15-45 | set calligrafia pennini | 10+ originale +arte +creativita\nMacchina da scrivere vintage | Da usare o da tenere sulla scrivania. | 60-300 | macchina da scrivere vintage | 16+ originale +collezioni\nDiario a domande per cinque anni | Una riga al giorno e si vede come si cambia. | 12-28 | diario 5 anni domande | originale\nKit con sigillo e ceralacca | Lettere e biglietti chiusi come una volta. | 12-30 | kit sigillo ceralacca iniziali | originale romantico +creativita\nManuale di scrittura creativa | Esercizi per sbloccare le prime pagine. | 12-28 | manuale scrittura creativa | utile +lettura\nCorso di scrittura creativa | Racconti letti e corretti insieme agli altri. | 50-300 | corso scrittura creativa | esperienza 16+\nIl proprio racconto stampato in un libro | Testi, copertina e poche copie vere. | 40-150 | stampa libro poche copie | 14+ originale +lettura\n\n@ arte 8+\nValigetta di colori professionali | Matite, pastelli e acquerelli in un solo astuccio. | 20-100 | valigetta colori disegno professionale | +creativita\nAcquerelli da viaggio | Una scatolina che sta in tasca, pennello compreso. | 14-60 | acquerelli da viaggio set | +viaggi\nCavalletto da pittura in legno | Regolabile, per dipingere in casa o all'aperto. | 25-130 | cavalletto pittura legno | utile\nTavoletta grafica | Per disegnare al computer con la penna. | 40-300 | tavoletta grafica disegno | 10+ +tecnologia +fumetti per-tutti\nQuaderni per schizzi di qualità | Carta spessa che non fa passare il colore. | 10-35 | sketchbook carta spessa | utile\nPennarelli a doppia punta | Tanti colori sfumabili per illustrazioni e scritte. | 15-60 | pennarelli doppia punta alcool | +creativita +fumetti\nDipingere con i numeri da una foto | La propria immagine diventa una tela da completare. | 18-45 | dipingere con i numeri foto personalizzata | originale +fotografia +creativita\nManuale di disegno | Dalle proporzioni alle ombre, con esercizi chiari. | 14-40 | manuale disegno principianti | +lettura\nSet per pittura a olio | Colori, pennelli e tele per cominciare sul serio. | 25-110 | set pittura a olio completo | 14+\nManichino snodabile e matite | Per studiare pose e movimenti. | 12-30 | manichino disegno legno matite | +fumetti\nCorso di disegno o acquerello | Un insegnante e un gruppo piccolo per fare progressi. | 35-180 | corso acquerello disegno | esperienza 10+\nSerata a dipingere con un calice | Si segue un artista, si ride e si torna a casa con un quadro. | 30-60 | paint and wine serata | esperienza 18+ divertente originale +vino\nVisita all'atelier di un artista | Si vede come nasce un'opera e si fanno domande. | 18-90 | visita atelier artista laboratorio | esperienza 12+ originale +cultura\nWeekend di pittura in campagna | Due giorni di colori, colline e buona tavola. | 180-500 | weekend corso pittura | esperienza 18+ originale +natura +relax\n\n@ creativita 10+\nMacchina da cucire facile | Punti essenziali e poche complicazioni per iniziare. | 90-350 | macchina da cucire principianti | 14+ utile\nKit per pupazzetti all'uncinetto | Filo, uncinetto e istruzioni per il primo animaletto. | 14-35 | kit amigurumi uncinetto | divertente\nCesto con gomitoli pregiati | Lane e cotoni morbidi per il prossimo progetto. | 20-70 | gomitoli lana merino set |\nKit per candele profumate | Cera, essenze e stampi per farle in cucina. | 18-45 | kit candele fai da te | +casa\nKit per gioielli in resina | Fiori secchi e colori da trasformare in ciondoli. | 15-45 | kit resina gioielli | +gioielli\nArgilla che si asciuga all'aria | Ciotole e statuine senza bisogno del forno. | 12-35 | argilla autoindurente kit | 6+\nKit per ricamo moderno | Telaio, fili e disegni tutt'altro che noiosi. | 12-35 | kit ricamo moderno |\nMacchina da taglio per lavori creativi | Taglia carta, vinile e tessuto seguendo il disegno. | 150-400 | macchina taglio cricut | 16+ originale +tecnologia\nTornio da vasaio per casa | Piccolo, elettrico e completo di attrezzi. | 60-250 | tornio ceramica domestico | 12+ originale\nAlbum per scrapbooking con decorazioni | Foto e ricordi impaginati a mano. | 15-45 | album scrapbooking kit | +fotografia\nKit per macramè | Corde e bastone per un arazzo da parete. | 14-35 | kit macramè | +casa\nLibro di progetti creativi | Un'idea nuova per ogni weekend. | 12-30 | libro progetti creativi fai da te | +lettura\nMosaico da comporre | Tessere colorate, colla e una cornice da riempire. | 15-40 | kit mosaico adulti | originale +arte\nCorso di ceramica al tornio | Mani nella terra e un pezzo da portare a casa. | 30-120 | corso ceramica tornio | esperienza originale +arte\nLaboratorio di oreficeria | Si crea un anello in argento, dal filo alla lucidatura. | 60-180 | corso oreficeria anello | esperienza 16+ originale romantico +gioielli\nCorso di cucito o uncinetto | Le basi spiegate dal vivo, con calma. | 30-150 | corso cucito uncinetto | esperienza utile\n\n@ musica 12+\nGiradischi con altoparlanti integrati | Si appoggia, si collega e il vinile suona. | 50-250 | giradischi bluetooth altoparlanti | originale\nVinile di un album amato | La copertina grande vale già da sola. | 18-45 | vinili album classici | +collezioni\nCassa Bluetooth impermeabile | Musica in doccia, in spiaggia e in giardino. | 25-200 | cassa bluetooth impermeabile | 8+ divertente +mare +viaggi +tecnologia +ragazzi\nCuffie con cancellazione del rumore | Il mondo si spegne e resta solo la musica. | 50-400 | cuffie cancellazione rumore | utile +tecnologia +viaggi +ufficio +generale +ragazzi\nAuricolari senza fili | Piccoli, comodi e sempre in tasca. | 20-250 | auricolari wireless | utile +tecnologia +ragazzi\nMesi di musica in streaming | Canzoni senza pubblicità, ovunque. | 20-120 | carta regalo musica streaming | utile\nPoster con il testo di una canzone | Il brano del cuore impaginato con cura. | 12-45 | poster testo canzone personalizzato | romantico originale valentino\nLibro sulla storia della musica | Dischi, concerti e retroscena raccontati bene. | 15-50 | libro storia del rock musica | +lettura +cultura\nRadio in stile vintage | L'aspetto di una volta, la comodità di oggi. | 30-150 | radio vintage bluetooth | nonni +casa\nMicrofono per karaoke | Trasforma ogni cena in uno spettacolo. | 15-60 | microfono karaoke bluetooth | 5+ divertente\nLampada che segue la musica | Cambia colore a ritmo. | 15-70 | lampada led ritmo musica | divertente +tecnologia +ragazzi\nPulizia e cura dei vinili | Spazzola, liquido e copertine nuove. | 12-35 | kit pulizia vinili | utile +collezioni\nImpianto stereo compatto | Suono pieno anche in una stanza piccola. | 100-700 | impianto stereo compatto | 18+ +casa +tecnologia +generale\nBiglietti per un concerto | L'artista preferito, dal vivo. | 30-180 | biglietti concerto | esperienza +ragazzi\nSerata in un jazz club | Cena o cocktail con musica dal vivo. | 25-100 | jazz club cena concerto | esperienza 18+ romantico\nFestival musicale | Un giorno intero tra palchi e cori. | 40-250 | biglietti festival musicale | esperienza 16-60 divertente\nKaraoke in sala privata | Una stanza, gli amici e nessuna vergogna. | 10-40 | karaoke box sala privata | esperienza divertente\nWeekend con concerto all'estero | Una città nuova e la band preferita sul palco. | 250-800 | viaggio concerto estero biglietti | esperienza 18+ originale +viaggi\n\n@ strumenti 8+\nUkulele per iniziare | Quattro corde e le prime canzoni in un pomeriggio. | 30-120 | ukulele kit principianti | divertente +musica per-tutti\nKalimba in legno | Suona bene anche chi non conosce la musica. | 15-45 | kalimba 17 tasti | originale +musica +relax per-tutti\nChitarra acustica | Completa di custodia e accordatore. | 80-450 | chitarra acustica kit | +musica\nTastiera o piano digitale | Con le cuffie si suona anche di notte. | 80-900 | pianoforte digitale tastiera | +musica\nAccessori per il proprio strumento | Corde, custodia o leggio, secondo quello che si suona. | 12-40 | accessori strumento musicale | utile\nSupporto da parete per strumenti | Lo strumento a vista invita a suonare. | 12-40 | supporto parete chitarra | utile +casa\nPortachiavi a forma di strumento | Chitarra, piano o batteria: piccolo e riconoscibile. | 8-22 | portachiavi strumento musicale | originale divertente\nCuffie da studio | Suono fedele per suonare e registrare. | 40-200 | cuffie da studio monitor | utile +musica\nMicrofono per registrare in casa | Per cantare, suonare o fare podcast. | 35-200 | microfono usb registrazione | 12+ +tecnologia +musica per-tutti\nCajon | Una batteria in una scatola di legno. | 50-200 | cajon | originale +musica\nLezioni di musica online | Video ed esercizi da seguire quando si vuole. | 35-150 | lezioni chitarra pianoforte online | utile\nLezioni con un insegnante | Quattro incontri per fare il salto di qualità. | 60-250 | lezioni musica private | esperienza utile +musica\nUna giornata in sala di registrazione | Si entra con una canzone e si esce con un disco. | 80-400 | registrare canzone studio esperienza | esperienza 14+ originale +musica per-tutti\n\n@ teatro 8+\nBiglietti per uno spettacolo a teatro | Commedia, prosa o musical in cartellone. | 18-120 | biglietti teatro | esperienza +cultura\nSerata all'opera | Un titolo famoso in un grande teatro. | 30-250 | biglietti opera lirica | esperienza 14+ romantico nonni +musica\nPiù serate a teatro in abbonamento | Una stagione già segnata in agenda. | 70-300 | abbonamento teatro stagione | esperienza 14+ +cultura\nBinocolo da teatro | Piccolo ed elegante, per chi siede in alto. | 18-70 | binocolo teatro opera | originale\nLibro sui grandi del teatro | Testi, attori e scene che hanno fatto storia. | 14-40 | libro storia del teatro | 14+ +lettura\nMaschera veneziana artigianale | Cartapesta e colori, da indossare o da appendere. | 18-90 | maschera veneziana artigianale | originale +casa +arte\nCorso di teatro o improvvisazione | Si ride, ci si sblocca e si conosce gente. | 40-250 | corso teatro improvvisazione | esperienza 10+ divertente\n\n@ cinema 10+\nProiettore portatile | Il salotto diventa una sala, il giardino un drive-in. | 60-500 | proiettore portatile | originale +tecnologia +casa +generale\nMacchina per popcorn | Il profumo del cinema a casa. | 20-70 | macchina popcorn | divertente\nBiglietti per il cinema | Qualche serata davanti al grande schermo. | 12-60 | carta regalo cinema biglietti | esperienza 5+\nMesi di film e serie in streaming | Da guardare senza fretta, sul divano. | 18-100 | carta regalo streaming film | utile\nLocandina del film preferito | Da incorniciare e appendere. | 10-40 | locandina film poster |\nPoster da grattare con cento film | Un modo per scegliere cosa vedere stasera. | 14-30 | poster 100 film da grattare | originale divertente\nCofanetto di una saga in Blu-ray | Tutti i film, con i contenuti speciali. | 25-120 | cofanetto saga blu ray | +saghe +collezioni\nGioco da tavolo sul cinema | Scene, battute e titoli da indovinare. | 15-40 | gioco da tavolo cinema quiz | divertente +giochi\nLibro dietro le quinte di un film | Foto di scena, bozzetti e segreti del set. | 18-60 | libro making of film | +lettura\nCoperta con maniche da divano | Per una maratona di episodi senza prendere freddo. | 18-45 | coperta con maniche divano | divertente utile natale +relax +casa\nSoundbar per la TV | Voci più chiare e suono da sala. | 70-500 | soundbar tv | utile +tecnologia +casa\nLampada a forma di ciak | Per illuminare l'angolo delle serie. | 14-40 | lampada ciak cinema led | divertente\nMuseo del cinema | Dalle prime macchine ai costumi di scena. | 10-35 | museo del cinema biglietti | esperienza +cultura\nTour nei luoghi di un film | Le strade viste sullo schermo, a piedi con una guida. | 18-80 | tour luoghi del cinema | esperienza originale +viaggi\nViaggio nei luoghi di una serie | Le città e i paesaggi visti in tante puntate. | 400-1800 | viaggio luoghi serie tv | esperienza 18+ originale +viaggi\n\n@ saghe 8+\nAstronave o castello da costruire | Centinaia di pezzi per la mensola migliore. | 25-250 | lego star wars harry potter | +costruzioni per-tutti\nBacchetta o spada da collezione | Una replica curata, da appendere o brandire. | 25-150 | replica bacchetta spada collezione film | +collezioni\nEdizione da collezione dei libri | I volumi di sempre con una veste nuova. | 30-150 | edizione illustrata saga fantasy cofanetto | +lettura\nFelpa a tema della saga preferita | Per dichiarare da che parte si sta. | 25-60 | felpa harry potter star wars |\nTazza che cambia con il calore | L'immagine appare quando si versa il caffè. | 10-25 | tazza termosensibile harry potter star wars | divertente\nGioco da tavolo ambientato in una saga | Una serata dentro la storia preferita. | 25-80 | gioco da tavolo fantasy signore degli anelli | divertente +giochi\nStatuetta del personaggio preferito | Piccola, buffa e da collezione. | 12-60 | funko pop personaggio | divertente +collezioni +fumetti per-tutti\nMostra o parco a tema | Scenografie, costumi e foto ricordo. | 20-90 | mostra harry potter star wars biglietti | esperienza +cinema per-tutti\n\n@ fumetti 8+\nCofanetto di una serie manga | I primi volumi o la storia intera. | 25-180 | cofanetto manga completo | +lettura\nStatuetta di un personaggio anime | Dettagli e posa da vetrina. | 20-150 | action figure anime | +collezioni\nGraphic novel in edizione speciale | Grande formato, carta spessa, storia memorabile. | 18-60 | graphic novel edizione deluxe | 14+ +lettura\nKit per disegnare manga | Pennarelli, inchiostri e manuale di base. | 15-45 | kit disegno manga | +arte\nPoster giapponese da parete | Una stampa che colora la stanza. | 10-35 | poster anime giapponese |\nFumetti digitali in abbonamento | Una biblioteca di storie sul tablet. | 18-80 | abbonamento fumetti digitali | 12+\nFelpa a tema anime | Discreta o vistosa, a seconda dei gusti. | 25-60 | felpa anime |\nScatola di snack giapponesi | Dolcetti e patatine mai visti prima. | 18-45 | box snack giapponesi | divertente originale\nFiera del fumetto | Autori, cosplay e anteprime in un solo giorno. | 10-50 | biglietti fiera fumetto comics | esperienza divertente\nCorso di fumetto | Sceneggiatura, tavole e personaggi con un autore. | 50-300 | corso di fumetto | esperienza 10+ +arte\n\n@ fotografia 12+\nMacchina fotografica istantanea | La foto esce subito e finisce sul frigorifero. | 70-160 | fotocamera istantanea instax | 8+ divertente originale +ragazzi per-tutti\nStampante per foto dal telefono | Piccole stampe adesive in pochi secondi. | 50-150 | stampante fotografica portatile smartphone | 10+ divertente +tecnologia +ragazzi per-tutti\nTreppiede leggero | Per notturne, autoscatti e video fermi. | 18-130 | treppiede fotografico viaggio | utile +viaggi\nZaino fotografico | Obiettivi protetti e accesso rapido. | 35-180 | zaino fotografico | utile +viaggi\nCornice digitale | Le foto si inviano dal telefono e appaiono in salotto. | 40-150 | cornice digitale wifi | 30+ nonni genitori +tecnologia per-tutti\nFotolibro da comporre | Un anno di ricordi stampato su carta vera. | 18-70 | fotolibro personalizzato | nonni +viaggi per-tutti\nLibro di un grande fotografo | Immagini che insegnano a guardare. | 20-80 | libro grande fotografo steve mccurry | +cultura +lettura\nLuce ad anello con supporto | Ritratti e video illuminati bene. | 18-60 | ring light treppiede | utile +tecnologia\nObiettivi per smartphone | Macro e grandangolo che si agganciano al telefono. | 15-60 | obiettivi smartphone macro | originale\nFiltri per obiettivi | Cieli più intensi e acque morbide. | 18-80 | kit filtri nd polarizzatore | utile\nFotocamera mirrorless | Il passo vero dopo il telefono. | 450-2000 | fotocamera mirrorless | 16+ +viaggi +generale per-tutti\nRullini e macchina analogica | Trentasei scatti da pensare uno per uno. | 25-150 | macchina fotografica analogica rullino | originale\nCorso di fotografia | Luce, composizione e uscite sul campo. | 45-300 | corso fotografia | esperienza\nPasseggiata fotografica con guida | La città vista da un fotografo, con la macchina al collo. | 20-90 | photo walk workshop fotografia | esperienza originale +viaggi per-tutti\nSessione in camera oscura | Si sviluppa e si stampa come una volta. | 30-120 | workshop camera oscura | esperienza originale\nMostra di fotografia | Grandi stampe da vedere da vicino. | 10-30 | mostra fotografia biglietti | esperienza +cultura per-tutti\nViaggio fotografico | Albe, mercati e paesaggi con un fotografo come guida. | 600-2500 | viaggio fotografico workshop | esperienza 18+ originale +viaggi\n\n@ viaggi 14+\nMappa del mondo da grattare | I paesi visitati si colorano uno alla volta. | 12-35 | mappa mondo da grattare | 8+ divertente\nZaino per bagaglio a mano | Le misure giuste per volare senza pagare di più. | 30-130 | zaino bagaglio a mano cabina | utile\nTrolley da cabina | Leggero, silenzioso e resistente. | 45-250 | trolley cabina leggero | utile\nCuscino da viaggio ergonomico | Per dormire davvero in aereo. | 15-45 | cuscino viaggio ergonomico memory | utile\nSacchetti per organizzare la valigia | Tutto diviso, tutto al suo posto. | 12-35 | organizer valigia set | utile\nAdattatore universale con USB | Funziona in quasi tutto il mondo. | 14-40 | adattatore viaggio universale usb c | utile +tecnologia\nDiario di viaggio | Pagine per biglietti, disegni e ricordi. | 12-35 | diario di viaggio | +scrittura\nLibro fotografico di mete insolite | Cento posti che fanno venire voglia di partire. | 18-50 | libro fotografico viaggi luoghi insoliti | +lettura +fotografia\nPorta passaporto in pelle | Documenti in ordine, con le iniziali. | 12-45 | porta passaporto pelle personalizzato | 18+ utile +moda\nCorso di lingua online | Qualche mese per cavarsela nel prossimo viaggio. | 35-200 | corso lingua online abbonamento | utile\nSalvadanaio per il prossimo viaggio | In legno, con la destinazione scritta sopra. | 14-35 | salvadanaio viaggi legno | divertente\nSet di valigie coordinate | Tre misure che stanno una dentro l'altra. | 80-400 | set valigie coordinate | utile nozze\nWeekend in una capitale europea | Volo, hotel e una città nuova da scoprire. | 200-700 | weekend capitale europea volo hotel | esperienza 18+ romantico +generale\nBuono per un volo | La meta la sceglie chi parte. | 50-500 | buono regalo volo aereo | esperienza 18+ originale\nViaggio in treno panoramico | Montagne e laghi dal finestrino. | 40-200 | treno panoramico bernina | esperienza 6+ originale nonni +natura\nCrociera nel Mediterraneo | Qualche giorno di mare e porti diversi. | 300-1500 | crociera mediterraneo | esperienza 18+ +mare +relax +generale\nIl viaggio dei sogni | Giappone, Perù o Islanda: il primo passo è prenotare. | 1000-4000 | viaggio organizzato giappone islanda | esperienza 18+ originale +generale\nUna notte fuori a scelta | Decine di strutture tra cui decidere con calma. | 60-200 | cofanetto soggiorno una notte | esperienza 18+ romantico\nCorso di lingua all'estero | Lezioni al mattino e una città da vivere. | 600-2500 | vacanza studio corso lingua estero | esperienza 14-60 utile\nVisita guidata della propria città | Storie e vicoli che anche chi ci vive non conosce. | 8-35 | visita guidata città insolita | esperienza originale +cultura\n\n@ astronomia 8+\nTelescopio per iniziare | I crateri della Luna e gli anelli di Saturno dal balcone. | 70-450 | telescopio astronomico principianti | originale +scienza +natura\nMappa del cielo di una data speciale | Le stelle com'erano in un giorno importante. | 20-60 | mappa stellare personalizzata | 0+ romantico originale valentino\nProiettore di stelle | La camera diventa un planetario. | 20-90 | proiettore stelle galassia | 5+ divertente +casa +ragazzi\nLibro sull'universo | Pianeti, galassie e scoperte con immagini magnifiche. | 14-45 | libro universo astronomia illustrato | +scienza +lettura\nLampada luna | Si accende con un tocco e cambia tonalità. | 15-40 | lampada luna 3d | 5+ romantico +casa\nFrammento di meteorite autentico | Un pezzetto di spazio con il suo certificato. | 18-90 | meteorite autentico certificato | originale +collezioni +scienza\nSerata in un osservatorio | Si guarda nel telescopio insieme a un astronomo. | 8-35 | osservatorio astronomico visita serale | esperienza originale romantico +scienza\nSpettacolo al planetario | Un viaggio tra i pianeti seduti in poltrona. | 6-18 | planetario biglietti | esperienza 4+ +scienza\n\n@ astrologia 14+\nMazzo di tarocchi illustrato | Carte bellissime con il libretto per leggerle. | 15-45 | tarocchi illustrati mazzo | originale\nQuadro del segno zodiacale | Una stampa elegante con la costellazione. | 12-45 | stampa segno zodiacale costellazione | +casa\nCollana con il segno zodiacale | Piccola, da portare tutti i giorni. | 15-80 | collana segno zodiacale argento | lei +gioielli per-tutti\nCristalli e pietre | Con la spiegazione di ogni pietra. | 12-45 | set cristalli pietre regalo | +relax\nLibro per leggere il tema natale | Case, pianeti e ascendente spiegati bene. | 14-32 | libro tema natale astrologia | +lettura\nAgenda lunare | Un anno seguendo le fasi della Luna. | 12-28 | agenda lunare | +scrittura\nLettura del tema natale | Un'ora di racconto, anche solo per curiosità. | 30-120 | consulto tema natale | esperienza 18+ divertente originale\n\n@ collezioni 10+\nVetrinetta per collezioni | Protegge dalla polvere e mette tutto in luce. | 40-200 | vetrinetta espositore collezione | utile +casa\nAlbum per monete o francobolli | Pagine ordinate e tasche trasparenti. | 12-45 | album monete francobolli | utile nonni\nMoneta d'argento da collezione | Un pezzo numerato nel suo astuccio. | 40-150 | moneta argento collezione | 14+\nPrima pagina del giorno di nascita | Il giornale di quella data, da incorniciare. | 15-50 | prima pagina giornale data di nascita | 18+ originale compleanno +cultura\nOggetto d'epoca restaurato | Una radio, un telefono o una macchina fotografica di una volta. | 40-250 | oggetti vintage funzionanti | 16+ originale +casa\nLente con luce | Per vedere i dettagli più piccoli. | 12-40 | lente ingrandimento luce led | utile nonni\nGiro per i mercatini dell'antiquariato | Una giornata a caccia di pezzi unici. | 15-60 | mercatino antiquariato weekend | esperienza 16+ originale +cultura\n\n@ scienza 8+\nKit di robotica | Motori e sensori per costruire e programmare. | 35-200 | kit robotica programmabile | originale +tecnologia\nMicroscopio digitale | Foglie e insetti ingranditi sullo schermo. | 25-130 | microscopio digitale | +natura\nEsperimenti di chimica in scatola | Reazioni, cristalli e colori in sicurezza. | 15-50 | kit esperimenti chimica | 8-16 divertente\nTavola periodica con elementi veri | Un campione autentico per ogni casella. | 20-120 | tavola periodica elementi reali | originale +collezioni\nModello di motore da montare | Si vede come funziona, pezzo dopo pezzo. | 30-110 | modello motore funzionante kit | 10+ +auto +costruzioni\nLibro di curiosità scientifiche | Risposte serie a domande assurde. | 12-28 | libro curiosità scientifiche | divertente +lettura\nMuseo della scienza | Esperimenti da toccare e non solo da guardare. | 8-35 | museo della scienza biglietti | esperienza 5+ divertente +tecnologia\nPendolo di Newton | Un classico da scrivania che ipnotizza. | 10-30 | pendolo di newton | divertente +ufficio\n", d = "\n@ cucina 16+\nMortaio in marmo con pestello | Per pesto, spezie e salse fatte come una volta. | 20-45 | mortaio marmo pestello | utile\nColtello da chef giapponese | Lama affilata e ben bilanciata: tagliare verdure e pesce diventa un piacere. | 35-150 | coltello santoku giapponese | 18+ utile\nCasseruola in ghisa smaltata | Cuoce lentamente brasati, zuppe e pane, poi va dritta in tavola. | 45-250 | casseruola ghisa smaltata | nozze\nMacchina per la pasta a manovella | Tagliatelle e sfoglie fatte in casa, meglio se in compagnia. | 35-90 | macchina pasta manuale acciaio |\nCofanetto di spezie dal mondo | Miscele profumate per provare una ricetta nuova ogni settimana. | 15-45 | set spezie dal mondo regalo | originale\nTre oli extravergini da degustare | Bottiglie di regioni diverse, da confrontare sul pane caldo. | 20-60 | cofanetto degustazione olio extravergine | collega\nTermometro da cucina istantaneo | Arrosti e caramello alla temperatura giusta, senza tirare a indovinare. | 12-40 | termometro cucina istantaneo | utile\nPietra refrattaria per pizza e pane | Nel forno di casa la base viene croccante come in pizzeria. | 20-50 | pietra refrattaria pizza forno | utile\nForno per pizza da esterno | Cuoce una pizza in pochi minuti, alla temperatura di una vera pizzeria. | 150-500 | forno pizza da esterno | originale genitori\nGrembiule in lino con nome ricamato | Robusto, bello da vedere e con le tasche dove servono. | 20-50 | grembiule lino personalizzato nome |\nLibro di ricette di un grande chef italiano | Piatti spiegati passo passo, con foto che fanno venire fame. | 20-45 | libro ricette grande chef italiano | +lettura\nImpastatrice planetaria | Lavora pane, pizza e dolci mentre le mani restano libere. | 100-600 | impastatrice planetaria | utile nozze +dolci\nAffumicatore da cucina | Aggiunge il profumo del legno a carne, formaggi e cocktail. | 30-100 | affumicatore cucina portatile | 18+ originale +griglia +cocktail\nCofanetto di specialità al tartufo | Crema, olio e sale al tartufo per rendere speciale un piatto semplice. | 20-70 | cofanetto tartufo regalo | collega\nAceto balsamico tradizionale di Modena | Ne bastano poche gocce su una fragola o su un pezzo di parmigiano. | 25-130 | aceto balsamico tradizionale modena dop |\nSet per fare il sushi in casa | Stampi, stuoia e bacchette per una serata giapponese tra amici. | 12-35 | kit sushi fatto in casa | divertente\nRobot da cucina che cuoce | Trita, impasta e cuoce seguendo le ricette passo passo. | 250-1400 | robot da cucina multifunzione con cottura | 20+ utile nozze +tecnologia +generale\nCesto di prodotti tipici regionali | Salumi, formaggi, conserve e dolci di una regione italiana. | 30-150 | cesto prodotti tipici regionali | natale collega nonni\nKit per fare il formaggio in casa | Mozzarella e ricotta fatte con le proprie mani in un pomeriggio. | 20-45 | kit formaggio fatto in casa | originale divertente\nWok in acciaio al carbonio | Verdure croccanti e noodles come nei ristoranti asiatici. | 25-80 | wok acciaio al carbonio |\nFriggitrice ad aria | Patatine e verdure croccanti con pochissimo olio. | 60-200 | friggitrice ad aria | 20+ utile +casa\nSet di pentole professionali | Fondo spesso e manici robusti: durano una vita. | 80-500 | batteria pentole acciaio professionale | 20+ utile nozze\nCorso di cucina con uno chef | Si cucina insieme e alla fine si mangia quello che si è preparato. | 45-150 | corso di cucina | esperienza\nCena in un ristorante stellato | Un menù degustazione da prenotare quando si vuole. | 200-600 | cena ristorante stellato voucher | esperienza 18+ originale romantico +generale\nChef a domicilio per una sera | Arriva con gli ingredienti, cucina e lascia tutto pulito. | 150-600 | chef a domicilio | esperienza 18+ originale\nTour gastronomico con assaggi | Botteghe, mercati e piatti tipici della città con una guida. | 35-90 | tour gastronomico guidato | esperienza +viaggi\nCena al buio | Si mangia senza vedere nulla e si riscoprono i sapori. | 40-90 | cena al buio | esperienza originale divertente\nPranzo in agriturismo | Piatti della casa, prodotti dell'orto e nessuna fretta. | 25-60 | pranzo agriturismo | esperienza nonni genitori +natura\n\n@ dolci 14+\nSet completo per decorare le torte | Beccucci, spatole e piatto girevole per torte da pasticceria. | 18-45 | set decorazione torte piatto girevole | utile\nStampi particolari per dolci | Forme insolite per torte che si notano già prima dell'assaggio. | 15-40 | stampi torte particolari silicone |\nCioccolatini artigianali in scatola | Una selezione di praline di un maestro cioccolatiere. | 15-60 | cioccolatini artigianali confezione regalo | 5+ valentino natale collega mamma\nFontana di cioccolato da tavola | Frutta e biscotti da intingere: riesce sempre a far sorridere. | 25-60 | fontana di cioccolato | divertente\nLibro di pasticceria spiegata bene | Dalle basi ai dolci da vetrina, con dosi e foto. | 20-45 | libro pasticceria passo passo | +lettura\nGelatiera per la casa | Gelato fresco con gli ingredienti che si preferiscono. | 40-300 | gelatiera | +cucina\nCioccolato da tutto il mondo | Tavolette di paesi diversi, da assaggiare come un viaggio. | 18-50 | tavolette cioccolato dal mondo degustazione | originale +viaggi\nKit per fare i macaron | Tappetino, sac à poche e ricetta per provarci a casa. | 15-30 | kit macaron |\nPanettone artigianale di pasticceria | Lievitato lentamente, molto diverso da quello del supermercato. | 25-60 | panettone artigianale | solo-natale collega +cucina\nScatola di biscotti tipici italiani | Cantucci, amaretti e krumiri in una latta da riusare. | 12-35 | biscotti tipici italiani latta regalo | 5+ collega nonni\nCorso di pasticceria | Una giornata in laboratorio, per imparare un dolce alla volta. | 50-180 | corso di pasticceria | esperienza +cucina\nLaboratorio di cioccolato | Si preparano le praline e si portano a casa. | 35-90 | corso cioccolato laboratorio | esperienza originale\nMerenda in una pasticceria storica | Un vassoio di dolci e una cioccolata calda fatta come si deve. | 10-30 | pasticceria storica | esperienza 5+ nonni\n\n@ vino 18+\nDecanter in cristallo | Fa respirare i rossi importanti e sta bene in tavola. | 25-90 | decanter cristallo vino | nozze\nCavatappi elettrico con accessori | Apre la bottiglia in pochi secondi, senza rovinare il tappo. | 20-50 | cavatappi elettrico set | utile papa\nCassetta di vini di una regione | Tre o sei bottiglie per conoscere un territorio alla volta. | 30-150 | cassetta vini degustazione regalo | collega per-tutti papa\nBottiglia dell'anno di nascita | Un vino che ha la stessa età di chi lo riceve. | 40-300 | vino annata di nascita regalo | 25+ originale compleanno\nCantinetta per il vino | Tiene le bottiglie alla temperatura giusta tutto l'anno. | 130-700 | cantinetta vino refrigerata | 25+ utile\nSet di calici da degustazione | Forme diverse per rossi, bianchi e bollicine. | 25-120 | calici vino degustazione cristallo | utile nozze\nAtlante dei vini italiani | Mappe, vitigni e produttori da scoprire con calma. | 25-60 | atlante vini italiani libro | +lettura\nDiario delle degustazioni | Per ricordare etichette, profumi e abbinamenti riusciti. | 10-22 | diario degustazione vino | +scrittura\nTappi e accessori per conservare il vino | Una bottiglia aperta resta buona per giorni. | 12-35 | pompa sottovuoto vino tappi set | utile\nAbbonamento a una selezione di vini | Ogni mese nuove bottiglie scelte da un sommelier. | 40-200 | abbonamento vino box mensile | originale\nUn filare in adozione | La vite porta il nome di chi lo riceve e a fine stagione arrivano le bottiglie. | 50-200 | adotta un filare vino | originale +natura\nDegustazione in cantina | Visita tra le botti, calici e prodotti del territorio. | 20-90 | degustazione vino in cantina | esperienza\nCorso per conoscere il vino | Le prime lezioni da sommelier, tra teoria e assaggi. | 60-300 | corso degustazione vino | esperienza\nWeekend tra le vigne | Una notte in agriturismo con visita e cena in cantina. | 120-400 | weekend agriturismo degustazione vino | esperienza romantico +viaggi\n\n@ birra 18+\nKit per fare la birra in casa | Malto, luppolo e fermentatore: dopo qualche settimana si brinda. | 30-120 | kit birra fatta in casa | originale divertente papa\nSelezione di birre artigianali | Stili e birrifici diversi, da assaggiare con calma. | 18-70 | confezione birre artigianali degustazione | collega papa\nSet di bicchieri da birra | Ogni stile nel bicchiere giusto, come nei birrifici. | 18-45 | set bicchieri birra degustazione | utile\nSpillatore di birra per casa | La birra fresca alla spina, anche durante la partita. | 100-400 | spillatore birra domestico | divertente +calcio\nApribottiglie da parete in legno | Un magnete raccoglie i tappi da solo. | 15-30 | apribottiglie da parete magnete legno | divertente\nVisita a un birrificio artigianale | Si vede come nasce la birra e si assaggia alla fonte. | 15-45 | visita birrificio degustazione | esperienza\nBirraio per un giorno | Una cotta vera, con un mastro birraio a fare da guida. | 60-180 | corso birra artigianale | esperienza originale\n\n@ cocktail 18+\nSet da barman in acciaio | Shaker, misurini e colini per cocktail fatti bene. | 25-70 | set barman shaker acciaio | utile\nGin artigianale italiano | Erbe del territorio e una bottiglia che merita di stare in vista. | 28-60 | gin artigianale italiano |\nKit per creare il proprio gin | Erbe e spezie da mettere in infusione fino alla ricetta giusta. | 25-50 | kit fai da te gin botaniche | originale divertente\nLibro dei grandi cocktail | Ricette classiche, dosi e piccoli segreti da bancone. | 15-35 | libro cocktail ricette | +lettura\nWhisky da bere con calma | Un single malt per le sere tranquille. | 40-180 | whisky single malt | 25+\nBicchieri da cocktail in stile vintage | Coppe e tumbler lavorati come nei vecchi bar. | 25-60 | bicchieri cocktail vintage cristallo | nozze\nMacchina per il ghiaccio | Cubetti pronti in pochi minuti per feste e aperitivi. | 80-200 | macchina ghiaccio portatile | utile\nCarrello bar da salotto | Tiene in ordine bottiglie e bicchieri e arreda l'angolo aperitivo. | 60-250 | carrello bar salotto | +casa\nDegustazione di distillati | Rum, gin o whisky raccontati da un esperto. | 30-90 | degustazione gin whisky rum | esperienza\nCorso di cocktail con un barman | Si preparano quattro o cinque classici, poi si assaggiano. | 40-100 | corso barman cocktail | esperienza divertente\n\n@ caffe 16+\nMoka in edizione speciale | La caffettiera di sempre, con un disegno che si fa notare. | 20-60 | moka bialetti edizione speciale | nonni\nMacinacaffè manuale | Il caffè macinato al momento ha tutto un altro profumo. | 20-120 | macinacaffè manuale acciaio | utile\nCaffè in grani da un solo paese | Tostature artigianali di Etiopia, Colombia e altre origini. | 12-40 | caffè specialty grani degustazione | collega\nMontalatte elettrico | Cappuccino con la schiuma del bar, in meno di due minuti. | 25-80 | montalatte elettrico | utile\nSet per il caffè filtro | Un modo lento di prepararlo, che esalta gli aromi più delicati. | 20-70 | set caffè filtro v60 | originale\nMacchina per espresso con macinino | Dal chicco alla tazzina, come al bar sotto casa. | 200-1100 | macchina caffè espresso macinacaffè integrato | 20+ nozze +generale\nTazzine da espresso d'autore | Porcellane decorate da artisti, belle anche da tenere in vista. | 20-90 | tazzine caffè design d'autore | nozze\nTazza termica che non perde | Tiene il caffè caldo per ore, in auto o alla scrivania. | 15-40 | tazza termica caffè acciaio | utile collega +ufficio\nCaffè del mese in abbonamento | Ogni mese una nuova tostatura da scoprire. | 30-120 | abbonamento caffè specialty | originale\nTostatore di caffè per casa | Per partire dal chicco verde e scegliere il proprio aroma. | 60-250 | tostatore caffè domestico | 20+ originale\nLibro sulla cultura del caffè | Storie, metodi e paesi dietro ogni tazzina. | 12-30 | libro caffè storia preparazione | +lettura\nBarattolo ermetico e misurino per il caffè | L'aroma resta fresco fino all'ultimo cucchiaio. | 12-28 | barattolo ermetico caffè misurino | utile\nCorso di latte art | Si impara a disegnare cuori e foglie sul cappuccino. | 40-130 | corso latte art barista | esperienza divertente\nAssaggi in una torrefazione | Come si degusta il caffè, spiegato da chi lo tosta. | 12-50 | degustazione caffè torrefazione | esperienza originale\n\n@ te 14+\nCofanetto di tè dal mondo | Verdi, neri e bianchi da provare uno alla volta. | 12-45 | cofanetto tè degustazione regalo | collega\nTeiera giapponese in ghisa | Tiene il tè caldo a lungo e arreda il tavolo. | 25-70 | teiera ghisa giapponese | +casa mamma\nTisane biologiche in barattolo | Miscele per la sera, con erbe intere. | 10-28 | tisane biologiche confezione regalo | mamma +relax\nSet per preparare il matcha | Ciotola, frullino in bambù e polvere di matcha. | 25-60 | set matcha completo frullino bambù | originale\nBollitore a temperatura regolabile | Ogni tè vuole i suoi gradi: qui si scelgono con un tasto. | 35-110 | bollitore temperatura regolabile | utile +caffe\nTazza con infusore e coperchio | Pratica per le foglie sfuse, anche in ufficio. | 12-28 | tazza infusore tè coperchio | utile collega +ufficio\nCalendario delle tisane | Una bustina diversa per ogni sera. | 12-30 | calendario tè tisane | +relax\nRito del tè in una sala da tè | Un pomeriggio lento tra infusi, dolci e porcellane. | 15-50 | rito del tè esperienza | esperienza originale\n\n@ griglia 18+\nBarbecue a carbone con coperchio | Per cotture lente e grigliate della domenica. | 70-400 | barbecue carbone coperchio | papa genitori\nUtensili da griglia in valigetta | Pinze, spatola e forchettone sempre in ordine. | 25-60 | set utensili barbecue valigetta | utile papa\nSpezie e salse per barbecue | Miscele americane e salse affumicate per marinate nuove. | 15-40 | set spezie barbecue rub |\nTermometro senza fili per la carne | Avvisa sul telefono quando la cottura è perfetta. | 30-110 | termometro carne wireless bluetooth | utile +tecnologia\nTaglieri e coltelli da bistecca | Per servire la tagliata come in una steakhouse. | 25-80 | set coltelli bistecca tagliere |\nGrembiule da re della griglia | Tasche per gli attrezzi e una scritta che fa ridere. | 15-30 | grembiule barbecue divertente | divertente papa lui\nBarbecue a gas da terrazzo | Si accende subito e si pulisce in fretta. | 180-900 | barbecue a gas | 25+ utile +generale per-tutti\nSelezione di carni pregiate | Tagli frollati da cuocere a casa, consegnati freschi. | 60-200 | box carne pregiata frollata |\nCorso di barbecue americano | Fuoco, affumicatura e costine cotte per ore. | 60-160 | corso barbecue | esperienza originale\n\n@ vegetale 14+\nLibro di cucina vegetale | Ricette senza carne che piacciono a tutti, con ingredienti facili. | 18-40 | libro cucina vegetale ricette | +cucina +lettura\nEstrattore di succo | Succhi freschi di frutta e verdura ogni mattina. | 60-300 | estrattore di succo | 18+ utile +fitness per-tutti\nScatola di snack vegani | Una selezione di specialità senza ingredienti animali. | 15-50 | box snack vegani regalo |\nMacchina per latte vegetale | Bevande di mandorla o avena fatte in casa in pochi minuti. | 60-180 | macchina latte vegetale | 18+ utile\nGermogliatore da cucina | Germogli freschi per insalate e panini tutto l'anno. | 15-40 | germogliatore semi kit | +orto\nCorso di cucina vegetale | Tecniche e piatti per cucinare verde con gusto. | 45-120 | corso cucina vegetariana vegana | esperienza\nCena in un ristorante vegetariano d'autore | Un menù che fa scoprire le verdure sotto un'altra luce. | 50-150 | ristorante vegetariano gourmet | esperienza\n", ee = "\n@ generale 16+\nBuono regalo Amazon | Chi lo riceve sceglie cosa e quando. | 10-500 | buono regalo amazon | 10+ utile collega\nAlbum di ricordi da compilare | Foto, biglietti e dediche di chi vuole bene. | 15-45 | album ricordi personalizzato | 8+ originale\nAgenda personalizzata | Con nome e copertina scelta apposta. | 12-35 | agenda personalizzata nome | utile natale collega\nPianta da interno resistente | Verde, bella e adatta anche ai distratti. | 12-60 | pianta da interno resistente | collega +casa +giardino\nCesto dolce e salato | Una scatola piena di cose buone da dividere. | 20-120 | cesto regalo gastronomico | natale collega nonni +cucina\nCoperta con una foto stampata | Tiene caldo e fa sorridere. | 20-60 | coperta personalizzata foto | nonni natale\nFoto stampata in cornice | Il gesto più semplice, spesso il più gradito. | 10-45 | cornice foto personalizzata | nonni genitori\nPortachiavi con foto o dedica | Piccolo, sempre in tasca. | 8-22 | portachiavi personalizzato foto dedica | 8+\nBarattolo con cento pensieri | Un bigliettino al giorno, scritto da chi lo regala. | 10-25 | barattolo messaggi personalizzati | 8+ originale romantico valentino\nCalendario con le proprie foto | Dodici mesi di ricordi sulla parete. | 10-28 | calendario personalizzato foto | natale nonni genitori\nTazza con foto o dedica | Il primo sorriso della giornata. | 8-20 | tazza personalizzata foto | 8+ collega nonni\nColazione a domicilio | Dolci, spremuta e un biglietto, consegnati al mattino. | 22-60 | colazione a domicilio regalo | originale romantico mamma +dolci valentino\nFiori freschi con consegna | Arrivano nel giorno giusto, con il messaggio scelto. | 20-80 | fiori a domicilio | lei mamma valentino romantico nonni\nTelevisore nuovo | Schermo grande e immagini nitide. | 200-1500 | smart tv 4k | 25+ genitori nonni +cinema +casa\nSmartphone nuovo | Foto migliori e batteria che arriva a sera. | 180-1300 | smartphone | 14+ utile genitori +tecnologia +ragazzi\nComputer portatile | Per studio, lavoro e tempo libero. | 300-1800 | computer portatile | utile laurea +tecnologia\nBicicletta da città | Per muoversi senza traffico. | 150-700 | bicicletta da città | 14-75 utile +bici\nMonopattino elettrico | Per gli spostamenti brevi, si piega in un attimo. | 200-600 | monopattino elettrico | 18-55 utile +tecnologia\nCofanetto con esperienza a scelta | Cene, terme, sport o soggiorni: decide chi lo apre. | 25-300 | cofanetto esperienza regalo | esperienza 18+ collega\nAperitivo in un posto speciale | Una terrazza, un tramonto e due chiacchiere. | 12-60 | aperitivo terrazza panoramica | esperienza 18+ romantico\nCena nel ristorante preferito | Si prenota, si mangia bene e non si pensa al conto. | 25-150 | ristorante buono regalo cena | esperienza 14+\nGita in un borgo | Vicoli, una trattoria e il telefono in tasca. | 15-100 | borghi più belli gita | esperienza 10+ nonni genitori +viaggi\nNotte in hotel da usare quando si vuole | Una pausa già pronta per il momento giusto. | 70-400 | buono regalo hotel | esperienza 18+ romantico +viaggi\nBuono viaggio | Una cifra da spendere per la prossima vacanza. | 80-2000 | buono regalo viaggio | esperienza 18+ +viaggi\nVacanza di una settimana | Mare o montagna: si parte quando si vuole. | 500-2500 | vacanza una settimana pacchetto | esperienza 18+ genitori +viaggi\nWeekend lungo in un hotel a cinque stelle | Servizio impeccabile e colazione vista panorama. | 400-1500 | hotel cinque stelle weekend | esperienza 25+ romantico +relax +viaggi\nColazione in un caffè storico | Un tavolino, una brioche calda e il giornale. | 6-20 | caffè storici | esperienza 14+ nonni collega +caffe +dolci\nIngresso in un museo o in un castello | Un pomeriggio diverso dal solito. | 6-25 | biglietti museo castello | esperienza 10+ +cultura\nConcerto in un piccolo teatro o in una chiesa | Musica vera, a pochi metri. | 8-35 | concerto musica classica biglietti | esperienza 14+ nonni +musica\nPasseggiata guidata al tramonto | Un'ora e mezza di panorami e racconti. | 8-25 | passeggiata guidata tramonto | esperienza 8+ romantico +natura\nLezione di prova a scelta | Yoga, ballo o arrampicata: si prova e poi si decide. | 8-25 | lezione di prova corso | esperienza 10-75 originale divertente +yoga +danza +sport\nCinema all'aperto | Uno schermo, una coperta e le sere d'estate. | 5-20 | cinema all'aperto | esperienza 8+ romantico +cinema\nViaggio organizzato con guida | Tutto già pensato: basta fare la valigia. | 700-3500 | viaggio organizzato gruppo guida | esperienza 18+ genitori nonni +viaggi\nCorso intensivo a scelta | Cucina, vela o fotografia: qualche giorno per imparare davvero. | 350-1500 | corso intensivo residenziale | esperienza 18+ originale utile +cucina +mare +fotografia\nTour di più giorni tra cantine e sapori | Una tavola diversa ogni sera. | 450-1800 | tour enogastronomico più giorni | esperienza 18+ genitori +vino +cucina +viaggi\nGrande evento con notte in hotel | Una finale, un festival o una mostra importante. | 250-1500 | pacchetto evento hotel biglietti | esperienza 18+ originale divertente +musica +sport +cultura\nFuga di tre giorni alle terme o sulla neve | Il tempo giusto per cambiare aria. | 300-1200 | soggiorno spa montagna tre giorni | esperienza 18+ romantico +relax +neve\nElettrodomestico di fascia alta | Quello che si rimanda da anni. | 400-2000 | elettrodomestico cucina top di gamma | 25+ utile nozze genitori +casa +cucina\nMaterasso nuovo | Un terzo della vita merita il meglio. | 250-1500 | materasso memory matrimoniale | 25+ utile nonni genitori +casa +relax\nOrologio di valore | Un pezzo da conservare e, un giorno, da tramandare. | 500-3000 | orologio svizzero automatico | 18+ anniversario laurea +gioielli\n\n@ coppia 18+\nCena a lume di candela | Un tavolo riservato e una serata senza telefoni. | 45-180 | cena romantica ristorante | esperienza romantico valentino anniversario\nNotte in un hotel di charme | Colazione in camera e nessuna sveglia. | 90-350 | hotel romantico notte | esperienza romantico anniversario valentino\nWeekend romantico in un borgo | Vicoli, panorama e una locanda con poche stanze. | 140-450 | weekend romantico borgo | esperienza romantico valentino\nMassaggio di coppia | Fianco a fianco, per un'ora intera. | 80-220 | massaggio di coppia | esperienza romantico +relax valentino\nNotte in un castello | Mura antiche, camino e cena a tema. | 150-450 | dormire in un castello | esperienza romantico originale\nCucinare in due con uno chef | Grembiuli, risate e la cena è pronta. | 80-200 | corso di cucina coppia | esperienza romantico divertente +cucina\nServizio fotografico di coppia | Foto belle, finalmente insieme. | 80-350 | servizio fotografico coppia | esperienza romantico anniversario\nFuga a due a sorpresa | La meta si scopre solo in aeroporto. | 300-1500 | viaggio a sorpresa coppia | esperienza romantico originale +viaggi\nViaggio a due in un'isola | Spiagge, tramonti e nessun programma. | 700-3000 | viaggio romantico isola | esperienza romantico anniversario +mare\nTramonto e bollicine | Un punto panoramico, due calici e il telefono spento. | 10-35 | aperitivo romantico tramonto | esperienza romantico divertente valentino\nCento appuntamenti da grattare | Ogni riquadro nasconde un'idea per la prossima uscita. | 14-30 | poster 100 appuntamenti da grattare | romantico divertente originale valentino\nLibro delle ragioni per cui ti amo | Da completare a mano, una pagina alla volta. | 10-25 | libro motivi per cui ti amo da compilare | romantico valentino\nBracciali di coppia | Due pezzi che si riconoscono. | 15-80 | bracciali coppia | romantico anniversario valentino\nLampade che si accendono a distanza | Se ne tocca una e si illumina anche l'altra. | 50-150 | lampade amicizia distanza touch | romantico originale +tecnologia valentino\nAlbum della nostra storia | Date, foto e biglietti dal primo giorno. | 18-60 | album fotografico coppia personalizzato | romantico anniversario valentino\nCanzone scritta apposta | Un testo su misura, cantato davvero. | 40-250 | canzone personalizzata regalo | romantico originale +musica valentino\nCompleto intimo elegante | Da scegliere con cura, nella taglia giusta. | 25-150 | completo intimo elegante | romantico lei valentino\nAccappatoi coordinati per due | Per le domeniche lente. | 35-120 | accappatoi coppia personalizzati | romantico +relax\nCestino da picnic per due | Coperta, calici e tagliere in una valigetta di vimini. | 35-130 | cestino picnic 2 persone | romantico originale +natura valentino\nCarte con sfide per la coppia | Domande e piccole prove da fare insieme. | 12-35 | gioco di coppia sfide | romantico divertente +giochi\nCandela da massaggio | Si scioglie e diventa olio profumato. | 12-35 | candela da massaggio | romantico +relax valentino\nFedina in oro | Semplice, per dire una cosa importante. | 120-900 | fedina oro | romantico anniversario +gioielli\nGioiello importante in oro e diamanti | Per un anniversario da ricordare. | 800-4000 | anello diamante oro | 25+ lei romantico anniversario +gioielli\nQuadro con la data del primo incontro | Una stampa essenziale, con il luogo e le coordinate. | 18-60 | quadro personalizzato coppia data coordinate | romantico originale anniversario valentino\n\n@ famiglia 25+\nLibro da farsi raccontare | Domande guidate per mettere per iscritto una vita intera. | 12-28 | libro ricordi nonna nonno mamma papà raccontami | 45+ originale nonni genitori mamma papa\nAlbero genealogico illustrato | Nomi e date di famiglia in una stampa. | 20-90 | albero genealogico personalizzato | 35+ originale nonni genitori\nCornice con tante foto di famiglia | Una parete di volti cari in un solo pezzo. | 16-60 | cornice multipla foto famiglia | nonni genitori\nVecchi filmini in digitale | Cassette e diapositive tornano a vivere sullo schermo. | 35-200 | digitalizzazione vhs diapositive | 40+ originale utile nonni genitori\nGrembiule con dedica dei figli | Una frase scelta insieme e tanti sorrisi in cucina. | 14-32 | grembiule personalizzato mamma papà | genitori mamma papa +cucina\nCollana con i nomi dei figli | Un ciondolo per ognuno, sulla stessa catena. | 25-150 | collana nomi figli argento | lei mamma genitori nonni +gioielli\nQuadro con le impronte di famiglia | Mani grandi e piccole sulla stessa tela. | 14-50 | kit impronte mani famiglia | originale genitori nonni\nRicettario di famiglia da compilare | Le ricette di casa, finalmente scritte. | 12-35 | ricettario da scrivere personalizzato | genitori nonni +cucina\nServizio fotografico di famiglia | Tutti presenti e nessuno dietro l'obiettivo. | 80-350 | servizio fotografico famiglia | esperienza genitori nonni\nPranzo con tutta la famiglia | Una tavolata lunga e nessuno ai fornelli. | 50-300 | ristorante pranzo famiglia | esperienza nonni genitori mamma papa\nWeekend con tutta la famiglia | Una casa grande per un paio di giorni. | 200-800 | casa vacanze weekend famiglia | esperienza nonni genitori +viaggi\nGioco in scatola per tutte le età | Dai nipoti ai nonni, regole per tutti. | 14-45 | giochi da tavolo famiglia | divertente nonni +giochi\nCuscino con dedica | Poche parole, sul divano di casa. | 12-30 | cuscino personalizzato dedica | nonni genitori\n\n@ comodita 62+\nTelefono con tasti grandi | Semplice, con il pulsante per le emergenze. | 25-90 | telefono anziani tasti grandi | 72+ utile\nCoperta riscaldante da divano | Calore regolabile, si spegne da sola. | 30-90 | coperta elettrica riscaldante divano | utile natale\nScaldapiedi elettrico | Per le sere d'inverno in poltrona. | 22-60 | scaldapiedi elettrico | utile natale\nBastone con seduta | Una sosta comoda quando serve. | 25-60 | bastone sedia pieghevole | 70+ utile +natura\nRadio semplice con memorie | Si accende, trova la stazione e basta. | 20-90 | radio portatile semplice | utile +musica\nLampada da terra per leggere | Luce forte e regolabile accanto alla poltrona. | 35-130 | lampada da terra lettura | utile +lettura\nEnigmistica in abbonamento | Parole crociate puntuali ogni settimana. | 30-90 | abbonamento settimana enigmistica | +giochi\nOrologio con data e giorno grandi | Si legge bene anche da lontano. | 20-60 | orologio digitale data grande | 70+ utile\nSchermo per videochiamate | Si risponde a figli e nipoti con un tocco. | 60-250 | schermo videochiamate echo show | utile +tecnologia\nCuscino per la schiena | Sostegno in poltrona e in auto. | 16-50 | cuscino lombare | utile\nPoltrona che aiuta ad alzarsi | Si reclina e accompagna i movimenti. | 250-900 | poltrona alzapersona | 70+ utile +casa\nPantofole calde con suola antiscivolo | Comode, sicure e facili da infilare. | 15-50 | pantofole antiscivolo calde | utile natale\nLente da lettura illuminata | Giornali ed etichette senza sforzare gli occhi. | 10-35 | lente ingrandimento lettura luce | utile +lettura\nCarte da gioco con numeri grandi | Per le partite di scala quaranta. | 6-18 | carte da gioco numeri grandi | divertente +giochi\nSoggiorno alle terme | Qualche giorno di cure, passeggiate e riposo. | 150-900 | soggiorno termale | esperienza +relax\nGita in pullman con guida | Una meta bella e nessuno stress al volante. | 25-150 | gite organizzate pullman | esperienza +viaggi +cultura\n\n@ ufficio 20+\nPortaoggetti da scrivania in legno | Penne, telefono e biglietti al loro posto. | 16-50 | organizer scrivania legno | utile collega\nLampada da scrivania con ricarica | Luce regolabile e base che ricarica il telefono. | 22-80 | lampada scrivania ricarica wireless | utile collega +tecnologia\nPianta grassa in vaso originale | Sopravvive anche alle ferie. | 8-30 | pianta grassa vaso ceramica | collega +giardino\nPoggiapiedi ergonomico | Meno fatica nelle giornate lunghe. | 18-55 | poggiapiedi ergonomico ufficio | utile collega\nCuscino ergonomico per la sedia | La schiena se ne accorge dopo un giorno. | 20-60 | cuscino ergonomico sedia ufficio | utile collega\nPenne eleganti in astuccio | Scorrono bene e fanno bella figura. | 14-70 | set penne elegante astuccio | collega laurea +scrittura\nCalendario con un pensiero al giorno | Una frase nuova ogni mattina. | 8-20 | calendario tavolo pensiero al giorno | collega natale\nZaino elegante per il computer | Adatto alle riunioni e ai viaggi. | 40-160 | zaino porta pc elegante | utile +viaggi\nPorta pranzo termico | Il pranzo arriva caldo alla scrivania. | 15-45 | porta pranzo termico | utile collega +cucina\nGiardino zen da scrivania | Sabbia, rastrello e due minuti di pausa. | 12-32 | giardino zen scrivania | originale collega +relax\nAntistress da scrivania | Da schiacciare durante le telefonate lunghe. | 6-20 | antistress scrivania | divertente collega\nSedia ergonomica | Il posto in cui si passano otto ore. | 120-600 | sedia ergonomica ufficio | utile +casa\nScrivania regolabile in altezza | Si lavora seduti o in piedi. | 180-700 | scrivania regolabile altezza elettrica | utile +casa +tecnologia\nPranzo in un posto nuovo | Un'ora lontano dallo schermo. | 15-60 | ristorante pranzo buono | esperienza collega\n\n@ ragazzi 11-19\nCassa Bluetooth con luci | Per la cameretta e per le feste. | 20-90 | cassa bluetooth luci | divertente +musica\nStrisce di luci per la camera | Colori e scene dal telefono. | 10-40 | strisce led camera | divertente +tecnologia\nZaino per la scuola | Comodo, capiente e dello stile giusto. | 30-90 | zaino scuola superiori | utile\nFelpa oversize | Quella che si mette tutti i giorni. | 20-70 | felpa oversize | +moda\nPouf gigante per la cameretta | Per leggere, giocare e ospitare amici. | 35-130 | pouf gigante | +casa\nFoto e stampe per la parete | Un angolo da comporre come si vuole. | 10-35 | kit poster parete camera | originale +arte\nBuono per un negozio online | Libertà di scelta, che a quest'età conta. | 10-200 | carta regalo | utile\nMonopattino per acrobazie | Robusto, pronto per lo skatepark. | 50-180 | monopattino freestyle | 9-18 divertente +sport\nOrologio digitale resistente | Acqua, urti e tanto stile. | 25-120 | orologio digitale casio | +moda\nScrivania nuova per la camera | Lo spazio giusto per studiare e creare. | 70-300 | scrivania cameretta ragazzi | utile\nParco divertimenti | Montagne russe e una giornata con gli amici. | 30-70 | biglietti parco divertimenti | esperienza 9-40 divertente\nCorso per creare video | Riprese, montaggio e pubblicazione. | 35-200 | corso video editing ragazzi | esperienza originale +tecnologia +fotografia\nLezione di skate | Con istruttore e attrezzatura inclusa. | 15-60 | lezione skate | esperienza 8-30 divertente +sport\nCampo estivo o vacanza studio | Una settimana fuori casa, tra sport e amici nuovi. | 250-2500 | campo estivo vacanza studio ragazzi | esperienza 8-18 +viaggi +sport\nConcerto o evento con un amico | Due biglietti: il secondo lo dà a chi vuole. | 50-200 | biglietti concerto giovani | esperienza 13-19 originale +musica\nScooter elettrico leggero | Per i quattordici anni, con il casco nuovo. | 900-3500 | scooter elettrico 50 | 14-19 originale +moto\nComputer per la scuola | Leggero, con una batteria che dura tutta la mattina. | 250-1200 | notebook studenti | 10-19 utile +tecnologia\nIl primo orologio importante | Per la comunione, la cresima o un compleanno speciale. | 25-250 | orologio ragazzo ragazza cresima comunione | 7-17 comunione +gioielli\nCatenina in argento o in oro | Un ricordo che accompagna per anni. | 25-400 | catenina argento oro comunione cresima | 7-17 comunione +gioielli\nWeekend al parco divertimenti con hotel | Due giorni di giostre e una notte fuori. | 150-600 | parco divertimenti hotel pacchetto | esperienza 5-19 divertente +viaggi\nUn anno di sport o di musica | Il corso si sceglie insieme. | 120-900 | corso annuale sport musica ragazzi | esperienza 5-19 utile +sport +musica +danza\nViaggio con la meta scelta da chi festeggia | Una volta tanto, decide l'ospite d'onore. | 500-3500 | viaggio famiglia ragazzi | esperienza 8-19 originale +viaggi\nPomeriggio sui go-kart o in sala arrampicata | Adrenalina, ma con il casco. | 15-50 | kart arrampicata ragazzi | esperienza 10-19 divertente +sport +auto\nLezione con un professionista | Cucina, trucco, musica o disegno: un pomeriggio con chi lo fa di mestiere. | 40-200 | lezione privata professionista ragazzi | esperienza 12-19 originale +cucina +arte +musica +bellezza\nWeekend in una città da scegliere | Due notti, un musical o una partita. | 180-700 | weekend città famiglia hotel | esperienza 11-19 originale +viaggi +teatro +calcio\nGiornata sull'acqua | Surf, vela o canoa con istruttore. | 35-130 | lezione surf vela canoa ragazzi | esperienza 10-19 divertente +mare +sport\nBiglietti per uno spettacolo o un musical | Una serata da grandi. | 25-120 | biglietti musical | esperienza 10-19 originale +teatro +musica\n\n@ laurea 18+\nCorona di alloro artigianale | Il simbolo della giornata, da conservare. | 15-60 | corona alloro laurea | originale\nCornice per la pergamena | Il traguardo merita un posto in vista. | 16-60 | cornice laurea pergamena | utile\nPenna incisa con nome e data | Per la prima firma importante. | 16-90 | penna incisa laurea | +scrittura\nBorsa da lavoro in pelle | Per il primo giorno in ufficio. | 50-300 | borsa porta documenti pelle | utile +moda\nLibro delle dediche degli amici | Firme, auguri e foto della festa. | 14-40 | libro firme laurea | originale\nStatuetta di laurea personalizzata | Con il volto di chi ha appena finito. | 20-70 | statuetta laurea personalizzata | divertente originale\nOrologio con data incisa | Il giorno del traguardo, sempre al polso. | 60-400 | orologio inciso laurea | +gioielli\nSpumante con etichetta personalizzata | Nome, voto e un brindisi. | 18-70 | spumante etichetta personalizzata laurea | divertente +vino\nNotebook o tablet per il nuovo lavoro | Lo strumento per cominciare bene. | 250-1500 | computer portatile tablet lavoro | utile +tecnologia\nCorso di specializzazione | Un contributo per il passo successivo. | 80-1500 | corso specializzazione online certificato | esperienza utile\nViaggio di laurea | Il premio dopo mesi di studio. | 200-2500 | viaggio laurea | esperienza originale +viaggi\nServizio fotografico di laurea | La corona, la famiglia e gli amici, fatti bene. | 70-300 | fotografo laurea | esperienza\nCena di festeggiamento | Un tavolo lungo e un brindisi con chi conta. | 40-300 | cena festa laurea ristorante | esperienza\n\n@ battesimo 0-3\nBracciale in argento con nome | Un ricordo da conservare per sempre. | 25-150 | bracciale argento battesimo nome |\nScatola dei ricordi personalizzata | Il primo ricciolo, il braccialetto dell'ospedale, le foto. | 18-60 | scatola ricordi bambino personalizzata | originale\nAlbum del primo anno | Dodici mesi da raccontare con foto e piccole note. | 15-45 | album primo anno bambino |\nCornice con le impronte di mani e piedi | L'argilla è inclusa, bastano cinque minuti. | 15-40 | kit impronte neonato cornice | originale\nCopertina ricamata con nome | Morbida, per la culla e per le foto. | 18-60 | copertina neonato ricamata nome | utile\nLibro di fiabe con dedica | Da leggere adesso e da ritrovare da grandi. | 12-40 | libro fiabe personalizzato bambino | +lettura\nIcona o angioletto in argento | Un classico per la cameretta. | 20-110 | icona argento battesimo |\nSalvadanaio con nome | Per i primi risparmi. | 15-80 | salvadanaio battesimo personalizzato |\nMoneta o lingottino d'oro | Un piccolo capitale per il futuro. | 120-2000 | sterlina oro lingotto regalo battesimo | utile\nSet per la pappa in ceramica con nome | Piattino, ciotola e tazza da tenere anche dopo. | 18-70 | set pappa personalizzato nome | utile\nLuce notturna con nome | Le lettere si illuminano piano. | 15-45 | lampada notturna nome bambino |\nCatenina con medaglietta in oro | Da indossare nelle occasioni importanti. | 90-500 | catenina medaglietta oro battesimo |\nServizio fotografico del neonato | Le prime foto vere di tutta la famiglia. | 80-350 | servizio fotografico neonato | esperienza originale\nFesta con torta e palloncini | Un aiuto concreto per il giorno del battesimo. | 50-400 | allestimento festa battesimo | esperienza utile\n\n@ nozze 18+\nMacchina del caffè per la nuova casa | Il primo gesto di ogni mattina, insieme. | 80-600 | macchina caffè espresso | utile +caffe\nServizio di posate | In acciaio lucido, per i pranzi importanti. | 40-250 | servizio posate 12 persone | utile +casa\nLibro delle firme originale | Dediche e impronte di tutti gli invitati. | 18-70 | guest book matrimonio originale | originale divertente\nQuadro con data e luogo del sì | Una stampa da appendere in soggiorno. | 20-90 | quadro personalizzato matrimonio data luogo | romantico originale +casa\nBiancheria da letto di pregio | Lino o raso di cotone, con le iniziali. | 60-300 | completo letto lino ricamato iniziali | utile +casa\nCentrotavola in ceramica d'autore | Un pezzo che racconta un artigiano italiano. | 40-300 | centrotavola ceramica artistica | +casa\nVini da aprire negli anniversari | Una cassetta con una bottiglia per ogni traguardo. | 40-250 | cassetta legno vino anniversario matrimonio | originale +vino\nAlbum in pelle per le foto delle nozze | Per le immagini più belle della giornata. | 35-200 | album matrimonio pelle | romantico\nCornice in argento | Aspetta solo la foto del matrimonio. | 18-120 | cornice argento matrimonio | romantico\nBicchieri incisi per il brindisi | Con nomi e data, da tirare fuori ogni anno. | 14-50 | calici sposi incisi personalizzati | romantico\nCena speciale per gli sposi | Una serata tranquilla dopo la festa. | 80-400 | cena ristorante stellato coppia | esperienza romantico\nContributo per la luna di miele | Un'escursione o una notte in più. | 50-3000 | regalo luna di miele contributo viaggio | esperienza romantico utile +viaggi\nWeekend per il primo anniversario | Una fuga da usare nel primo anno insieme. | 100-500 | cofanetto weekend coppia | esperienza romantico +viaggi\nCorso di cucina o di ballo per gli sposi | Qualcosa di nuovo da imparare in due. | 80-250 | corso di coppia cucina ballo | esperienza divertente\n\n@ primi_anni 0-3\nPalestrina da gioco | Suoni, specchi e pupazzi da toccare. | 25-90 | palestrina neonato | 0-1\nCubi morbidi da impilare | Da stringere, mordere e far cadere. | 10-30 | cubi morbidi neonato | 0-2 +costruzioni\nLibri di stoffa | Fruscii, colori e alette da sollevare. | 8-25 | libro di stoffa neonato | 0-2 +lettura\nCavallo a dondolo | In legno o peluche, resta un classico. | 40-160 | cavallo a dondolo | 1-4 nonni +cavalli\nCostruzioni con pezzi grandi | Sicuri e facili da afferrare. | 15-60 | costruzioni grandi prima infanzia | 1-4 +costruzioni +creativita\nCarillon con lucine | Una melodia dolce e stelle sul soffitto. | 16-60 | carillon proiettore neonato | 0-3 +musica\nPeluche gigante | Morbido come un abbraccio. | 18-70 | peluche gigante | 0-10 divertente +animali\nCarrellino primi passi | Sostiene i primi tentativi di camminare. | 25-90 | carrellino primi passi legno | 0-2\nStrumenti musicali in legno | Tamburello, maracas e xilofono per piccole orchestre. | 14-45 | strumenti musicali legno bambini | 1-5 divertente +musica +strumenti\nGiochi per il bagnetto | L'acqua diventa il momento preferito. | 8-28 | giochi bagnetto | 0-4 divertente\nTavolo delle attività | Leve, palline e ingranaggi per piccole mani. | 25-90 | tavolo attività montessori | 1-4 +scienza\nTenda da gioco per la cameretta | Un rifugio per storie e merende. | 25-120 | tenda gioco bambini | 2-8 originale +natura\nLibro sonoro degli animali | Si preme e risponde la mucca. | 8-20 | libro sonoro animali | 0-4 divertente +animali +lettura\nTriciclo | Con maniglione per i primi giri. | 35-150 | triciclo bambino maniglione | 1-4 +bici +sport\nSeggiolone che si trasforma | Si adatta man mano che si cresce. | 60-300 | seggiolone evolutivo | 0-3 utile\nLuce notturna a forma di animale | Morbida, si accende con un tocco. | 12-35 | luce notturna silicone animale | 0-8 utile +animali\nPuzzle in legno con incastri | Le prime forme da mettere al posto giusto. | 8-25 | puzzle incastri legno bambini | 1-4 +giochi\nLettino basso o cameretta nuova | Uno spazio a misura di bambino. | 120-900 | lettino montessori cameretta | 1-6 utile\nPasseggino leggero da viaggio | Si chiude con una mano. | 90-500 | passeggino leggero compatto | 0-3 utile +viaggi\nZaino porta bimbo da passeggiata | Le gite cominciano prestissimo. | 60-250 | zaino porta bimbo trekking | 0-3 utile +montagna +natura\nCorso di acquaticità | In piscina con mamma o papà. | 40-150 | corso acquaticità neonati | esperienza 0-4 +nuoto +sport\nMattina di giochi e musica | Un laboratorio per piccolissimi e genitori. | 8-40 | laboratorio musica neonati genitori | esperienza 0-3 +musica\nFoto ricordo in studio | Un ritratto vero dei primi mesi. | 50-300 | servizio fotografico bambini | esperienza 0-6 originale +fotografia\nPasseggino completo con navicella | Dalla culla alle prime passeggiate. | 250-1300 | passeggino trio | 0-1 utile\nFornitura di pannolini | Un aiuto vero per i primi mesi. | 25-250 | fornitura pannolini neonato regalo | 0-2 utile divertente\nBaby monitor con telecamera | Si dorme un po' più tranquilli. | 40-250 | baby monitor video | 0-3 utile +tecnologia\nSdraietta che dondola | Un abbraccio quando le braccia sono stanche. | 45-300 | sdraietta dondolo neonato | 0-1 utile\nCorso di massaggio per neonati | Pochi incontri, pieni di coccole. | 25-120 | corso massaggio infantile | esperienza 0-1 +relax\nUna sera libera per mamma e papà | Cena fuori e qualcuno di fiducia con il bimbo. | 40-200 | babysitter cena genitori | esperienza 0-3 utile originale\nSettimana di mare con spazio per i piccoli | Ombrellone, culla e pappe già pensate. | 500-2500 | hotel famiglie neonati mare | esperienza 0-4 +mare +viaggi\nGita allo zoo o alla fattoria | I primi animali visti da vicino. | 6-35 | fattoria zoo bambini piccoli | esperienza 1-5 divertente +animali +natura\nSonaglio in legno o argento | Il primo giocattolo, da tenere anche dopo. | 8-60 | sonaglio neonato legno argento | 0-1 originale romantico\nDoudou con pezzetta morbida | Il compagno della nanna. | 10-30 | doudou neonato | 0-2 romantico\nBody con scritta spiritosa | Fa ridere tutti, tranne chi lo indossa. | 8-20 | body neonato divertente | 0-1 divertente utile\nLibro con le impronte mese per mese | Un dito alla volta, per tutto il primo anno. | 12-30 | libro impronte primo anno | 0-1 originale +arte\nBavaglini personalizzati | Nome ricamato e ricambi sempre pronti. | 8-25 | bavaglini personalizzati nome | 0-2 utile\nGiostrina per la culla | Gira piano e fa compagnia. | 18-70 | giostrina culla | 0-1 +musica\nTappeto gioco morbido | Per rotolare, gattonare e costruire. | 25-120 | tappeto gioco bambini morbido | 0-4 utile\nBiblioteca dei primi libri | Dieci libri cartonati da leggere mille volte. | 25-80 | libri cartonati bambini set | 0-4 +lettura\nAngolo giochi per la cameretta | Mobili bassi, tappeto e cesti per i giocattoli. | 150-1500 | cameretta montessori mobili | 0-5 utile originale\nLingotto da mettere da parte | Un regalo che cresce insieme a chi lo riceve. | 150-2500 | lingotto oro grammi regalo | 0-3 utile originale\nPasseggiata musicale o lettura in biblioteca | Voci, suoni e coperta sul pavimento. | 5-20 | lettura ad alta voce bambini piccoli | esperienza 0-4 originale romantico +lettura +musica\nFoto di famiglia all'aperto | Un'ora al parco con un fotografo. | 50-250 | servizio fotografico famiglia bambini | esperienza 0-10 romantico originale\nWeekend tranquillo in agriturismo | Aria buona, culla in camera e colazione lenta. | 120-450 | agriturismo famiglie weekend | esperienza 0-6 romantico utile +natura\n\n@ bimbi 3-12\nSet da piccolo scienziato | Vulcani, cristalli e slime fatti in cucina. | 12-40 | kit esperimenti bambini | 6-12 divertente +scienza\nValigetta dei colori | Pennarelli, pastelli e tempere in ordine. | 10-35 | valigetta colori bambini | 3-10 +arte +creativita\nBicicletta da bambini | Con le rotelle che si tolgono quando è ora. | 70-280 | bicicletta bambino | 3-10 +bici +sport\nMonopattino a tre ruote | Stabile, con le ruote che si illuminano. | 25-90 | monopattino bambini 3 ruote | 3-8 divertente +sport\nCostruzioni creative | Mille pezzi e nessuna istruzione obbligatoria. | 15-80 | lego classic | 4-12 +costruzioni +creativita\nCostruzioni magnetiche | Si attaccano tra loro e diventano castelli. | 20-90 | costruzioni magnetiche | 3-10 originale +costruzioni +scienza\nGioco in scatola per bambini | Partite brevi che divertono anche i grandi. | 10-35 | giochi da tavolo bambini | 4-12 divertente +giochi\nLibro pop-up | Castelli e foreste che si alzano dalle pagine. | 12-35 | libro pop up bambini | 3-9 originale +lettura\nPrima macchina fotografica | Resistente, facile e piena di effetti. | 20-60 | macchina fotografica bambini | 4-10 divertente +fotografia +tecnologia\nWalkie-talkie | Missioni segrete da una stanza all'altra. | 15-50 | walkie talkie bambini | 5-12 divertente +tecnologia +natura\nKit da esploratore | Binocolo, bussola e lente per il giardino. | 12-35 | kit esploratore bambini | 4-10 originale +natura +viaggi +campeggio\nPrimo strumento musicale | Tastierina, ukulele o tamburo in formato piccolo. | 18-90 | tastiera ukulele bambini | 4-12 +musica +strumenti\nKit di giardinaggio per bambini | Paletta, guantini e semi che spuntano in fretta. | 10-30 | kit giardinaggio bambini | 4-10 originale +giardino +orto +natura\nSet da piccolo chef | Utensili veri in formato ridotto e ricette facili. | 14-40 | set cucina bambini veri utensili | 5-12 divertente +cucina +dolci\nLavagna a due facce | Gessetti da una parte, pennarelli dall'altra. | 25-90 | lavagna bambini cavalletto | 3-8 +arte\nTappeto elastico da giardino | Salti senza fine, con la rete di protezione. | 70-400 | tappeto elastico rete | 4-14 divertente +sport\nPallone, coni e porticina | Il primo allenamento in cortile. | 14-50 | set calcio bambini porta | 4-10 +calcio +sport\nLibro con il proprio nome nella storia | Il protagonista si chiama come chi la legge. | 15-40 | libro personalizzato bambino nome | 2-9 originale +lettura\nBarzellette e indovinelli | Da leggere ad alta voce a tavola. | 6-16 | libro barzellette bambini | 6-12 divertente +umorismo +lettura\nRobot da programmare | Si muove seguendo i comandi scelti. | 30-130 | robot programmabile bambini | 5-12 originale +tecnologia +scienza\nTablet per bambini | Con custodia robusta e controllo dei genitori. | 70-200 | tablet bambini | 4-10 +tecnologia +videogiochi\nVideogioco per tutta la famiglia | Gare e avventure da giocare insieme sul divano. | 30-70 | videogiochi famiglia switch | 5-14 divertente +videogiochi\nZainetto con nome | Con il disegno preferito stampato sopra. | 16-45 | zaino bambini personalizzato nome | 3-10 utile +viaggi\nPattini o skateboard da principianti | Con caschetto e protezioni. | 30-100 | pattini bambini regolabili protezioni | 5-12 divertente +sport\nKit per braccialetti | Fili, perline e lettere per creazioni da regalare. | 10-28 | kit braccialetti bambini | 5-12 +creativita +gioielli +moda\nProiettore di storie | Le fiabe della sera sul soffitto. | 14-45 | proiettore storie bambini | 3-8 originale +cinema +lettura\nSet per travestirsi | Pirati, dottori e cavalieri in un baule solo. | 18-60 | costumi bambini travestimenti set | 3-9 divertente +teatro +cinema\nMappamondo che parla | Si tocca un paese e si scoprono animali e bandiere. | 25-70 | mappamondo interattivo bambini | 4-10 +viaggi +cultura +scienza\nKit di magia | Dieci trucchi per stupire i parenti. | 12-40 | kit magia bambini | 6-12 divertente originale +umorismo\nLibro da colorare gigante | Un poster da finire tutti insieme. | 8-20 | poster gigante da colorare bambini | 3-10 +arte\nGiochi per le serate in tenda | Torcia, sacco a pelo e storie sotto le stelle. | 18-60 | kit campeggio bambini | 4-12 +campeggio +natura\nAltalena e scivolo da giardino | Il parco giochi a due passi da casa. | 120-900 | altalena scivolo giardino bambini | 2-10 divertente +sport\nCasetta da giardino | Per merende, segreti e missioni. | 100-500 | casetta giardino bambini | 2-9 originale +giardino\nAuto elettrica da guidare | Si guida davvero, con il telecomando per i genitori. | 100-400 | macchina elettrica bambini 12v | 2-7 divertente +auto\nLetto a soppalco o cameretta nuova | Sopra si dorme, sotto si gioca. | 200-1500 | letto a soppalco bambini cameretta | 4-14 utile +casa\nGiornata al parco divertimenti | Giostre, spettacoli e zucchero filato. | 25-90 | biglietti gardaland mirabilandia | esperienza 4-14 divertente\nLaboratorio creativo per bambini | Si dipinge, si impasta e ci si sporca. | 8-35 | laboratorio creativo bambini | esperienza 4-12 +arte +creativita\nSpettacolo per famiglie | Burattini, circo o musical. | 8-40 | spettacolo teatro bambini biglietti | esperienza 3-12 divertente +teatro +musica\nMattina in una fattoria didattica | Animali, merenda e mani nella terra. | 6-25 | fattoria didattica | esperienza 2-11 +animali +natura +orto\nAcquario | Squali, pinguini e meduse a pochi centimetri. | 12-35 | biglietti acquario | esperienza 2-14 originale +animali +mare\nAcquapark | Scivoli e onde per un giorno intero. | 12-40 | biglietti acquapark | esperienza 4-16 divertente +mare +nuoto\nLezione di uno sport da provare | Judo, nuoto, danza o scherma: si prova e si sceglie. | 8-30 | lezione prova sport bambini | esperienza 4-14 +sport +danza +lotta\nFesta di compleanno organizzata | Animazione, giochi e torta senza pensieri. | 120-500 | animazione festa compleanno bambini | esperienza 3-12 divertente compleanno\nWeekend in un hotel per famiglie | Animazione, piscina e merenda sempre pronta. | 180-700 | hotel famiglie weekend | esperienza 0-14 +viaggi\nViaggio a Disneyland | Parate, castello e personaggi dal vero. | 400-2500 | disneyland paris pacchetto | esperienza 3-14 originale +viaggi +cinema +saghe\nVacanza in un villaggio per bambini | Una settimana di mare, giochi e nuovi amici. | 600-2500 | villaggio vacanze famiglie bambini | esperienza 0-14 +viaggi +mare\nPomeriggio al cinema con popcorn | Il film del momento e la poltrona in mezzo. | 8-30 | biglietti cinema bambini | esperienza 4-14 +cinema\nPomeriggio ai gonfiabili | Scivoli, salti e merenda. | 6-20 | gonfiabili bambini parco giochi | esperienza 2-10 divertente\nMinigolf in famiglia | Nove buche e un gelato al vincitore. | 5-20 | minigolf | esperienza 5-14 divertente +golf +sport\nUn mese di lezioni per provare | Uno strumento o uno sport, per capire se piace. | 35-150 | corso bambini musica sport | esperienza 4-13 utile +sport +musica +danza +nuoto\nTessera annuale per un parco o un museo | Si torna tutte le volte che si vuole. | 30-160 | abbonamento annuale parco museo bambini | esperienza 3-14 utile originale +cultura +animali +scienza\nNotte al museo o all'acquario | Sacco a pelo, torcia e dinosauri di guardia. | 40-130 | notte al museo bambini | esperienza 6-12 originale +scienza +dinosauri +animali\nWeekend in fattoria | Uova fresche, trattore e animali da accudire. | 100-400 | weekend fattoria famiglie | esperienza 2-13 originale +animali +natura\nSettimana al centro estivo | Giochi, piscina e amici nuovi. | 70-300 | centro estivo | esperienza 4-14 utile divertente +sport\nSettimana bianca in famiglia | Scuola di sci al mattino, pupazzi di neve il pomeriggio. | 600-2500 | settimana bianca famiglie | esperienza 4-14 divertente +neve +montagna\nViaggio in famiglia a sorpresa | Si scopre dove si va solo al mattino della partenza. | 500-3500 | viaggio famiglia bambini | esperienza 3-13 originale +viaggi\nPiscina da giardino | L'estate a due passi dalla porta. | 40-1200 | piscina fuori terra giardino | 2-14 divertente +mare +nuoto\nGrande casetta in legno | Un regno in miniatura in fondo al giardino. | 400-2500 | casetta legno giardino grande bambini | 3-12 originale +giardino\nMoto o quad elettrico per bambini | Batteria, casco e tanto spazio. | 120-600 | moto quad elettrico bambini | 3-9 divertente +moto +mezzi\nCorso di sci o di nuoto | Un ciclo di lezioni con i maestri. | 80-350 | corso sci nuoto bambini | esperienza 4-13 utile +neve +nuoto +sport\nDue giorni in un parco con hotel | Giostre fino a tardi e colazione con i personaggi. | 200-900 | parco divertimenti hotel famiglia | esperienza 3-14 divertente originale +viaggi\nCaccia al tesoro in famiglia | Indizi al parco, al museo o in cortile. | 5-25 | caccia al tesoro bambini | esperienza 4-12 divertente originale +giochi +natura\n\n@ dinosauri 3-10\nKit di scavo con fossili | Scalpello e pennello per liberare uno scheletro. | 10-28 | kit scavo dinosauri | 5-11 divertente +scienza\nDinosauro telecomandato | Cammina, ruggisce e spaventa il gatto. | 20-70 | dinosauro telecomandato | divertente +tecnologia\nEnciclopedia dei dinosauri | Nomi difficili e disegni enormi. | 12-32 | enciclopedia dinosauri bambini | 4-11 +lettura\nDinosauri realistici da collezione | Un piccolo branco per storie infinite. | 12-40 | set dinosauri realistici | +animali\nPigiama con dinosauri | Perfetto per la nanna da T-Rex. | 14-32 | pigiama dinosauri bambino | utile divertente\nPuzzle in legno a forma di T-Rex | Si monta senza colla e resta in cameretta. | 10-30 | puzzle 3d dinosauro legno | 5-11 +costruzioni +giochi\nParco dei dinosauri | Ricostruzioni a grandezza naturale tra gli alberi. | 10-35 | parco dinosauri biglietti | esperienza originale +natura\n\n@ fiabe 3-10\nCostume da principessa o da fata | Con accessori, per trasformare un pomeriggio. | 15-45 | costume principessa bambina | lei divertente\nCastello da gioco con personaggi | Stanze, torri e storie da inventare. | 25-130 | castello principesse gioco | +costruzioni\nUnicorno di peluche | Morbido, con la criniera da pettinare. | 12-45 | peluche unicorno | +animali\nTeatrino con burattini | Una storia diversa ogni sera. | 20-70 | teatrino burattini | originale +teatro\nRaccolta di fiabe illustrata | Le storie di sempre con disegni bellissimi. | 10-35 | libro fiabe illustrate | +lettura\nSpettacolo sul ghiaccio | Luci, musica e personaggi delle fiabe. | 20-70 | spettacolo sul ghiaccio biglietti bambini | esperienza originale +teatro\n\n@ supereroi 3-12\nCostume del supereroe preferito | Con maschera e mantello. | 15-45 | costume supereroe bambino | divertente\nPersonaggi snodabili | Pronti a salvare il mondo sul tappeto. | 10-40 | action figure supereroi | +fumetti\nBase segreta da costruire | Mattoncini, veicoli e nemici da sconfiggere. | 20-120 | lego marvel batman | 5-14 +costruzioni\nFumetti dei supereroi | Una raccolta per leggere senza accorgersene. | 8-30 | fumetti supereroi bambini | 6-14 +fumetti +lettura\nZaino del supereroe | Per andare a scuola con i superpoteri. | 14-45 | zaino supereroi | utile\nFilm di supereroi al cinema | Con popcorn grande e posto in prima fila. | 10-35 | biglietti cinema supereroi | esperienza divertente +cinema\n\n@ mezzi 2-9\nPista per macchinine | Curve, giri della morte e gare all'ultimo secondo. | 18-90 | pista macchinine | divertente +auto\nTrenino in legno | Binari, ponti e vagoni da attaccare. | 18-80 | trenino legno binari | +costruzioni\nCamion dei pompieri o ruspa | Luci, suoni e pezzi che si muovono. | 12-60 | camion pompieri ruspa giocattolo |\nGarage a più piani | Ascensore, rampe e posto per tutta la flotta. | 25-90 | garage macchinine | +auto\nMacchina telecomandata per i più piccoli | Due tasti e si parte. | 14-45 | macchina telecomandata bambini piccoli | divertente +auto\nViaggio su un treno storico | Carrozze d'epoca e fischio della locomotiva. | 8-40 | treno storico a vapore | esperienza 3+ originale +viaggi\n\n@ bambole 3-9\nBambola con accessori | Vestiti, passeggino e tutto il necessario. | 15-70 | bambola accessori |\nCasa delle bambole in legno | Mobili e piani per storie senza fine. | 40-180 | casa delle bambole legno | +casa\nCucina giocattolo | Fornelli, pentole e tanti piatti immaginari. | 30-150 | cucina giocattolo legno | +cucina\nValigetta del dottore | Per prendersi cura di tutta la famiglia. | 12-40 | valigetta dottore giocattolo | +scienza\nAtelier di moda per bambole | Stoffe, nastri e una piccola sfilata. | 14-40 | kit moda bambole vestiti | 5-10 +moda +creativita\n", te = "\n@ natura 12+\nBinocolo leggero | Per uccelli, stelle e panorami, sempre nello zaino. | 30-200 | binocolo birdwatching | 8+ +montagna +astronomia +animali\nGuida per riconoscere piante e animali | Compatta, con disegni chiari da portare nel bosco. | 14-35 | guida riconoscere alberi uccelli italia | 8+ +animali +lettura\nFototrappola per animali selvatici | Scatta da sola quando passa un capriolo o una volpe. | 35-150 | fototrappola infrarossi | originale +tecnologia +fotografia +animali\nAmaca da bosco | Due alberi e il pomeriggio è sistemato. | 18-60 | amaca da campeggio leggera | +campeggio +relax per-tutti\nCestino e coltellino da fungaiolo | Per le uscite d'autunno, con la spazzolina per pulire i funghi. | 18-50 | set coltello funghi cestino | 18+ utile nonni\nStivali da pioggia comodi | Per camminare nel fango senza pensarci. | 25-90 | stivali pioggia gomma comodi | 5+ utile +giardino\nStazione meteo per casa | Temperatura, pioggia e vento del proprio giardino. | 30-200 | stazione meteo wifi | originale nonni +tecnologia +giardino\nSedia pieghevole ultraleggera | Sta nello zaino e si apre davanti al panorama. | 25-90 | sedia campeggio ultraleggera | utile +campeggio +pesca\nQuaderno del naturalista | Pagine per disegnare, annotare e incollare foglie. | 10-28 | quaderno osservazioni natura | 8+ +scrittura\nPressa per fiori e foglie | I ricordi di una passeggiata diventano quadretti. | 14-35 | pressa fiori legno | 6+ originale +creativita per-tutti\nEscursione con guida naturalistica | Si cammina e si scoprono tracce, fiori e storie del posto. | 10-45 | escursione guidata naturalistica | esperienza 6+ +montagna per-tutti\nNotte in una casa sull'albero | Ci si addormenta tra i rami e ci si sveglia con gli uccelli. | 120-350 | dormire casa sull'albero | esperienza 6+ originale romantico per-tutti\nParco avventura tra gli alberi | Ponti sospesi e teleferiche per una giornata diversa. | 15-40 | parco avventura biglietti | esperienza 6-60 divertente +sport per-tutti\nCamminata lenta nella foresta | Una guida insegna a respirare e a staccare dal rumore. | 18-60 | forest bathing esperienza guidata | esperienza +relax +yoga per-tutti\nWeekend in un parco nazionale | Sentieri di giorno e agriturismo la sera. | 100-350 | weekend parco nazionale agriturismo | esperienza +montagna +viaggi per-tutti\nViaggio a piedi di più giorni | Un cammino storico con i bagagli che viaggiano da soli. | 350-1300 | cammino organizzato viaggio a piedi | esperienza 18-75 originale +montagna +viaggi\n\n@ montagna 14+\nZaino da trekking | Schienale areato e tasche giuste per una giornata fuori. | 40-180 | zaino trekking 30 litri | 14-80 +campeggio\nBastoncini da trekking pieghevoli | Alleggeriscono le ginocchia in discesa. | 25-120 | bastoncini trekking pieghevoli carbonio | utile\nLampada frontale ricaricabile | Mani libere all'alba, al tramonto e in rifugio. | 18-80 | lampada frontale ricaricabile | utile +campeggio +corsa\nCalze tecniche in lana merino | Niente vesciche e piedi asciutti. | 14-35 | calze trekking lana merino | utile\nGuida ai sentieri e ai rifugi | Itinerari con mappe e tempi di percorrenza. | 14-35 | guida sentieri rifugi alpi appennini | +lettura +viaggi\nGiacca antipioggia leggera | Si piega in un pugno e salva la gita. | 45-250 | giacca impermeabile trekking | utile\nOrologio GPS da escursione | Traccia, altitudine e batteria che dura giorni. | 150-700 | orologio gps outdoor | 18+ +tecnologia +corsa +sport\nThermos da montagna | Tè ancora caldo in cima. | 18-50 | thermos montagna 1 litro | utile\nKit da ferrata | Imbrago, caschetto e set omologato per cominciare. | 90-200 | kit ferrata imbrago casco | 18-65\nKit da arrampicata per iniziare | Scarpette, imbrago e magnesite per la palestra. | 90-220 | kit arrampicata scarpette imbrago | 12-60 +sport\nPoster delle cime da conquistare | Si gratta una montagna alla volta, dopo averla raggiunta. | 14-35 | poster montagne da grattare cime | originale\nScarponcini da escursione | Impermeabili, con una suola che tiene davvero. | 60-250 | scarponcini trekking impermeabili | utile\nNotte in rifugio con cena | Si sale a piedi, si mangia bene e si dorme in quota. | 40-120 | notte in rifugio mezza pensione | esperienza 8+ +natura per-tutti\nLezione di arrampicata | Con istruttore, corde e tutto il materiale. | 15-80 | lezione arrampicata | esperienza 8-60 +sport per-tutti\nVolo in parapendio con pilota | Si decolla in due e si guarda tutto dall'alto. | 80-180 | volo parapendio biposto | esperienza 14-75 originale +natura per-tutti\n\n@ campeggio 14+\nTenda leggera per due | Si monta in pochi minuti e pesa poco. | 50-350 | tenda 2 persone trekking leggera | +montagna\nSacco a pelo | Caldo e compatto per dormire bene fuori casa. | 30-200 | sacco a pelo | 8+\nFornellino da campeggio | Caffè e pasta pronti ovunque. | 20-90 | fornello campeggio gas compatto | 18+ utile\nLanterna ricaricabile da campeggio | Luce calda per le sere fuori dalla tenda. | 16-50 | lanterna campeggio ricaricabile | utile\nPentole da campeggio | Pentole, tazze e posate che stanno una dentro l'altra. | 18-60 | set pentole campeggio | utile\nMaterassino autogonfiante | La schiena ringrazia già dalla prima notte. | 30-130 | materassino autogonfiante campeggio | utile\nColtello a serramanico in legno | Un classico da tasca, per il pane e per il bosco. | 12-60 | coltello opinel serramanico | 18+ utile nonni +natura +cucina\nCorso di sopravvivenza nel bosco | Fuoco, riparo e orientamento con un istruttore. | 60-200 | corso sopravvivenza bosco | esperienza 16-65 originale +natura per-tutti\nWeekend in camper a noleggio | Due notti in libertà, senza programmi. | 200-500 | noleggio camper weekend | esperienza 25+ +viaggi per-tutti\nNotte in glamping | Una tenda con letto vero, bagno e cielo stellato. | 90-300 | glamping notte | esperienza romantico +natura +viaggi per-tutti\n\n@ mare 12+\nTelo mare grande e leggero | Occupa poco spazio e si asciuga in fretta. | 15-45 | telo mare fouta cotone grande | utile +viaggi\nMaschera da snorkeling panoramica | Si vede tutto il fondale respirando normalmente. | 18-60 | maschera snorkeling integrale | +nuoto\nTavola da SUP gonfiabile | Sta in uno zaino e trasforma un pomeriggio al lago. | 150-500 | sup gonfiabile | 12-65 +sport\nCustodia impermeabile per il telefono | Foto in acqua senza brividi. | 10-22 | custodia impermeabile smartphone mare | utile +viaggi\nBorsa termica da spiaggia | Frutta e bibite fresche fino a sera. | 16-50 | borsa termica spiaggia | utile\nPinne, maschera e boccaglio | Per esplorare gli scogli come si deve. | 30-120 | set pinne maschera boccaglio | 8+ +nuoto\nMacchina fotografica subacquea | Pesci e tuffi da rivedere in inverno. | 60-400 | fotocamera subacquea | originale +fotografia\nKayak gonfiabile per due | Si scoprono calette dove a piedi non si arriva. | 90-400 | kayak gonfiabile 2 posti | 16-65 +natura\nRacchettoni da spiaggia | Il gioco dell'estate, con palline di riserva. | 12-35 | racchettoni spiaggia set | 6+ divertente +sport +tennis\nLezione di surf o windsurf | Prime onde con un istruttore e tutta l'attrezzatura. | 35-100 | lezione surf windsurf | esperienza 10-60 divertente +sport\nPrima immersione con istruttore | Si respira sott'acqua per la prima volta, in sicurezza. | 45-110 | battesimo subacqueo | esperienza 12-70 originale\nUscita in barca a vela | Una giornata in mare imparando le manovre. | 60-180 | uscita barca a vela giornata | esperienza originale +sport\nGita in barca al tramonto | Un aperitivo sull'acqua quando la luce è più bella. | 35-120 | gita in barca tramonto aperitivo | esperienza 18+ romantico\nBrevetto da sub | Un corso vero che apre la porta a nuovi viaggi. | 250-500 | corso brevetto open water | esperienza 14-65 originale +nuoto\nSettimana in barca a vela | Una cala diversa ogni sera, con skipper a bordo. | 500-1500 | vacanza barca a vela skipper | esperienza 18+ originale +viaggi\nPatente nautica | Teoria, pratica e poi si prende il largo. | 400-1100 | corso patente nautica | esperienza 18+ utile\n\n@ nuoto 8+\nOcchialini da nuoto professionali | Non si appannano e non lasciano segni. | 14-50 | occhialini nuoto professionali | utile\nAuricolari per nuotare | La musica anche sott'acqua. | 40-180 | auricolari nuoto impermeabili | 14+ originale +musica +tecnologia\nBorsa da piscina con scomparti | Il bagnato resta separato dall'asciutto. | 18-50 | borsa piscina scomparto bagnato | utile\nAccappatoio in microfibra | Si asciuga in fretta e pesa pochissimo. | 16-45 | accappatoio microfibra piscina | utile\nOrologio per il nuoto | Conta vasche, stile e calorie. | 60-350 | smartwatch nuoto impermeabile | 14+ +tecnologia\nTavoletta e galleggianti | Per allenare gambe e braccia. | 14-40 | tavoletta nuoto pull buoy set | utile\nIngressi in piscina | Un carnet da usare quando si ha voglia. | 30-120 | carnet ingressi piscina | esperienza utile +fitness\nLezioni di nuoto private | Poche lezioni per migliorare davvero la tecnica. | 60-250 | lezioni private nuoto | esperienza utile\n\n@ neve 8+\nCasco da sci con visiera | Comodo anche per chi porta gli occhiali. | 50-200 | casco sci visiera | utile\nMaschera da sci magnetica | Si cambia lente in un attimo. | 35-180 | maschera sci lente magnetica |\nScaldamani ricaricabili | Dita calde in seggiovia. | 16-45 | scaldamani ricaricabile usb | utile natale +montagna\nCiaspole con bastoncini | Per camminare nel bosco dopo una nevicata. | 60-180 | ciaspole bastoncini | 14+ +montagna +natura\nCalze riscaldate | Piedi caldi tutto il giorno, si ricaricano di notte. | 35-110 | calze riscaldate elettriche | 14+ utile\nBerretto e scaldacollo caldi | Per la neve e per le mattine d'inverno. | 14-40 | berretto scaldacollo pile lana | utile natale\nSkipass per una giornata | Una giornata sulle piste preferite. | 35-85 | skipass giornaliero | esperienza\nLezione di sci o snowboard | Un maestro per imparare o per migliorare. | 45-150 | lezione sci snowboard maestro | esperienza 5-65 +sport\nDiscesa in slittino | Il modo più semplice per divertirsi sulla neve. | 10-35 | snowtubing slittino | esperienza 6-60 divertente per-tutti\nWeekend sulla neve | Due giorni in quota tra piste, ciaspole e cioccolata calda. | 150-500 | weekend neve hotel | esperienza +montagna +viaggi per-tutti\nSettimana bianca | Piste al mattino, spa e cene in baita la sera. | 600-1800 | settimana bianca hotel | esperienza +montagna +viaggi per-tutti\n\n@ pesca 14+\nCanna da pesca con mulinello | Equilibrata e pronta da usare al lago o al mare. | 35-180 | canna da pesca mulinello combo |\nCassetta da pesca con accessori | Ogni cosa al suo posto, dagli ami ai galleggianti. | 18-60 | cassetta pesca accessori completa | utile\nSedia da pesca con porta canna | Per le attese lunghe, con tutto a portata di mano. | 30-120 | sedia pesca portacanna | utile nonni\nGilet multitasche da pesca | Fili, forbici ed esche sempre addosso. | 25-70 | gilet pesca multitasche | utile\nColtello da filetto | Lama flessibile per pulire il pesce appena preso. | 16-50 | coltello filettare pesce | 18+ utile +cucina\nEcoscandaglio portatile | Mostra sul telefono dove sono i pesci. | 60-250 | ecoscandaglio portatile wireless | originale +tecnologia\nStivali da pesca a tutta gamba | Per entrare in acqua restando asciutti. | 45-160 | waders pesca | utile\nGuida ai posti di pesca | Fiumi, laghi e tecniche da provare. | 12-30 | libro guida pesca italia | +lettura\nEsche artificiali assortite | Forme e colori per ogni acqua e stagione. | 10-35 | set esche artificiali pesca | utile\nGiornata di pesca con guida | Un esperto porta nei posti giusti e insegna i trucchi. | 80-300 | giornata pesca con guida | esperienza originale\nUscita di pesca in mare | Si parte presto e si torna, si spera, con la cena. | 60-180 | battuta pesca in barca | esperienza divertente +mare\n\n@ calcio 6+\nMaglia ufficiale della squadra del cuore | Con il nome e il numero preferiti. | 60-140 | maglia ufficiale calcio serie a personalizzata | 6-75\nPallone da calcio ufficiale | Quello delle partite vere. | 20-130 | pallone calcio ufficiale | 5-45 +sport\nLibro sulla storia del calcio | Campioni, imprese e fotografie che fanno discutere. | 14-40 | libro storia calcio campioni | 10+ +lettura\nCalcio balilla da casa | Tornei infiniti in salotto o in garage. | 60-400 | calcio balilla | 8-60 divertente +giochi per-tutti\nSciarpa e cappello della squadra | Per la curva o per il freddo. | 15-40 | sciarpa cappello ufficiale squadra calcio |\nStampa di uno stadio famoso | Da appendere sopra la scrivania. | 14-40 | poster stadio calcio stampa |\nPorta da calcio pieghevole | Si monta in un minuto in giardino o al parco. | 20-90 | porta calcio pieghevole | 5-16 divertente +sport\nMesi di partite in streaming | Il campionato dal divano, senza pensieri. | 30-120 | carta regalo streaming calcio | 18+ utile\nGuanti e parastinchi | Per giocare in porta o in mezzo al campo. | 12-50 | parastinchi guanti portiere calcio | 6-40 utile +sport\nBiglietti per una partita | Novanta minuti allo stadio, dal vivo. | 25-180 | biglietti partita serie a | esperienza +sport per-tutti\nVisita guidata allo stadio | Spogliatoi, panchine e museo del club. | 12-45 | tour stadio museo calcio | esperienza originale\nTrasferta con hotel e partita | Una città nuova, la squadra e una notte fuori. | 180-600 | pacchetto partita hotel calcio | esperienza 18+ originale +viaggi\n\n@ tennis 8+\nRacchetta da padel | Leggera e maneggevole, perfetta per migliorare. | 40-250 | racchetta padel | 12+ +sport\nRacchetta da tennis | Equilibrata tra potenza e controllo. | 45-250 | racchetta tennis | +sport\nBorsone porta racchette | Con lo scomparto per le scarpe. | 35-120 | borsone tennis padel | utile\nGrip, polsini e palline | I pezzi che finiscono sempre prima del previsto. | 10-30 | overgrip polsini palline tennis padel | utile\nScarpe da tennis o padel | La suola giusta cambia tutto. | 50-160 | scarpe tennis padel | utile\nSet da ping pong per ogni tavolo | Rete che si allunga, racchette e palline. | 16-45 | set ping pong rete allungabile | divertente +giochi +sport per-tutti\nLezione di tennis o padel | Un'ora con un maestro per sistemare i colpi. | 25-70 | lezione padel tennis maestro | esperienza +sport per-tutti\nBiglietti per un torneo di tennis | I campioni visti da pochi metri. | 30-200 | biglietti torneo tennis | esperienza +sport per-tutti\nOre già pagate al campo da padel | Manca solo l'avversario. | 40-200 | prenotazione campo padel pacchetto ore | esperienza 12+ utile\n\n@ bici 12+\nCasco da bici con luce | Protegge e si fa vedere di sera. | 35-150 | casco bici luce led | utile\nBorsa da bici impermeabile | Per andare al lavoro o partire per più giorni. | 25-110 | borse bici impermeabili | utile\nCiclocomputer GPS | Percorsi, salite e chilometri sempre sott'occhio. | 60-350 | ciclocomputer gps | +tecnologia\nLuci ricaricabili per bici | Piccole, forti e si caricano con la USB. | 14-50 | luci bici ricaricabili | utile\nAttrezzo multiuso da ciclista | Nella tasca della maglia, risolve quasi tutto. | 12-40 | multiattrezzo bici | utile\nLucchetto robusto | Per lasciare la bici fuori dal bar con meno ansia. | 25-90 | lucchetto bici antifurto | utile\nRullo per pedalare in casa | Per allenarsi anche quando piove. | 90-500 | rullo bici smart | 16+ +fitness\nLibro con le salite più belle | Passi, strade bianche e storie di ciclismo. | 16-40 | libro salite ciclismo italia | +lettura +viaggi\nMaglia da ciclismo in stile vintage | I colori e la lana di una volta. | 40-110 | maglia ciclismo vintage | 16+\nBicicletta elettrica | Le salite diventano pianura. | 700-3000 | bicicletta elettrica | 16-78 utile +generale per-tutti\nTour in bici con guida | Strade secondarie, soste e assaggi. | 25-90 | tour in bici guidato | esperienza +natura +viaggi per-tutti\nWeekend in bicicletta | Due giorni su una ciclabile, con i bagagli che viaggiano da soli. | 120-400 | weekend cicloturismo | esperienza 16+ +viaggi +natura\nMessa a punto dal meccanico | Freni, cambio e ruote tornano come nuovi. | 25-90 | messa a punto bici | esperienza utile\n\n@ corsa 14+\nAuricolari sportivi | Restano al loro posto anche in discesa. | 25-180 | auricolari sport corsa | utile +musica +fitness per-tutti\nMarsupio da corsa | Telefono e chiavi fermi, senza rimbalzi. | 12-35 | marsupio running | utile\nOrologio GPS per correre | Ritmo, battito e allenamenti guidati. | 100-450 | orologio gps running | +tecnologia\nScarpe da running | Ammortizzate, da scegliere in base all'appoggio. | 60-200 | scarpe running | utile\nPistola massaggiante | Scioglie i muscoli dopo l'allenamento. | 35-180 | pistola massaggiante muscolare | 16+ utile +fitness +relax +sport per-tutti\nMedagliere da parete | Le medaglie delle gare trovano finalmente posto. | 16-45 | medagliere da parete running | originale\nFascia per il battito cardiaco | Più precisa del polso, si collega al telefono. | 30-90 | fascia cardio bluetooth | utile +fitness\nLibro motivante sulla corsa | Per i giorni in cui piove e il divano chiama. | 12-25 | libro corsa running motivazione | +lettura\nLuci e fascia riflettente | Per correre di sera e farsi vedere. | 10-28 | luce running riflettente | utile\nTapis roulant pieghevole | Si corre anche quando fuori diluvia. | 200-900 | tapis roulant pieghevole | 18-75 +fitness per-tutti\nIscrizione a una gara | Dieci chilometri o una mezza maratona da preparare. | 15-70 | iscrizione mezza maratona 10 km | esperienza originale\nProgramma con un allenatore di corsa | Tabelle su misura e consigli per qualche mese. | 60-250 | personal trainer running online | esperienza utile\nAnalisi della corsa | Video e misure per correre meglio e farsi meno male. | 40-120 | analisi appoggio corsa test | esperienza utile\n\n@ fitness 16+\nTappetino da allenamento spesso | Comodo per addominali, stretching e yoga. | 18-70 | tappetino fitness spesso | utile +yoga\nElastici per allenarsi | Una palestra intera in un sacchetto. | 12-40 | elastici fitness set | utile +viaggi\nManubri regolabili | Un solo paio al posto di tutta la rastrelliera. | 60-400 | manubri regolabili | 16-70 utile\nOrologio per lo sport | Battito, sonno e allenamenti sempre al polso. | 40-400 | smartwatch fitness | +tecnologia +sport +corsa\nCorda per saltare con contatore | Dieci minuti che valgono una corsa. | 10-30 | corda salto contatore | 12-55 divertente\nKettlebell | Un attrezzo solo per forza e resistenza. | 20-80 | kettlebell | 16-60\nRullo per massaggiare i muscoli | Da usare dopo l'allenamento, anche davanti alla TV. | 14-45 | foam roller massaggio | utile +corsa +yoga\nBorsone da palestra | Con lo scomparto per le scarpe e quello per il bagnato. | 20-90 | borsone palestra scomparto scarpe | utile +sport\nShaker elettrico | Frullati pronti in pochi secondi, senza grumi. | 14-40 | shaker elettrico proteine | utile\nPanca regolabile per casa | Si piega e sparisce sotto il letto. | 60-200 | panca pesi pieghevole | 16-60 utile\nCyclette compatta | Una pedalata anche quando fuori piove. | 120-500 | cyclette | utile +bici\nSedute con un personal trainer | Qualcuno che corregge, motiva e tiene il conto. | 40-300 | personal trainer lezioni | esperienza utile\nAbbonamento in palestra | Un mese o più per provare corsi e sala attrezzi. | 30-400 | abbonamento palestra regalo | esperienza utile\nLezione di una disciplina nuova | Boxe, acrobatica aerea o crossfit: si sceglie all'ultimo. | 10-35 | lezione prova boxe crossfit | esperienza divertente originale +sport\n\n@ yoga 14+\nTappetino da yoga in sughero | Naturale, antiscivolo e bello da srotolare. | 25-90 | tappetino yoga sughero |\nCuscino da meditazione | L'altezza giusta per stare seduti senza pensarci. | 20-60 | cuscino meditazione zafu | +relax\nBlocchi e cinghia da yoga | Per arrivare con calma anche alle posizioni difficili. | 12-35 | blocchi yoga cinghia set | utile\nCompleto morbido per yoga | Traspirante e comodo, si usa anche fuori. | 25-90 | completo yoga | lei\nCampana tibetana | Un suono lungo che accompagna la meditazione. | 18-70 | campana tibetana | originale +relax\nUn anno di meditazione guidata | Pochi minuti al giorno con un'app dedicata. | 30-70 | abbonamento app meditazione | +relax\nLibro su yoga e respirazione | Sequenze illustrate da seguire a casa. | 14-35 | libro yoga respirazione | +lettura\nRuota da yoga | Scioglie la schiena e aiuta le aperture. | 18-50 | ruota yoga |\nCarnet di lezioni di yoga | Cinque o dieci lezioni in un centro vicino. | 40-150 | carnet lezioni yoga | esperienza utile\nRitiro di yoga nella natura | Un weekend di pratica, silenzio e cibo buono. | 150-500 | ritiro yoga weekend | esperienza 18+ originale +natura +relax\nBagno di suoni | Ci si sdraia e ci si lascia cullare da gong e campane. | 15-45 | bagno sonoro campane tibetane | esperienza originale +relax\n\n@ danza 5+\nBorsa da ballo | Scarpe, body e borraccia in ordine. | 16-50 | borsa danza | utile\nScarpe da ballo | Per la sala o per le serate latine. | 35-110 | scarpe da ballo latino americano | 14+ utile\nCarillon con ballerina | Un classico che emoziona a ogni età. | 18-60 | carillon ballerina | lei romantico\nSpecchio grande per provare i passi | Leggero, si appoggia ovunque. | 40-150 | specchio grande da terra | 10+ utile +casa per-tutti\nBiglietti per un balletto | Una serata a teatro tra scene e costumi. | 25-150 | biglietti balletto teatro | esperienza +teatro per-tutti\nCorso di ballo | Salsa, tango o hip hop: le prime lezioni. | 35-150 | corso di ballo | esperienza 10+ divertente\nLezione di ballo per due | Un'ora privata per non pestarsi più i piedi. | 35-90 | lezione privata ballo coppia | esperienza 18+ romantico divertente\n\n@ cavalli 6+\nKit per la cura del cavallo | Spazzole e pettini in una valigetta. | 20-60 | kit grooming cavallo | utile\nGuanti e calze da equitazione | Piccole cose che fanno la differenza in sella. | 14-45 | guanti calze equitazione | utile\nCaschetto da equitazione | Leggero e ventilato. | 40-200 | casco equitazione | utile\nLibro fotografico sui cavalli | Razze e paesaggi da tutto il mondo. | 16-45 | libro fotografico cavalli | +animali +lettura\nPasseggiata a cavallo | Un paio d'ore tra boschi o spiagge, anche per chi comincia. | 25-90 | passeggiata a cavallo | esperienza originale +natura +animali per-tutti\nLezioni di equitazione | Un pacchetto per imparare o riprendere. | 50-250 | lezioni equitazione pacchetto | esperienza\n\n@ basket 8+\nPallone da basket da esterno | Buona presa anche sul cemento. | 18-60 | pallone basket outdoor | 8-45 +sport\nCanestro da giardino regolabile | Si alza insieme ai progressi. | 60-350 | canestro basket regolabile giardino | 8-45 +sport\nCanestro da camera | Qualche tiro tra un compito e una riunione. | 14-40 | mini canestro da camera | 8-50 divertente +ufficio per-tutti\nMaglia da basket americano | Quella del giocatore preferito. | 45-130 | maglia nba ufficiale | 8-50\nBiglietti per una partita di basket | Tifo, musica e schiacciate dal vivo. | 15-90 | biglietti partita basket | esperienza +sport per-tutti\n\n@ pallavolo 8+\nPallone da volley ufficiale | Morbido al tocco, quello delle gare. | 20-80 | pallone pallavolo mikasa ufficiale | 8-45 +sport\nRete da beach volley portatile | Si monta in spiaggia in pochi minuti. | 35-150 | rete beach volley portatile | 8-50 divertente +mare\nGinocchiere professionali | Per buttarsi su ogni palla. | 14-45 | ginocchiere pallavolo | 8-50 utile\nBiglietti per una partita di volley | La nazionale o la squadra della città. | 12-70 | biglietti pallavolo | esperienza +sport per-tutti\n\n@ lotta 12+\nGuantoni da boxe | Buona protezione per sacco e allenamenti. | 30-120 | guantoni boxe | 12-55 +sport\nSacco da boxe da casa | Per scaricare la giornata in dieci minuti. | 50-250 | sacco boxe | 14-55 +fitness\nFasce, corda e paradenti | Il kit che serve a ogni lezione. | 12-35 | fasce boxe paradenti | utile\nLibro sulle arti marziali | Storia, filosofia e tecniche illustrate. | 14-35 | libro arti marziali | +lettura\nCorso di autodifesa | Poche lezioni per acquistare sicurezza. | 40-150 | corso autodifesa | esperienza utile\nBiglietti per un incontro di boxe | Una serata di sport da vedere dal vivo. | 30-150 | biglietti boxe mma | esperienza 18+\n\n@ golf 14+\nPalline da golf personalizzate | Con nome o iniziali, si ritrovano prima. | 20-50 | palline golf personalizzate | originale\nTappeto da golf per casa | Qualche buca in salotto o in ufficio. | 25-90 | tappeto putting golf casa | divertente +ufficio\nGuanto e accessori da golf | Alza pitch, tee e guanto in confezione regalo. | 16-50 | set accessori golf regalo | utile\nTelemetro da golf | La distanza dalla bandiera in un attimo. | 80-300 | telemetro golf | utile +tecnologia\nLezione di golf | Con un maestro, anche per chi non ha mai provato. | 35-100 | lezione golf | esperienza +sport\nGiro su un campo da golf da scoprire | Diciotto buche in un posto nuovo. | 50-150 | green fee golf | esperienza\n\n@ sport 10+\nAsciugamani in microfibra per lo sport | Leggeri, si asciugano in fretta. | 10-30 | asciugamano sport microfibra set | utile +fitness\nVideocamera per lo sport | Per rivedere discese, tuffi e partite. | 80-450 | action camera 4k | 10-65 originale +tecnologia +fotografia +viaggi +bici +neve +mare +ragazzi\nBiografia di un grande campione | Allenamenti, sconfitte e rivincite raccontate da vicino. | 12-28 | biografia sportivo campione libro | 12+ +lettura\nFelpa tecnica con cappuccio | Per il riscaldamento e per il divano. | 30-90 | felpa sportiva cappuccio | 10-65\nCuffie a conduzione ossea | Si sente la musica e anche quello che succede intorno. | 60-180 | cuffie conduzione ossea | 14-70 utile +corsa +bici +tecnologia +musica\nBocce in resina | Per le sfide in spiaggia, al parco o al circolo. | 20-90 | set bocce resina | 6+ nonni divertente +giochi\nCorda elastica da equilibrio | Un nastro tra due alberi e una sfida con se stessi. | 30-70 | slackline kit | 8-50 divertente +natura\nSkateboard o longboard | Per muoversi in città o imparare qualche trucco. | 35-180 | skateboard longboard | 8-40 divertente +ragazzi\nPattini in linea | Per le ciclabili e le sere d'estate. | 40-200 | pattini in linea | 6-50 divertente\nFrisbee e giochi da prato | Per i pomeriggi al parco. | 10-25 | frisbee giochi da prato | 6+ divertente\nAbbigliamento tecnico per allenarsi | Leggero, traspirante e del colore preferito. | 30-150 | completo sportivo tecnico | 10-70 +fitness +corsa\nMassaggio sportivo | Rimette in moto i muscoli stanchi. | 35-90 | massaggio sportivo | esperienza 16+ utile +fitness +corsa +relax\nLancio con il paracadute in tandem | Un minuto di caduta libera che si racconta per anni. | 200-350 | lancio paracadute tandem | 18-60 esperienza originale\nRafting sul fiume | Una discesa in gommone con guida e caschetto. | 35-90 | rafting | esperienza 14-60 divertente +natura\nVolo nella galleria del vento | La caduta libera senza aereo. | 50-130 | indoor skydiving volo | esperienza 6-70 originale divertente\nBiglietti per una gara dal vivo | Atletica, rugby o ginnastica: si sceglie insieme. | 15-120 | biglietti eventi sportivi | esperienza\n\n@ auto 16+\nModellino di un'auto storica | Dettagli curati, perfetto su una mensola. | 20-150 | modellino auto 1:18 storica | 10+ +collezioni\nSupporto magnetico per telefono | Navigatore ben visibile, si aggancia con una mano. | 12-45 | supporto telefono auto magnetico | 18+ utile +tecnologia\nKit per lavare e lucidare l'auto | Shampoo, panni e cera per farla tornare nuova. | 20-80 | kit pulizia auto completo | 18+ utile papa\nTelecamera per il cruscotto | Registra il viaggio e può servire in caso di incidente. | 35-180 | dash cam | 18+ utile +tecnologia\nLibro sulla storia dell'automobile | Motori, carrozzieri e corse leggendarie. | 18-60 | libro storia automobile | +cultura +lettura\nVolante da gioco con pedali | Gare virtuali che sembrano vere. | 60-400 | volante gaming pedali | 8+ divertente +videogiochi per-tutti\nPortachiavi in pelle con iniziali | Semplice, elegante e personale. | 12-35 | portachiavi pelle personalizzato iniziali | collega +moda\nCappellino e felpa di una scuderia | Per la gara della domenica. | 20-110 | abbigliamento ufficiale ferrari f1 | 6+\nAuto da corsa in mattoncini | Centinaia di pezzi e un modello da esporre. | 20-250 | lego technic auto | 8+ +costruzioni per-tutti\nPoster di un'auto leggendaria | Linee e motore su una stampa da garage o da studio. | 12-40 | poster auto d'epoca stampa | 10+\nOrganizer per il bagagliaio | Borse della spesa e attrezzi che non rotolano più. | 15-40 | organizer bagagliaio auto | 18+ utile\nGiro in pista su una supercar | Qualche giro al volante con l'istruttore accanto. | 90-350 | guida ferrari lamborghini pista | esperienza 18+ originale\nGara di kart tra amici | Caschi, qualifiche e podio. | 20-60 | gara kart | esperienza 12+ divertente per-tutti\nMuseo dell'auto o della moto | Modelli storici visti da vicino. | 12-35 | biglietti museo auto ferrari alfa romeo | esperienza 6+ +moto\nBiglietti per un Gran Premio | Il rumore dei motori non si dimentica. | 100-600 | biglietti gran premio | esperienza 8+ originale +moto\nNoleggio di un'auto d'epoca | Un giorno in cabriolet tra le colline. | 200-600 | noleggio auto d'epoca | esperienza 25+ originale romantico +viaggi per-tutti\n\n@ moto 16+\nInterfono per casco | Musica, navigatore e due parole con chi sta dietro. | 60-300 | interfono moto casco | 18+ utile +tecnologia\nGuanti da moto | Protezioni giuste e presa sicura. | 35-150 | guanti moto | utile\nBorsa da moto | Il necessario per una gita di un giorno. | 35-130 | borsa moto serbatoio | utile\nTelo coprimoto resistente | Pioggia e polvere restano fuori. | 20-70 | telo coprimoto | utile\nGuida alle strade più belle da fare in moto | Passi, curve e soste consigliate. | 14-35 | libro strade moto italia itinerari | +viaggi +lettura\nCasco in stile vintage | L'aspetto degli anni Settanta, la sicurezza di oggi. | 80-300 | casco vintage moto |\nGiacca da moto | Protettiva, ma bella anche da ferma. | 100-450 | giacca moto |\nModellino di una moto famosa | Per la scrivania o per la vetrina. | 15-90 | modellino moto | 8+ +collezioni per-tutti +auto\nTour in Vespa | Una giornata tra colline e paesi, con casco e mappa. | 45-150 | tour in vespa | esperienza 18+ romantico divertente +viaggi per-tutti +auto\nCorso di guida in pista | Traiettorie e frenate con istruttori esperti. | 150-500 | corso guida moto pista | esperienza 18+ originale\n", ne = "\n@ tecnologia 14+\nAltoparlante con assistente vocale | Musica, timer e luci con la voce. | 30-150 | altoparlante intelligente assistente vocale | utile +casa +musica\nBase di ricarica tre in uno | Telefono, orologio e auricolari su un solo supporto. | 20-90 | stazione ricarica 3 in 1 | utile +ufficio\nLampadine intelligenti | Colori e orari si scelgono dal telefono. | 15-90 | lampadine smart kit | +casa\nAnello intelligente | Misura sonno e attività senza uno schermo al polso. | 60-400 | anello smart | 18+ originale +fitness\nTastiera meccanica | Il suono dei tasti dà soddisfazione. | 40-180 | tastiera meccanica | +ufficio +videogiochi\nDrone con telecamera | Riprese dall'alto facili da pilotare. | 60-600 | drone telecamera | originale +fotografia +viaggi +ragazzi\nStampante 3D | Dal disegno sullo schermo all'oggetto in mano. | 180-700 | stampante 3d | originale +creativita +faidate\nTablet | Per leggere, disegnare e guardare film. | 100-700 | tablet | utile +lettura +cinema +generale +ragazzi\nVisore per la realtà virtuale | Giochi, viaggi e allenamenti dentro un altro mondo. | 250-600 | visore realtà virtuale | 14-65 originale divertente +videogiochi +ragazzi\nMini computer da programmare | Una scheda piccola per progetti infiniti. | 40-180 | raspberry pi kit | 12+ originale +scienza\nSupporto per computer portatile | Lo schermo sale, la schiena si raddrizza. | 18-60 | supporto laptop alluminio | utile +ufficio\nPresa intelligente | Accende e spegne tutto anche da lontano. | 10-35 | presa smart wifi | utile +casa\nScaldatazza da scrivania | Il caffè resta caldo anche durante la riunione lunga. | 14-35 | scaldatazza usb | utile divertente +ufficio +caffe +te\nQuaderno che si riusa | Si scrive a mano e gli appunti finiscono sul telefono. | 20-60 | quaderno digitale riutilizzabile | originale utile +scrittura +ufficio\nVideocitofono intelligente | Si risponde alla porta dal telefono. | 45-200 | videocitofono wifi | 25+ utile +casa\nSchermo portatile | Un secondo monitor che sta nello zaino. | 80-250 | monitor portatile usb c | utile +ufficio +videogiochi\nOcchiali con altoparlanti | Musica e chiamate senza niente nelle orecchie. | 60-350 | occhiali smart audio bluetooth | 16+ originale +musica\nKit per la pulizia dei dispositivi | Schermi, tastiere e auricolari tornano come nuovi. | 10-25 | kit pulizia schermo tastiera auricolari | utile +ufficio\nOrologio intelligente | Notifiche, sport e pagamenti al polso. | 50-500 | smartwatch | utile +fitness +sport +generale +ragazzi\nCorso di programmazione | Le basi per creare la prima app o il primo sito. | 15-300 | corso programmazione online | esperienza 12+ utile\nAvventura in realtà virtuale | Missioni di gruppo con visori e zaini. | 18-50 | sala realtà virtuale | esperienza 10+ divertente +videogiochi +ragazzi\nVolo in un simulatore professionale | La cabina di un aereo vero, senza lasciare terra. | 60-200 | simulatore di volo esperienza | esperienza 12+ originale\nFiera della tecnologia | Robot, prototipi e novità da provare. | 8-40 | biglietti fiera tecnologia maker | esperienza 8+ +scienza\n\n@ videogiochi 8+\nController senza fili | Presa comoda e batteria che dura. | 35-180 | controller wireless | utile\nCarta regalo per giochi | Il prossimo titolo lo sceglie chi gioca. | 10-100 | carta regalo playstation xbox nintendo steam | utile\nConsole portatile | I giochi preferiti sul divano o in treno. | 180-600 | console portatile nintendo switch | +ragazzi per-tutti\nConsole con i giochi degli anni Ottanta e Novanta | Decine di classici, si collega alla TV. | 35-150 | console retro giochi classici | divertente originale +collezioni per-tutti\nCuffie da gioco | Microfono chiaro e ore di partita senza fastidio. | 30-200 | cuffie gaming | utile\nSedia da gioco | Sostiene la schiena nelle sessioni lunghe. | 100-400 | sedia gaming | 12+ utile\nLuci per la postazione | Strisce e barre che seguono lo schermo. | 15-120 | luci led gaming | originale\nTappetino grande per mouse | Copre tutta la scrivania, con una grafica che piace. | 12-40 | tappetino mouse xxl gaming | utile +ufficio\nLibro sulla storia dei videogiochi | Dalle sale giochi a oggi, con tante immagini. | 16-45 | libro storia videogiochi | +lettura\nSupporto per controller e cuffie | Ordine sulla scrivania, finalmente. | 14-35 | supporto controller cuffie | utile\nVideogioco appena uscito | Quello che è già nella lista dei desideri. | 35-80 | videogiochi novità | +ragazzi per-tutti\nCatalogo di giochi in abbonamento | Centinaia di titoli da provare per qualche mese. | 20-100 | abbonamento game pass playstation plus | utile\nCabinato arcade da casa | Come in sala giochi, ma senza gettoni. | 120-500 | cabinato arcade casa | 16-65 originale divertente\nConsole di ultima generazione | Grafica, film e giochi su un solo apparecchio. | 350-800 | console playstation xbox | 10+ +ragazzi per-tutti\nComputer da gioco | Potente, silenzioso e pronto per i titoli più nuovi. | 800-2500 | pc gaming | 14+ +tecnologia +ragazzi per-tutti\nSerata in una sala giochi | Flipper, gare e sfide a gettoni. | 8-35 | sala giochi arcade | esperienza divertente per-tutti\nFiera di videogiochi | Anteprime, tornei e postazioni libere. | 12-50 | fiera videogiochi biglietti | esperienza divertente\n\n@ giochi 8+\nGioco da tavolo premiato | Regole in dieci minuti, partite sempre diverse. | 20-60 | gioco da tavolo premio spiel | divertente\nEscape room in scatola | Enigmi e codici da risolvere sul tavolo di casa. | 12-35 | exit gioco escape room | 10+ divertente originale +ragazzi\nPuzzle da mille pezzi | Un'immagine che merita di essere incorniciata. | 10-35 | puzzle 1000 pezzi | nonni\nSet di carte e fiches | Serate di poker con tutto il necessario. | 18-80 | set poker fiches carte | 18+ divertente\nCarte da burraco e segnapunti | Per le sfide del dopocena. | 12-35 | carte burraco set segnapunti | 14+ nonni\nGioco di carte da portare ovunque | Dieci minuti a partita e tante risate. | 8-25 | giochi di carte divertenti | 7+ divertente +viaggi\nPuzzle in legno con ingranaggi | Si muove davvero e si monta senza colla. | 18-70 | puzzle 3d legno meccanico | 12+ originale +costruzioni\nPrimo set per giochi di ruolo | Manuale, dadi e la prima avventura da vivere in gruppo. | 18-60 | dungeons and dragons starter set | 12+ +saghe\nLibro di enigmi | Logica, codici e trappole per la mente. | 10-25 | libro enigmi logica | nonni +lettura\nRompicapo in metallo | Sembra facile finché non lo si prende in mano. | 10-30 | rompicapo metallo set | 10+ divertente +ufficio\nCarte con domande per conoscersi | Fanno parlare anche i più timidi. | 12-30 | gioco domande conoscersi carte | 16+ originale\nTavolo da gioco pieghevole | Panno comodo e nessuna carta che scivola. | 50-250 | tavolo da gioco pieghevole | 18+ utile\nBiliardo da tavolo | Piccolo, ma le sfide sono serie. | 30-200 | biliardo da tavolo | divertente\nEscape room dal vivo | Un'ora per uscire dalla stanza, in squadra. | 14-35 | escape room | esperienza 10-70 divertente originale +ragazzi\nCena con delitto | Tra una portata e l'altra si cerca il colpevole. | 35-70 | cena con delitto | esperienza 16+ divertente originale +teatro\nCaccia al tesoro in città | Indizi, monumenti e una squadra da guidare. | 8-35 | caccia al tesoro città | esperienza divertente +viaggi\n\n@ costruzioni 8+\nMattoncini per adulti | Monumenti, fiori o auto da esporre. | 30-250 | lego icons adulti | 14+ originale +casa\nMazzo di fiori in mattoncini | Non appassisce e si monta in una sera. | 30-65 | lego fiori bouquet | 14+ originale romantico lei valentino\nKit di modellismo | Aereo, nave o auto da montare e dipingere. | 18-90 | kit modellismo | 10+ +auto\nColori e attrezzi per modellisti | Pennelli sottili, pinze e vernici. | 16-60 | set attrezzi modellismo | 12+ utile\nTrenino elettrico | Locomotiva, binari e un paesaggio da inventare. | 60-300 | trenino elettrico set | nonni +collezioni\nCasa in miniatura da costruire | Mobili, luci e dettagli minuscoli. | 18-50 | casa miniatura kit fai da te | 12+ originale +creativita\nMacchina telecomandata veloce | Corre sullo sterrato e salta come quelle vere. | 30-250 | macchina telecomandata fuoristrada | 7+ divertente +auto\nParco in miniatura | L'Italia o il mondo in scala, da girare a piedi. | 10-30 | parco miniatura biglietti | esperienza 4+ originale +viaggi\n\n@ umorismo 12+\nCalzini con una faccia stampata | Si manda una foto e il risultato è esilarante. | 12-28 | calzini personalizzati faccia foto | divertente\nGioco da tavolo per ridere in gruppo | Domande scomode, risposte peggiori. | 15-40 | gioco da tavolo divertente adulti | 16+ divertente +giochi\nTrofeo personalizzato | Un Oscar per il talento più inutile. | 12-35 | trofeo personalizzato divertente | divertente collega\nTazza con frase ironica | Dice quello che al mattino si pensa soltanto. | 8-20 | tazza frase divertente | divertente collega +ufficio +caffe\nLibro di umorismo | Pagine da leggere a voce alta. | 10-22 | libro umoristico divertente | divertente +lettura\nPigiama intero da animale | Comodo, caldo e impossibile da indossare seriamente. | 22-50 | kigurumi pigiama intero | 8-55 divertente\nCaricatura da una foto | Un ritratto che esagera con affetto. | 18-60 | caricatura personalizzata foto | divertente originale collega +arte\nPuzzle quasi impossibile | Mille pezzi tutti uguali, per mettere alla prova la pazienza. | 12-30 | puzzle impossibile | divertente +giochi\nCuscino con foto buffa | Quella che non doveva vedere nessuno. | 14-30 | cuscino personalizzato foto | divertente\nKit di scherzi innocui | Per chi ride prima di tutti gli altri. | 10-25 | kit scherzi | 8-50 divertente\nGonfiabile gigante per la piscina | Un fenicottero o una fetta di pizza, formato enorme. | 15-50 | gonfiabile gigante piscina | 8-55 divertente +mare\nBowling da tavolo | Strike anche in ufficio. | 12-30 | mini bowling da tavolo | 8+ divertente +ufficio\nMacchina per zucchero filato | La festa di paese in cucina. | 25-60 | macchina zucchero filato | divertente +dolci\nCostume o maschera per la prossima festa | Per non arrivare in borghese. | 15-60 | costume divertente adulto | 12-60 divertente\nCabina per foto ricordo | Accessori buffi, sfondo e una serata di scatti. | 15-60 | photo booth accessori festa | divertente +fotografia\nFlipper da tavolo | Palline, luci e punteggi da battere. | 25-120 | flipper da tavolo | 6+ divertente +giochi\nSerata di cabaret | Comici dal vivo e mal di pancia dalle risate. | 12-50 | spettacolo comico stand up biglietti | esperienza 16+ divertente +teatro\nLancio delle asce | Un'ora con istruttore e bersagli di legno. | 18-45 | lancio delle asce | esperienza 18-70 divertente originale\nPartita a paintball o laser game | Due squadre, molta strategia e poca dignità. | 12-45 | paintball laser game | esperienza 12-55 divertente +ragazzi\nSerata al bowling | Scarpe improbabili e sfide all'ultimo birillo. | 8-30 | bowling | esperienza 6+ divertente\nStanza dove rompere tutto | Casco, mazza e vecchi piatti da distruggere in sicurezza. | 25-70 | rage room | esperienza 18-65 divertente originale\n\n@ sorprese 14+\nLampada che fluttua | Resta sospesa a mezz'aria e sembra un trucco. | 35-130 | lampada levitante | originale +casa +tecnologia\nPuzzle con una foto personale | Mille pezzi per ricomporre un ricordo. | 15-45 | puzzle personalizzato foto | 8+ originale nonni +giochi\nLibro con la sua storia | Racconta la vita di chi lo riceve, con nomi e foto. | 25-90 | libro personalizzato storia | originale romantico +lettura\nRitratto in stile illustrato | Da una foto a un disegno d'autore. | 18-120 | ritratto illustrato personalizzato foto | originale +arte\nScatola che si apre a fiore con le foto | Si toglie il coperchio e i ricordi saltano fuori. | 12-35 | explosion box foto | originale romantico valentino\nTest sulle origini della famiglia | Un campione di saliva e si scopre da dove si viene. | 50-110 | test dna origini | 18+ originale genitori\nRosa stabilizzata sotto vetro | Resta bella per anni, senz'acqua. | 20-70 | rosa stabilizzata cupola vetro | originale romantico lei mamma +casa valentino\nMappa stampata di un luogo importante | La strada di casa o quella di un incontro speciale. | 15-60 | mappa personalizzata luogo stampa | originale romantico +casa +viaggi\nScatola misteriosa a tema | Non si sa cosa c'è dentro finché non si apre. | 20-90 | mystery box tema | originale divertente\nQuadro con lo spartito di un suono | La voce o la canzone preferita diventano un disegno. | 20-70 | stampa onda sonora personalizzata | originale romantico +musica\nGiardino in bottiglia già pronto | Un piccolo mondo verde che vive quasi da solo. | 25-90 | terrario chiuso pronto | originale +casa +giardino\nClessidra o orologio insolito | Il tempo si guarda in un modo diverso. | 18-90 | orologio insolito design originale | originale +casa\nGita a sorpresa di un giorno | La meta si scopre solo alla partenza. | 30-120 | gita a sorpresa un giorno | esperienza originale divertente +viaggi\nVolo in mongolfiera | L'alba vista dal cielo, in silenzio. | 150-300 | volo in mongolfiera | esperienza 12-75 originale romantico +natura +generale\nGiro in elicottero | La città o la costa dall'alto. | 80-350 | giro in elicottero | esperienza 8+ originale\nNotte in una bolla trasparente | Si dorme sotto le stelle, al caldo. | 130-350 | dormire bolla trasparente | esperienza 18+ originale romantico +astronomia +natura\nUn giorno in una bottega artigiana | Con un liutaio, un fabbro o un maestro vetraio. | 45-200 | laboratorio artigiano esperienza vetro | esperienza originale +creativita +cultura\nSpettacolo di magia | Da guardare da vicino senza capire come fanno. | 15-70 | spettacolo di magia biglietti | esperienza 6+ originale divertente +teatro\nVolo su un piccolo aereo | Con un pilota accanto e, volendo, i comandi in mano. | 80-250 | volo ultraleggero aliante | esperienza 14-75 originale\nViaggio a sorpresa | La destinazione arriva in una busta poco prima di partire. | 250-900 | viaggio a sorpresa destinazione segreta | esperienza 18+ originale romantico +viaggi\nCena in un posto fuori dal comune | In una grotta, su un tram o in una serra. | 45-160 | cena location insolita | esperienza 16+ originale romantico +cucina\n\n@ relax 16+\nMassaggiatore per collo e spalle | Un quarto d'ora la sera cambia la giornata. | 30-120 | massaggiatore cervicale shiatsu | utile nonni genitori papa\nCoperta pesata | Avvolge come un abbraccio e concilia il sonno. | 35-110 | coperta ponderata | originale +casa\nDiffusore di oli essenziali | Lavanda o agrumi, a seconda dell'umore. | 16-70 | diffusore oli essenziali | collega +casa mamma\nCofanetto per un bagno caldo | Sali, candela e bombe effervescenti. | 14-45 | cofanetto bagno spa regalo | mamma +bellezza\nMascherina per dormire in seta | Buio totale e niente segni sul viso. | 10-35 | mascherina seta notte | utile +viaggi\nCuscino per la cervicale | Sostiene bene e migliora il riposo. | 25-90 | cuscino cervicale memory | utile\nMacchina per i suoni della notte | Pioggia, mare e fruscii per addormentarsi. | 18-60 | macchina rumore bianco | originale\nPantofole morbide in lana | Appena si infilano, la giornata è finita. | 16-70 | pantofole lana | nonni natale +casa mamma\nSveglia che simula l'alba | Una luce dolce al posto dell'allarme. | 30-150 | sveglia luce alba | originale utile +casa\nPoltrona massaggiante | Il massaggio serale senza uscire di casa. | 300-1500 | poltrona massaggiante | 30+ genitori +casa +generale\nVasca idromassaggio gonfiabile | La spa in giardino o in terrazza. | 300-900 | vasca idromassaggio gonfiabile | 25+ originale +casa +generale\nLibro da colorare per adulti | Disegni fitti e matite: la testa si svuota. | 10-28 | libro da colorare adulti matite | +arte +creativita\nPediluvio con massaggio | Acqua calda e bolle dopo una giornata in piedi. | 30-100 | pediluvio idromassaggio | 25+ utile genitori nonni\nBorsa dell'acqua calda con rivestimento morbido | Un classico che scalda le sere fredde. | 10-28 | borsa acqua calda rivestimento | natale nonni\nGiornata alle terme | Piscine calde, sauna e nient'altro da fare. | 25-90 | ingresso terme | esperienza romantico genitori mamma\nMassaggio in un centro benessere | Un'ora intera di silenzio e oli caldi. | 40-110 | massaggio centro benessere | esperienza mamma\nWeekend in una spa | Una notte, una colazione lenta e l'idromassaggio. | 130-450 | weekend spa hotel | esperienza 18+ romantico +generale valentino mamma\nPercorso serale in una spa | Vapori e luci soffuse dopo il tramonto. | 30-100 | percorso spa serale | esperienza 18+ romantico valentino\nSettimana in un hotel sul mare o alle terme | Sette giorni senza guardare l'orologio. | 600-2500 | hotel terme mare settimana | esperienza 18+ +viaggi +mare +generale\n\n@ bellezza 14+\nCofanetto per la cura del viso | Detergente, siero e crema da usare insieme. | 16-90 | cofanetto skincare viso | mamma lei\nProfumo di nicchia | Una fragranza che non si sente addosso a tutti. | 40-220 | profumo di nicchia | 16+ romantico valentino\nCampioni di profumi da provare | Dieci fragranze per scoprire quella giusta. | 15-60 | set campioni profumi nicchia | originale\nSpazzola ad aria calda | Asciuga e dà forma in un solo passaggio. | 30-180 | spazzola ad aria calda | utile lei\nPiastra per capelli | Veloce e delicata, per capelli lisci o mossi. | 30-250 | piastra capelli professionale | utile lei\nPalette di ombretti | Colori da giorno e da sera in un solo astuccio. | 14-60 | palette ombretti | lei\nSet per manicure | Fresa, lampada e smalti per farla a casa. | 18-80 | kit manicure gel | lei\nKit per la cura della barba | Olio, balsamo, pettine e forbici. | 15-50 | kit cura barba | 18+ lui\nRasoio tradizionale con accessori | La rasatura lenta del barbiere. | 20-80 | rasoio sicurezza kit rasatura | 18+ utile lui\nRasoio elettrico | Veloce al mattino e delicato sulla pelle. | 45-300 | rasoio elettrico uomo | 18+ utile lui papa\nSpecchio con luce | Ingrandisce e illumina come in camerino. | 18-80 | specchio trucco luce led | utile lei\nSpazzola elettrica per il viso | Vibrazioni delicate e pelle luminosa. | 18-150 | spazzola pulizia viso elettrica |\nCreme e saponi artigianali | Ingredienti semplici e profumi italiani. | 12-45 | saponi artigianali cofanetto regalo | 18+ mamma collega nonni\nBeauty case capiente | Tutto in ordine, a casa e in viaggio. | 14-60 | beauty case viaggio | utile +viaggi\nTrattamento viso in istituto | Un'ora di coccole e consigli su misura. | 35-110 | trattamento viso centro estetico | esperienza +relax\nLezione di trucco personale | Con i propri prodotti e una truccatrice vera. | 35-120 | lezione makeup personale | esperienza lei\nTaglio e piega da un bravo parrucchiere | Una pausa che si vede subito. | 25-100 | buono parrucchiere | esperienza\nCreare il proprio profumo | Un laboratorio per comporre una fragranza unica. | 45-150 | laboratorio creare profumo | esperienza originale romantico\n\n@ moda 14+\nSciarpa in cashmere | Leggera, calda e sempre di moda. | 35-180 | sciarpa cashmere | 20+ natale genitori mamma\nPortafoglio in pelle italiana | Cuciture curate e colore che migliora con il tempo. | 25-120 | portafoglio pelle made in italy | 16+ collega papa\nBorsa in pelle artigianale | Fatta in Italia, adatta a ogni giorno. | 60-400 | borsa pelle artigianale italiana | 18+ lei\nCintura in pelle con iniziali | Un classico reso personale. | 20-80 | cintura pelle personalizzata | 16+ lui papa\nOcchiali da sole | Una forma che sta bene a quasi tutti. | 25-220 | occhiali da sole |\nCappello in feltro o lana | Dà carattere anche a un cappotto semplice. | 18-90 | cappello feltro lana | 18+ natale\nGuanti in pelle | Caldi dentro, eleganti fuori. | 25-100 | guanti pelle foderati | 20+ natale\nFoulard in seta | Al collo, sulla borsa o tra i capelli. | 20-140 | foulard seta | 25+ lei mamma nonni\nSneaker in edizione particolare | Il paio che si nota per strada. | 70-250 | sneakers edizione limitata | 14-55 +ragazzi\nPigiama in raso o seta | Elegante anche per non uscire. | 25-150 | pigiama raso seta | 18+ lei romantico +relax\nCravatta in seta | Per il lavoro e per le cerimonie. | 20-90 | cravatta seta artigianale | 18+ lui collega laurea\nCalze colorate in confezione regalo | Un tocco allegro sotto i pantaloni seri. | 10-40 | calze colorate set regalo | divertente collega\nVestaglia morbida | Per le mattine lente del weekend. | 25-110 | vestaglia morbida | 18+ nonni +relax mamma\nBuono per un negozio di abbigliamento | Taglia e colore li sceglie chi lo riceve. | 20-200 | buono regalo abbigliamento | utile\nLibro sulla storia della moda | Sfilate, stilisti e fotografie iconiche. | 18-70 | libro storia della moda | 16+ +cultura +lettura\nMaglione in lana merino | Caldo, leggero e facile da abbinare. | 40-160 | maglione lana merino | 18+ natale\nCappotto o giacca di qualità | Il capo che si usa per anni. | 100-600 | cappotto giacca lana | 18+\nBorsone da weekend | In pelle o tela, con il posto giusto per tutto. | 40-300 | borsone weekend pelle tela | 18+ +viaggi\nAbito su misura | Tessuto, bottoni e fodera scelti insieme al sarto. | 350-1200 | abito su misura sartoria | 25+ lui originale\nConsulenza sui colori che donano di più | Colori, forme e un armadio che funziona. | 50-300 | consulenza armocromia immagine | 18+ esperienza originale +bellezza\nGiornata di shopping con un'esperta | Negozi scelti e consigli sinceri. | 80-300 | personal shopper | esperienza 18+\n\n@ gioielli 14+\nCollana con iniziale | Sottile, da non togliere mai. | 15-120 | collana iniziale argento oro | lei romantico valentino\nBracciale in argento | Semplice, si abbina a tutto. | 18-120 | bracciale argento 925 | lei mamma\nOrecchini punto luce | Piccoli e luminosi, per ogni giorno. | 18-250 | orecchini punto luce | lei romantico valentino\nOrologio da polso | Linea pulita, per il lavoro e per la sera. | 45-500 | orologio da polso elegante | laurea +moda\nOrologio automatico | Si carica con il movimento del polso, senza pila. | 150-1500 | orologio automatico | 18+ originale +moda +generale\nPortagioie con scomparti | Anelli e collane finalmente separati. | 18-80 | portagioie scomparti | lei utile +casa\nBracciale in pelle e acciaio | Discreto, adatto anche in ufficio. | 15-70 | bracciale pelle acciaio uomo | lui\nGemelli da camicia | Un dettaglio per le occasioni importanti. | 20-120 | gemelli camicia argento | 18+ lui laurea +moda\nCollana con un piccolo diamante | Un punto luce vero, nella sua scatola. | 150-1200 | collana punto luce diamante | 18+ lei romantico\nAnello con incisione | Una data o una parola nascosta all'interno. | 25-400 | anello personalizzato incisione | 16+ romantico valentino\nBracciale in oro 18 carati | Un regalo che resta e si tramanda. | 300-2000 | bracciale oro 18 carati | 18+ mamma\nCiondolo con la propria calligrafia | Una parola scritta a mano trasformata in gioiello. | 35-180 | gioiello personalizzato scrittura impronta | originale romantico\nOrecchini di perle | Un classico che non passa mai. | 25-300 | orecchini perle | 18+ lei mamma nonni\n", f = /^(\d+)(?:\+|-(\d+))$/;
function p(e) {
	let [, t, n] = e.match(f);
	return {
		minAge: Number(t),
		maxAge: n ? Number(n) : 120
	};
}
function m(e, t, n) {
	let [r, i, a, o, s = ""] = e.split("|").map((e) => e.trim()), [c, l] = a.split("-").map(Number), u = {
		name: r,
		description: i,
		low: c,
		high: l,
		query: o,
		theme: t,
		extra: [],
		tags: [],
		...n
	};
	for (let e of s.split(/\s+/).filter(Boolean)) f.test(e) ? Object.assign(u, p(e)) : e.startsWith("+") ? u.extra.push(e.slice(1)) : u.tags.push(e);
	return u;
}
function re(e) {
	let t = [], n = "", r = null;
	for (let i of e.split("\n").map((e) => e.trim()).filter(Boolean)) if (i.startsWith("@")) {
		let [, e, t] = i.split(/\s+/);
		n = e, r = p(t);
	} else t.push(m(i, n, r));
	return t;
}
var h = [
	d,
	l,
	te,
	u,
	ne,
	ee
].flatMap(re), g = {
	cucina: {
		love: "la cucina",
		words: "cucin* cuoc* ricett* chef fornelli gourmet cibo mangiare gastronom*"
	},
	dolci: {
		love: "i dolci",
		words: "dolci dolce pasticc* tort* cioccolat* biscott* gelat* cake"
	},
	vino: {
		love: "il vino",
		words: "vino vini sommelier enolog* enotec* cantine prosecco champagne bollicine",
		closed: !0
	},
	birra: {
		love: "la birra",
		words: "birr* luppol* pub",
		closed: !0
	},
	cocktail: {
		love: "i cocktail",
		words: "cocktail* gin whisky whiskey rum spritz mixolog* barman distillat* aperitiv* amari liquor*",
		closed: !0
	},
	caffe: {
		love: "il caffè",
		search: "caffè",
		words: "caffe espresso moka cappuccino barista"
	},
	te: {
		love: "tè e tisane",
		search: "tè",
		words: "tisan* infusi matcha"
	},
	griglia: {
		love: "la griglia",
		search: "barbecue",
		words: "grigli* barbecue bbq brace",
		closed: !0
	},
	vegetale: {
		love: "la cucina vegetale",
		words: "vegan* vegetarian* vegetal*",
		closed: !0
	},
	casa: {
		love: "la casa",
		words: "casa arredament* arredare decoraz* interior* design"
	},
	pratico: {
		love: "le cose utili",
		why: "Serve davvero, tutti i giorni",
		search: "",
		words: "util* pratic* organizz*"
	},
	giardino: {
		love: "il giardinaggio",
		search: "giardinaggio",
		words: "giardin* fiori fiore rose piante pianta bonsai balcon* orchide* botanic* succulent*",
		closed: !0
	},
	orto: {
		love: "l'orto",
		words: "orto orti ortaggi verdur* coltivar* coltivaz* agricoltur*",
		closed: !0
	},
	faidate: {
		love: "il fai da te",
		search: "fai da te",
		words: "fai_da_te bricolage falegnam* attrezz* riparar* restaur* legno officina",
		closed: !0
	},
	animali: {
		love: "gli animali",
		words: "animal* acquari* coniglio conigli criceto criceti pappagall* tartarug* veterinari* zoo"
	},
	cani: {
		love: "i cani",
		words: "cane cani cagnolin* cucciol* labrador",
		closed: !0
	},
	gatti: {
		love: "i gatti",
		words: "gatt* micio mici felin*",
		closed: !0
	},
	ecologia: {
		love: "l'ambiente",
		words: "ecolog* sostenib* ambient* riciclo riuso zero_waste green plastic_free clima"
	},
	natura: {
		love: "la natura",
		words: "natur* bosc* birdwatching uccelli funghi passeggiat* aria_aperta campagna outdoor",
		closed: !0
	},
	montagna: {
		love: "la montagna",
		words: "montagn* trekking escursion* camminat* camminare arrampicat* alpinis* rifugi* ferrat* dolomiti hiking",
		closed: !0
	},
	campeggio: {
		love: "il campeggio",
		words: "campegg* camper tenda avventur* sopravvivenz* scout bushcraft",
		closed: !0
	},
	mare: {
		love: "il mare",
		words: "mare spiaggi* surf windsurf kitesurf snorkeling sub subacque* immersion* vela barc* sup kayak canoa nautica"
	},
	nuoto: {
		love: "il nuoto",
		words: "nuot* piscina acquagym pallanuoto tuffi",
		closed: !0
	},
	neve: {
		love: "la neve",
		words: "sci sciare snowboard neve ciaspol* settimana_bianca",
		closed: !0
	},
	pesca: {
		love: "la pesca",
		words: "pesca pescare pescator*",
		closed: !0
	},
	calcio: {
		love: "il calcio",
		words: "calcio calcetto fantacalcio juventus juve milan inter stadio tifos*",
		closed: !0
	},
	tennis: {
		love: "il tennis e il padel",
		words: "tennis padel ping_pong badminton squash racchett*",
		closed: !0
	},
	bici: {
		love: "la bici",
		search: "bicicletta",
		words: "bici biciclett* ciclism* ciclist* mountain_bike mtb pedal* gravel cicloturism*",
		closed: !0
	},
	corsa: {
		love: "la corsa",
		words: "corsa correre running runner maraton* mezza_maratona jogging trail",
		closed: !0
	},
	fitness: {
		love: "allenarsi",
		words: "palestr* fitness pesi crossfit allenament* workout bodybuilding calisthenics ginnastica"
	},
	yoga: {
		love: "lo yoga",
		words: "yoga pilates meditaz* mindful* respiraz*"
	},
	danza: {
		love: "la danza",
		words: "danz* ballo ballare ballerin* salsa tango",
		closed: !0
	},
	cavalli: {
		love: "i cavalli",
		words: "cavall* equitaz* ippic*",
		closed: !0
	},
	basket: {
		love: "il basket",
		words: "basket pallacanestro nba",
		closed: !0
	},
	pallavolo: {
		love: "la pallavolo",
		words: "pallavolo volley beach_volley",
		closed: !0
	},
	lotta: {
		love: "gli sport da combattimento",
		search: "boxe",
		words: "arti_marziali boxe pugilato karate judo mma kickboxing taekwondo lotta autodifesa aikido",
		closed: !0
	},
	golf: {
		love: "il golf",
		words: "golf minigolf",
		closed: !0
	},
	sport: {
		love: "lo sport",
		words: "sport* atletic* rugby bocce skate* pattin* scherma"
	},
	auto: {
		love: "le auto",
		words: "auto automobil* macchine motori formula_1 formula_uno f1 ferrari rally kart tuning",
		closed: !0
	},
	moto: {
		love: "le moto",
		words: "moto motocicl* vespa scooter ducati harley motogp enduro motocross",
		closed: !0
	},
	lettura: {
		love: "la lettura",
		words: "leggere lettur* lettric* libr* romanz* gialli thriller noir narrativ* kindle"
	},
	cultura: {
		love: "la cultura",
		words: "storia storic* muse* mostr* filosof* archeolog* cultur* letteratur* psicolog* politic* attualita documentari*"
	},
	scrittura: {
		love: "la scrittura",
		words: "scriv* scrittur* scrittor* poesi* diari* calligraf* journaling"
	},
	arte: {
		love: "l'arte",
		words: "arte artist* disegn* pittur* dipin* pittor* acquerell* illustraz* graffiti"
	},
	creativita: {
		love: "i lavori creativi",
		search: "laboratorio creativo",
		words: "creativ* cucit* cucire uncinett* maglia ricam* ceramic* scrapbook* decoupage handmade bigiotter* origami macrame lavoretti hobbistic*"
	},
	musica: {
		love: "la musica",
		words: "music* concert* cantant* rock jazz rap trap pop metal blues vinil* hip_hop techno cantautor* reggae"
	},
	strumenti: {
		love: "suonare",
		search: "musica",
		words: "chitarr* pianofort* piano tastier* batteri* violin* basso ukulele sassofono flauto tromba suona* cantare canto dj strument* coro",
		closed: !0
	},
	teatro: {
		love: "il teatro",
		words: "teatr* musical opera lirica balletto recitaz* recitare"
	},
	cinema: {
		love: "il cinema e le serie TV",
		words: "cinem* film serie_tv serie netflix attori registi hollywood televisione tv"
	},
	saghe: {
		love: "le grandi saghe",
		search: "",
		words: "harry_potter star_wars signore_degli_anelli fantasy tolkien trono_di_spade marvel hobbit stranger_things nerd",
		closed: !0
	},
	fumetti: {
		love: "manga e fumetti",
		search: "fumetto",
		words: "manga anime fumett* comics cosplay one_piece naruto dragon_ball",
		closed: !0
	},
	fotografia: {
		love: "la fotografia",
		words: "foto* reflex polaroid instagram",
		closed: !0
	},
	viaggi: {
		love: "i viaggi",
		words: "viagg* vacanz* estero aereo backpack* giappone europa inglese spagnolo lingue"
	},
	astronomia: {
		love: "le stelle",
		search: "osservatorio",
		words: "astronom* stelle spazio pianet* universo luna nasa telescopi*"
	},
	astrologia: {
		love: "l'astrologia",
		words: "astrolog* oroscop* tarocc* zodiac* cristalli spiritual* esoter*",
		closed: !0
	},
	collezioni: {
		love: "il collezionismo",
		search: "",
		words: "collezion* vintage antiquariat* monete numismatic* francoboll* filatel* modernariat* mercatini"
	},
	scienza: {
		love: "la scienza",
		words: "scienz* scientific* esperiment* chimic* fisica matematic* biolog*"
	},
	tecnologia: {
		love: "la tecnologia",
		words: "tecnolog* gadget informatic* computer pc programmaz* programmare coding domotic* elettronic* robot* droni drone smartphone hi_tech hitech intelligenza_artificiale stampa_3d"
	},
	videogiochi: {
		love: "i videogiochi",
		words: "videogioc* videogam* gaming gamer playstation ps4 ps5 xbox nintendo switch fortnite minecraft zelda pokemon steam esport*",
		closed: !0
	},
	giochi: {
		love: "i giochi",
		search: "escape room",
		words: "giochi_da_tavolo gioco_da_tavolo giochi_di_societa boardgame carte burraco poker scacchi puzzle enigm* sudoku cruciverba parole_crociate escape_room dungeons giochi_di_ruolo rompicap* dama monopoly"
	},
	costruzioni: {
		love: "costruire",
		search: "",
		words: "lego modellin* modellism* trenin* gundam costruzion* mattoncin*"
	},
	umorismo: {
		love: "ridere",
		why: "Per farsi una risata",
		search: "divertente",
		words: "umorism* ironi* scherz* ridere risate comic* barzellett* cabaret divertent* meme"
	},
	sorprese: {
		love: "le sorprese",
		why: "Per sorprendere davvero",
		search: "",
		words: "sorpres* original* insolit* particolar*"
	},
	relax: {
		love: "il relax",
		search: "benessere",
		words: "relax rilass* benessere massagg* spa terme riposo dormire wellness"
	},
	bellezza: {
		love: "la cura di sé",
		words: "bellezza trucc* makeup make_up skincare beauty cosmetic* creme capelli profum* unghie estetic*"
	},
	moda: {
		love: "la moda",
		words: "moda vestit* abbigliament* shopping scarpe sneaker* borse stile fashion outfit accessori"
	},
	gioielli: {
		love: "i gioielli",
		words: "gioiell* orecchin* collan* braccial* anelli anello orolog*"
	},
	dinosauri: {
		love: "i dinosauri",
		words: "dinosaur*"
	},
	fiabe: {
		love: "le fiabe",
		search: "bambini",
		words: "principess* unicorn* fata fate fiab* castell* frozen disney"
	},
	supereroi: {
		love: "i supereroi",
		search: "bambini",
		words: "supereroi supereroe spiderman spider batman superman marvel avengers"
	},
	mezzi: {
		love: "macchinine e treni",
		search: "bambini",
		words: "macchinin* trenin* treni trattor* camion ruspe pompieri"
	},
	bambole: {
		love: "le bambole",
		search: "bambini",
		words: "bambol* barbie"
	},
	generale: {
		why: "",
		search: ""
	},
	coppia: {
		why: "Per voi due",
		closed: !0
	},
	famiglia: {
		why: "Un pensiero di famiglia",
		closed: !0
	},
	comodita: {
		why: "Comodo ogni giorno",
		search: "",
		closed: !0
	},
	ufficio: {
		why: "Adatto al lavoro",
		search: "",
		words: "ufficio scrivania smart_working lavoro studio studiare"
	},
	ragazzi: {
		why: "Adatto a questa età",
		search: "",
		closed: !0
	},
	primi_anni: {
		why: "Adatto a questa età",
		search: "bambini",
		closed: !0
	},
	bimbi: {
		why: "Adatto a questa età",
		search: "bambini",
		closed: !0
	},
	laurea: {
		why: "Per festeggiare il traguardo",
		search: "",
		closed: !0
	},
	battesimo: {
		why: "Un ricordo da conservare",
		search: "bambini",
		closed: !0
	},
	nozze: {
		why: "Per gli sposi",
		search: "coppia",
		closed: !0
	}
}, ie = [
	{
		words: "laure* diplom* maturita dottorato",
		tag: "laurea",
		themes: ["laurea"]
	},
	{
		words: "matrimoni* nozze sposi",
		...{
			Compleanno: { tag: "compleanno" },
			Natale: {
				tag: "natale",
				perfect: "Bella da trovare sotto l'albero"
			},
			"San Valentino": {
				tag: "valentino",
				perfect: "Perfetta per San Valentino",
				classics: [
					"gioielli",
					"relax",
					"dolci",
					"bellezza",
					"moda",
					"sorprese"
				],
				romantic: !0
			},
			Anniversario: {
				tag: "anniversario",
				perfect: "Perfetta per un anniversario",
				romantic: !0
			},
			Laurea: {
				tag: "laurea",
				themes: ["laurea"]
			},
			Battesimo: {
				tag: "battesimo",
				themes: ["battesimo"]
			},
			"Festa della Mamma": {
				tag: "mamma",
				gender: "f",
				perfect: "Perfetta per la Festa della Mamma",
				classics: [
					"relax",
					"casa",
					"giardino",
					"bellezza",
					"te",
					"gioielli",
					"cucina"
				]
			},
			"Festa del Papà": {
				tag: "papa",
				gender: "m",
				perfect: "Perfetta per la Festa del Papà",
				classics: [
					"griglia",
					"vino",
					"birra",
					"faidate",
					"pratico",
					"auto",
					"cucina"
				]
			},
			Matrimonio: {
				tag: "nozze",
				themes: ["nozze"],
				also: [
					"casa",
					"cucina",
					"vino",
					"cocktail",
					"caffe",
					"giardino",
					"viaggi",
					"relax"
				],
				why: "Per la casa degli sposi",
				forTwo: !0
			}
		}.Matrimonio
	},
	{
		words: "battesim* nascita neonat*",
		tag: "battesimo",
		themes: ["battesimo"]
	},
	{
		words: "comunione cresima",
		tag: "comunione"
	},
	{
		words: "casa_nuova nuova_casa trasloc* inaugurazion*",
		also: ["casa", "pratico"],
		why: "Per la casa nuova"
	},
	{
		words: "pension*",
		also: ["relax", "viaggi"],
		why: "Per il tempo libero che arriva"
	},
	{
		words: "nubilato celibato",
		also: ["umorismo", "sorprese"],
		why: "Per fare festa"
	}
], _ = {
	wishes: "w",
	ideas: "g",
	single: "i"
}, ae = 90, oe = "|";
`${e}`;
function v(e) {
	let t = 2166136261;
	for (let n of new TextEncoder().encode(e)) t = Math.imul(t ^ n, 16777619) >>> 0;
	return t.toString(36);
}
var y = new Map(h.map((e) => [v(e.name), e])), b = ({ name: e, description: t, low: n, high: r, query: i, theme: a, tags: o }) => ({
	name: e,
	description: t,
	price: `€${n}-€${r}`,
	category: g[a].search ?? a,
	searchQuery: i,
	experience: o.includes("esperienza")
}), x = (e, t) => String(e ?? "").replace(/[\p{C}\s|]+/gu, " ").trim().slice(0, t), S = (e) => /^#l=([\w-]{20,40})$/.exec(e)?.[1] ?? "";
function C(e) {
	let t = new URLSearchParams(e.replace(/^#/, "")), n = (t.get("i") ?? "").split(".").flatMap((e) => y.has(e) ? [y.get(e)] : []), r = t.getAll("x").flatMap((e) => {
		let [t, n, r, i] = e.split(oe).map((e) => x(e, ae));
		return t ? [{
			name: t,
			description: "",
			price: n,
			category: "",
			searchQuery: r,
			experience: i === "e"
		}] : [];
	});
	return {
		kind: Object.values(_).includes(t.get("t")) ? t.get("t") : _.ideas,
		name: x(t.get("n"), 40),
		gifts: [...n.map(b), ...r].slice(0, 30)
	};
}
//#endregion
//#region ../idee-regalo/src/content/pictures.js
var se = [
	["attrezzi", "porta_viti attrezzi_completa"],
	["bacchetta", "magia mago bacchetta"],
	["gatto", "cat_cafe a_tema_gatti tiragraffi"],
	["zampa", "fattoria zoo alpaca faunistico mangiatoia"],
	["luna", "lampada_luna per_dormire suoni_della_notte proiettore_di_stelle agenda_lunare bolla_trasparente"],
	["lampadina", "lampada lampade lampadine lanterna torcia strisce_di_luci luce_da_lettura luce_notturna luci_per_la_postazione"],
	["libri", "libro libri romanzo manuale_di manuale_delle ricettario enciclopedia saggio atlante"],
	["cuori", "lume_di_candela"],
	["lente", "escape_room delitto caccia_al_tesoro lente enigmistica antiquariato francobolli genealogico origini_della_famiglia esploratore binocolo_leggero fototrappola"],
	["salvagente", "costume_da_bagno snorkeling boccaglio piscina acquapark acquaticita nuotare nuoto sull_acqua"],
	["maschera", "a_teatro di_teatro da_teatro all_opera veneziana burattini cabaret travestirsi costume_del costume_o"],
	["corona", "principessa castello_da_gioco notte_in_un_castello"],
	["neve", "neve settimana_bianca slittino sci snowboard skipass ciaspole"],
	["bici", "bicicletta bici ciclista triciclo"],
	["barca", "crociera barca nautica kayak sup rafting"],
	["trenino", "treno trenino"],
	["montagna", "parapendio rifugio"],
	["aereo", "volo aereo elicottero mongolfiera paracadute viaggio_dei viaggio_a_sorpresa viaggio_a_due viaggio_con viaggio_in_famiglia viaggio_di_laurea viaggio_organizzato viaggio_a_disneyland buono_viaggio capitale_europea lingua_all_estero luna_di_miele safari"],
	["palloncini", "palloncini gonfiabili festa_di_compleanno"],
	["biglietti", "biglietti biglietto ingresso buono carta_regalo spettacolo concerto abbonamento parco_divertimenti parco_avventura tessera_annuale"],
	["quaderno", "quaderno diario agenda taccuino calendario penna penne album_di_ricordi album_della album_del"],
	["salvadanaio", "salvadanaio moneta monete lingotto lingottino"],
	["sveglia", "orologio_da_parete orologio_in_legno orologio_con_data_e_giorno sveglia clessidra"],
	["orologio", "orologio smartwatch"],
	["zaino", "zaino zainetto marsupio viaggio_a_piedi"],
	["cornice", "cornice"],
	["poltrona", "coperta_con cuscino_con"],
	["tazza", "tazza_con tazza_a tazza_che scaldatazza"],
	["fotocamera", "servizio_fotografico macchina_fotografica fotocamera videocamera luce_ad_anello stampante_per_foto polaroid viaggio_fotografico creare_video foto_ricordo foto_di_famiglia"],
	["tenda", "tenda glamping camper sacco_a_pelo"],
	["ombrellone", "settimana_di_mare sul_mare villaggio telo_mare spiaggia"],
	["vasca", "spa terme idromassaggio pediluvio bagno_caldo accappatoio accappatoi asciugamani"],
	["tempio", "citta_d_arte"],
	["pallone", "trasferta"],
	["letto", "hotel notte_in una_notte materasso lenzuola biancheria_da_letto lettino letto"],
	["vino", "vino vini vigne cantine calici decanter cavatappi brindisi spumante bollicine"],
	["tavolozza", "pittura acquerelli colori lavagna laboratorio_creativo dipingere"],
	["foglia", "parco_nazionale"],
	["valigia", "valigia trolley borsone beauty_case weekend viaggio_* vacanza settimana pullman"],
	["cornice", "quadro poster stampa stampe ritratto locandina foto_stampata prima_pagina specchio_da_parete mappa_stampata mappa_antica"],
	["dado", "puzzle gioco_da_tavolo gioco_di_carte gioco_in_scatola carte scacchiera quiz"],
	["fotocamera", "foto fotolibro"],
	["disco", "festival_musicale jazz ballo"],
	["cuffie", "cuffie auricolari cassa altoparlante giradischi vinile vinili radio karaoke microfono canzone"],
	["chitarra", "chitarra ukulele strumento_musicale strumenti_musicali"],
	["pianeta", "telescopio planetario mappamondo mappa_del_mondo mappa_del_cielo"],
	["ampolla", "scienziato microscopio chimica"],
	["ciak", "proiettore film cinema televisore filmini"],
	["impastatrice", "impastatrice robot_da_cucina elettrodomestico friggitrice estrattore macchina_per_la_pasta macchina_per_latte essiccatore"],
	["robot", "robot robotica"],
	["visore", "realta_virtuale visore"],
	["gamepad", "console videogioco controller cabinato flipper"],
	["gomitolo", "uncinetto gomitoli ricamo cucire cucito macrame"],
	["orsetto", "peluche orsetto bambola pupazzo doudou"],
	["mattoncini", "costruzioni mattoncini modellino modellismo da_costruire"],
	["skate", "monopattino skate skateboard longboard"],
	["auto", "auto_elettrica quad kart macchina_telecomandata macchinine garage"],
	["casetta", "casetta casa_delle_bambole"],
	["papera", "bagnetto"],
	["passeggino", "passeggino seggiolone sdraietta pannolini neonati baby_monitor primi_passi culla"],
	["candela", "candela candele diffusore massaggio acqua_calda"],
	["yoga", "yoga meditazione tappetino_da_allenamento"],
	["profumo", "profumo rossetto trucco smalti creme piastra_per_capelli"],
	["anello", "anello collana bracciale braccialetti orecchini ciondolo catenina fedina gemelli gioiello portagioie gioielli oreficeria"],
	["valigetta", "borsa_da_lavoro scrivania poggiapiedi antistress"],
	["borsa", "borsa borsetta pochette portafoglio cintura"],
	["scarpa", "scarpe sneaker stivali calzini calze pantofole pattini"],
	["pallone", "pallone_coni parastinchi"],
	["pianta", "bonsai orchidea terrario giardinaggio guanti_e_grembiule pianta piante in_vaso giardino_in_bottiglia"],
	["maglia", "maglia maglietta maglione felpa giacca sciarpa cappello cappellino berretto guanti pigiama vestaglia foulard cravatta completo_morbido completo_intimo"],
	["mazzo", "rosa_stabilizzata fiori_freschi bouquet"],
	["teiera", "teiera bollitore tisane infusore matcha"],
	["caffe", "tazza tazze tazzine caffe moka colazione thermos borraccia"],
	["cupcake", "cioccolatini cioccolato biscotti torta torte pasticceria gelatiera dolci zucchero_filato"],
	["birra", "birra birre"],
	["cocktail", "cocktail gin whisky aperitivo"],
	["pizza", "pizza"],
	["tagliere", "coltello coltelli taglieri mortaio sushi"],
	["griglia", "barbecue griglia carne carni"],
	["cesto", "cesto cofanetto_di_specialita cofanetto_di_spezie tartufo oli aceto formaggio snack picnic fungaiolo gastronomico"],
	["cuoco", "grembiule chef corso_di_cucina cucina_giocattolo"],
	["piatto", "cena pranzo ristorante piatti posate tovaglia pappa"],
	["pentola", "padella pentola pentole wok casseruola dispensa"],
	["poltrona", "poltrona coperta plaid cuscino cuscini divano pouf sedia_ergonomica"],
	["telefono", "smartphone_nuovo telefono_con tablet walkie_talkie schermo_per_videochiamate batteria_esterna base_di_ricarica videocitofono supporto_magnetico custodia_impermeabile interfono"],
	["portatile", "computer notebook tastiera schermo telecamera drone stampante"],
	["coppa", "trofeo medagliere"],
	["golf", "minigolf"],
	["faccina", "barzellette"],
	["pesce", "acquario"]
], w = {
	cucina: "pentola",
	dolci: "cupcake",
	vino: "vino",
	birra: "birra",
	cocktail: "cocktail",
	caffe: "caffe",
	te: "teiera",
	griglia: "griglia",
	vegetale: "carota",
	casa: "poltrona",
	pratico: "attrezzi",
	giardino: "pianta",
	orto: "carota",
	faidate: "attrezzi",
	animali: "zampa",
	cani: "osso",
	gatti: "gatto",
	ecologia: "foglia",
	natura: "foglia",
	montagna: "montagna",
	campeggio: "tenda",
	mare: "ombrellone",
	nuoto: "salvagente",
	neve: "neve",
	pesca: "pesce",
	calcio: "pallone",
	tennis: "racchetta",
	bici: "bici",
	corsa: "scarpa",
	fitness: "manubrio",
	yoga: "yoga",
	danza: "disco",
	cavalli: "ferro",
	basket: "basket",
	pallavolo: "volley",
	lotta: "guantone",
	golf: "golf",
	sport: "coppa",
	auto: "auto",
	moto: "casco",
	lettura: "libri",
	cultura: "tempio",
	scrittura: "quaderno",
	arte: "tavolozza",
	creativita: "tavolozza",
	musica: "cuffie",
	strumenti: "chitarra",
	teatro: "maschera",
	cinema: "ciak",
	saghe: "ciak",
	fumetti: "fumetto",
	fotografia: "fotocamera",
	viaggi: "valigia",
	astronomia: "pianeta",
	astrologia: "luna",
	collezioni: "lente",
	scienza: "ampolla",
	tecnologia: "portatile",
	videogiochi: "gamepad",
	giochi: "dado",
	costruzioni: "mattoncini",
	umorismo: "faccina",
	sorprese: "bacchetta",
	relax: "candela",
	bellezza: "profumo",
	moda: "borsa",
	gioielli: "anello",
	dinosauri: "dinosauro",
	fiabe: "corona",
	supereroi: "fumetto",
	mezzi: "trenino",
	bambole: "orsetto",
	generale: "pacco",
	coppia: "cuori",
	famiglia: "casetta",
	comodita: "poltrona",
	ufficio: "valigetta",
	ragazzi: "skate",
	primi_anni: "orsetto",
	bimbi: "palloncini",
	laurea: "tocco",
	battesimo: "biberon",
	nozze: "fedi"
}, T = (e) => String(e ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\d]+/gu, " ").trim(), E = (e) => RegExp(`\\b(?:${e.split(" ").map((e) => e.replaceAll("_", " ").replace("*", "\\w*")).join("|")})\\b`);
Object.entries(g).filter(([, { words: e }]) => e).map(([e, { words: t }]) => [e, E(t)]), ie.map((e) => ({
	...e,
	pattern: E(e.words)
})), new Set("ama amano adora adorano piace piacciono gli le il lo la i un uno una di del della dei delle degli a al alla ai alle e ed o in con per da molto tanto tutto tutti tutte cose cosa idee varie vari nessuno nessuna boh appassionato appassionata appassionati fan amante passione interessi hobby fare stare essere anche sempre sua suo suoi sue mia mio amici amiche amico amica famiglia figli nipoti nipotini uscire chiacchierare compagnia social internet telefono vivere".split(" "));
var D = h.map((e) => ({
	...e,
	words: T(`${e.name} ${e.query}`).split(" ")
}));
Object.values(g).flatMap(({ love: e }) => T(e).split(" ")), new Set("per con del della dei delle dal dalla nel nella uno una gli kit set mini idea regalo buono confezione".split(" ")), new Set("libro manuale corso lezione cena pranzo weekend viaggio gita tour visita notte giornata serata biglietti gioco album raccolta cofanetto scatola cesto macchina mesi".split(" "));
var O = new Map(D.map((e) => [T(e.name), e])), k = (e) => O.get(T(e))?.theme, ce = se.map(([e, t]) => [e, E(t)]);
function le(e) {
	let t = T(e?.name), [n] = ce.find(([, e]) => e.test(t)) ?? [];
	return n ?? w[k(t)] ?? "pacco";
}
//#endregion
//#region sito/pagina.js
var A = (e) => document.getElementById(e);
function j(e, t, ...n) {
	let r = Object.assign(document.createElement(e), t);
	return r.append(...n.filter(Boolean)), r;
}
var M = (e, t, n = "button") => j("button", {
	type: "button",
	className: n,
	textContent: e,
	onclick: t
}), N = (e) => `immagini/oggetti/${e}.webp`, ue = (e) => j("img", {
	src: N(e),
	alt: "",
	width: 232,
	height: 232,
	decoding: "async"
}), P = {
	apiKey: "AIzaSyD4eWU2OyurmWL84DBwVpfv6JFzxtqzdog",
	authDomain: "ideeregalo-f3073.firebaseapp.com",
	projectId: "ideeregalo-f3073",
	storageBucket: "ideeregalo-f3073.firebasestorage.app",
	messagingSenderId: "40395507378",
	appId: "1:40395507378:web:b14c3c791e6b2bd47dabab",
	measurementId: "G-1WPET9N5V8"
}, F = `projects/${P.projectId}/databases/(default)/documents`, I = `https://firestore.googleapis.com/v1/${F}`, L = "ideeregalo_prenotazioni";
async function R(e, t) {
	let n = await fetch(`${I}${e}${e.includes("?") ? "&" : "?"}key=${P.apiKey}`, {
		cache: "no-store",
		...t && {
			method: "POST",
			headers: { "Content-Type": "text/plain" },
			body: JSON.stringify(t)
		}
	});
	if (!n.ok) throw Object.assign(/* @__PURE__ */ Error(`Firestore ${n.status}`), { status: n.status });
	return n.json();
}
function z() {
	try {
		return JSON.parse(localStorage.getItem(L)) ?? {};
	} catch {
		return {};
	}
}
function B(e, t, n) {
	let r = z();
	r[e] = {
		...r[e],
		[t]: n
	}, n || delete r[e][t];
	try {
		localStorage.setItem(L, JSON.stringify(r));
	} catch {}
}
var V = (e) => Array.from(e, (e) => e.toString(16).padStart(2, "0")).join(""), H = () => V(crypto.getRandomValues(new Uint8Array(16))), U = async (e) => V(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)))), de = (e) => Object.keys(z()[e] ?? {}).length > 0;
async function fe(e) {
	try {
		let { fields: t } = await R(`/liste/${e}`);
		return t.contenuto.stringValue;
	} catch (e) {
		if (e.status === 403 || e.status === 404) return null;
		throw e;
	}
}
async function pe(e) {
	let { documents: t = [] } = await R(`/liste/${e}/prese?pageSize=100`), n = z()[e] ?? {}, r = {};
	for (let { name: e, fields: i } of t) {
		if (i.libera.booleanValue) continue;
		let t = e.split("/").at(-1), a = !!n[t] && await U(n[t]) === i.impronta.stringValue;
		r[t] = {
			name: i.nome.stringValue,
			mine: a
		};
	}
	return r;
}
var W = (e, t, { nome: n, impronta: r, libera: i, segreto: a }) => R(":commit", { writes: [{
	update: {
		name: `${F}/liste/${e}/prese/${t}`,
		fields: {
			nome: { stringValue: n },
			impronta: { stringValue: r },
			libera: { booleanValue: i },
			...a && { segreto: { stringValue: a } }
		}
	},
	updateTransforms: [{
		fieldPath: "quando",
		setToServerValue: "REQUEST_TIME"
	}]
}] });
async function me(e, t, n) {
	let r = H();
	B(e, t, r);
	try {
		await W(e, t, {
			nome: n,
			impronta: await U(r),
			libera: !1
		});
	} catch (n) {
		throw n.status && B(e, t, ""), n;
	}
}
async function he(e, t) {
	let n = z()[e][t];
	await W(e, t, {
		nome: "",
		impronta: await U(n),
		libera: !0,
		segreto: n
	}), B(e, t, "");
}
//#endregion
//#region sito/lista.js
var G = (e) => e ? `La lista dei desideri di ${e}` : "Una lista dei desideri", ge = {
	[_.wishes]: {
		title: G,
		lead: "Se scegli un'idea da qui, avvisa gli altri: così nessuno la compra due volte."
	},
	[_.ideas]: {
		title: (e) => e ? `Idee regalo per ${e}` : "Idee per un regalo",
		lead: "Qualcuno le ha scelte con l'app Idee Regalo e vuole sapere cosa ne pensi."
	},
	[_.single]: {
		title: () => "Un'idea regalo per te",
		lead: "Te l'ha mandata qualcuno che usa l'app Idee Regalo."
	}
}, K = 30;
function q({ title: e, lead: t = "", image: n = "pacco" }) {
	document.title = e, A("title").textContent = e, A("lead").textContent = t, A("picture").src = N(n);
}
function J({ panel: e = null, cards: t = [] }) {
	A("panel").replaceChildren(...[e].filter(Boolean)), A("ideas").replaceChildren(...t), A("note").hidden = t.length === 0;
}
var Y = (e, t, ...n) => j("section", { className: "panel" }, j("h2", { textContent: e }), j("p", { textContent: t }), n.length > 0 && j("div", { className: "buttons" }, ...n)), X = (e, t, n) => j("a", {
	className: "shop",
	href: e,
	target: "_blank",
	rel: n,
	textContent: t
});
function _e(e) {
	let t = r(e);
	return j("div", { className: "shops" }, t && X(c(e), "Cerca online", "nofollow noopener"), X(s(e), t ? "Cofanetti su Amazon" : "Cerca su Amazon", "sponsored nofollow noopener"));
}
function Z(e, { taken: t = !1, booking: n = null } = {}) {
	return j("article", { className: `idea${t ? " idea-taken" : ""}` }, j("div", { className: "idea-head" }, j("span", { className: "stage" }, ue(le(e))), j("div", {}, j("h2", { textContent: e.name }), e.price && j("p", { textContent: i(e) }))), e.description && j("p", { textContent: e.description }), !t && _e(e), n);
}
function ve(e) {
	let { kind: t, name: n, gifts: r } = C(e);
	if (r.length === 0) {
		q({
			title: "Questa lista è vuota",
			lead: "Il link è incompleto: chiedi a chi te l'ha mandato di condividerlo di nuovo."
		}), J({});
		return;
	}
	let { title: i, lead: a } = ge[t];
	q({
		title: i(n),
		lead: a,
		image: t === _.wishes ? "pacco" : "lampadina"
	}), J({ cards: r.map((e) => Z(e)) });
}
var ye = (e, t) => e === 0 ? "Ancora nessun regalo prenotato" : e === t ? "Sono già tutti prenotati" : `Già prenotati: ${e} su ${t}`, be = class {
	constructor(e) {
		this.id = e, this.editing = "", this.problems = {}, this.taken = null;
	}
	get isOpen() {
		return S(location.hash) === this.id;
	}
	async start() {
		q({ title: "La lista si sta aprendo…" }), J({});
		try {
			let e = await fe(this.id);
			if (!this.isOpen) return;
			if (e === null) {
				this.showClosed();
				return;
			}
			Object.assign(this, C(e)), de(this.id) ? await this.showToFriends() : this.askWhoIsIt();
		} catch (e) {
			console.error("Lista non aperta:", e), this.isOpen && this.showTrouble();
		}
	}
	showClosed() {
		q({
			title: "Questa lista non c'è più",
			lead: "Chi l'ha creata l'ha chiusa, oppure è passato più di un anno. Chiedigli se ne ha una nuova."
		}), J({});
	}
	showTrouble() {
		q({ title: "La lista non si apre" }), J({ panel: Y("Non riesco a collegarmi", "Controlla la connessione e riprova.", M("Riprova", () => this.start())) });
	}
	askWhoIsIt() {
		q({
			title: G(this.name),
			lead: "Qui puoi prenotare un regalo: così nessuno lo compra due volte."
		}), J({ panel: Y(this.name ? `Sei ${this.name}?` : "Questa lista è tua?", "Nella pagina si vede cosa è già stato prenotato. Se la lista è tua, meglio non rovinarsi la sorpresa.", M("No, voglio fare un regalo", () => this.showToFriends()), M("Sì, sono io", () => this.showToOwner(), "button button-soft")) });
	}
	showToOwner() {
		q({
			title: G(this.name),
			lead: "Niente spoiler: qui non ti diciamo cosa è stato prenotato. Nell'app, tra i Preferiti, vedi quanti regali sono già presi."
		}), J({ cards: this.gifts.map((e) => Z(e)) });
	}
	async showToFriends() {
		try {
			this.taken = await pe(this.id);
		} catch (e) {
			console.error("Prenotazioni non lette:", e), this.isOpen && this.showTrouble();
			return;
		}
		this.isOpen && this.render();
	}
	render() {
		let e = Object.keys(this.taken).length;
		q({
			title: G(this.name),
			lead: "Scegli un regalo e tocca «Lo regalo io»: chi apre la lista dopo di te vede che è già preso."
		}), J({
			panel: j("p", {
				className: "count",
				textContent: ye(e, this.gifts.length)
			}),
			cards: this.gifts.map((e) => {
				let t = v(e.name), n = this.taken[t];
				return Z(e, {
					taken: !!n && !n.mine,
					booking: this.bookingOf(e, t, n)
				});
			})
		});
	}
	bookingOf(e, t, n) {
		let r = this.problems[t] && j("p", {
			className: "message",
			role: "status",
			textContent: this.problems[t]
		});
		if (n?.mine) {
			let n = M("Annulla", () => this.change(t, () => he(this.id, t)), "text-button");
			return n.setAttribute("aria-label", `Annulla la prenotazione: ${e.name}`), j("div", {}, j("div", { className: "booked booked-mine" }, j("span", { textContent: "Lo regali tu" }), n), r);
		}
		if (n) return j("div", {}, j("div", { className: "booked" }, j("span", { textContent: n.name ? `Già prenotato da ${n.name}` : "Già prenotato" })), r);
		if (this.editing === t) return this.formFor(e, t);
		let i = M("Lo regalo io", () => {
			this.editing = t, this.problems = {}, this.render(), A("booker").focus();
		});
		return i.setAttribute("aria-label", `Lo regalo io: ${e.name}`), j("div", { className: "booking" }, i, r);
	}
	formFor(e, t) {
		let n = j("input", {
			id: "booker",
			maxLength: K,
			autocomplete: "given-name",
			placeholder: "Per esempio Luca"
		}), r = j("form", { className: "booking" }, j("label", { textContent: "Il tuo nome (facoltativo)" }, n), j("p", { textContent: "Lo vede chi apre questa lista." }), j("div", { className: "buttons" }, j("button", {
			type: "submit",
			className: "button",
			textContent: "Prenota"
		}), M("Annulla", () => {
			this.editing = "", this.render();
		}, "button button-soft")));
		return r.onsubmit = (e) => {
			e.preventDefault(), r.querySelectorAll("button").forEach((e) => e.disabled = !0), r.querySelector("button").textContent = "Un momento…", this.change(t, () => me(this.id, t, n.value.trim().slice(0, K)));
		}, r;
	}
	async change(e, t) {
		this.problems = {};
		try {
			await t();
		} catch (t) {
			console.error("Prenotazione non riuscita:", t), this.problems[e] = t.status ? "Qualcuno è arrivato un attimo prima di te, oppure la lista è stata chiusa." : "Non riesco a collegarmi. Controlla la connessione e riprova.";
		}
		this.editing = "", await this.showToFriends();
	}
}, Q = null;
function $() {
	let e = S(location.hash);
	Q = e ? new be(e) : null, Q ? Q.start() : ve(location.hash);
}
document.addEventListener("visibilitychange", () => {
	document.visibilityState === "visible" && Q?.taken && !Q.editing && Q.showToFriends();
}), window.addEventListener("hashchange", $), $();
//#endregion
