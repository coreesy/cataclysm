const exercisesPage = (() => {
  const key = 'cataclysm.drafts.v1';
  const lanes = ['Top','Jungler','Mid','ADC','Support'];
  // Icone del client Riot da CommunityDragon, rcp-fe-lol-parties/global/default.
  const positionIds = {Top:'top',Jungler:'jungle',Mid:'middle',ADC:'bottom',Support:'utility'};
  const sides = ['Blu','Rossa'];
  const ids = Object.keys(draftNames).sort((a,b)=>draftNames[a].localeCompare(draftNames[b],'it'));
  const create = '#esercizi/crea', quiz = '#esercizi/quiz';
  const back = '<a class="back" href="#esercizi">← Esercizi</a>';
  const valid = d => d && Array.isArray(d.picks) && d.picks.length===10 &&
    new Set(d.picks).size===10 && d.picks.every(id=>ids.includes(id)) &&
    [0,1].includes(d.answer) && typeof d.note==='string';
  function load(){
    try {return JSON.parse(localStorage.getItem(key)||'[]').filter(valid)}
    catch {return []}
  }
  let drafts = [];
  function face(id){
    return `<span class="champ-mention">${portrait(draftNames[id])}${esc(draftNames[id])}</span>`;
  }
  function menu(){
    return `<div class="label">Allenamento</div><h1>Esercizi</h1>
      <div class="section-title"><h2>Simulazione draft</h2></div>
      <div class="sim-pair sim-options">
        <a href="${create}"><span class="meta">Preparazione</span><h3>Crea draft</h3>
          <p>Scegli un campione per ogni ruolo delle due squadre.</p><b>Inizia →</b></a>
        <a href="${quiz}"><span class="meta">Giocatori</span><h3>Quiz</h3>
          <p>Confronta le composizioni e scegli chi vince a parità di abilità.</p><b>Apri quiz →</b></a>
      </div>
      <div class="section-title"><h2>Quiz sulle partite pro</h2></div>
      <div class="sim-pair pro-list">${Object.entries(matches).map(([id,m])=>`
        <article>
          <a class="pro-start" href="#esercizi/${id}">
            <span class="meta">${m.event}</span><h3>${m.teams}</h3>
            <p>${m.summary}</p><b>Scegli la situazione →</b>
          </a>
          <div class="pro-links"><span>${m.questions.length===1?'1 situazione':m.questions.length+' situazioni'}</span>${replay(m)}</div>
        </article>`).join('')}</div>`;
  }
  const replay=m=>`<a href="https://www.youtube.com/watch?v=${m.video}" target="_blank" rel="noopener">Rivedi la partita ↗</a>`;
  const matches={
    'mondiali-2024':{
      event:'Mondiali 2024 · Finale · Gara 5',teams:'T1 vs BLG',patch:'14.18',video:'iARmbtE5-Fw',sides:{BLG:'blue',T1:'red'},
      get summary(){return `Il combattimento in corsia centrale e i rinforzi per ${face('Gragas')}.`},
      result:'T1 vince la finale per 3–2.',
      sources:[
        ['ONE Esports · Analisi della finale','https://www.oneesports.gg/league-of-legends/t1-worlds-2024-champion/'],
        ['Millenium · Gli scontri decisivi','https://www.millenium.org/news/419018.html'],
        ['T1 · Comunicazioni di squadra (sottotitoli inglesi)','https://www.youtube.com/watch?v=0QIhFPFQ0Rc'],
        ['Games of Legends · Risultati e patch','https://gol.gg/tournament/tournament-matchlist/Worlds%20Main%20Event%202024/']
      ],
      questions:[
        {team:'BLG',role:'Giungla',phase:'Ingresso nel fiume',start:2638,stop:2655,end:2668,
          review:{
            title:'La distanza di Rell decide quanto può avanzare Jarvan IV',
            read:'Jarvan IV entra nel fiume dal centro. Rell è alle sue spalle, Kai’Sa è ancora verso la corsia e Xin Zhao si avvicina all’ingresso. Fermatevi sul primo contatto e controllate chi può già colpire e chi deve ancora camminare.',
            trade:'Xin Zhao è il primo bersaglio raggiungibile. Fermarlo dà a Rell il tempo di entrare e gli impedisce di scegliere liberamente da dove attaccare. Il rischio per Jarvan IV è avanzare oltre la portata di Kai’Sa e ricevere da solo i danni dei T1.',
            alternative:'Se Rell fosse rimasta indietro, Jarvan IV avrebbe potuto tenere l’ingresso e aspettare che Kai’Sa finisse l’ondata. I BLG avrebbero avuto più danni vicini, concedendo però ai T1 il tempo di uscire dal passaggio stretto.',
            check:'Chi dà il via nella vostra versione? Indicate il compagno che può seguire subito e il punto oltre il quale Jarvan IV si ferma.'
          },
          perspective:'Sei Jarvan IV, il jungler dei BLG.',
          prompt:'Xin Zhao si avvicina al fiume e i tuoi compagni arrivano da direzioni diverse. Su chi vuoi iniziare lo scontro? Chi può seguirti subito?',
          why:'Jarvan IV va su Xin Zhao nel fiume. Rell è vicina e partecipa all’azione, mentre gli altri giocatori convergono verso lo scontro.'},
        {team:'T1',role:'Squadra',phase:'Il secondo ingaggio',start:2655,stop:2669,end:2744,
          review:{
            title:'Jax arriva di lato mentre i T1 guardano il fiume',
            read:'Alla pausa, segui Jax dal bordo inferiore dello schermo. Xin Zhao è già impegnato verso il centro del fiume. Per Xayah e Poppy, muoversi verso il proprio jungler significa avvicinarsi anche alla traiettoria di Jax.',
            trade:'La prima fase costa ai T1 entrambi i giocatori della bot lane. Quando lo scontro si sposta in mid, cambia anche la decisione. Xin Zhao è ancora vivo, Galio lo può raggiungere e più avversari sono vicini fra loro. Quella seconda occasione permette ai tre rimasti di ribaltare il combattimento.',
            alternative:'Una ritirata anticipata verso la propria giungla può salvare i carry se la via è ancora libera. Dopo le due perdite, invece, il criterio cambia. Se Xin Zhao si sgancia, viene meno anche il punto di ingresso di Galio e diventa più difficile contestare il Barone.',
            check:'Separate le due chiamate. Chi avvisa dell’arrivo di Jax? Dopo la perdita della bot lane, quale informazione vi fa decidere di rientrare?'
          },
          perspective:'Ora siete i T1.',
          prompt:'Guardate dove si trovano i vostri carry e da dove arriva Jax. Come vi muovete nei prossimi secondi? Chi deve rimanere in zona e per quale obiettivo?',
          why:'Dopo aver perso la bot lane, Galio, Gragas e Xin Zhao continuano a combattere. Ribaltano lo scontro in tre contro quattro e i T1 conquistano il Barone Nashor.'},
        {video:'snhbNVsWjoc',vodOffset:2682,team:'T1',role:'Squadra',phase:'Tre contro quattro',start:0,stop:3,end:24,
          review:{
            title:'Quanti possono colpire Jarvan IV nello stesso istante?',
            read:'Alla pausa, guarda la distanza tra Xin Zhao e Jarvan IV. Poi cerca Kai’Sa sul lato del fiume. I BLG hanno un giocatore in più, ma per aiutare Jarvan IV devono entrare nella stessa zona in cui sta arrivando Galio.',
            trade:'Xin Zhao offre a Galio un punto di arrivo in mezzo allo scontro. Se Xin Zhao resiste fino all’atterraggio, i T1 possono concentrare i danni nella stessa zona. Quando cade Jarvan IV, i BLG perdono anche il giocatore che potrebbe contestare il Barone con Punizione.',
            alternative:'Se Xin Zhao avesse già troppo poca salute per reggere fino all’arrivo di Galio, arretrare insieme sarebbe una scelta difendibile. Inseguire Kai’Sa da subito, invece, dividerebbe i danni e lascerebbe Jarvan IV libero di agire.',
            check:'Nella vostra chiamata, chi decide se Xin Zhao ha ancora tempo? Quale bersaglio indicate prima che Galio arrivi?'
          },
          perspective:'Decidete per Gragas, Xin Zhao e Galio dei T1.',
          prompt:'Xayah e Poppy sono fuori. Guardate la posizione di Xin Zhao e di Galio. Preferite ritirarvi o continuare a combattere? Se restate, su chi concentrate i danni?',
          why:'Gragas resta nello scontro e Galio raggiunge Xin Zhao in mezzo ai BLG. Il jungler dei T1 elimina Jarvan IV e la squadra prosegue verso il fiume.'},
        {video:'0QIhFPFQ0Rc',vodOffset:2806,team:'T1',role:'Support',phase:'Gragas sotto pressione',start:0,stop:3,end:23,
          review:{
            title:'Poppy può cambiare lo scontro senza arrivare in top',
            read:'Quando la regia allarga la minimappa, segui Ahri e Poppy. Gragas è già circondato. Galio può raggiungerlo rapidamente, mentre Poppy, partendo a piedi, arriverebbe dopo i primi scambi.',
            trade:'Poppy resta vicina ad Ahri e usa la sua suprema per interrompere il Teletrasporto. Il vantaggio dura pochi secondi, ma proprio in quei secondi Galio e Gragas combattono senza i danni del mid avversario. Gragas cade comunque e i T1 riescono a raggiungere Galio.',
            alternative:'Se Ahri fosse già fuori portata o avesse il Teletrasporto indisponibile, aspettarla costerebbe tempo senza togliere un rinforzo ai BLG. Poppy potrebbe allora seguire i compagni e coprire la via di uscita di Galio.',
            check:'Se avete chiesto a Poppy di correre in top, per quale azione sarebbe arrivata in tempo? Chi avrebbe controllato Ahri?'
          },
          perspective:'Sei Poppy, il support dei T1.',
          prompt:'I BLG stanno chiudendo su Gragas in corsia superiore. Hai Ahri accanto. Come puoi aiutare Gragas anche restando lontano dallo scontro?',
          why:'Poppy interrompe il Teletrasporto di Ahri. Galio raggiunge Gragas e i compagni hanno tempo di arrivare.'}
      ]
    },
    'mondiali-2022':{
      event:'Mondiali 2022 · Finale · Gara 5',teams:'DRX vs T1',patch:'12.18',video:'TzsCRtzIhDE',sides:{T1:'blue',DRX:'red'},
      summary:'La contesa del Drago maggiore e la pressione in base.',
      result:'DRX vince la finale per 3–2.',
      sources:[

        ['ONE Esports · Cronaca e intervista al support dei T1','https://www.oneesports.gg/league-of-legends/t1-keria-doubt-worlds-2022/'],
        ['Games of Legends · Risultati e patch','https://gol.gg/tournament/tournament-matchlist/World%20Championship%202022/']
      ],
      questions:[
        {team:'T1',role:'ADC',phase:'Il rientro di Varus',start:3366,stop:3385,end:3408,
          review:{
            title:'Il costo di tornare subito nel fiume',
            read:'Durante il richiamo di Varus, guarda quanti T1 sono già in posizione e dove si trova l’ondata inferiore. Valuta il tempo che servirebbe a Varus per tornare a piedi rispetto a quello che manca al Drago maggiore.',
            trade:'Il Teletrasporto rimette subito l’ADC con i compagni. I T1 possono difendere gli ingressi con una fonte di danno a distanza in più. La stessa risorsa, però, sarebbe utile per raggiungere i minion in base se i DRX si impegnassero tutti sul drago.',
            alternative:'Rientrare a piedi conserva entrambe le opzioni soltanto se i quattro compagni riescono a tenere la zona abbastanza a lungo. Se devono arretrare, Varus rischia di dover attraversare un ingresso già controllato dai DRX.',
            check:'Quale compagno può confermare che il percorso a piedi è sicuro? Fino a quale punto può arretrare la squadra aspettando Varus?'
          },
          perspective:'Sei Varus, l’ADC dei T1.',
          prompt:'Il Drago maggiore sta per apparire. Hai il Teletrasporto e la corsia inferiore avanza verso la base dei DRX. Come rientri dopo il richiamo? Per quale giocata terresti il Teletrasporto?',
          why:'Varus usa il Teletrasporto per tornare subito nel fiume. Si ricongiunge ai compagni prima del drago, ma ora non può usare lo stesso incantesimo per raggiungere i minion in base avversaria.'},
        {team:'T1',role:'Squadra',phase:'Drago maggiore o Nexus?',start:3411,stop:3430,end:3502,
          followUp:{
            stop:3458,previousKey:'5v1f8MdC4wg.4',
            prompt:'I DRX arrivano da destra. Guardate la salute del drago e i minion in corsia inferiore. Confermate la prima chiamata o la cambiate? Chi resta al drago e chi può attaccare la base?'
          },
          review:{
            title:'Quanto tempo vi danno i minion mentre i DRX prendono il drago?',
            read:'Alla prima pausa i T1 hanno spazio nel fiume e possono ancora decidere come dividersi. Alla seconda il drago ha già perso salute, Hecarim si avvicina e i minion avanzano in corsia inferiore. Quando i T1 si allargano, il drago recupera salute e i DRX entrano nella fossa.',
            trade:'Uscendo dalla fossa, i T1 evitano di restare stretti tra il muro e il drago. Ora però è Viego a dover trovare un ingresso. I minion offrono a Gwen e Viktor un bersaglio per il Teletrasporto. Se partono entrambi, Viego ha meno copertura e i due devono finire la partita prima che i DRX rientrino.',
            alternative:'Per finire subito il drago, chi tiene lontano Hecarim mentre Viego prepara Punizione? Se uscite, controllate quanti minion arriveranno in base. Se i DRX possono ripulire l’ondata prima che si completi il Teletrasporto, restare nel fiume permette di coprire Viego.',
            check:'Confrontate le due chiamate. Quale informazione vi ha fatto confermare o cambiare il piano? Chi aggiorna la squadra sui minion e quale segnale vi farebbe rinunciare al Teletrasporto?'
          },
          perspective:'Decidete per i T1.',
          prompt:'Guardate la corsia inferiore sulla minimappa e la posizione dei DRX. Chi rimane al drago? Dove mandate gli altri e quale segnale vi farebbe cambiare piano?',
          why:'I T1 iniziano il Drago maggiore, poi si allargano a sinistra. Viego resta a contestare il drago mentre Gwen e Viktor si teletrasportano sui minion in base. I DRX conquistano il drago, rientrano e fermano entrambi prima che distruggano il Nexus.'}
      ]
    }
  };
  let apiReady;
  function youtube(){
    if(window.YT?.Player)return Promise.resolve(window.YT);
    if(!apiReady)apiReady=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const previous=window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady=()=>{resolve(window.YT);previous?.()};
      script.onerror=()=>{apiReady=null;reject(new Error('YouTube'))};
      script.src='https://www.youtube.com/iframe_api';
      document.head.append(script);
    });
    return apiReady;
  }
  const audioKey='cataclysm.clip.audio';
  let volume=35,muted=false;
  try{
    const saved=JSON.parse(localStorage.getItem(audioKey));
    if(Number.isInteger(saved?.volume)&&saved.volume>0&&saved.volume<=100){
      volume=saved.volume;
      muted=saved.muted===true;
    }
  }catch{}
  function setupMatch(root,m){
    let index=0,dispose=()=>{};
    const questions=m.questions;
    const completed=new Set();
    const time=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    const link=([label,url])=>`<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`;
    const heading=()=>back+`<div class="label">${m.event} · Patch ${m.patch}</div><h1>${m.teams}</h1>`;
    const notes=new Map();
    function teamLabel(q){
      const side=m.sides[q.team];
      const label=side==='blue'?'Squadra blu':'Squadra rossa';
      const role=q.role==='Squadra'?'':' &middot; '+q.role;
      return `<span class="clip-team" data-side="${side}">${q.team} &middot; ${label}${role}</span>`;
    }
    function choose(){
      dispose();
      dispose=()=>{};
      root.innerHTML=heading()+`<section class="pro-list situations">
        <div class="situation-head"><h2>Scegli la situazione</h2>${replay(m)}</div>
        ${questions.map((q,i)=>`<button class="situation" data-index="${i}">
          <span class="situation-number">0${i+1}</span>
          <strong>${q.phase}${q.followUp?' <small>· 2 pause</small>':''}</strong>
          ${teamLabel(q)}
          <span class="situation-action">${completed.has(q)?'Rivedi':'Inizia'} &rarr;</span>
        </button>`).join('')}
        ${completed.size===questions.length?'<button class="btn summary-link">Riepilogo</button>':''}
      </section>`;
      root.querySelectorAll('.situation').forEach(button=>button.onclick=()=>{
        index=Number(button.dataset.index);
        ask();
      });
      const summary=root.querySelector('.summary-link');
      if(summary)summary.onclick=finish;
      focusTitle(root);
    }
    function analysis(q){
      const r=q.review;
      const answers=[q,q.followUp].filter(Boolean).map((item,i)=>{
        const note=notes.get(item)?.trim()||'';
        return `<div class="review-note" ${note?'':'hidden'}>
          <strong>${q.followUp?'Chiamata '+(i+1)+' · '+time(item.stop):'La vostra chiamata'}</strong>
          <p class="team-call">${esc(note)}</p></div>`;
      }).join('');
      const steps=[
        ['La scelta dei pro',q.why],
        ['Cosa osservare',r.read],
        ['Vantaggi e rischi',r.trade],
        ['Quando cambiare piano',r.alternative]
      ];
      return `<article class="play-analysis">
        <div class="review-context">
          <span>Analisi tattica</span>
          ${teamLabel(q)}
          <span>${m.event} · ${m.teams} · Patch ${m.patch}</span>
          <span>${q.followUp?'Pause a '+time(q.stop)+' e '+time(q.followUp.stop):'Pausa a '+time(q.stop+(q.vodOffset||0))} nella partita integrale</span>
        </div>
        <h3>${r.title}</h3>
        <ol class="play-reading">
          ${steps.map(([title,text],i)=>`<li>
            <h4><span aria-hidden="true">0${i+1}</span>${title}</h4>
            <div><p>${text}</p>
              ${i===0?answers:''}
            </div>
          </li>`).join('')}
        </ol>
        <div class="team-question"><h4>Da discutere insieme</h4><p><strong class="clip-perspective">${q.perspective}</strong> ${r.check}</p></div>
      </article>`;
    }
    function finish(){
      root.innerHTML=heading()+`<div class="pro-round match-summary">
        <div class="meta">Riepilogo delle decisioni</div><h2>${m.result}</h2>
        ${questions.map((q,i)=>`<details ${i===0?'open':''}><summary>${i+1}. ${q.phase} · ${teamLabel(q)}</summary>${analysis(q)}</details>`).join('')}
        <div class="match-sources"><b>Fonti · Patch ${m.patch}</b>${m.sources.map(([name])=>`<span>${name}</span>`).join('')}</div>
        <div class="pro-links"><button class="btn">Scegli la situazione</button>${replay(m)}</div></div>`;
      root.querySelector('.match-summary .btn').onclick=choose;
      focusTitle(root);
    }
    function ask(short=false){
      const original=questions[index];
      const next=questions.findIndex(q=>q!==original&&!completed.has(q));
      const video=short?original.video:m.video;
      const offset=short?0:original.vodOffset||0;
      const stop=original.stop+offset;
      const start=Math.max(0,Math.min(original.start+offset,stop-15));
      const q={...original,start,stop,end:original.end+offset};
      const follow=q.followUp;
      let current=original;
      const decisionTime=()=>current===original?q.stop:follow.stop;
      const nextTime=()=>follow&&current===original?follow.stop:q.end;
      const url=t=>'https://www.youtube.com/watch?v='+video+'&t='+t+'s';
      const before=Math.max(0,q.start-60);
      root.innerHTML=heading()+`<button class="clip-switch">&larr; Tutte le situazioni</button><div class="pro-round decision"><div>
        <div class="clip-screen"></div>
        <div class="clip-controls">
        <div class="clip-jumps">
          <button class="clip-before" ${short?"hidden":"disabled"} title="Partita integrale da ${time(before)}">← 1 min prima</button>
          <button class="clip-replay">↺ Inizio clip</button>
          <button class="clip-question" hidden>Domanda${follow?' 1':''} · ${time(q.stop)}</button>
          ${follow?`<button class="clip-second" hidden>Domanda 2 · ${time(follow.stop)}</button>`:''}
          <button class="clip-after" ${short?"hidden":"disabled"} title="Continua dalla fine della giocata a ${time(q.end)}">Dopo la giocata →</button>
        </div>
        <span role="status">Pausa automatica a ${time(q.stop)}</span></div>
        <details class="clip-help"><summary>Problemi con il video?</summary>
          <p>${link(['Apri la clip su YouTube',url(q.start)])} e fermala a ${time(q.stop)}.</p>
          <button>Ho fermato il video</button>
          ${original.video?`<button class="clip-alternative">${short?'Torna alla partita integrale':'Usa la clip breve senza il minuto prima e dopo'}</button>`:''}</details>
        </div><aside>
        <div class="meta">Situazione ${index+1} / ${questions.length}</div>
        ${teamLabel(q)}
        <h2>${q.phase}</h2>
        <strong class="clip-perspective">${q.perspective}</strong>
        <p class="clip-intro">${follow?'Due pause, una sola analisi finale. Alla seconda pausa potrete rivedere la prima chiamata.':'Avvia la clip. Alla pausa, confrontatevi sulla prossima mossa.'}</p>
        <div class="clip-call" hidden>
          <div class="meta pause-count" hidden></div>
          <div class="previous-call" hidden><strong>Prima chiamata</strong><p></p></div>
          <p class="clip-prompt"></p>
          <label>La vostra chiamata <span>· facoltativa</span>
          <textarea rows="3" placeholder="Cosa fate e perché?"></textarea></label>
          <button class="btn show-play">Guarda i pro →</button>
        </div></aside>
        <div class="clip-outcome" hidden tabindex="-1" aria-label="Analisi della giocata">
          <div class="analysis-body"></div>
          <div class="analysis-actions"><button class="review-back">↑ Torna alla clip</button>
          <button class="btn continue">${next===-1?'Riepilogo':'Prossima situazione'} →</button></div>
        </div></div>`;
      focusTitle(root);
      const get=s=>root.querySelector(s);
      const screen=get('.clip-screen'),status=get('[role=status]'),help=get('.clip-help');
      const call=get('.clip-call'),show=get('.show-play'),outcome=get('.clip-outcome');
      const field=get('textarea'),second=get('.clip-second');
      const noteKey=item=>'cataclysm.clip.'+(original.video||m.video)+'.'+item.stop;
      for(const item of [original,follow].filter(Boolean)){
        if(notes.has(item))continue;
        try{
          notes.set(item,sessionStorage.getItem(noteKey(item))??
            (item.previousKey?sessionStorage.getItem('cataclysm.clip.'+item.previousKey):'')??'');
        }catch{notes.set(item,'')}
      }
      field.value=notes.get(original);
      field.oninput=()=>{
        notes.set(current,field.value);
        try{sessionStorage.setItem(noteKey(current),field.value)}catch{}
        const copy=outcome.querySelectorAll('.team-call')[current===original?0:1];
        if(copy){
          copy.textContent=field.value.trim();
          copy.parentElement.hidden=!copy.textContent;
          decorateGameMentions(copy);
        }
      };
      get('.analysis-actions .review-back').onclick=()=>{
        show.focus({preventScroll:true});
        screen.scrollIntoView({block:'start'});
      };
      let player,ready=false,manual=false,phase='watch',timer,disposed=false;
      function rememberVolume(){
        const level=player.getVolume?.(),silent=player.isMuted?.();
        if(!Number.isFinite(level)||typeof silent!=='boolean')return;
        const next=level>0?level:volume;
        if(volume===next&&muted===(silent||level===0))return;
        volume=next;muted=silent||level===0;
        try{localStorage.setItem(audioKey,JSON.stringify({volume,muted}))}catch{}
      }
      function fallback(){
        if(disposed)return;
        help.open=true;
        status.textContent='Pausa manuale a '+time(cue??decisionTime());
      }
      let timeout=setTimeout(fallback,12000);
      function externalOnly(message){
        if(disposed)return;
        clearTimeout(timeout);
        clearInterval(timer);
        ready=false;
        manual=true;
        player?.destroy?.();
        player=null;
        screen.classList.add('clip-unavailable');
        jump.hidden=true;
        if(second)second.hidden=true;
        earlier.disabled=later.disabled=true;
        screen.textContent=message;
        if(location.protocol==='http:'||location.protocol==='https:'){
          const retry=document.createElement('button');
          retry.textContent='Riprova qui';
          retry.onclick=()=>{dispose();ask(short)};
          screen.append(retry);
        }
        fallback();
      }
      const jump=get('.clip-question');
      let seeking=null,cue=q.stop;
      const earlier=get('.clip-before'),later=get('.clip-after');
      const alternative=get('.clip-alternative');
      if(alternative)alternative.onclick=()=>{dispose();ask(!short)};
      function frameFor(id,start){
        const frame=document.createElement('iframe');
        frame.title=m.teams+' · '+q.phase;
        frame.referrerPolicy='strict-origin-when-cross-origin';
        frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen=true;
        const params=new URLSearchParams({enablejsapi:1,origin:location.origin,start,
          playsinline:1,rel:0,fs:1,controls:1});
        frame.src='https://www.youtube.com/embed/'+id+'?'+params;
        return frame;
      }
      earlier.onclick=()=>replayFrom(before);
      later.onclick=()=>{
        if(phase==='pros'&&nextTime()===q.end)compare(false);
        else if(phase==='pros')pause(false,follow);
        else if(phase==='watch')pause(false);
        cue=null;
        status.textContent='Navigazione libera';
        seek(q.end,true);
      };
      function seek(target,resume){
        seeking={target,until:performance.now()+3000};
        player.seekTo(target,true);
        if(resume)player.playVideo();
        else player.pauseVideo();
      }
      jump.onclick=()=>{
        seek(q.stop,false);
        pause();
      };
      if(second)second.onclick=()=>{
        seek(follow.stop,false);
        pause(true,follow);
      };
      dispose=()=>{
        disposed=true;
        clearInterval(timer);clearTimeout(timeout);
        player?.destroy?.();
      };
      function pause(stopPlayback=true,item=original){
        clearTimeout(timeout);
        cue=null;
        phase='call';
        current=item;
        field.value=notes.get(item);
        const first=follow&&item===original;
        const prompt=get('.clip-prompt');
        prompt.textContent=item.prompt;
        decorateGameMentions(prompt);
        if(follow){
          const count=get('.pause-count'),previous=get('.previous-call');
          count.hidden=false;
          count.textContent=first?'Pausa 1 di 2':'Pausa 2 di 2';
          previous.hidden=first||!notes.get(original).trim();
          previous.querySelector('p').textContent=notes.get(original);
          decorateGameMentions(previous);
          second.hidden=manual||!ready;
          outcome.hidden=true;
        }
        if(ready&&stopPlayback)player.pauseVideo();
        status.textContent='In pausa · '+time(decisionTime());
        get('.clip-intro').hidden=true;
        call.hidden=false;
        show.textContent=first?'Vai alla seconda pausa →':'Guarda i pro →';show.hidden=false;
        help.open=false;
        help.querySelector('p').textContent='Riprendi da '+time(decisionTime())+' e fermati a '+time(nextTime())+'.';
        help.querySelector('button').textContent='Guarda la giocata su YouTube ↗';
      }
      function compare(stopPlayback=true){
        clearTimeout(timeout);
        cue=null;
        phase='done';
        completed.add(original);
        if(ready&&stopPlayback)player.pauseVideo();
        status.textContent='Azione conclusa';
        show.textContent='↺ Rivedi la giocata';
        show.hidden=false;
        if(!outcome.hidden)return;
        const body=get('.analysis-body');
        body.innerHTML=analysis(original);
        decorateGameMentions(body);
        outcome.hidden=false;
        if(stopPlayback&&document.activeElement!==field&&!document.fullscreenElement){
          outcome.focus({preventScroll:true});
          outcome.scrollIntoView({block:'start'});
        }
      }
      function play(from,next){
        phase=next;
        cue=next==='pros'?nextTime():q.stop;
        if(ready&&!manual){
          const resume=next==='pros'&&Math.abs(player.getCurrentTime()-from)<0.5;
          if(resume)player.playVideo();
          else seek(from,true);
          screen.scrollIntoView({block:'nearest'});
        }else window.open(url(from),'_blank','noopener');
      }
      function resumeDecision(){
        phase='pros';
        cue=nextTime();
        show.hidden=outcome.hidden;
        status.textContent=cue===q.end?'La giocata dei pro':'Pausa automatica a '+time(cue);
      }
      get('.clip-replay').onclick=()=>replayFrom(q.start);
      function replayFrom(start){
        current=original;
        if(follow){
          outcome.hidden=call.hidden=true;
          get('.clip-intro').hidden=false;
          field.value=notes.get(original);
        }
        help.querySelector('p').innerHTML=link(['Apri la clip su YouTube',url(start)])+' e fermala a '+time(q.stop)+'.';
        help.querySelector('button').textContent='Ho fermato il video';
        if(ready&&!manual){
          status.textContent='Pausa automatica a '+time(q.stop);
          play(start,'watch');
          return;
        }
        outcome.hidden=call.hidden=true;
        get('.clip-intro').hidden=false;
        status.textContent='Pausa a '+time(q.stop);
        play(start,'watch');
      }
      help.querySelector('button').onclick=()=>{
        manual=true;
        jump.hidden=true;
        if(second)second.hidden=true;
        earlier.disabled=later.disabled=true;
        clearTimeout(timeout);
        if(phase==='watch')pause();
        else if(phase==='pros'){
          if(cue===follow?.stop)pause(true,follow);
          else compare();
        }else show.onclick();
      };
      show.onclick=()=>{
        resumeDecision();
        play(decisionTime(),'pros');
        if(!ready||manual){
          help.open=true;
          help.querySelector('button').textContent=cue===q.end?'Mostra l’analisi':'Ho fermato il video';
          status.textContent='Pausa manuale a '+time(cue);
        }
      };
      get('.continue').onclick=()=>{
        dispose();
        if(next===-1)finish();
        else{index=next;ask()}
      };
      get('.clip-switch').onclick=choose;
      if(!['https:','http:'].includes(location.protocol)){
        externalOnly('Per la pausa automatica, apri il sito con “Avvia Cataclysm.cmd”. Da un file locale puoi seguire la clip su YouTube.');
        return;
      }
      youtube().then(YT=>{
        if(disposed||!screen.isConnected)return;
        const frame=frameFor(video,q.start);
        screen.replaceChildren(frame);
        player=new YT.Player(frame,{
          events:{
            onReady:()=>{
              if(disposed)return;
              ready=true;clearTimeout(timeout);
              player.setVolume(volume);
              if(muted)player.mute();
              jump.hidden=manual;
              earlier.disabled=later.disabled=manual;
              let lastVolumeCheck=performance.now();
              timer=setInterval(()=>{
                if(disposed||!screen.isConnected||!ready||manual||screen.hidden)return;
                if(performance.now()-lastVolumeCheck>500){
                  rememberVolume();
                  lastVolumeCheck=performance.now();
                }
                const t=player.getCurrentTime();
                if(seeking){
                  if(Math.abs(t-seeking.target)>0.6&&performance.now()<seeking.until)return;
                  seeking=null;
                }
                if(cue===null||t<cue)return;
                // A manual jump beyond a cue reveals the step without interrupting playback.
                const atCue=t-cue<0.75;
                if(cue===q.stop)pause(atCue);
                else if(cue===follow?.stop)pause(atCue,follow);
                else compare(atCue);
                if(!atCue)status.textContent='Navigazione libera';
              },80);
            },
            onStateChange:e=>{
              if(disposed)return;
              clearTimeout(timeout);
              if(e.data===3&&!manual)timeout=setTimeout(fallback,10000);
              if(e.data!==1)return;
              if(manual)e.target.pauseVideo();
              else if(follow&&phase==='call'&&Math.abs(e.target.getCurrentTime()-decisionTime())<1){
                resumeDecision();
              }
            },
            onError:e=>externalOnly(e.data===153
              ?'YouTube non ha ricevuto l’indirizzo del sito (errore 153). Prova ad aprire questa pagina nel browser esterno oppure usa la clip qui sotto.'
              :'YouTube non riesce a riprodurre la clip in questa pagina (errore '+e.data+').')
          }
        });
      }).catch(()=>externalOnly('Player non disponibile. Puoi continuare su YouTube.'));
    }
    window.addEventListener('hashchange',()=>dispose(),{once:true});
    choose();
  }
  function teams(picks){
    return '<div class="sim-pair">'+sides.map((side,n)=>`
      <section class="sim-team"><h3>Squadra ${side}</h3>
        ${lanes.map((lane,i)=>`<div><small>${lane}</small>${face(picks[n*5+i])}</div>`).join('')}
      </section>`).join('')+'</div>';
  }
  function editor(){
    const bans=n=>`<div class="draft-bans"><h3>Squadra ${sides[n]} · Ban</h3>
        ${Array.from({length:5},(_,i)=>`<div class="draft-place">
          <button data-slot="${10+n*5+i}"><span class="slot-face"></span></button>
          <button class="unset" hidden aria-label="Rimuovi ban ${i+1} squadra ${sides[n]}">×</button>
        </div>`).join('')}
      </div>`;
    const team=n=>`<section class="draft-side" aria-label="Squadra ${sides[n]}">
      ${lanes.map((lane,i)=>`<div class="draft-place">
        <button data-slot="${n*5+i}"><img class="draft-role-icon" src="positions/icon-position-${positionIds[lane]}-${n===0?'blue':'red'}.png" alt="" draggable="false"><small>${lane}</small><span class="slot-face"></span></button>
        <button class="unset" hidden aria-label="Libera ${lane} squadra ${sides[n]}">×</button>
      </div>`).join('')}</section>`;
    return `<aside class="draft-tools" aria-labelledby="tools-title">
      <h2 id="tools-title">Strumenti</h2>
      <button type="button" class="draft-reset">Reset draft</button>
      <button type="button" class="map-open" aria-haspopup="dialog">Mappa</button>
      <button type="button" class="notes-toggle" aria-expanded="false" aria-controls="draft-notes">Appunti</button>
      <div id="draft-notes" hidden>
        <textarea aria-label="Appunti" placeholder="Annota le risposte dei giocatori…" rows="12"></textarea>
        <small aria-live="polite"></small>
        <button type="button" class="notes-download">Scarica appunti (.txt)</button>
        <button type="button" class="notes-restore" hidden>Ripristina appunti</button>
        <button type="button" class="notes-clear">Cancella appunti</button>
      </div>
    </aside>
      <div class="draft-board">${team(0)}${team(1)}
        <section class="draft-pool" aria-label="Campioni">
          <div class="pool-tools"><input type="search" placeholder="Cerca un campione" aria-label="Cerca un campione">
          <span role="status"></span></div>
          <div class="pool-filters" role="group" aria-label="Filtra per ruolo">
            ${['All',...lanes].map(lane=>`<button data-lane="${lane}" aria-pressed="${lane==='All'}">${lane}</button>`).join('')}
          </div>
          <div class="sim-results">${ids.map(id=>`<button data-pick="${id}" draggable="true">${face(id)}</button>`).join('')}
          <p hidden>Nessun campione trovato.</p></div>
        </section>
        <div class="ban-row">${bans(0)}${bans(1)}</div>
      </div>`;
  }
  let notesText='', backup='', unsaved=false;
  window.addEventListener('beforeunload',event=>{
    if(unsaved){event.preventDefault();event.returnValue=true}
  });
  function setupNotes(root){
    const storageKey='cataclysm.draft.notes';
    const backupKey=storageKey+'.backup';
    const toggle=root.querySelector('.notes-toggle');
    const panel=root.querySelector('#draft-notes');
    const field=panel.querySelector('textarea');
    const hint=panel.querySelector('small');
    const clear=panel.querySelector('.notes-clear');
    const download=panel.querySelector('.notes-download');
    const restore=panel.querySelector('.notes-restore');
    const fallback='Salvataggio non riuscito. Scarica una copia prima di uscire.';
    let storageUnavailable=false;
    function refreshNotes(){
      clear.disabled=download.disabled=!notesText;
      restore.hidden=!backup || backup===notesText;
      hint.textContent=unsaved||storageUnavailable?fallback:notesText?'Appunti salvati in questo browser.':
        backup?'Puoi ripristinare gli ultimi appunti cancellati.':'Salvataggio automatico in questo browser.';
    }
    function persist(previous){
      if(previous)backup=previous;
      try {
        const current=localStorage.getItem(storageKey);
        if(current && current!==previous && current!==lastSaved && current!==notesText)backup=current;
        if(backup)localStorage.setItem(backupKey,backup);
        localStorage.setItem(storageKey,notesText);
        lastSaved=notesText;
        unsaved=storageUnavailable=false;
      } catch {unsaved=true}
      refreshNotes();
    }
    let lastSaved='';
    if(!unsaved){
      try {
        lastSaved=localStorage.getItem(storageKey)??'';
        notesText=lastSaved;
        backup=localStorage.getItem(backupKey)??'';
        const legacy=sessionStorage.getItem(storageKey);
        if(legacy){
          notesText=legacy;
          persist(lastSaved && lastSaved!==legacy ? lastSaved : '');
          if(!unsaved)sessionStorage.removeItem(storageKey);
        }
      } catch {storageUnavailable=true}
    }
    field.value=notesText;
    refreshNotes();
    let replacing=false;
    field.onbeforeinput=()=>{replacing=field.selectionEnd-field.selectionStart>1};
    field.oninput=()=>{
      const old=notesText;
      notesText=field.value;
      persist(old.trim() && (replacing || !notesText.trim() || old.length-notesText.length>1) ? old : '');
      replacing=false;
    };
    download.onclick=()=>{
      const file=new Blob(['\uFEFF',field.value],{type:'text/plain;charset=utf-8'});
      const link=document.createElement('a');
      link.href=URL.createObjectURL(file);
      link.download='Cataclysm-appunti-'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    restore.onclick=()=>{
      if(notesText && !confirm('Ripristinare la copia precedente? Il testo attuale resterà recuperabile.'))return;
      const old=notesText;
      field.value=notesText=backup;
      persist(old);
      field.focus();
    };
    toggle.onclick=()=>{
      panel.hidden=!panel.hidden;
      toggle.setAttribute('aria-expanded',String(!panel.hidden));
      if(!panel.hidden)field.focus();
    };
    panel.onkeydown=e=>{
      if(e.key==='Escape'){toggle.click();toggle.focus()}
    };
    clear.onclick=()=>{
      if(!confirm('Cancellare gli appunti? Potrai recuperare questa copia con “Ripristina appunti”.'))return;
      field.value='';
      field.oninput();
      field.focus();
    };
  }
  function setupEditor(root){
    setupNotes(root);
    // 0–9 ruoli, 10–19 ban. In ogni gruppo prima Blu e poi Rossa.
    const slots=[...root.querySelectorAll('[data-slot]')].sort((a,b)=>a.dataset.slot-b.dataset.slot);
    setupDraftMap(root,slots.slice(0,10),lanes);
    const picks=Array(slots.length).fill(null);
    const isBan=i=>i>=10;
    const label=i=>sides[Math.floor((i%10)/5)]+' · '+(isBan(i)?'Ban '+(i%5+1):lanes[i%5]);
    const pool=[...root.querySelectorAll('[data-pick]')];
    const search=root.querySelector('input');
    const results=root.querySelector('.sim-results');
    const filters=root.querySelectorAll('[data-lane]');
    // Stesse liste delle statistiche di ruolo, con i due ADC assenti dal manuale.
    const byLane=new Map(lanes.map(lane=>{
      const rows=roleStats[lane.toLowerCase()] || rankedStats;
      const names=new Set(rows.map(([name])=>name==='Nunu & Willump'?draftNames.Nunu:name));
      return [lane,names];
    }));
    byLane.get('ADC').add('Nilah').add('Samira');
    let activeLane='All';
    let followSlot=false;
    const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
    let selected=0, dragging=null;
    function filter(){
      const query=clean(search.value);
      let count=0;
      for(const button of pool){
        const name=draftNames[button.dataset.pick];
        button.hidden=(activeLane!=='All' && !byLane.get(activeLane).has(name)) || !clean(name).includes(query);
        if(!button.hidden)count++;
      }
      results.querySelector('p').hidden=count!==0;
      results.scrollTop=0;
    }
    function setLane(lane){
      activeLane=lane;
      filters.forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.lane===lane)));
      filter();
    }
    function update(){
      if(followSlot)setLane(selected<0||isBan(selected)?'All':lanes[selected%lanes.length]);
      slots.forEach((button,i)=>{
        const id=picks[i];
        button.setAttribute('aria-pressed',String(i===selected));
        button.setAttribute('aria-label',label(i)+' · '+(draftNames[id]||'Vuoto'));
        button.draggable=!!id;
        button.nextElementSibling.hidden=!id;
        if(button.dataset.current!==(id||'')){
          button.dataset.current=id||'';
          button.title=id?draftNames[id]:label(i);
          if(isBan(i))button.dataset.number=String(i%5+1);
          button.querySelector('.slot-face').innerHTML=id?face(id):'';
        }
      });
      for(const button of pool){
        button.disabled=picks.includes(button.dataset.pick);
        button.classList.toggle('banned',isBan(picks.indexOf(button.dataset.pick)));
        button.draggable=!button.disabled;
      }
      root.querySelector('[role=status]').textContent=selected>=0?label(selected):
        picks.includes(null)?'Pick completi':'Draft completa';
    }
    function assign(id,index){
      if(index<0||!ids.includes(id))return;
      const previous=picks.indexOf(id);
      if(previous===index || (previous>=0 && isBan(previous)!==isBan(index)))return;
      if(previous>=0)picks[previous]=picks[index];
      picks[index]=id;
      const start=isBan(index)?10:0;
      selected=-1;
      for(let step=1;step<=10;step++){
        const next=start+(index+step)%10;
        if(!picks[next]){selected=next;break}
      }
      if(selected<0 && isBan(index))selected=picks.indexOf(null);
      if(search.value){search.value='';if(!followSlot)filter()}
      update();
    }
    search.oninput=filter;
    root.onclick=e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.matches('.draft-reset')){
        endDrag();
        picks.fill(null);
        selected=0;
        followSlot=false;
        search.value='';
        setLane('All');
        update();
      }else if(button.matches('[data-lane]')){
        followSlot=false;
        setLane(button.dataset.lane);
      }else if(button.matches('[data-pick]')){
        if(selected<0){root.querySelector('[role=status]').textContent='Seleziona un ruolo o un ban';return}
        assign(button.dataset.pick,selected);
        if(e.detail===0)search.focus();
      }else if(button.matches('[data-slot]')){
        selected=Number(button.dataset.slot);
        followSlot=true;
        search.value='';
        update();
      }else if(button.matches('.unset')){
        selected=Number(button.previousElementSibling.dataset.slot);
        picks[selected]=null;
        if(isBan(selected)){followSlot=true;search.value=''}
        update();
        slots[selected].focus({preventScroll:true});
      }
    };
    root.ondragstart=e=>{
      const button=e.target.closest('button[draggable=true]');
      if(!button){e.preventDefault();return}
      dragging=button.dataset.pick||picks[button.dataset.slot];
      e.dataTransfer.setData('text/plain',dragging);
      e.dataTransfer.effectAllowed='move';
    };
    root.ondragover=e=>{
      const slot=e.target.closest('[data-slot]');
      if(!dragging||!slot)return;
      const source=picks.indexOf(dragging);
      if(source>=0 && isBan(source)!==isBan(Number(slot.dataset.slot)))return;
      e.preventDefault();
      slot.classList.add('over');
    };
    root.ondragleave=e=>{
      const slot=e.target.closest('[data-slot]');
      if(slot&&!slot.contains(e.relatedTarget))slot.classList.remove('over');
    };
    function endDrag(){
      dragging=null;
      slots.forEach(slot=>slot.classList.remove('over'));
    }
    root.ondragend=endDrag;
    root.ondrop=e=>{
      const slot=e.target.closest('[data-slot]');
      if(!dragging||!slot)return;
      e.preventDefault();
      assign(dragging,Number(slot.dataset.slot));
      endDrag();
    };
    update();
  }
  function focusTitle(root){
    decorateGameMentions(root);
    root.querySelector('h1').tabIndex=-1;
    root.querySelector('h1').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function setupQuiz(root){
    let index=0;
    function question(){
      const draft=drafts[index];
      root.innerHTML=back+`<div class="label">Simulazione draft · Quiz ${index+1} / ${drafts.length}</div>
        <h1>Chi vince?</h1><p>Quale composizione è favorita in teoria, a parità di abilità dei giocatori?</p>
        ${teams(draft.picks)}
        <div class="sim-vote">${sides.map((side,i)=>`<button class="btn" data-vote="${i}">Squadra ${side}</button>`).join('')}</div>
        <div class="sim-feedback" role="status"></div>`;
      focusTitle(root);
      const vote=root.querySelector('.sim-vote');
      vote.onclick=event=>{
        const button=event.target.closest('[data-vote]');
        if(!button||button.disabled)return;
        const voteSide=Number(button.dataset.vote);
        vote.querySelectorAll('button').forEach(b=>{b.disabled=true});
        const feedback=root.querySelector('.sim-feedback');
        const last=index===drafts.length-1;
        feedback.innerHTML=`<h3>Confronto delle composizioni</h3>
          <div class="call-pair">
            <div><h4>La vostra scelta</h4>Squadra ${sides[voteSide]}</div>
            <div><h4>La favorita di chi ha creato la draft</h4>Squadra ${sides[draft.answer]}</div>
          </div>
          ${draft.note.trim()?'<h4>Analisi di chi ha creato la draft</h4><p class="sim-explanation"></p>':''}
          <div class="draft-reading"><h4>Confronto sul Drago maggiore</h4>
          <p>Immaginate la squadra ${sides[draft.answer]} dentro la fossa e la squadra ${sides[1-draft.answer]} in arrivo dal fiume, come nella finale dei Mondiali 2022.</p>
          <p>Il jungler della squadra ${sides[draft.answer]} gioca ${face(draft.picks[draft.answer*5+1])}. Chi può impedirgli di finire il drago? Chi tiene lontano ${face(draft.picks[(1-draft.answer)*5+1])}?</p>
          <p>Ora invertite le posizioni. Con gli stessi dieci campioni, quale squadra preferite se deve entrare al buio? Quale dettaglio vi fa cambiare idea?</p></div>
          <button class="btn">${last?'Riprova il quiz':'Prossima draft →'}</button>`;
        if(draft.note.trim())feedback.querySelector('.sim-explanation').textContent=draft.note;
        decorateGameMentions(feedback);
        const next=feedback.querySelector('button');
        next.onclick=()=>{index=last?0:index+1;question()};
        next.focus();
        feedback.scrollIntoView({block:'nearest'});
      };
    }
    question();
  }
  function render(topic){
    if(Object.hasOwn(matches,topic))return '';
    if(topic==='crea')return editor();
    if(topic!=='quiz')return menu();
    drafts=load();
    return drafts.length?'':back+`<div class="label">Simulazione draft</div><h1>Quiz</h1>
      <p>Nessun quiz disponibile al momento.</p>`;
  }
  function mount(topic){
    const root=document.querySelector('.simulation');
    if(Object.hasOwn(matches,topic))setupMatch(root,matches[topic]);
    if(topic==='crea')setupEditor(root);
    if(topic==='quiz'&&drafts.length)setupQuiz(root);
  }
  return {render,mount};
})();
