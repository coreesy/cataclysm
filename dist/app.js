const roles = [
  ["coach","Coach","Staff tecnico","Draft, piano partita e review di squadra.","M4 6h16v11H4z M8 21l4-4 4 4 M7 13l4-4 3 3 3-3",["Lavoro sulla comunicazione   2/10","Lavoro sulla champion pool  6/10","Lavoro sulle calls  4/10","Lavoro sui game fuori allenamento tra teammates  5/10","Lavoro sulla gestione emotiva in allenamento  1/10","Lavoro sul climbing in solo q  1/10"]],
  ["top","Top","Corsia superiore","Matchup, gestione delle wave e sidelane.","M3 20V3h17l-5 5H8v7z M12 17l5-5v5z",["Gestione del vantaggio, macro in lane, movimenti in mappa, comunicazione, gameplans","Communication skills + gestione del vantaggio"]],
  ["mid","Mid","Corsia centrale","Priorità centrale, rotazioni e controllo mappa.","M3 16L16 3h5v5L8 21H3z M4 9V4h5 M15 20h5v-5",["Confidence / morti sotto il 7 di kda","Ampliare champ pool"]],
  ["adc","ADC","Botlane","Meta, obiettivi di ruolo e sinergie botlane.","M3 21h18V3l-5 5v8H8z M4 4h8l-8 8z",["Comunicazione, gestione della macro (waves), safe spots (quando muoversi a molla con il support), trade patterns","Communication skills + gestione del proprio support vocalmente + last hits minions (basso cs x minute) + movimenti in mappa (rotations on obj.)"]],
  ["support","Support","Botlane","Visione, ingaggi e coordinazione con l’ADC.","M2 6l8 3 2 5-7-3z M22 6l-8 3-2 5 7-3z M9 15l3 6 3-6 M10 4l2-2 2 2-2 3z",["Comunicazione, gestione della macro e dei blind spots (punti dove avere visione), gestione della vision generale, gestione delle calls, gestione dei movimenti, macro overall del ruolo","Communication skills + gestione vocale delle proprie azioni + azioni prese in lane + vision points"]],
  ["jungler","Jungler","Giungla","Percorsi, pressione in corsia e obiettivi.","M12 21Q3 17 3 5l7 8Q8 7 10 2q4 5 4 12l6-9q1 10-8 16z",["Confidence / clearing camps/ calls / gameplans","Communication skills"]]
];
const main=document.querySelector('main');
function icon(path,cls='icon'){return '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'}
const teamCovers = {
  top: ['K’Sante','KSante','jpg'],
  adc: ['Kai’Sa','Kaisa'],
  coach: ['Masked Shaco','Masked-Shaco'],
  mid: ['Briar','Briar'],
  support: ['Thresh','Thresh'],
  jungler: ['Kha’Zix','Khazix'],
  sub: ['Kayn','Kayn','jpg']
};
function bannerUrl([,file,extension='webp']) {
  return `champions/${file}-banner.${extension}`;
}
const displayNames = {
  coach:'Hyko', top:'Anelli', jungler:'Kinshasa', mid:'Obbolo',
  adc:'Scude', support:'Smesh', sub:'TLeaf'
};
function rosterPanel([id,name,tag,,path]) {
  const cover = teamCovers[id];
  const art = cover ? `<img src="${bannerUrl(cover)}" alt="">` : icon(path,'roster-placeholder');
  const {riotId,solo} = players[id] || {};
  const medal = solo ? `<span class="roster-rank" title="Solo/Duo"><img src="ranks/${solo[0]}.png" alt=""><span><span class="roster-queue">Solo/Duo · </span>${tierLabel(solo)}</span></span>` : '';
  const link = riotId ? `<a class="roster-player" href="${opggUrl(riotId)}" target="_blank" rel="noopener">${esc(displayNames[id])} <span>OP.GG ↗</span></a>` : `<span class="roster-staff">${esc(displayNames[id])}</span>`;
  return `<figure data-role="${id}" class="roster-panel">${art}${medal}<figcaption><a class="roster-badge" href="#${id}">${id==='sub'?tag:name}</a>${link}</figcaption></figure>`;
}
const teamRecordings = [
  ['Finale Upper Bracket · RYNeSports','CATACLYSM vs Niu',[['Game 1','iyfe2iRx6T0'],['Game 2','Z4wdoXZQoRA'],['Game 3','8_Nm92ZM8YA']]],
  ['Semifinale · RYNeSports','CATACLYSM vs BBR',[['Game 1','ggad5QK_OxE'],['Game 2','wxdpP9ONpbY']]],
  ['Torneo · RYNeSports','CATACLYSM vs Obsydian',[['Game 1','NfvgrMoskQM'],['Game 2','n1EVrk6fvhU']]],
  ['Torneo · RYNeSports','CATACLYSM vs Elysium',[['Game 1','RyX0v0ujzyk'],['Game 2','MExv2fzIuo0']]],
  ['Scrim','CATACLYSM vs Bikini Bottom',[['Game 1','U3gCp5Bqnj0'],['Game 2','5G3G4npfZnA'],['Game 3','tDmikeDz8Oc']]],
  ['Allenamento','Preparazione al torneo',[['Day 1 · Game 1','1CcXTRPk7dc'],['Day 1 · Game 2','kEzqP5latZA'],['Day 2','-KJ_sajHQZY']]]
];
function replaySection() {
  const channel='https://www.youtube.com/@scude98LoL';
  const watch='https://www.youtube.com/watch?v=';
  const cards=teamRecordings.map(([kind,title,games])=>{
    const [label,id]=games[0];
    const links=games.map(([game,video])=>`<a href="${watch}${video}" aria-label="${title} · ${game}">${game}</a>`).join('');
    return `<article class="replay-card"><a class="replay-thumb" href="${watch}${id}" aria-label="Guarda ${title} · ${label}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span aria-hidden="true">▶</span></a><div class="replay-info"><span class="meta">${kind}</span><h3>${title}</h3><div class="replay-games">${links}</div></div></article>`;
  });
  return `<section class="replays" aria-labelledby="replay-title"><div class="section-title"><h2 id="replay-title">Partite del team</h2><a class="textlink" href="${channel}">Canale YouTube di Scude98LoL</a></div><div class="replay-grid">${cards.join('')}</div></section>`;
}
function home(){
  const cards = roster.map(([id,name,tag,desc,path])=>`
    <a data-role="${id}" class="card" href="#${id}">
      <div class="card-head">${icon(path)}<span class="meta">${id==='adc'?'Manuale disponibile':tag}</span></div>
      <h3>${name}</h3><p>${desc}</p>
    </a>`);
  return `<section class="hero roster"><div class="hero-copy"><div class="label">Bacheca di squadra</div>
    <h1>CATACLYSM</h1><p>Il campo di allenamento del team.<br>Strategie, ruoli e materiali del coach.</p></div>
    ${roster.map(rosterPanel).join('')}</section>
    ${replaySection()}<section class="grid role-grid" aria-labelledby="roles-title">
      <div class="section-title"><h2 id="roles-title">Aree di ruolo</h2></div>${cards.join('')}</section>`;
}
// OP.GG. Rango: tier, divisione, LP, vittorie, sconfitte.
// Classificate S2026: nome, partite, percentuale di vittorie, eventuale immagine alternativa.
const profilesVerified = '18 dicembre 2026';
const players = {
  top: {riotId:'CTL Anelli#mp3', solo:['platinum','IV',91,417,419], flex:['emerald','IV',80,44,45],
    champions:[['Garen',89,56],['Riven',76,54],['K’Sante',64,48]]},
  jungler: {riotId:'kinshasa#55555', solo:['emerald','IV',0,367,358], flex:['platinum','I',82,113,100],
    champions:[['Viego',82,57],['Wukong',47,51],['Akali',45,58]]},
  mid: {riotId:'ObboloRevenge#666', solo:['gold','III',93,580,586], flex:['platinum','II',68,159,147],
    champions:[['Briar',136,60],['Qiyana',105,52],['Sylas',61,54]]},
  adc: {riotId:'GiuseppeCruciani#ZANZ', solo:['emerald','IV',1,617,607], flex:['platinum','II',39,45,44],
    champions:[['Jinx',224,58],['Kai’Sa',98,51],['Caitlyn',94,49]]},
  support: {riotId:'Smesh#YOLO', solo:['emerald','III',64,295,292], flex:['emerald','II',71,44,38],
    champions:[['Thresh',153,52],['Blitzcrank',68,51],['Milio',64,58]]},
  sub: {riotId:'TLeaf#Kayn', primaryRole:'jungler',
    solo:['diamond','II',77,873,865], flex:['gold','II',68,65,42],
    champions:[['Kayn',1023,54,bannerUrl(teamCovers.sub)],['Bel’Veth',354,54],['Sejuani',52,52]]}
};

