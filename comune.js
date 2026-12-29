// Dati del comune: tappe, descrizioni, percorso e telecamere della mappa.
// Per un nuovo comune si cambia questo file (e il tema), non app.js.
// Const globali condivise con app.js, caricato dopo.
const tappe = [
  {
    numero: 1,
    titolo: "Torre delle Quattro Porte",
    latitudine: 43.700429,
    longitudine: 10.5863858,
    fileAudio: "audio/it/01_torre_quattro_porte.mp3",
    audioDisponibile: true,
    audioVarianti: [
      {
        codice: "IT",
        lingua: "Italiano",
        bandiera: "🇮🇹",
        fileAudio: "audio/it/01_torre_quattro_porte.mp3",
        audioDisponibile: true,
        trascrizione: "Dopo quasi seicento anni, sono finalmente tornato a Vicopisano.\nE devo ammettere che ritrovarla così tranquilla mi fa un certo effetto.\nOggi vedo strade curate, persone che passeggiano e porte che rimangono tranquillamente aperte.\nQuando arrivai io... la situazione era un po’ diversa.\nMa non mi sono ancora presentato.\nIo sono Filippo Brunelleschi.\nBeh, forse mi conoscete per la cupola di Santa Maria del Fiore, il Duomo di Firenze.\nMa quasi seicento anni fa Firenze mi mandò anche qui, con un compito ben preciso:\nrendere Vicopisano molto più difficile da conquistare.\nE allora, prima di mostrarvi quello che feci, vale la pena farsi una domanda.\nPerché proprio Vicopisano?\nPerché Firenze teneva tanto a controllare e fortificare un borgo che oggi appare così tranquillo?\nPer capirlo dobbiamo tornare parecchio indietro.\nMolto prima di me.\nQuesto colle era probabilmente frequentato già in epoca etrusca: nel territorio sono stati ritrovati materiali risalenti almeno al quinto secolo avanti Cristo.\nMa è nel Medioevo che cominciamo a riconoscere il borgo che sarebbe diventato Vicopisano.\nE all’epoca aveva persino un altro nome.\nNei documenti compare Auseris Sala, divenuto poi Auserissola.\nPiù in basso, vicino alla Pieve che incontreremo durante il nostro percorso, esisteva invece un insediamento chiamato Vicus.\nCon il tempo, i due nuclei finirono per unirsi.\nE nei documenti compare un nuovo nome: Vicus Auserissola.\nMa c’è soprattutto una cosa che, guardandovi intorno oggi, è difficile immaginare.\nL’acqua.\nPer secoli questo colle si trovò in una posizione eccezionale, vicino alla confluenza di due importanti corsi d’acqua.\nDa una parte l’Arno, che conduceva verso Pisa e il mare.\nDall’altra l’Auser, chiamato anche Serezza, che permetteva di raggiungere il Lago di Bientina e, da lì, la Lucchesia.\nAcqua significava collegamenti.\nCommerci.\nMa significava anche difesa.\nI fiumi contribuivano a proteggere il castello, alimentandone i fossati e rendendo molto più difficile avvicinarsi alle mura.\nInsomma, Vicopisano non era semplicemente un piccolo borgo sopra una collina.\nEra un punto strategico da controllare.\nE Pisa lo sapeva molto bene.\nPoi arrivò Firenze.\nNel 1406, dopo mesi di assedio, Vicopisano cadde in mano fiorentina.\nMa conquistare un luogo è una cosa.\nRiuscire a mantenerlo è un’altra.\nCosì, nel 1435, mi affidarono un incarico tutt’altro che modesto:\ntrasformare quel castello in una fortezza capace di resistere a un nuovo assedio.\nMura, torri, camminamenti, ponti levatoi...\nC’era parecchio da fare.\nMa di questo parleremo tra poco.\nPrima, fermiamoci davanti alla torre che avete di fronte.\nOggi è chiamata Torre delle Quattro Porte.\nsu ciascuno dei suoi quattro lati si apre un passaggio.\nQuattro archi.\nQuattro direzioni.\nUna soluzione piuttosto insolita.\nLa costruzione era contemporaneamente una torre di guardia, una porta d’ingresso al castello e un punto di passaggio lungo le mura.\nMa prima che mi attribuiate anche questa torre, è meglio precisare una cosa.\nNon l’ho costruita io.\nEra qui molto prima del mio arrivo.\nLe opere di cui vantarmi, del resto, non mi mancano.\nLe parti più antiche della torre risalgono alla fine del dodicesimo secolo.\nNel tempo venne danneggiata, riparata e modificata più volte.\nE se la guardate con attenzione, potete ancora leggere queste trasformazioni nella muratura.\nNella parte inferiore domina il verrucano, la pietra che incontreremo spesso durante il nostro percorso.\nPiù in alto compare invece il laterizio.\nNon sono soltanto materiali diversi.\nSono momenti diversi della vita della torre.\nE, a quanto vedo, nemmeno Vicopisano lo ha fatto.\nPer questo sono tornato.\nVoglio capire che cosa resta della città che conobbi, osservare come è cambiata...\ne mostrarvi le ragioni nascoste dietro alcune delle sue costruzioni.\nDa qui possiamo cominciare.\nAttraversate la torre ed entrate nel borgo.\nAlla prossima tappa incontreremo la Torre e il Camminamento del Soccorso.",
      },
      {
        codice: "EN",
        lingua: "Inglese",
        bandiera: "🇬🇧",
        fileAudio: "audio/en/01_torre_quattro_porte_en.mp3",
        audioDisponibile: true,
        trascrizione:
          "Stop here. Before entering Vicopisano, look at this tower. I am Filippo Brunelleschi. Perhaps you know me for Florence, for the dome of Santa Maria del Fiore, for art and for proportions. But here, in Vicopisano, I will not ask you to look up at the sky. I will ask you to look at a gate.",
      },
      {
        codice: "DE",
        lingua: "Tedesco",
        bandiera: "🇩🇪",
        fileAudio: "audio/de/01_torre_quattro_porte_de.mp3",
        audioDisponibile: true,
        trascrizione:
          "Bleiben Sie hier stehen. Bevor Sie Vicopisano betreten, betrachten Sie diesen Turm. Ich bin Filippo Brunelleschi. Vielleicht kennen Sie mich wegen Florenz, wegen der Kuppel von Santa Maria del Fiore, wegen der Kunst und der Proportionen. Aber hier, in Vicopisano, werde ich Sie nicht bitten, zum Himmel hinaufzuschauen. Ich werde Sie bitten, ein Tor zu betrachten.",
      },
      {
        codice: "FR",
        lingua: "Francese",
        bandiera: "🇫🇷",
        fileAudio: "audio/fr/01_torre_quattro_porte_fr.mp3",
        audioDisponibile: true,
        trascrizione:
          "Arrêtez-vous ici. Avant d’entrer dans Vicopisano, regardez cette tour. Je suis Filippo Brunelleschi. Peut-être me connaissez-vous pour Florence, pour le dôme de Santa Maria del Fiore, pour l’art et pour les proportions. Mais ici, à Vicopisano, je ne vous demanderai pas de regarder vers le ciel. Je vous demanderai de regarder une porte.",
      },
      {
        codice: "ES",
        lingua: "Spagnolo",
        bandiera: "🇪🇸",
        fileAudio: "audio/es/01_torre_quattro_porte_es.mp3",
        audioDisponibile: true,
        trascrizione:
          "Deténganse aquí. Antes de entrar en Vicopisano, observen esta torre. Soy Filippo Brunelleschi. Tal vez me conozcan por Florencia, por la cúpula de Santa Maria del Fiore, por el arte y por las proporciones. Pero aquí, en Vicopisano, no les pediré que miren hacia el cielo. Les pediré que miren una puerta.",
      },
      {
        codice: "PT",
        lingua: "Portoghese",
        bandiera: "🇵🇹",
        fileAudio: "audio/pt/01_torre_quattro_porte_pt.mp3",
        audioDisponibile: true,
        trascrizione:
          "Parem aqui. Antes de entrar em Vicopisano, observem esta torre. Eu sou Filippo Brunelleschi. Talvez me conheçam por Florença, pela cúpula de Santa Maria del Fiore, pela arte e pelas proporções. Mas aqui, em Vicopisano, não vou pedir que olhem para o céu. Vou pedir que olhem para uma porta.",
      },
      {
        codice: "RU",
        lingua: "Russo",
        bandiera: "🇷🇺",
        fileAudio: "audio/ru/01_torre_quattro_porte_ru.mp3",
        audioDisponibile: true,
        trascrizione:
          "Остановитесь здесь. Перед тем как войти в Викописано, посмотрите на эту башню. Я — Филиппо Брунеллески. Возможно, вы знаете меня по Флоренции, по куполу Санта-Мария-дель-Фьоре, по искусству и пропорциям. Но здесь, в Викописано, я не попрошу вас смотреть в небо. Я попрошу вас посмотреть на ворота.",
      },
    ],
    durata: "",
    descrizione:
      "Apertura storica dell’itinerario: le origini del borgo, il nome Auserissola, la confluenza di Arno e Auser e la Torre delle Quattro Porte introducono il valore strategico di Vicopisano.",
  },
  {
    numero: 2,
    titolo: "Torre e Camminamento del Soccorso",
    latitudine: 43.6998788,
    longitudine: 10.5873698,
    fileAudio: "audio/it/02_torre_camminamento_soccorso.mp3",
    audioDisponibile: true,
    durata: "",
    descrizione:
      "Tappa dedicata al sistema difensivo collegato alla Rocca e alla possibilità di rifornire o soccorrere la fortezza in caso di assedio.",
  },
  {
    numero: 3,
    titolo: "Palazzo Pretorio",
    latitudine: 43.6992056,
    longitudine: 10.5867826,
    fileAudio: "audio/it/03_palazzo_pretorio.mp3",
    audioDisponibile: true,
    durata: "",
    descrizione:
      "Sede del Vicario e della giustizia fiorentina dopo il 1406. Il racconto segue gli stemmi del Palazzo Pretorio e le trasformazioni dell’Arno e della Serezza.",
  },
  {
    numero: 4,
    titolo: "Rocca del Brunelleschi",
    latitudine: 43.6994864,
    longitudine: 10.5863793,
    fileAudio: "audio/it/04_rocca_brunelleschi.mp3",
    audioDisponibile: true,
    durata: "",
    descrizione:
      "Cuore militare dell'itinerario. Qui il racconto si concentra su Brunelleschi, sulla trasformazione del borgo in fortezza e sulla logica della resistenza.",
  },
  {
    numero: 5, titolo: "Torre dell’Orologio", latitudine: 43.698767, longitudine: 10.585826,
    fileAudio: "audio/it/05_torre_orologio.mp3", audioDisponibile: true, durata: "",
    descrizione: "Torre medievale lungo Via Lante, trasformata da struttura militare in campanile e poi dotata dell’orologio; oggi è visitabile fino alla cella campanaria.",
  },
  {
    numero: 6, titolo: "Pieve di Santa Maria", latitudine: 43.7002026, longitudine: 10.5833924,
    fileAudio: "audio/it/06_pieve_santa_maria.mp3", audioDisponibile: true, durata: "",
    descrizione: "La Pieve romanica, attestata dal 934, racconta la vita religiosa e comunitaria del borgo; custodisce la Deposizione lignea del Duecento e materiali romani reimpiegati.",
  },
  {
    numero: 7, titolo: "Torri Gemelle", latitudine: 43.6999256, longitudine: 10.5842514,
    fileAudio: "audio/it/07_torri_gemelle.mp3", audioDisponibile: true, durata: "",
    descrizione: "Due torri del XII secolo, parte della precedente fortificazione pisana; il Palazzo Comunale ne ingloba oggi una parte.",
  },
  {
    numero: 8, titolo: "Palazzo Comunale Vicopisano", latitudine: 43.6998526, longitudine: 10.5844138,
    fileAudio: "audio/it/08_palazzo_comunale.mp3", audioDisponibile: true, durata: "",
    descrizione: "Ultima tappa nel cuore del borgo: l’antica Cancelleria è oggi la sede del Comune e resta parte della vita quotidiana di Vicopisano.",
  },
];

