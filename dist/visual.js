const portraitIds = {"Kog'Maw":"KogMaw","Kai'Sa":"Kaisa","Miss Fortune":"MissFortune",
  "Kha'Zix":"Khazix","K'Sante":"KSante","Lee Sin":"LeeSin","Wukong":"MonkeyKing",
  "Renata Glasc":"Renata","Masked Shaco":"Shaco","Vel'Koz":"Velkoz","Bel'Veth":"Belveth"};
const pngPortraits = new Set('Akali Alistar Belveth Braum Briar Camille Garen Hwei Janna Karthus Kayn Khazix KSante LeeSin Leona Malphite MonkeyKing Nautilus Nocturne Qiyana Rell Renata Renekton Riven Sejuani Seraphine Shaco Swain Sylas Velkoz Vi Viego Yuumi Zed'.split(' '));
const championNames = [
  ...Object.keys(portraitIds), ...pngPortraits,
  ...manualData.apStats.map(([name])=>name), ...manualData.stats.map(([name])=>name), ...manualData.pool.map(([name])=>name)
];
const extraDraftNames = new Map(Object.entries(draftNames).map(([id,name])=>[name,id]));
const categoryLabels = {ability:'Abilità',item:'Oggetto',summoner:'Incantesimo dell’evocatore',rune:'Runa'};
const aliases = {
  ability:['passiva','quarto colpo','Che emozione!','Catena della Corruzione','Lacerazione','Colpo del Falco','Tempesta di Proiettili','Sbarramento Bio-Arcano','Fuocherello Accogliente','Soffio Vitale','Polimorfia','Crescita Selvagga','Pix','Plasma','Passaggio Oscuro','Lanterna','Grab','Mantra','Fiamma Interiore','Ispirazione'],
  item:['Mikael','Control Ward',"Runaan's Hurricane","Guinsoo's Rageblade",'B.F. Sword','Noonquiver','Pickaxe',"Berserker's Greaves"],
  summoner:['TP'],
  rune:[]
};
const normalizeTerm = term => term.replaceAll('’',"'");
// Also used as the team name or ordinary Italian prose. Mark actual spell references explicitly.
const ambiguousAbilityNames = new Set(['Cataclysm','Fase','Preparazione']);
const categories = new Map();
for (const category of Object.keys(categoryLabels)) {
  for (const term of [...gameTerms[category],...aliases[category]]) {
    if (category === 'ability' && ambiguousAbilityNames.has(term)) continue;
    categories.set(normalizeTerm(term),category);
  }
}
for (const name of championNames) categories.set(normalizeTerm(name),'champion');
function escapeTerm(term) {
  return term.replace(/[.*+?^\x24{}()|[\]\\]/g,'\\$&').replaceAll("'", "['’]");
}
const alternatives = [...categories.keys()].sort((a,b)=>b.length-a.length).map(escapeTerm);
const mentionPattern = new RegExp("(?<![\\p{L}\\p{N}_])(?:"+alternatives.join('|')+"|[QWER])(?![\\p{L}\\p{N}_])",'gu');
const draftPattern = new RegExp(mentionPattern.source.replace('(?:','(?:'+Object.values(draftNames).sort((a,b)=>b.length-a.length).map(escapeTerm).join('|')+'|'),'gu');
function isAbilityKey(key,text,index) {
  const before=text.slice(0,index);
  if (key==='Q' && /solo\s+$/i.test(before)) return false;
  if (key!=='E') return true;
  // In Italian, a standalone E can also be the conjunction.
  return /(?:\b(?:la|alla|della|sua|Mantra)|[(/+])\s*$/.test(before) ||
    /^\s*(?:[+)/]|di\b)/.test(text.slice(index+1)) ||
    championNames.some(name=>before.endsWith(name+' '));
}
function portrait(name) {
  const id = extraDraftNames.get(normalizeTerm(name)) || portraitIds[name.replaceAll('’',"'")] || name;
  return `<img class="portrait" src="champions/${id}.${(pngPortraits.has(id) || (Object.hasOwn(draftNames,id) && !draftWebp.has(id))) ? 'png' : 'webp'}" width="48" height="48" alt="">`;
}

function decorateGameMentions(root) {
  const inDraft = root.matches('.sim-feedback') || !!root.closest('.pro-round') || !!root.querySelector('.pro-round');
  const termType = name=>inDraft && extraDraftNames.has(normalizeTerm(name))?'champion':categories.get(normalizeTerm(name));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const mentions = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style,textarea,svg,.champ-mention,[data-game-term],#player-name,.roster-player')) continue;
    const hasPortrait = node.parentElement.closest('.champ-head,.champ-tags,.solo-choices label,.pick-identity,.pick-comparison h5') ||
      node.previousSibling?.matches?.('img.portrait');
    const matches = [...node.data.matchAll(inDraft?draftPattern:mentionPattern)].filter(match=>{
      const category = termType(match[0]);
      // In «Vi manca» e «Vi mancano», Vi è un pronome.
      if (match[0]==='Vi' && /^\s+manca(?:no)?\b/i.test(node.data.slice(match.index+2))) return false;
      if (category === 'champion') return !hasPortrait;
      return category || isAbilityKey(match[0],node.data,match.index);
    });
    if (matches.length) mentions.push({node,matches});
  }
  for (const {node,matches} of mentions) {
    const fragment = document.createDocumentFragment();
    let offset = 0;
    for (const {0:name,index} of matches) {
      fragment.append(node.data.slice(offset,index));
      const label = document.createElement('span');
      const category = termType(name) || 'ability';
      if (category === 'champion') {
        label.className = 'champ-mention';
        label.innerHTML = portrait(name);
      } else {
        label.dataset.gameTerm = category;
        label.title = categoryLabels[category];
      }
      label.append(name);
      fragment.append(label);
      offset = index + name.length;
    }
    fragment.append(node.data.slice(offset));
    node.replaceWith(fragment);
  }
}
const profileMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
function enableProfileParallax(root) {
  for (const surface of root.querySelectorAll('.role-banner, .player-stats .champ-mention')) {
    const art = surface.querySelector('.banner-art, .portrait');
    surface.addEventListener('pointermove', event => {
      if (!profileMotion.matches || event.pointerType === 'touch') return;
      const bounds = surface.getBoundingClientRect();
      const x = 2 * (event.clientX - bounds.left) / bounds.width - 1;
      const y = 2 * (event.clientY - bounds.top) / bounds.height - 1;
      art.style.setProperty('--depth-x', x.toFixed(3));
      art.style.setProperty('--depth-y', y.toFixed(3));
    });
    const reset = () => {
      art.style.removeProperty('--depth-x');
      art.style.removeProperty('--depth-y');
    };
    surface.addEventListener('pointerleave', reset);
    surface.addEventListener('pointercancel', reset);
  }
}

function champTags(names) {
  return '<span class="champ-tags">'+names.split(', ').map(name=>`<span>${portrait(name)}${esc(name)}</span>`).join('')+'</span>';
}

function signalText(text) {
  return esc(text).replace(/\[\[(time|stop|pick)\|([^\]]+)\]\]/g,
    (_,kind,label) => '<strong class="signal signal-'+kind+'">'+label+'</strong>');
}
function actionCard(line) {
  return `<section class="manual-card action-card">${instructions([line])}</section>`;
}
