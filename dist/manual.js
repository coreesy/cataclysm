const adcTopics = [
  ['partita','Piano partita'], ['statistiche','Statistiche'], ['competitive','Draft competitivo'],
  ['soloq','Solo Queue'], ['protocolli','Protocolli'], ['botlane','Duo botlane']
];
const supportTopics = [['pool','Pool di Smesh'],['draft','Draft di coppia'],['coordinazione','Coordinazione']];
const strategies = [
  ['Blind pick sicuro','Xayah, Jhin, Ashe','Autosufficienza, utility e resistenza ai dive.'],
  ['Pressione iniziale e obiettivi','Kalista, Varus, Draven','In 5v5, sfrutta pressione di corsia e rotazioni per controllare gli obiettivi neutrali.'],
  ['Scaling e teamfight','Zeri, Jinx, Aphelios, Kog’Maw','In 5v5, gioca front-to-back e prepara la protezione del carry.'],
  ['Climb e allenamento individuale','Jinx, Miss Fortune, Jhin, Smolder','Punisci gli errori avversari e allena la costanza meccanica.']
];
const duoPlans = [
  {question:'Serve un blind pick sicuro?', pairs:[['Xayah','Rakan'],['Varus','Karma, Thresh']]},
  {question:'Frontline solida e piano late game?', pairs:[["Jinx, Kog'Maw, Zeri",'Lulu, Milio']]},
  {question:'Serve snowball nei primi 15 minuti?', pairs:[["Draven, Miss Fortune, Kai'Sa",'Blitzcrank, Thresh']], focus:'Cerca [[pick|pressione e kill]] nei primi livelli.'},
  {question:'Botlane immobile da punire?', pairs:[['Varus, Ashe, Caitlyn','Karma']], objective:'dragon', focus:'Converti la pressione in [[pick|placche e Drago]].'}
];
function readingPanel(group,label,body,symbol="") {
  return `<details class="reading-panel" name="${group}"><summary>${symbol}${esc(label)}</summary><div class="reading-body">${body}</div></details>`;
}
function draftChecklist({collapsible = true} = {}) {
  const cards = duoPlans.map(({question,pairs,focus,objective}) => {
    const options = pairs.map(([adc,support]) => `<div class="duo-option"><div><span class="meta">ADC</span>${champTags(adc)}</div><div><span class="meta">Support</span>${champTags(support)}</div></div>`);
    const body = options.join('<p class="duo-alternative">Oppure</p>')+(focus ? '<p class="quick-call">'+(objective ? objectiveImage(objective) : '')+signalText(focus)+'</p>' : '');
    if (collapsible) return readingPanel('draft-situation',question,body);
    return `<section class="manual-card duo-card"><h3>${esc(question)}</h3>${body}</section>`;
  });
  return `<div class="${collapsible ? 'reading-list' : 'duo-grid'}">${cards.join('')}</div>`;
}
const pairGuide = [
  ['Enchanter · Peel e gittata',"Jinx, Kog'Maw, Ashe, Zeri, Lucian",'Estendi la gittata con W e [[pick|rimuovi i controlli]] con R per scalare in sicurezza.'],
  ['Enchanter · Protezione hypercarry',"Kog'Maw, Jinx, Zeri, Twitch, Vayne",'[[pick|Proteggi un singolo carry]] e potenzia velocità d’attacco e di movimento.'],
  ['Engage · Follow-up mobile',"Xayah, Kai'Sa, Zeri, Kalista",'Cerca l’[[pick|ingaggio esplosivo in 2v2]] e sfrutta la mobilità nei teamfight.'],
  ['Playmaker · Pick e Lanterna','Aphelios, Jinx, Kalista, Lucian, Varus','Controlla lo spazio, cerca pick in corsia e prepara il [[pick|salvataggio con la Lanterna]].'],
  ['Hook · All-in',"Draven, Miss Fortune, Kai'Sa, Tristana, Jhin",'Minaccia kill immediate sui [[pick|bersagli immobili]] per avviare lo snowball.'],
  ['Poke · Priorità di corsia','Ezreal, Caitlyn, Varus, Jhin, Ashe','Domina i [[pick|livelli 1–6]] con push costante per prendere placche e obiettivi.']
];
const protoNames = ['Farming','Sopravvivenza','Comunicazione','Baron Nashor','Reset per gli obiettivi'];
const shortCalls = [['≥ 8 CS/min','Farming','80–85 CS al minuto 10'],['≤ 5 morti','Sopravvivenza','Obiettivo ideale: 1–3'],['[[time|50–60 s]]','Recall','Prima dello spawn'],['[[time|25–30 s]]','Visione','Prima dello spawn']];
function esc(text) { return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
function title(text) { return '<div class="section-title"><h2>'+esc(text)+'</h2></div>'; }
function cardGrid(cards) {return '<div class="manual-grid">'+cards.join('')+'</div>'}
function decisions(rows) {return cardGrid(rows.map(([question,choice,why])=>`<section class="manual-card"><h3>${rows===strategies ? '' : portrait(question.replaceAll("’","'"))}${esc(question)}</h3>${rows===strategies ? champTags(choice.replaceAll('’',"'")) : `<p class="pick">${choice}</p>`}<p>${why}</p></section>`))}
function instructions(lines) {
  return lines.map(line=>{
    const cut=line.indexOf(': ');
    return cut>0 && cut<90 ? `<div class="instruction"><strong>${esc(line.slice(0,cut))}</strong><p>${esc(line.slice(cut+2))}</p></div>` : `<p class="instruction">${esc(line)}</p>`;
  }).join('');
}
function summaryPage(){
  return title('Obiettivi per la prossima partita')+cardGrid(shortCalls.map(([num,kpi,hint])=>`<a class="manual-card metric" href="#adc/protocolli"><span class="meta">${kpi==='Farming'?objectiveImage('minion'):kpi==='Visione'?objectiveImage('ward'):''}${kpi}</span><strong>${signalText(num)}</strong><span>${hint}</span></a>`))
    +title('Scegli il pick in base al piano di squadra')+decisions(strategies)
    +'<details class="source-note"><summary>Nota finale del coach</summary><blockquote>'+esc(manualData.editorial)+'</blockquote></details>';
}
const rankedStats = [...manualData.stats].sort((left, right) =>
  Number.parseFloat(right[1]) - Number.parseFloat(left[1]) ||
  Number.parseFloat(right[2]) - Number.parseFloat(left[2])
);
function statRows(rows){return rows.map(([name,...vals])=>'<tr><th scope="row">'+portrait(name)+esc(name)+'</th>'+vals.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}
function statistics(){
  return title('Statistiche dei campioni')+'<p>Partite classificate Emerald+ e Master+ sui server principali, con EUW come riferimento per il team. Dati della patch 26.23 riportati dal coach da Lolalytics e Riot API.</p><label class="lookup">Cerca un campione <input id="champ-search" type="search" placeholder="Es. Xayah"></label><span id="stat-count" role="status">23 campioni</span><div class="table-scroll" tabindex="0" role="region" aria-label="Statistiche dei campioni, tabella scorrevole"><table><thead><tr>'+['Campione','Win rate Emerald+','Win rate Master+','Pick rate Emerald+','Ban rate','Archetipo'].map(v=>v==='Win rate Emerald+' ? '<th scope="col" aria-sort="descending">'+v+' ↓</th>' : '<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody id="stat-body">'+statRows(rankedStats)+'</tbody></table></div>'+title('Pick AP fuori ruolo')+'<div class="manual-card">'+esc(manualData.ap)+'</div>';
}
function picksGroup(tier, label, picks) {
  const badge = tier === 'risk' ? 'Basso ritorno' : 'Tier ' + tier;
  const cards = picks.map(([name, rates, lines]) => `
    <article class="manual-card draft-card">
      <div class="champ-head">${portrait(name)}<h3>${esc(name)}</h3></div>
      <p class="cue">${signalText(draftCues[name])}</p><p class="rates">${esc(rates)}</p>
      <details class="coach-detail"><summary>Analisi del pick</summary>${instructions(lines)}</details>
    </article>`);
  return `<section class="tier-band tier-${tier}" aria-labelledby="tier-heading-${tier}">
    <h2 class="tier-heading" id="tier-heading-${tier}"><span class="tier-mark">${badge}</span>${label}</h2>
    ${cardGrid(cards)}</section>`;
}
function draftPage(solo){
  return solo ? title('Allenamento individuale e climb')+'<p>'+manualData.soloIntro+'</p>'+picksGroup('S', 'Scelte per scalare',manualData.soloS)+picksGroup('risk', 'Pick da valutare con cautela',manualData.soloRisk)
    : title('Decisioni per il 5v5')+'<p>'+manualData.competitiveIntro+'</p>'+picksGroup('S', 'Priorità assoluta in draft',manualData.competitiveS)+picksGroup('A', 'Scelte situazionali',manualData.competitiveA);
}
const targets = ['Almeno 8 CS al minuto','Meno di 6 morti a partita','Focus e rotazioni','Controllo dell’obiettivo','Finestre di recall'];
function protocolIcon(index) {
  return [
  objectiveImage("minion"),
  icon('M12 3l8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6z','decision-icon'),
  icon('M3 5h18v12H9l-5 4v-4H3z M7 10h10','decision-icon'),
  objectiveImage("baron"),
  objectiveImage("dragon")
  ][index];
}
function objectiveImage(name) {
  return `<img class="objective-icon" src="objectives/${name}.png" width="36" height="36" alt="">`;
}
function protocolPage(){
  return title('Protocolli per scrim e partite ufficiali')+'<p>Il coach richiede questi indicatori di prestazione in ogni scrim e partita ufficiale. Per l’ADC, i limiti sono almeno 8 CS al minuto e al massimo 5 morti a partita.</p>'+manualData.protocols.map(([lead,steps],i)=>readingPanel('adc-protocol',protoNames[i]+' · '+targets[i],`<p>${esc(lead.slice(lead.indexOf(['Raggiungere','Ogni morte','In ambiente','Il Baron','Arrivare'][i])))}</p>
    ${cardGrid(steps.map(actionCard))}`,protocolIcon(i))).join('');
}
function poolCards(role){
  return title('Scegli la coppia di botlane')+cardGrid(manualData.pool.map(([name],i)=>`<a class="manual-card champ-link" href="#${role}/${name.toLowerCase()}"><div class="champ-head">${portrait(name)}<div><span class="meta">${pairGuide[i][0]}</span><h3>${name}</h3></div></div>${champTags(pairGuide[i][1])}<p class="quick-call">${signalText(pairGuide[i][2])}</p></a>`));
}
const duoWinRates = {
  Rakan: 'Xayah + Rakan · 54,3% di vittorie in coppia',
  Lulu: 'Kog’Maw + Lulu · 55,6% di vittorie in coppia'
};
function champPage(index,role){
  const [name,identity,ideal,steps]=manualData.pool[index];
  return `<a class="textlink" href="#${role}/${role==='adc'?'botlane':'pool'}">Tutte le coppie</a>`+title(name+' · '+identity)
    +`<section class="manual-card"><h3>ADC compatibili</h3>${champTags(pairGuide[index][1])}${duoWinRates[name] ? `<p class="rates">${duoWinRates[name]} · Patch 26.23</p>` : ''}<p class="quick-call">${signalText(pairGuide[index][2])}</p><p><strong>Pick ideali per il piano di corsia.</strong> ${ideal}</p></section>`
    +title('Come giocarla insieme')+cardGrid(steps.map(actionCard));
}
function supportDraft(){
  const pairings = [
    ['Xayah','Rakan o un support da ingaggio','Blind pick quasi in ogni rotazione. Contro assassini e bruiser mobili, sfrutta il suo self-peel e il controllo degli spazi stretti.'],
    ['Kalista','Renata Glasc, Nautilus, Rell o Alistar','Coordina in vocale i trade dei primi livelli. Con Rakan puoi concatenare due knock-up usando la R di Kalista.'],
    ['Ashe','Seraphine, Milio o Braum','Se mid, top e jungler hanno già danno, scegli utility e visione. La E rivela il percorso del jungler e la R globale apre il fight.'],
    ['Zeri','Yuumi, Lulu o Milio','Sceglila con un enchanter e una frontline solida per i 5v5 prolungati sugli obiettivi.'],
    ['Kog’Maw','Lulu, Janna o Milio','In Solo Queue privilegia la protezione del carry. Con Lulu il coach riporta il 55,6% di vittorie in coppia.'],
    ['Jhin','Engage, mage o enchanter','Può giocare con tutti e tre gli archetipi. La W segue il pick da lunga distanza, il quarto colpo dà burst e le trappole E controllano i fianchi.']
  ];
  return title('Checklist di draft per la botlane')+draftChecklist({collapsible:false})+readingPanel('draft-extra','Se l’ADC ha già scelto',decisions(pairings));
}
function supportCoord(){
  const p=manualData.protocols;
  const groups=[
    ['Corsia e protezione',[p[1][1][0],p[1][1][1],p[1][1][2],p[1][1][3]]],
    ['Chiamate con ADC e jungler',p[2][1]],
    ['Recall, visione e obiettivi',[...p[4][1],...p[3][1]]]
  ];
  return title('Coordinazione con l’ADC')+groups.map(([name,steps])=>readingPanel('support-coordination',name,cardGrid(steps.map(actionCard)))).join('');
}
const topicSymbols = {
  partita:'M3 4h18v16H3z M12 4v16 M7 10l2 2-2 2 M15 12h3',
  statistiche:'M3 3v18h18 M7 17v-5 M12 17V8 M17 17V5',
  competitive:'M3 3l4 1 12 12-3 3L4 7z M15 19l4-4 M18 18l3 3',
  soloq:'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21a8 8 0 0 1 16 0',
  protocolli:'M3 6l2 2 4-5 M11 6h10 M3 15l2 2 4-5 M11 15h10',
  botlane:'M3 7l5-5 5 5-5 5z M11 17l5-5 5 5-5 5z',
  pool:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  draft:'M3 4h7v13H3z M14 7h7v13h-7z',
  coordinazione:'M3 4h15v10H9l-4 4v-4H3z M19 8h2v11h-3v2l-3-2h-4'
};
function manualPage(role,topic){
  const adc=role==='adc', topics=adc?adcTopics:supportTopics;
  const index=manualData.pool.findIndex(([name])=>name.toLowerCase()===topic);
  const active=index>=0?(adc?'botlane':'pool'):topics.some(([key])=>key===topic)?topic:topics[0][0];
  const links=topics.map(([key,label])=>`<a href="#${role}/${key}" ${active===key?'aria-current="page"':''}>${icon(topicSymbols[key],'topic-icon')}<span>${label}</span></a>`).join('');
  let content;
  if(index>=0)content=champPage(index,role);
  else switch(active){
    case 'statistiche': content=statistics();break;
    case 'competitive': content=draftPage(false);break;
    case 'soloq': content=draftPage(true);break;
    case 'protocolli': content=protocolPage();break;
    case 'botlane': content=title('Checklist di draft per la botlane')+draftChecklist({collapsible:false})+poolCards(role);break;
    case 'pool': content=poolCards(role);break;
    case 'draft': content=supportDraft();break;
    case 'coordinazione': content=supportCoord();break;
    default: content=summaryPage();
  }
  return {nav: `<div class="topic-nav" role="navigation" aria-label="Argomenti ${role.toUpperCase()}">${links}</div>`, content: `<div class="workspace manual">${content}</div>`};
}
document.addEventListener('input',event=>{
  if(event.target.id!=='champ-search')return;
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
  const rows=rankedStats.filter(([name])=>norm(name).includes(norm(event.target.value)));
  document.getElementById('stat-body').innerHTML=statRows(rows);
  document.getElementById('stat-count').textContent=rows.length===0?'Nessun campione trovato':rows.length===1?'1 campione':rows.length+' campioni';
});