// Stable map camera presets keep marker taps deterministic, even when the map
// was previously very wide or already zoomed in. Coordinates are intentionally
// fixed per stop so each first view can be tuned without depending on Leaflet's
// bounds correction.
const mapCameraPresets = {
  1: { firstTap: { center: [43.700429, 10.5863858], zoom: 17.2 } },
  2: { firstTap: { center: [43.700899, 10.586717], zoom: 17.2 } },
  3: { firstTap: { center: [43.700116, 10.587639], zoom: 17.2 } },
  4: { firstTap: { center: [43.699109, 10.587265], zoom: 17.2 } },
  5: { firstTap: { center: [43.698767, 10.585826], zoom: 17.2 } },
  6: { firstTap: { center: [43.7002026, 10.5833924], zoom: 17.2 } },
  7: { firstTap: { center: [43.6999256, 10.5842514], zoom: 17.2 } },
  8: { firstTap: { center: [43.6998526, 10.5844138], zoom: 17.2 } },

};

const stopDescriptions = {
  1: {
    IT: "Apertura storica dell’itinerario: le origini del borgo, il nome Auserissola, la confluenza di Arno e Auser e la Torre delle Quattro Porte introducono il valore strategico di Vicopisano.",
    EN: "Symbolic gateway to the village and opening stop of the itinerary. The tower introduces the theme of the route: Vicopisano as a welcoming place today, but originally built to control, defend and watch over the territory.",
    DE: "Symbolischer Zugang zum Ort und Auftakt der Route. Der Turm führt in das zentrale Thema ein: Vicopisano ist heute ein gastfreundlicher Ort, wurde jedoch geschaffen, um zu kontrollieren, zu verteidigen und zu überwachen.",
    FR: "Point d’entrée symbolique du bourg et ouverture de l’itinéraire. La tour introduit le thème du parcours : Vicopisano est aujourd’hui un lieu accueillant, mais il est né pour contrôler, défendre et surveiller.",
    ES: "Punto de entrada simbólico al pueblo y apertura del itinerario. La torre introduce el tema del recorrido: Vicopisano es hoy un lugar acogedor, pero nació para controlar, defender y vigilar.",
    PT: "Ponto de entrada simbólico da vila e abertura do itinerário. A torre introduz o tema do percurso: Vicopisano é hoje um lugar acolhedor, mas nasceu para controlar, defender e vigiar.",
    RU: "Символический вход в поселок и начало маршрута. Башня вводит в главную тему пути: сегодня Vicopisano встречает гостей, но когда-то это место было создано для контроля, защиты и наблюдения.",
  },
  2: {
    IT: "Tappa dedicata al sistema difensivo collegato alla Rocca e alla possibilità di rifornire o soccorrere la fortezza in caso di assedio.",
    EN: "Stop dedicated to the defensive system linked to the Rocca and to the possibility of supplying or relieving the fortress during a siege.",
    DE: "Station über das Verteidigungssystem der Rocca und die Möglichkeit, die Festung im Fall einer Belagerung zu versorgen oder zu unterstützen.",
    FR: "Étape consacrée au système défensif lié à la Rocca et à la possibilité de ravitailler ou de secourir la forteresse en cas de siège.",
    ES: "Etapa dedicada al sistema defensivo vinculado a la Rocca y a la posibilidad de abastecer o socorrer la fortaleza en caso de asedio.",
    PT: "Etapa dedicada ao sistema defensivo ligado à Rocca e à possibilidade de abastecer ou socorrer a fortaleza em caso de cerco.",
    RU: "Остановка посвящена оборонительной системе, связанной с Роккой, и возможности снабжать или поддерживать крепость во время осады.",
  },
  3: {
    IT: "Sede del Vicario e della giustizia fiorentina dopo il 1406. Il racconto segue gli stemmi del Palazzo Pretorio e le trasformazioni dell’Arno e della Serezza.",
    EN: "Place of civil and administrative power. After war and conquest, control of the village also passes through institutions, justice and government.",
    DE: "Ort der zivilen und administrativen Macht. Nach Krieg und Eroberung verläuft die Kontrolle über den Ort auch über Institutionen, Justiz und Regierung.",
    FR: "Lieu du pouvoir civil et administratif. Après la guerre et la conquête, le contrôle du bourg passe aussi par les institutions, la justice et le gouvernement.",
    ES: "Lugar del poder civil y administrativo. Después de la guerra y la conquista, el control del pueblo pasa también por las instituciones, la justicia y el gobierno.",
    PT: "Lugar do poder civil e administrativo. Depois da guerra e da conquista, o controlo da vila passa também por instituições, justiça e governo.",
    RU: "Место гражданской и административной власти. После войны и завоевания контроль над поселком осуществлялся также через институты, правосудие и управление.",
  },
  4: {
    IT: "Cuore militare dell'itinerario. Qui il racconto si concentra su Brunelleschi, sulla trasformazione del borgo in fortezza e sulla logica della resistenza.",
    EN: "Military heart of the itinerary. Here the story focuses on Brunelleschi, on the transformation of the village into a fortress, and on the logic of resistance.",
    DE: "Militärisches Herz der Route. Hier konzentriert sich die Erzählung auf Brunelleschi, auf die Verwandlung des Ortes in eine Festung und auf die Logik des Widerstands.",
    FR: "Cœur militaire de l’itinéraire. Ici, le récit se concentre sur Brunelleschi, sur la transformation du bourg en forteresse et sur la logique de la résistance.",
    ES: "Corazón militar del itinerario. Aquí el relato se centra en Brunelleschi, en la transformación del pueblo en fortaleza y en la lógica de la resistencia.",
    PT: "Coração militar do itinerário. Aqui a narrativa concentra-se em Brunelleschi, na transformação da vila em fortaleza e na lógica da resistência.",
    RU: "Военное сердце маршрута. Здесь повествование сосредоточено на Брунеллески, превращении поселка в крепость и логике сопротивления.",
  },
  5: {
    IT: "Torre medievale di Via Lante, trasformata da struttura militare in campanile e poi dotata dell’orologio; oggi è visitabile fino alla cella campanaria.",
    EN: "Medieval tower on Via Lante, transformed from a military structure into a bell tower and later fitted with a clock.",
    DE: "Mittelalterlicher Turm an der Via Lante, vom Wehrturm zum Glockenturm umgebaut und später mit einer Uhr ausgestattet.",
    FR: "Tour médiévale de la Via Lante, transformée d’un ouvrage militaire en clocher puis dotée d’une horloge.",
    ES: "Torre medieval de Via Lante, transformada de estructura militar en campanario y después dotada de reloj.",
    PT: "Torre medieval da Via Lante, transformada de estrutura militar em campanário e depois equipada com relógio.",
    RU: "Средневековая башня на Виа-Ланте: военное сооружение стало колокольней, а позднее получило часы.",
  },
  6: {
    IT: "La Pieve romanica, attestata dal 934, racconta la vita religiosa e comunitaria del borgo; custodisce la Deposizione lignea del Duecento.",
    EN: "The Romanesque church, documented since 934, tells the story of the village’s religious life and preserves a 13th-century wooden Deposition.",
    DE: "Die seit 934 belegte romanische Kirche erzählt vom religiösen Leben des Ortes und bewahrt eine hölzerne Kreuzabnahme aus dem 13. Jahrhundert.",
    FR: "Cette église romane, attestée depuis 934, témoigne de la vie du bourg et conserve une Déposition en bois du XIIIe siècle.",
    ES: "La iglesia románica, documentada desde 934, cuenta la vida del pueblo y conserva un Descendimiento de madera del siglo XIII.",
    PT: "A igreja românica, documentada desde 934, conta a vida da vila e conserva uma Deposição em madeira do século XIII.",
    RU: "Романская церковь, известная с 934 года, рассказывает о жизни поселка и хранит деревянную скульптурную группу XIII века.",
  },
  7: {
    IT: "Due torri del XII secolo, parte della precedente fortificazione pisana; le differenze nella muratura raccontano le trasformazioni e il Palazzo Comunale ne ingloba una parte.",
    EN: "Two 12th-century towers from the earlier Pisan fortifications; their masonry records later changes, and the Town Hall now incorporates part of them.",
    DE: "Zwei Türme aus dem 12. Jahrhundert, Teil der älteren pisanischen Befestigung; ihre Mauern zeigen spätere Veränderungen, Teile sind ins Rathaus integriert.",
    FR: "Deux tours du XIIe siècle, vestiges des fortifications pisanes ; leurs maçonneries témoignent des transformations et le palais communal en intègre une partie.",
    ES: "Dos torres del siglo XII, parte de las fortificaciones pisanes; sus muros muestran cambios posteriores y el Ayuntamiento integra parte de ellas.",
    PT: "Duas torres do século XII, parte das fortificações pisanes; as suas paredes mostram alterações e a Câmara integra parte delas.",
    RU: "Две башни XII века из прежних пизанских укреплений; кладка отражает перестройки, а часть башен вошла в здание муниципалитета.",
  },
  8: {
    IT: "Ultima tappa nel cuore del borgo: l’antica Cancelleria è oggi la sede del Comune e resta parte della vita quotidiana di Vicopisano.",
    EN: "The final stop in the village center: the former Chancellery is now the Town Hall and remains part of daily life in Vicopisano.",
    DE: "Letzte Station im Ortskern: Die ehemalige Kanzlei ist heute das Rathaus und bleibt Teil des Alltags in Vicopisano.",
    FR: "Dernière étape au cœur du bourg : l’ancienne chancellerie est aujourd’hui le siège communal et reste au cœur de la vie locale.",
    ES: "Última parada en el centro: la antigua Cancillería es hoy el Ayuntamiento y sigue formando parte de la vida cotidiana.",
    PT: "Última paragem no centro: a antiga Chancelaria é hoje a sede do Município e continua na vida quotidiana.",
    RU: "Последняя остановка в центре: бывшая канцелярия стала муниципалитетом и остается частью повседневной жизни.",
  },
};

