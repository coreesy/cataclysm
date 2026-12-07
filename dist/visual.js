const portraitIds = {"Kog'Maw":"KogMaw","Kai'Sa":"Kaisa","Miss Fortune":"MissFortune"};
function portrait(name) {
  const id = portraitIds[name] || name;
  return `<img class="portrait" src="champions/${id}.webp" width="48" height="48" alt="">`;
}
function champTags(names) {
  return '<span class="champ-tags">'+names.split(', ').map(name=>`<span>${portrait(name)}${esc(name)}</span>`).join('')+'</span>';
}
const actionCues = [
  ['80–85 CS al [[time|10° minuto]]','Dopo la prima torre, prendi mid','Raccogli la side nella tua metà','Wave libera prima del gruppo in mid'],
  ['Controlla il lato prima di passare il fiume','Support in roam? Cedi 2–3 minion','Aspetta l’engage, colpisci il più vicino','[[time|Meno di 1 minuto]] all’obiettivo? Gioca coperto'],
  ['«Focus Renekton su di me, poi giriamo su Jinx»','«Ho Infinity Edge, cerchiamo fight»','«Prendo io mid adesso, vai bot con TP»','«Spingo questa wave per Drago [[time|tra 40 secondi]], copritemi»'],
  ['[[time|Dal 19° minuto]]: push mid e visione','DPS continuo fino a [[stop|«Turn» o «Peel»]]','Jungler nemico in arrivo? [[stop|Stop al 25–30%]]','Reset insieme, poi push sincronizzato'],
  ['Drago al [[time|10:00]] → push [[time|8:45]] → recall [[time|entro 9:05]]','Hard push e crash prima del recall','In coppia al fiume: visione [[time|25–30 s prima]]','Spendi prima dell’obiettivo, evita di tenere oltre 1500g']
];
const duoCues = [
  ['W per tradare da fuori gittata','R contro il controllo decisivo','[[time|Dal 20° minuto]] gioca front-to-back'],
  ['E contro il poke, all-in al primo oggetto','W + R contro chi entra sul carry','Resta a portata di E e R'],
  ['Xayah: W condivisa e recall insieme','Kai’Sa segue il Plasma, Kalista concatena il knock-up','«Entro con W [[time|tra 2 secondi]]»'],
  ['W pronta per Aphelios o Jinx','Lanterna per seguire il gank da fuori visione','Freeze verso casa → Flash + E + Q'],
  ['Sfoltisci la wave per aprire la Q','Grab a segno? Burst prima del Flash','Q in ricarica: [[stop|arretra]] per circa [[time|16–20 s]] ai primi livelli'],
  ['Mantra Q per spingere le prime 3 wave','Con prio bot, Drago o invasione','Mantra E per kitare o inseguire']
];
function signalText(text) {
  return esc(text).replace(/\[\[(time|stop|pick)\|([^\]]+)\]\]/g,
    (_,kind,label) => '<strong class="signal signal-'+kind+'">'+label+'</strong>');
}
const quickNotes = new Map();
function registerCues(groups, cues, stepIndex) {
  groups.forEach((group,i)=>group[stepIndex].forEach((line,j)=>quickNotes.set(line,cues[i][j])));
}
registerCues(manualData.protocols,actionCues,1);
registerCues(manualData.pool,duoCues,3);
function actionCard(line) {
  return `<section class="manual-card action-card"><span class="meta">${esc(line.split(': ')[0])}</span><h4>${signalText(quickNotes.get(line)).replace(/\b[QWER]\b/g, key => '<b class="skill-key">'+key+'</b>')}</h4><details class="coach-detail"><summary>Indicazioni del coach<span class="detail-context"> · ${esc(line.split(': ')[0])}</span></summary>${instructions([line])}</details></section>`;
}
const draftCues = {
  Xayah:'[[pick|Blind pick]] contro dive e assassini mobili.', Varus:'[[pick|Priorità dal livello 1]] per Drago o Voidgrubs.', Kalista:'Pressione nei [[time|primi 15 minuti]] con [[pick|support da ingaggio]].', Ashe:'Visione sul jungler e [[pick|ingaggio globale]].',
  Zeri:'Teamfight lunghi con [[pick|enchanter e frontline]].', "Kai'Sa":'Segui [[pick|l’ingaggio di jungler e support]].', Aphelios:'Prepara [[pick|le munizioni]] prima degli obiettivi.',
  Jinx:'Cerca il [[pick|primo reset]] e proteggi lo spacing.', 'Miss Fortune':'Trade brevi di Q, poi R nei [[pick|passaggi stretti]].', Jhin:'[[pick|Quarto colpo]] e W sul bersaglio fuori posizione.', "Kog'Maw":'Guinsoo e [[pick|support protettivo]] per il danno continuo.', Smolder:'[[pick|Accumula cariche]] per il late game.', Ezreal:'Serve [[pick|precisione sugli skillshot]] e pressione con la passiva.', Caitlyn:'Trasforma il vantaggio iniziale in [[pick|torri e placche]].'
};