// Il sub condivide le statistiche del ruolo, ma non i resoconti del titolare.
const subRole = roles.find(([id])=>id===players.sub.primaryRole);
const roster = [...roles, ['sub',displayNames.sub,`Sub · ${subRole[1]}`,
  subRole[3],subRole[4]]];

function winRate(wins, losses) {
  return Math.round(100 * wins / (wins + losses)) + '%';
}

const tierNames = {gold:'Oro', platinum:'Platino', emerald:'Smeraldo', diamond:'Diamante', master:'Master'};
function tierLabel([tier,division]) {
  return division ? `${tierNames[tier]} ${division}` : tierNames[tier];
}
function rankedSummary(queue, rank) {
  const [tier, , lp, wins, losses] = rank;
  const rate = winRate(wins, losses);
  return `<section class="rank-summary"><img src="ranks/${tier}.png" alt="" width="92" height="92">
    <div><h3>${queue}</h3><strong>${tierLabel(rank)}</strong> <span>${lp} LP</span>
    <div class="win-meter" aria-hidden="true" style="--rate:${rate}"></div>
    <small>${wins}V · ${losses}S · ${rate} vittorie</small></div></section>`;
}

function opggUrl(riotId) {
  return 'https://op.gg/it/lol/summoners/euw/' + riotId.split('#').map(encodeURIComponent).join('-');
}