const routeGeoJson = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Percorso Vicopisano",
      },
      geometry: {
        type: "LineString",
        coordinates: [[10.58639,43.700434],[10.586355,43.700447],[10.586374,43.700472],[10.586421,43.700526],[10.586465,43.700564],[10.586531,43.700592],[10.58663,43.700563],[10.586752,43.700497],[10.586952,43.700408],[10.587042,43.700356],[10.587123,43.700305],[10.587231,43.700206],[10.587296,43.700128],[10.587358,43.70003],[10.587405,43.699929],[10.587419,43.699888],[10.587479,43.699719],[10.587482,43.699705],[10.587512,43.699593],[10.587534,43.699509],[10.587461,43.699463],[10.587434,43.699459],[10.587401,43.699446],[10.587378,43.699419],[10.587363,43.699392],[10.587358,43.699338],[10.587354,43.699303],[10.587347,43.699262],[10.587335,43.699225],[10.587323,43.699196],[10.587299,43.699164],[10.58728,43.69915],[10.58726,43.699154],[10.587232,43.699168],[10.587204,43.69917],[10.58716,43.699162],[10.587127,43.699139],[10.587114,43.699123],[10.587084,43.699121],[10.587075,43.699134],[10.587067,43.699144],[10.587062,43.699149],[10.587056,43.699153],[10.58705,43.699157],[10.587037,43.699156],[10.587033,43.69915],[10.587035,43.699136],[10.587043,43.699116],[10.587047,43.699104],[10.587041,43.699103],[10.58702,43.699106],[10.586958,43.699088],[10.586902,43.699126],[10.586958,43.699088],[10.58702,43.699106],[10.587041,43.699103],[10.587047,43.699104],[10.587043,43.699116],[10.587035,43.699136],[10.587033,43.69915],[10.587037,43.699156],[10.58705,43.699157],[10.587056,43.699153],[10.587062,43.699149],[10.587067,43.699144],[10.587075,43.699134],[10.587084,43.699121],[10.587091,43.699091],[10.587097,43.699047],[10.587088,43.699021],[10.587061,43.698995],[10.587032,43.698983],[10.586965,43.698961],[10.586949,43.698944],[10.586942,43.698875],[10.586941,43.698853],[10.586941,43.698813],[10.586941,43.698771],[10.586941,43.698728],[10.586883,43.698729],[10.58684,43.698729],[10.586724,43.698737],[10.586618,43.698763],[10.586532,43.698789],[10.586469,43.698809],[10.586479,43.698816],[10.586492,43.698823],[10.586507,43.698828],[10.58652,43.698832],[10.586536,43.698835],[10.586551,43.69884],[10.586559,43.698844],[10.586565,43.698848],[10.586571,43.698853],[10.586576,43.698858],[10.586579,43.698868],[10.586589,43.698908],[10.586623,43.69904],[10.586633,43.699083],[10.586634,43.699093],[10.586616,43.699096],[10.586598,43.699101],[10.586596,43.699112],[10.586598,43.699124],[10.586596,43.699112],[10.586598,43.699101],[10.586616,43.699096],[10.586634,43.699093],[10.586633,43.699083],[10.586623,43.69904],[10.586589,43.698908],[10.586486,43.698919],[10.586406,43.698928],[10.586304,43.698937],[10.586211,43.698947],[10.586172,43.698965],[10.586106,43.698993],[10.586051,43.699002],[10.586012,43.699],[10.585969,43.698989],[10.585826,43.698767],[10.5856084,43.6988145],[10.5855429,43.6988406],[10.5854113,43.698895],[10.5852219,43.6989794],[10.5848872,43.6991378],[10.5847577,43.6992004],[10.5846574,43.6992447],[10.5845214,43.6993046],[10.5842851,43.6994045],[10.5840191,43.6993809],[10.5840068,43.6995239],[10.583978,43.6997],[10.583941,43.699832],[10.583888,43.6999418],[10.58384,43.700072],[10.583821,43.70017],[10.583557,43.70015],[10.5833924,43.7002026],[10.583557,43.70015],[10.583821,43.70017],[10.58384,43.700072],[10.583888,43.699942],[10.583942,43.699928],[10.584002,43.699925],[10.584106,43.699919],[10.584149,43.699904],[10.58418,43.699876],[10.584216,43.699829],[10.584241,43.699808],[10.584267,43.699804],[10.584339,43.699797],[10.584396,43.699789]],
      },
    },
  ],
};

