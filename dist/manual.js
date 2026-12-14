const sectionNames = {duo:'Duo botlane',pool:'Pool di Smesh',report:'Resoconto individuale'};
const manualWinRateLabel = 'Win rate · Manuale 26.23';
const statsTopic = ['statistiche','Statistiche'];
const playerTopics = [['partita','Piano partita'],statsTopic];
const reportTopic = ['resoconto',sectionNames.report];
const adcTopics = [
  ...playerTopics, ['competitive','Draft competitivo'],
  ['soloq','Solo Queue'], ['protocolli','Protocolli'], ['botlane',sectionNames.duo], reportTopic
];
const supportTopics = [...playerTopics,['protocolli','Protocolli'],['botlane',sectionNames.duo],reportTopic];
const strategies = [
  ['Blind pick','Blind Pick / Sicurezza in Draft','Xayah, Jhin, Ashe','Autosufficienza, utility e resistenza ai dive.'],
  ['Vincere la corsia','Dominio Early & Obiettivi (5v5)','Kalista, Varus, Draven','Pressione di corsia, rotazioni e controllo neutro'],
  ['Late game','Scaling & Teamfight 5v5','Zeri, Jinx, Aphelios, Kog’Maw','Posizionamento front-to-back e protezione del carry'],
  ['Solo Queue','Climb Rapido / Allenamento SoloQ','Jinx, Miss Fortune, Jhin, Smolder','Punire gli errori avversari e consistenza meccanica']
];
const duoPlans = [
  {question:"Serve blind pick sicuro e completo?", pairs:[['Xayah','Rakan'],['Varus','Karma, Thresh']]},
  {question:"Il team ha frontline solida e gioca per il late game?", pairs:[["Jinx, Kog'Maw, Zeri",'Lulu, Milio']]},
  {question:"Serve snowball rapido e pressione nei primi 15 minuti?", pairs:[["Draven, Miss Fortune, Kai'Sa",'Blitzcrank, Thresh']]},
  {question:"Bisogna punire una botlane nemica immobile e prendere placche/Drago?", pairs:[['Varus, Ashe, Caitlyn','Karma']]}
];
const pairGuide = [
  [
    "Enchanter / Peel & Range",
    "Jinx, Kog'Maw, Ashe, Zeri, Lucian",
    "Estendere la gittata (W), pulizia CC (R) e scaling sicuro"
  ],
  [
    "Enchanter / Hypercarry Peel",
    "Kog'Maw, Jinx, Zeri, Twitch, Vayne",
    "Protezione totale su un singolo carry e steroid di AS/MS"
  ],
  [
    "Engage / Follow-up Mobile",
    "Xayah, Kai'Sa, Zeri, Kalista",
    "Ingaggio esplosivo in 2v2 e teamfight ad alta mobilità"
  ],
  [
    "Playmaker / Pick & Lantern",
    "Aphelios, Jinx, Kalista, Lucian, Varus",
    "Controllo d'area, pick in corsia e salvataggio con la Lanterna"
  ],
  [
    "Hook / All-In Pick",
    "Draven, Miss Fortune, Kai'Sa, Tristana, Jhin",
    "Pressione di kill immediata su bersagli immobili e snowball"
  ],
  [
    "Poke / Lane Priority",
    "Ezreal, Caitlyn, Varus, Jhin, Ashe",
    "Dominio livello 1–6, push costante e placche/obiettivi"
  ]
];
const protoNames = ['Farming','Sopravvivenza','Comunicazione','Baron Nashor','Reset per gli obiettivi'];
const protocolIds = ['farming','sopravvivenza','comunicazione','baron','reset'];
const shortCalls = [['≥ 8 CS/min','Farming','80–85 CS al minuto 10','farming'],['≤ 5 morti','Sopravvivenza','Obiettivo ideale: 1–3','sopravvivenza'],['50–60 s','Recall','Prima dello spawn','reset'],['25–30 s','Visione','Prima dello spawn','reset']];
function esc(text) { return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
function title(text) { return '<div class="section-title"><h2>'+esc(text)+'</h2></div>'; }
function cardGrid(cards) {return '<div class="manual-grid">'+cards.join('')+'</div>'}
const planArt = ['Xayah-banner.webp','Draven-plan.webp','Jinx-feature.webp','MissFortune-plan.webp'];
const competitivePlans = [
  ["Blind pick", "Blind pick", "Xayah", ""],
  ["Priorità bot", "Priorità bot", "Varus, Kalista", ""],
  ["Ingaggio", "Ingaggio", "Ashe, Kai'Sa", ""],
  ["Teamfight", "Teamfight", "Zeri, Aphelios", ""],
];
const competitiveArt = ['Xayah-banner.webp','Kalista-plan.webp','Kaisa-banner.webp','Zeri-plan.webp'];
const competitivePicks = new Map([
  ...manualData.competitiveS.map(pick=>[pick[0],{tier:'S',pick}]),
  ...manualData.competitiveA.map(pick=>[pick[0],{tier:'A',pick}])
]);
function competitiveRow(name) {
  const {tier,pick} = competitivePicks.get(name);
  return `<li class="pick-feature">${pickAnalysis(pick,tier)}</li>`;
}
function pickAnalysis([name,rates,notes],tier,context='') {
  return `<div class="pick-identity">${portrait(name)}<div><span class="draft-tier" data-tier="${tier}">Tier ${tier}${context?' · '+esc(context):''}</span><h4>${esc(name)}</h4></div></div><div class="pick-notes">${instructions(notes)}</div><p class="pick-rates"><span>${manualWinRateLabel}</span> ${esc(rates)}</p>`;
}
function pickResult(index, competitive) {
  const [,plan,picks,why] = (competitive ? competitivePlans : strategies)[index];
  const recommendations = picks.split(', ').map(name => {
    if (competitive) return competitiveRow(name);
    const key = name.replaceAll("’","\x27");
    const entry = [...manualData.competitiveS,...manualData.competitiveA,...manualData.soloS].find(([champ])=>champ===key);
    const passage = entry ? entry[2][0].replace(/^[^:]+: /,"") : pairGuide[4][2];
    const sentence = passage.match(/^.*?[.!?](?=\s|$)/)?.[0] || passage;
    return `<li>${portrait(name)}<h5>${esc(name)}</h5><p>${esc(sentence)}</p></li>`;
  }).join('');
  return `<div class="draft-breakdown"><div class="pick-coach">${competitive?'':'<span class="meta">Piano di gioco del coach</span>'}<h3>${esc(plan)}</h3>${why ? `<p>${esc(why)}</p>` : ''}</div>
    ${competitive ? `<ul class="pick-features" aria-label="Campioni consigliati">${recommendations}</ul>` :
      `<section aria-labelledby="pick-list-title"><h4 id="pick-list-title">Campioni consigliati</h4>
      <ul class="pick-comparison">${recommendations}</ul></section>`}</div>`;
}
function pickSelector(competitive=false) {
  const options = (competitive ? competitivePlans : strategies).map(([situation,,picks],i)=>{
    const names = picks.split(', ');
    const preview = names.map(name => {
      if (!competitive) return portrait(name);
      const {tier} = competitivePicks.get(name);
      return `<span class="tier-face" data-tier="${tier}" title="${esc(name)} · Tier ${tier}">${portrait(name)}<b>${tier}</b></span>`;
    }).join('');
    const description = competitive ? names.map(name=>name+' Tier '+competitivePicks.get(name).tier).join(', ') : picks;
    return `<button type="button" data-plan="${i}" aria-pressed="false" aria-controls="draft-picks" aria-label="${esc(situation)} · ${names.length} pick: ${esc(description)}">
      <img src="champions/${(competitive ? competitiveArt : planArt)[i]}" alt="" loading="lazy"><span class="plan-caption"><span>${esc(situation)}</span>
      <span class="plan-preview"><span class="plan-faces">${preview}</span><small>${names.length} pick</small></span></span></button>`;
  }).join('');
  return `<section class="draft-selector" data-mode="${competitive?'competitive':'partita'}" aria-labelledby="draft-title"><h2 id="draft-title">${competitive?'Cosa serve al team in draft?':'Scegli il tuo piano di draft'}</h2><fieldset aria-labelledby="draft-title"><div class="plan-options">${options}</div></fieldset>
    <div class="draft-picks" id="draft-picks" hidden></div></section>`;
}
document.addEventListener('click',event=>{
  const shortcut = event.target.closest('button[data-duo-choice]');
  if (shortcut) {
    const option = document.getElementById(shortcut.dataset.duoChoice);
    option.click();
    const guide = document.getElementById(option.getAttribute('aria-controls'));
    guide.focus({preventScroll:true});
    guide.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'});
    return;
  }
  const button = event.target.closest('.plan-options button[data-plan]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const selector = button.closest('.draft-selector');
  const result = selector.querySelector('.draft-picks');
  const options = [...selector.querySelectorAll('[data-plan]')];
  const animate = !reducedMotion.matches && typeof button.animate === 'function';
  const firstPositions = result.hidden && animate ? options.map(option => option.getBoundingClientRect()) : null;
  for (const option of options) {
    option.setAttribute('aria-pressed',String(option === button));
  }
  let activePanel;
  if (selector.classList.contains('duo-selector')) {
    activePanel=document.getElementById(button.getAttribute('aria-controls'));
    for (const panel of result.children) panel.inert=panel!==activePanel;
  } else {
    result.innerHTML = pickResult(button.dataset.plan,selector.dataset.mode === 'competitive');
    decorateGameMentions(result);
    activePanel=result.firstElementChild;
  }
  result.hidden = false;
  selector.classList.add('plan-chosen');
  if (firstPositions) {
    const positions = options.map(option => option.getBoundingClientRect());
    options.forEach((option,i) => {
      const from = firstPositions[i], to = positions[i];
      const transform = `translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`;
      option.animate([{transform},{transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.75,.25,1)'});
    });
  }
  if (animate) activePanel.animate(
    [{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
    {duration:200,delay:firstPositions ? 150 : 0,fill:'backwards'}
  );
});
function instructions(lines) {
  return lines.map(line=>{
    const cut=line.indexOf(': ');
    return cut>0 && cut<90 ? `<div class="instruction"><strong>${esc(line.slice(0,cut+1))}</strong><p>${esc(line.slice(cut+2))}</p></div>` : `<p class="instruction">${esc(line)}</p>`;
  }).join('');
}
function summaryPage(){
  const symbols = [objectiveImage('minion'),protocolIcon(1),icon('M5 9a8 8 0 1 1-1 7 M5 3v6h6','decision-icon'),objectiveImage('ward')];
  return title('Obiettivi per la prossima partita')+cardGrid(shortCalls.map(([num,kpi,hint,target],i)=>`<a class="manual-card metric" href="#adc/protocolli/${target}"><span class="metric-label">${symbols[i]}${kpi}</span><strong>${num}</strong><span>${hint}</span><span class="card-action">Apri protocollo <span aria-hidden="true">→</span></span></a>`))
    +pickSelector()
    +'<details class="source-note"><summary>Nota finale del coach</summary><blockquote>'+esc(manualData.editorial)+'</blockquote></details>';
}
const rankedStats = [...manualData.stats,...manualData.apStats].sort((left, right) =>
  Number.parseFloat(right[1]) - Number.parseFloat(left[1]) ||
  Number.parseFloat(right[2]) - Number.parseFloat(left[2])
);
function statRows(rows){
  return rows.map(([name,emerald,master,pick,ban,archetype,emeraldGames,masterGames,slug])=>{
    const rateCell = (rate,games) => !rate ? '<td>—</td>' : `<td>${rate.replace('.',',')}<small class="stat-games">${games.toLocaleString('it-IT')} partite</small></td>`;
    const image = slug ? `<img class="portrait" src="https://cdn5.lolalytics.com/champx46/${slug}.webp" width="48" height="48" loading="lazy" alt="">` : portrait(name);
    return `<tr><th scope="row">${image}${esc(name)}</th>${rateCell(emerald,emeraldGames)}${rateCell(master,masterGames)}<td>${pick.replace('.',',')}</td><td>${ban.replace('.',',')}</td>${archetype ? `<td>${esc(archetype)}</td>` : ''}</tr>`;
  }).join('');
}
const statLanes = {adc:['Botlane','bottom'],top:['Top','top'],mid:['Mid','middle'],jungler:['Giungla','jungle'],support:['Support','support']};
function statistics(role){
  const [label,lane]=statLanes[role];
  const rows=roleStats[role] || rankedStats;
  const source=`https://lolalytics.com/lol/tierlist/?lane=${lane}&amp;region=euw&amp;patch=16.24&amp;tier=`;
  return title('Statistiche dei campioni · Patch 26.24')+`<p>${label} EUW · Classificata Solo/Duo · 11 dicembre 2026. Le partite sotto ogni win rate indicano la dimensione del campione. Dati LoLalytics: <a class="textlink" href="${source}emerald_plus">Emerald+</a> e <a class="textlink" href="${source}master_plus">Master+</a>.${role==='adc'?'':' Sono inclusi i campioni con almeno il 10% delle proprie partite Emerald+ in questo ruolo.'}</p>
    <label class="lookup">Cerca un campione <input id="champ-search" data-role="${role}" type="search" placeholder="Nome del campione"></label><span id="stat-count" role="status">${rows.length} campioni</span>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Statistiche dei campioni, tabella scorrevole"><table><thead><tr><th scope="col">Campione</th><th scope="col" aria-sort="descending">Win rate Emerald+ ↓</th><th scope="col">Win rate Master+</th><th scope="col">Pick rate Emerald+</th><th scope="col">Ban rate Emerald+</th>${role==='adc'?'<th scope="col">Archetipo</th>':''}</tr></thead><tbody id="stat-body">${statRows(rows)}</tbody></table></div>`;
}
const soloGroups = [
  {label:'Tier S — Migliori Scelte per Scalare in SoloQ',tier:'S',picks:manualData.soloS},
  {label:'Trappole da Evitare in SoloQ',tier:'risk',picks:manualData.soloRisk}
];
function soloAdvice(group,pick) {
  const [name,rates,notes] = pick;
  const paragraphs = group.tier === 'risk'
    ? notes.map(note => 'Basso Ritorno sull’Investimento: '+note)
    : notes;
  return `<div class="pick-identity">${portrait(name)}<div><span class="draft-tier" data-tier="${group.tier}">${group.tier==='S'?'Tier S':'Da valutare con cautela'}</span><h3>${esc(name)}</h3></div></div>
    <div class="pick-notes">${instructions(paragraphs)}</div>
    <div class="solo-stats"><p class="pick-rates"><span>${manualWinRateLabel}</span> ${esc(rates).replaceAll('.',',').replace(' | ',' · ')}</p><a class="textlink" href="#adc/statistiche">Statistiche patch 26.24 →</a></div>`;
}
function soloPage() {
  const panels = soloGroups.map((group,g)=>group.picks.map((pick,i)=>
    `<article class="solo-panel" id="solo-panel-${g}-${i}"${g || i ? ' inert' : ''}>${soloAdvice(group,pick)}</article>`).join('')).join('');
  const choices = soloGroups.map(({label,tier,picks},groupIndex)=>`<fieldset data-tier="${tier}"><legend>${label}</legend>${picks.map(([name],i)=>
    `<label><input type="radio" name="solo-pick" value="${i}" aria-controls="solo-panel-${groupIndex}-${i}" ${!groupIndex&&!i?'checked':''}>${portrait(name)}<span><b>${esc(name)}</b></span></label>`).join('')}</fieldset>`).join('');
  return `<div class="section-title solo-heading"><h2>Migliori ADC per la Solo Queue</h2>
    <button class="solo-info" type="button" popovertarget="solo-intro" aria-label="Nota del coach"><span aria-hidden="true">!</span></button></div>
    <aside id="solo-intro" popover aria-labelledby="solo-intro-title">
      <div class="solo-note-head"><h3 id="solo-intro-title">Solo Queue · Nota del coach</h3>
      <button type="button" popovertarget="solo-intro" popovertargetaction="hide" aria-label="Chiudi la nota" autofocus>×</button></div>
      <p>${esc(manualData.soloIntro)}</p>
    </aside>
    <div class="solo-workspace"><div class="solo-choices">${choices}</div><div id="solo-advice" aria-live="polite">${panels}</div></div>`;
}
document.addEventListener('change',event=>{
  if (!event.target.matches('.solo-choices input')) return;
  const selected = event.target.getAttribute('aria-controls');
  for (const panel of document.querySelectorAll('#solo-advice .solo-panel')) {
    panel.inert = panel.id !== selected;
  }
});
function draftPage(solo){
  return solo ? soloPage()
    : `<section class="draft-criteria" aria-labelledby="criteria-heading"><h2 id="criteria-heading">Criteri del coach per tutti i piani</h2>
      <p>${esc(manualData.competitiveIntro)}</p></section>`+pickSelector(true);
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
function coachSteps(steps,group){
  return `<ul class="protocol-steps">${steps.map(line=>{
    const cut=line.indexOf(': ');
    return `<li><details name="${group}"><summary><span>${esc(line.slice(0,cut+1))}</span></summary><p>${esc(line.slice(cut+2))}</p></details></li>`;
  }).join('')}</ul>`;
}
// Positions in the original ADC manual. Unlisted passages address the ADC.
const sharedProtocolSteps={
  farming:[],
  sopravvivenza:[0,3],
  comunicazione:[0,1],
  baron:[0,2,3],
  reset:[0,2]
};
function protocolGroup(scope,body){
  const shared=scope==='duo';
  const label=shared?'ADC e Support':scope==='adc'?'Solo ADC':'Solo Support';
  const symbol=shared?topicSymbols.botlane:roles.find(([key])=>key===scope)[4];
  return `<section class="protocol-group" data-scope="${scope}"><h4>${icon(symbol,'scope-symbol')}${label}</h4>${body}</section>`;
}
function protocolPage(role){
  const support=role==='support';
  const ids=role==='support'?['comunicazione','sopravvivenza','baron','reset']:protocolIds;
  const requested=location.hash.split('/')[2];
  const selected=protocolIds.indexOf(ids.includes(requested)?requested:ids[0]);
  const indices=ids.map(id=>protocolIds.indexOf(id));
  const links = indices.map(i=>`<a href="#${role}/protocolli/${protocolIds[i]}" ${i===selected?'aria-current="page"':''}>
    ${protocolIcon(i)}<span><b>${protoNames[i]}</b><small>${support && i===1?'Visione e timer degli obiettivi':targets[i]}</small></span></a>`).join('');
  const headings = ['Farming: Almeno 8.0 CS al Minuto (CS/min)','Sopravvivenza: Sotto le 6 Morti a Partita (< 6 Deaths/Game)','Comunicazione: Gestione di Focus e Rotazioni','Gestione del Baron Nashor','Finestre di Reset (Recall) per gli Obiettivi'];
  const panels = indices.map(i=>{
    const [lead,steps]=manualData.protocols[i];
    const heading = headings[i];
    const id=protocolIds[i];
    const shared=sharedProtocolSteps[id];
    const common=steps.filter((_,n)=>shared.includes(n));
    const own=steps.filter((_,n)=>!shared.includes(n));
    const supportNotes=support && id==='comunicazione'
      ? protocolGroup('support',`<p>${esc(roles.find(([key])=>key==='support')[5][1])}</p><small>Resoconto del primo mese</small>`):'';
    return `<article id="protocol-${protocolIds[i]}" class="protocol-sheet" aria-labelledby="protocol-title-${i}" tabindex="-1"${i===selected?'':' inert'}>
      <h3 id="protocol-title-${i}">${esc(support?protoNames[i]:heading)}</h3>
      ${support?supportNotes:protocolGroup('adc',`<p>${esc(lead.slice(heading.length).trim())}</p>${coachSteps(own,'steps-'+id)}`)}
      ${common.length?protocolGroup('duo',coachSteps(common,'steps-'+id)):''}</article>`;
  }).join('');
  const heading=role==='support'?title('Protocolli per scrim e partite ufficiali'):`<div class="section-title solo-heading"><h2>Protocolli per scrim e partite ufficiali</h2>
    <button class="solo-info" type="button" popovertarget="protocol-intro" aria-label="Nota del coach"><span aria-hidden="true">!</span></button></div>
    <aside id="protocol-intro" class="protocol-intro" popover aria-labelledby="protocol-note-title"><div class="solo-note-head"><h3 id="protocol-note-title">Protocolli · Nota del coach</h3>
    <button type="button" popovertarget="protocol-intro" popovertargetaction="hide" aria-label="Chiudi la nota" autofocus>×</button></div><p>${esc(manualData.protocolIntro)}</p></aside>`;
  return heading+`<div class="protocol-workspace"><div class="protocol-menu" role="navigation" aria-label="Scegli un protocollo">${links}</div><div class="protocol-pages">${panels}</div></div>`;
}
function choiceSection(id,heading,buttons,articles,compact=false){
    return `<section class="draft-selector duo-selector${compact?' compact-choices':''}" aria-labelledby="${id}"><h2 id="${id}">${heading}</h2><fieldset aria-labelledby="${id}"><div class="plan-options">${buttons}</div></fieldset><div class="draft-picks protocol-pages" aria-live="polite" hidden>${articles}</div></section>`;
  }
function duoShortcut(name,choice){
  return `<button type="button" class="duo-guide-link" data-duo-choice="${choice}" aria-label="Apri la guida di ${esc(name)}">${portrait(name)}${esc(name)}<span aria-hidden="true">↓</span></button>`;
}
const adcDuoNames=[...new Set([
  ...pairGuide.flatMap(([,adcs])=>adcs.split(', ')),
  ...duoPlans.flatMap(({pairs})=>pairs.flatMap(([adcs])=>adcs.split(', ')))
])].sort((a,b)=>a.localeCompare(b,'it'));
function duoPage(role='adc'){
  const supportView=role==='support';
  const guideLink=name=>duoShortcut(name,'choose-'+name.toLowerCase());
  const labels=['Blind pick','Late game','Snowball','Placche e Drago'];
  const covers=supportView?['Rakan-banner.webp','Lulu-plan.webp','Blitzcrank-plan.webp','Karma-plan.webp']:['Xayah-banner.webp','Jinx-feature.webp','Draven-plan.webp','Caitlyn-plan.webp'];
  const choices=duoPlans.map(({pairs},i)=>{
    const names=[...new Set(pairs.flatMap(([adcs,supports])=>(supportView?supports:adcs).split(', ')))];
    return `<button type="button" data-plan="${i}" aria-pressed="false" aria-controls="duo-plan-${i}"><img src="champions/${covers[i]}" alt=""><span class="plan-caption"><span>${labels[i]}</span><span class="plan-faces" aria-label="${esc(names.join(', '))}">${names.map(portrait).join('')}</span></span></button>`;
  }).join('');
  const panels=duoPlans.map(({question,pairs},i)=>`<article class="protocol-sheet" id="duo-plan-${i}" inert>
    <h3>${esc(question)}</h3>${supportView ? pairs.map(([adcs,supports])=>`<div class="duo-pair">
    <div><h4>Support</h4>${champTags(supports)}</div><div><h4>Guide ADC</h4><div class="duo-links">${adcs.split(', ').map(adc=>duoShortcut(adc,'choose-adc-'+adcDuoNames.indexOf(adc))).join('')}</div></div></div>`).join('<p class="duo-alternative">Oppure</p>') : pairs.map(([adcs,supports])=>`<div class="duo-pair">
    <div><h4>ADC</h4>${champTags(adcs)}</div><div><h4>Guide support</h4><div class="duo-links">${supports.split(', ').map(guideLink).join('')}</div></div></div>`).join('<p class="duo-alternative">Oppure</p>')}</article>`).join('');
  return choiceSection('duo-draft','Qual è il piano della botlane?',choices,panels)+(supportView?adcPool():supportPool());
}
function championPool(id,heading,entries){
  const buttons=entries.map(({name,buttonId},i)=>`<button type="button" id="${buttonId}" data-plan="${i}" aria-pressed="false" aria-controls="${id}-guide-${i}"><span class="duo-support-name">${portrait(name)}${esc(name)}</span></button>`).join('');
  const guides=entries.map(({name,identity,body},i)=>`<article class="protocol-sheet" id="${id}-guide-${i}" tabindex="-1" aria-labelledby="${id}-title-${i}" inert><h3 id="${id}-title-${i}">${esc(name)} · ${esc(identity)}</h3>${body}</article>`).join('');
  return choiceSection(id,heading,buttons,guides,true);
}
function supportPool(){
  return championPool('duo-support',sectionNames.pool,manualData.pool.map(([name,identity],i)=>({
    name,identity,buttonId:'choose-'+name.toLowerCase(),body:guideContent(i)
  })));
}
const duoWinRates = {
  Rakan: 'Xayah + Rakan · 54,3% di vittorie in coppia',
  Lulu: 'Kog’Maw + Lulu · 55,6% di vittorie in coppia'
};
function champPage(index,role){
  const [name,identity]=manualData.pool[index];
  return `<a class="textlink" href="#${role}/botlane">← ${sectionNames.duo}</a>`+title(name+' · '+identity)+guideContent(index);
}
function guideContent(index){
  const [name,,ideal,steps]=manualData.pool[index];
  const otherPicks=pairGuide[index][1].split(', ').filter(champ=>!ideal.includes(champ));
  const summary=`<span class="meta">${esc(pairGuide[index][0])}</span><p class="duo-goal">${signalText(pairGuide[index][2])}</p>
    <h4>Pick ideali</h4><p class="duo-pick-line">${esc(ideal)}</p>
    ${otherPicks.length ? `<p class="duo-extra">Altri ADC compatibili · ${esc(otherPicks.join(', '))}</p>` : ''}
    ${duoWinRates[name] ? `<p class="rates">${esc(duoWinRates[name])} · Patch 26.23</p>` : ''}`;
  return duoGuideLayout(summary,instructions(steps));
}
function duoGuideLayout(summary,advice){
  return `<div class="duo-guide"><div class="duo-guide-layout"><div class="duo-guide-summary">${summary}</div>
    <section><h4 class="duo-play-heading">Come giocarla insieme</h4><div class="duo-play-steps">${advice}</div></section></div></div>`;
}
function adcPool(){
  const {riotId,champions}=players.adc;
  const entries=adcDuoNames.map((name,i)=>{
    const stats=champions.find(([champ])=>champ.replaceAll('’',"'")===name);
    const plans=duoPlans.filter(({pairs})=>pairs.some(([adcs])=>adcs.split(', ').includes(name)));
    const partners=new Set(plans.flatMap(({pairs})=>pairs.flatMap(([adcs,supports])=>adcs.split(', ').includes(name)?supports.split(', '):[])));
    const guides=manualData.pool.filter(([support],j)=>partners.has(support)||pairGuide[j][1].split(', ').includes(name));
    const identity=manualData.stats.find(([champ])=>champ===name)?.[5] || 'ADC';
    const rates=Object.values(duoWinRates).find(line=>line.startsWith(name.replaceAll("'","’")+' +'));
    const goals=strategies.filter(([, ,picks])=>picks.replaceAll('’',"'").split(', ').includes(name)).map(([,plan])=>plan);
    const summary=`${goals.length?`<p class="duo-goal">${esc(goals.join(' · '))}</p>`:''}<h4>Pick ideali</h4><p class="duo-pick-line">${esc(guides.map(([support])=>support).join(', '))}</p>
      ${rates?`<p class="rates">${esc(rates)} · Patch 26.23</p>`:''}
      ${stats?`<p class="rates">${stats[1]} partite · ${stats[2]}% vittorie · OP.GG S2026 · ${profilesVerified}</p>`:''}`;
    const advice=guides.map(([support,,,steps])=>{
      const passage=steps[duoAdviceIndex(support,name)];
      return instructions([support+' · '+passage]);
    }).join('');
    return {name,identity,buttonId:'choose-adc-'+i,body:duoGuideLayout(summary,advice)};
  });
  return championPool('pool-adc','Pool di '+riotId.split('#')[0],entries);
}
// Select the coach's passage for this lane partner, keeping enemy examples out of the pairing logic.
function duoAdviceIndex(support,adc){
  switch(support){
    case 'Rakan': return adc==='Xayah'?0:["Kai'Sa",'Kalista'].includes(adc)?1:2;
    case 'Thresh': return ['Aphelios','Jinx'].includes(adc)?0:2;
    case 'Blitzcrank': return ['Miss Fortune','Jhin',"Kai'Sa"].includes(adc)?1:0;
    case 'Karma': return ['Varus','Ashe','Caitlyn'].includes(adc)?0:1;
    case 'Lulu': return adc==='Vayne'?2:0;
    default: return 0;
  }
}
const topicSymbols = {
  partita:'M3 4h18v16H3z M12 4v16 M7 10l2 2-2 2 M15 12h3',
  statistiche:'M3 3v18h18 M7 17v-5 M12 17V8 M17 17V5',
  competitive:'M3 3l4 1 12 12-3 3L4 7z M15 19l4-4 M18 18l3 3',
  soloq:'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21a8 8 0 0 1 16 0',
  protocolli:'M3 6l2 2 4-5 M11 6h10 M3 15l2 2 4-5 M11 15h10',
  botlane:'M3 7l5-5 5 5-5 5z M11 17l5-5 5 5-5 5z',
  resoconto:'M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5',
  coordinazione:'M3 4h15v10H9l-4 4v-4H3z M19 8h2v11h-3v2l-3-2h-4'
};
function manualPage(role,topic,primaryRole=role){
  const adc=role==='adc', support=role==='support';
  const topics=role!==primaryRole?[statsTopic]:adc?adcTopics:support?supportTopics:[...playerTopics,reportTopic];
  const index=adc||support?manualData.pool.findIndex(([name])=>name.toLowerCase()===topic):-1;
  const legacyDuo=support && (topic==='pool'||topic==='draft');
  const active=index>=0||legacyDuo?'botlane':support&&topic==='coordinazione'?'protocolli':topics.some(([key])=>key===topic)?topic:topics[0][0];
  const links=topics.map(([key,label])=>`<a href="#${role}/${key}" ${active===key?'aria-current="page"':''}>${icon(topicSymbols[key],'topic-icon')}<span>${label}</span></a>`).join('');
  let content;
  if(index>=0)content=champPage(index,role);
  else switch(active){
    case 'statistiche': content=statistics(primaryRole);break;
    case 'competitive': content=draftPage(false);break;
    case 'soloq': content=draftPage(true);break;
    case 'protocolli': content=protocolPage(role);break;
    case 'botlane': content=duoPage(role);break;
    case 'resoconto': content=monthlyReport(role);break;
    case 'partita': content=adc?summaryPage():'';break;
  }
  return {nav: `<div class="topic-nav" role="navigation" aria-label="Argomenti ${role.toUpperCase()}">${links}</div>`, content: `<div class="workspace manual${active==='botlane'?' duo-workspace':''}">${content}</div>`};
}
document.addEventListener('input',event=>{
  if(event.target.id!=='champ-search')return;
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
  const rows=(roleStats[event.target.dataset.role] || rankedStats).filter(([name])=>norm(name).includes(norm(event.target.value)));
  const body=document.getElementById('stat-body');
  body.innerHTML=statRows(rows);
  decorateGameMentions(body);
  document.getElementById('stat-count').textContent=rows.length===0?'Nessun campione trovato':rows.length===1?'1 campione':rows.length+' campioni';
});