function playerProfile(role) {
  const player = players[role];
  if (!player) return '';
  const {riotId, solo, flex, champions} = player;
  const [nickname, tag] = riotId.split('#');
  const [[featured,games,rate,art=`champions/${featured}-feature.webp`], ...others] = champions;
  const pool = others.map(([name,played,percent]) => `<li><b>${name}</b><small>${played} partite · ${percent}% vittorie</small></li>`).join('');
  return `<section class="player-profile" id="player-profile" aria-labelledby="player-name" tabindex="-1" hidden>
    <div class="player-heading"><div><span class="meta">Cataclysm / EUW</span><h2 id="player-name">${esc(displayNames[role])}</h2></div>
    <a class="profile-link" href="${opggUrl(riotId)}" target="_blank" rel="noopener">Profilo OP.GG ↗</a></div>
    <div class="player-stats"><article class="featured-pick">
    <img class="pick-art" src="${art}" loading="lazy" alt="">
    <div><span class="meta">Campione più giocato</span><h3>${featured}</h3>
    <p><strong>${games.toLocaleString('it-IT',{useGrouping:'always'})}</strong> partite <span> / </span> <strong>${rate}%</strong> vittorie</p></div></article>
    <div class="player-ranks">${rankedSummary('Solo/Duo',solo)}${rankedSummary('Flex',flex)}</div>
    <div class="player-pool"><h3>Altri pick più giocati</h3><ul>${pool}</ul></div></div>
    <small class="profile-date">Classificate S2026 · Dati OP.GG verificati il ${profilesVerified}</small></section>`;
}