// The route visits the Clock Tower, follows Via Lante to the Pieve, then returns to the civic center.
// Both arrival at and departure from the Pieve follow Via Moricotti and
// Via Loris Baroni; no diagonal shortcut crosses the block by the church.
// The two added street vertices shift only the anchors for stops 6, 7 and 8.
const ROUTE_STOP_ANCHORS = new Map([[1,0],[2,15],[3,52],[4,103],[5,120],[6,138],[7,147],[8,152]]);
const stopTitles = {
  1: {
    IT: "Torre delle Quattro Porte",
    EN: "Tower of the Four Gates",
    DE: "Turm der Vier Tore",
    FR: "Tour des Quatre Portes",
    ES: "Torre de las Cuatro Puertas",
    PT: "Torre das Quatro Portas",
    RU: "Башня Четырёх ворот",
  },
  2: {
    IT: "Torre e Camminamento del Soccorso",
    EN: "Soccorso Tower and Walkway",
    DE: "Turm und Wehrgang del Soccorso",
    FR: "Tour et chemin de ronde del Soccorso",
    ES: "Torre y camino de ronda del Soccorso",
    PT: "Torre e caminho de ronda del Soccorso",
    RU: "Башня и боевой ход Соккорсо",
  },
  3: {
    IT: "Palazzo Pretorio",
    EN: "Praetorian Palace",
    DE: "Praetorischer Palast",
    FR: "Palais prétorien",
    ES: "Palacio Pretorio",
    PT: "Palácio Pretório",
    RU: "Преторский дворец",
  },
  4: {
    IT: "Rocca del Brunelleschi",
    EN: "Brunelleschi Fortress",
    DE: "Brunelleschi-Festung",
    FR: "Forteresse de Brunelleschi",
    ES: "Fortaleza de Brunelleschi",
    PT: "Fortaleza de Brunelleschi",
    RU: "Крепость Брунеллески",
  },
  5: { IT: "Torre dell’Orologio", EN: "Clock Tower", DE: "Uhrturm", FR: "Tour de l’Horloge", ES: "Torre del Reloj", PT: "Torre do Relógio", RU: "Часовая башня" },
  6: { IT: "Pieve di Santa Maria", EN: "Church of Santa Maria", DE: "Kirche Santa Maria", FR: "Église Santa Maria", ES: "Iglesia de Santa Maria", PT: "Igreja de Santa Maria", RU: "Церковь Санта-Мария" },
  7: { IT: "Torri Gemelle", EN: "Twin Towers", DE: "Zwillingstürme", FR: "Tours jumelles", ES: "Torres Gemelas", PT: "Torres Gémeas", RU: "Башни-близнецы" },
  8: { IT: "Palazzo Comunale Vicopisano", EN: "Vicopisano Town Hall", DE: "Rathaus von Vicopisano", FR: "Palais communal de Vicopisano", ES: "Ayuntamiento de Vicopisano", PT: "Câmara Municipal de Vicopisano", RU: "Мэрия Викописано" },
};

// Crediti delle foto delle tappe (licenze che chiedono di citare l'autore).
// Chiave: numero della tappa. Campi: autore, fonte, url (scheda del file),
// licenza, licenzaUrl, modificata (true se la foto è ritagliata o elaborata).
// Le tappe senza voce qui non mostrano crediti.
const creditiFoto = {
  4: {
    autore: "Sailko",
    fonte: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Vicopisano,_rocca_del_brunelleschi_03.JPG",
    licenza: "CC BY-SA 3.0",
    licenzaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.it",
    modificata: true,
  },
  6: {
    autore: "LigaDue",
    fonte: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:VicopisanoSantaMaria2.jpg",
    licenza: "CC BY-SA 4.0",
    licenzaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.it",
    modificata: true,
  },
  7: {
    // Foto delle Torri Gemelle: uso consentito dall'autrice, che chiede di essere indicata.
    autore: "Valentina Cosenza",
  },
  8: {
    autore: "Elleelle1980",
    fonte: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Palazzo_comunale_Vicopisano.jpg",
    licenza: "CC BY-SA 4.0",
    licenzaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.it",
    modificata: true,
  },
};

// Immagini delle tappe.
const STOP_ARTWORKS = {
  1: "assets/tappe/tappa-1-forma.webp",
  2: "assets/tappe/tappa-2-forma.webp",
  3: "tappa_3_palazzo_pretorio.webp",
  4: "assets/tappe/tappa-4-forma.webp",
  5: "assets/tappe/tappa-5-forma.webp",
  6: "tappa_6_parrocchia_di_santa_maria_addolorata_e_san_giovanni_apostolo.webp",
  7: "assets/tappe/tappa-7-forma.webp",
  8: "tappa_7_palazzo_comunale.webp",
};