function comparisonChart(heading,rows,max,percent=max===100) {
  const limit=Math.max(1,...rows.map(([,a,b])=>Math.ceil(Math.abs(Math.round((b-a)*10)/10))));
  const fmt=value=>value.toLocaleString('it-IT',{minimumFractionDigits:percent?1:0,maximumFractionDigits:1});
  const scale=percent?'%':'/10';
  const items=rows.map(([label,first,second])=>{
    const diff=Math.round((second-first)*10)/10;
    const bars=[first,second].map((value,i)=>`<div class="report-bar month-${i+1}"><span class="report-track" aria-hidden="true"><i style="width:${100*value/max}%"></i></span><span><span class="detail-context">Mese ${i+1}: </span>${fmt(value)}${scale}</span></div>`).join('');
    const delta=`<span class="report-delta" data-trend="${diff>0?'up':diff<0?'down':'flat'}"><span class="delta-track" aria-hidden="true"><i style="left:${diff<0?50-50*Math.abs(diff)/limit:50}%;width:${50*Math.abs(diff)/limit}%"></i></span><span><span class="detail-context">Variazione: </span>${diff>0?'+':''}${fmt(diff)} ${percent?'p.p.':'pt'}</span></span>`;
    return `<div class="report-metric"><div class="report-metric-title"><strong>${esc(label)}</strong>${delta}</div>${bars}</div>`;
  }).join('');
  return `<figure class="report-chart"><figcaption>${esc(heading)}</figcaption><div class="report-key"><span>Primo mese</span><span>Secondo mese</span></div>${items}<small>Scala della variazione: da −${fmt(limit)} a +${fmt(limit)} ${percent?'punti percentuali':'punti'}. Zero al centro.</small></figure>`;
}
function matchBalance(months) {
  const [first,second]=months;
  const pct=n=>n.toLocaleString('it-IT',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
  const row=(label,values)=>`<tr><th scope="row">${label}</th>${values.map(v=>`<td>${v}</td>`).join('')}</tr>`;
  const total=r=>r.wins+r.losses;
  const values=months.map(m=>m.record);
  let highlight='';
  if(first.record && second.record){
    const wins=second.record.wins-first.record.wins,losses=second.record.losses-first.record.losses;
    const count=wins+losses;
    if(wins>=0 && losses>=0 && count>0){
      highlight=`<div class="match-interval"><h4>Tra i due rilevamenti</h4><p><strong>${pct(100*wins/count)}</strong> di vittorie su ${count} partite aggiunte</p>
        <div class="match-split" aria-hidden="true"><i style="width:${100*wins/count}%"></i></div><div class="match-outcomes"><b>${wins} vittorie</b><b>${losses} sconfitte</b></div></div>`;
    }
  }
  const observations=months.flatMap((m,i)=>m.observations.map(note=>`<p><b>Nota del coach · Mese ${i+1}</b><br>${esc(note)}</p>`)).join('');
  const samples=['/mid','/overall'].map((prefix,i)=>{
    const counts=months.map(m=>m.details.find(line=>line.startsWith(prefix+' ') && line.endsWith(' games'))?.match(/(\d+) games$/)?.[1]);
    return counts.some(Boolean)?row(i?'Campione overall':'Campione Mid',counts.map(n=>n?n+' partite':'—')):'';
  }).join('');
  return `<section class="report-balance"><div><h3>Bilancio delle partite</h3>${highlight}
    ${!first.record || !second.record?'<p>Il confronto tra vittorie e sconfitte richiede i conteggi di entrambi i mesi. Il trattino indica un dato assente nel resoconto.</p>':''}</div>
    <div><table><caption>Valori nei resoconti del coach</caption><thead><tr><th scope="col">Indicatore</th><th scope="col">Primo mese</th><th scope="col">Secondo mese</th></tr></thead><tbody>
      ${row('Vittorie',values.map(r=>r?.wins??'—'))}${row('Sconfitte',values.map(r=>r?.losses??'—'))}
      ${row('Partite (V + S)',values.map(r=>r?total(r):'—'))}${samples}</tbody></table>
      ${observations}</div></section>`;
}
function reportName(role) {
  return role==='coach' ? 'Resoconto del team' : sectionNames.report;
}
function monthlyReport(role) {
  const heading=title(reportName(role)+' · Primo e secondo mese');
  const [first,second]=reportMonths;
  if(role==='coach'){
    const ratings=Object.keys(first.ratings).map(label=>[label,first.ratings[label],second.ratings[label]]);
    const laneRates=roles.filter(([id])=>id!=='coach').map(([id,label])=>[label,first.roles[id].lane,second.roles[id].lane]);
    const totals=reportMonths.map(m=>parseFloat(m.teamDelta[1]));
    ratings.push(['Voto generale del team',...reportMonths.map(m=>parseFloat(m.teamDelta[2]))]);
    return heading+`<div class="report-layout">${comparisonChart('Valutazioni del coach · Scala 0–10',ratings,10)}${comparisonChart('Win rate nel ruolo · Valori approssimativi',laneRates,100)}${comparisonChart('Delta generale del team',[['Valore riportato dal coach',...totals]],100)}</div>`;
  }
  const months=reportMonths.map(m=>m.roles[role]);
  const rows=[['Nel ruolo','lane'],[role==='adc'?'Overall (jungle)':'Overall','overall']].map(([label,key])=>[label,...months.map(m=>m[key])]);
  const notes=months.map((m,i)=>`<details class="report-month" name="goals-${role}" ${i===1?'open':''}><summary>${i===0?'Primo':'Secondo'} mese</summary><ul>${m.goals.map(text=>'<li>'+esc(text)+'</li>').join('')}</ul>
    ${m.emotional?`<h4>Gestione emotiva</h4><p>${esc(m.emotional)}</p>`:''}</details>`).join('');
  const dtMax=Math.max(5,...reportMonths.flatMap(m=>Object.values(m.roles).map(r=>Math.ceil(r.dt))));
  return heading+matchBalance(months)+`<div class="report-layout"><div class="role-report-charts">${comparisonChart('Win rate · Valori approssimativi',rows,100)}${comparisonChart('D.T. · Scala 0–'+dtMax+'%',[['D.T. del ruolo',...months.map(m=>m.dt)]],dtMax,true)}</div><section class="report-goals"><h3>Goals e progettualità</h3>${notes}</section></div>`;
}

function rolePage([id,name,lane,description,path,notes],topic) {
  const adc = id === 'adc';
  const isBotlane = adc || id === 'support';
  const action = isBotlane
    ? '<a class="btn" target="_blank" rel="noopener" href="manuale-adc.pdf">consulta documento originale</a>'
    : id === 'coach' ? '<a class="btn" href="#adc">Consulta il manuale ADC</a>' : '';
  const primaryRole = players[id]?.primaryRole || id;
  const manual = id === 'coach' ? null : manualPage(id,topic,primaryRole);
  const profileButton = players[id] ? '<button class="btn profile-toggle" type="button" aria-expanded="false" aria-controls="player-profile">Scheda giocatore</button>' : '';
  const content = manual ? manual.content : `<section class="workspace monthly-report">${monthlyReport(id)}</section>`;
  return `<div class="detail"><section class="role-banner banner-${id}"><span class="banner-art" aria-hidden="true"></span><div>
    <div class="label">${manual && topic==='statistiche'?statLanes[primaryRole][0]+' · Patch 26.24':topic==='resoconto' && id===primaryRole?reportName(id)+' · Mesi 1 e 2':isBotlane?'Botlane · Patch 26.23':lane}</div>
    <h1>${name}</h1><p class="intro">${description}</p><div class="cover-actions">${profileButton}${action}</div></div>
    ${icon(path,'role-emblem')}</section>${playerProfile(id)}<div id="role-content" tabindex="-1">${manual ? manual.nav : ''}${content}</div></div>`;
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const sectionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    sectionObserver.unobserve(entry.target);
    if (!reducedMotion.matches) {
      entry.target.classList.add(entry.target.matches('.report-metric') ? 'metric-enter' : 'section-enter');
    }
  }
}, {threshold:0}) : null;

function render() {
  sectionObserver?.disconnect();
  const [roleId,topic] = location.hash.slice(1).split('/');
  const role = roster.find(r => r[0] === roleId);
  const exercises = roleId === 'esercizi';
  document.body.dataset.role = role?.[0] || 'home';
  main.innerHTML = exercises ? `<section class="simulation">${exercisesPage.render(topic)}</section>`
    : role ? rolePage(role,topic) : home();
  decorateGameMentions(main);
  if (exercises) exercisesPage.mount(topic);
  if (role) enableProfileParallax(main);
  if (sectionObserver && !reducedMotion.matches) {
    main.querySelectorAll('.hero-copy,.role-banner > div,.player-heading,.player-stats,.section-title,.replay-card,.card[data-role],.tier-heading,.report-metric').forEach(section => sectionObserver.observe(section));
  }
  document.title = (exercises ? 'Esercizi' : role ? role[1] : 'Bacheca') + ' · CATACLYSM';
  const active = exercises || role ? '#' + roleId : '#home';
  for (const link of document.querySelectorAll('.bar nav a, .exercises-link')) {
    if (link.hash === active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
document.querySelector('.skip').addEventListener('click', e => {e.preventDefault();main.focus()});
const header = document.querySelector('header');
function measureHeader() {
  document.documentElement.style.setProperty('--header-height', header.getBoundingClientRect().height + 'px');
}
measureHeader();
new ResizeObserver(measureHeader).observe(header);
main.addEventListener('click',event=>{
  const toggle = event.target.closest('.profile-toggle');
  if (toggle) {
    const profile = document.getElementById(toggle.getAttribute('aria-controls'));
    profile.hidden = !profile.hidden;
    toggle.setAttribute('aria-expanded',String(!profile.hidden));
    if (!profile.hidden) {
      profile.focus({preventScroll:true});
      profile.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'});
    }
    return;
  }
  const link=event.target.closest('.topic-nav a');
  if(link && link.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey){
    event.preventDefault();
    openRoleContent();
  }
});
function openRoleContent() {
  const content = document.getElementById('role-content');
  if (!content) return;
  const [role,topic,protocol] = location.hash.slice(1).split('/');
  if (role==='support' && topic==='pool') {
    const choice=content.querySelector('#choose-adc-0');
    if(choice){
      choice.focus({preventScroll:true});
      choice.closest('.duo-selector').scrollIntoView({block:'start'});
      return;
    }
  }
  const panel = topic==='protocolli' && protocol && document.getElementById('protocol-'+protocol);
  if (panel) {
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
    return;
  }
  content.focus({preventScroll:true});
  content.scrollIntoView({block:'start'});
}

function showRoute() {
  render();
  if (location.hash.includes('/') && document.getElementById('role-content')) {
    openRoleContent();
  } else {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
let routeTransition;
window.addEventListener('hashchange', () => {
  routeTransition?.skipTransition();
  if (!document.startViewTransition || reducedMotion.matches) {
    showRoute();
    return;
  }
  routeTransition = document.startViewTransition(showRoute);
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) routeTransition?.skipTransition();
});
render();
if (location.hash.includes('/')) openRoleContent();