// Come si presenta la mascotte, per lingua.
const testiComune = {
  "IT": {
    "introLead": "Sono Filippo Brunelleschi.",
    "intro": "Vieni con me alla scoperta di {comune}:\ntra torri, camminamenti e storie nascoste,\nti accompagnerò tappa dopo tappa."
  },
  "EN": {
    "introLead": "I am Filippo Brunelleschi.",
    "intro": "Come and explore {comune}.\nI'll guide you through towers, walkways\nand hidden stories, one stop at a time."
  },
  "DE": {
    "introLead": "Ich bin Filippo Brunelleschi.",
    "intro": "Entdecken Sie {comune} mit mir:\nTürme, Wehrgänge und verborgene Geschichten –\nStation für Station."
  },
  "FR": {
    "introLead": "Je suis Filippo Brunelleschi.",
    "intro": "Suivez-moi à {comune} :\nentre tours, chemins de ronde et histoires cachées,\nje vous guide d’étape en étape."
  },
  "ES": {
    "introLead": "Soy Filippo Brunelleschi.",
    "intro": "Descubre {comune} conmigo:\nentre torres, caminos de ronda e historias ocultas,\nte guiaré de parada en parada."
  },
  "PT": {
    "introLead": "Sou Filippo Brunelleschi.",
    "intro": "Vem descobrir {comune} comigo:\nentre torres, caminhos de ronda e histórias escondidas,\nacompanho-te de paragem em paragem."
  },
  "RU": {
    "introLead": "Я Филиппо Брунеллески.",
    "intro": "Откройте для себя Викописано:\nбашни, крепостные стены и тайные истории.\nЯ буду вашим проводником."
  }
};

// Tracce fra una tappa e l'altra e alla fine del percorso (italiano; le altre lingue in multilingual-data.js).
const intermezziItaliani = {
  between: {
    title: "In cammino verso la prossima tappa",
    audio: "audio/it/transition_between_stops.mp3",
    cues: "audio/cues/transition_between_stops.json",
    transcript: {
      segments: [
        { start: 0, end: 5, text: "Questa traccia fa parte dell'itinerario audio realizzato dal Comune di Vicopisano." },
        { start: 5.5, end: 8.8, text: "Quando siete pronti, raggiungete la prossima tappa." },
      ],
    },
  },
};

// Mappa ferma sotto le tessere: la crea scripts/genera-riserva-mappa.mjs. Dati © OpenStreetMap.
const mappaDiRiserva = { file: "assets/mappa/riserva.webp", limiti: [[43.6959745,10.5795604],[43.7033433,10.5913621]] };
