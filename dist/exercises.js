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
    'mondiali-2025-gara-4':{
      event:'Mondiali 2025 · Finale · Gara 4',teams:'T1 vs KT Rolster',patch:'15.20',video:'w12vkQRx-cc',sides:{T1:'blue',KT:'red'},
      summary:'Quiz di draft sugli ultimi due pick dei T1 e due clip sull’anima del drago e sull’assedio in mid.',
      result:'I T1 vincono gara 4 e pareggiano la serie sul 2–2.',
      sources:[
        ['Sheep Esports · Valutazioni della redazione','https://www.sheepesports.com/articles/lol-worlds-2025-kt-vs-t1-ratings/en'],
        ['Games of Legends · Gara 4','https://gol.gg/game/stats/72983/page-game/'],
        ['Lee Kyung-tak · ChosunBiz','https://biz.chosun.com/en/en-it/2025/11/09/DDSGZVZ37JCAPDNEH3M64F5K2I/'],
        ['LoL Ninja · Review di Faker, gara 4','https://lolninja.net/2025/11/23/48355/'],
        ['Faker · Diretta originale su SOOP','https://vod.sooplive.co.kr/player/177961927']
      ],
      questions:[
        {team:'T1',role:'Draft',phase:'Gli ultimi due pick',start:281,stop:300,end:356,
          draft:{T1:['Kalista','Nocturne','Renata'],KT:['Trundle','Caitlyn','Cassiopeia','TahmKench']},
          perspective:'Siete al tavolo della draft dei T1. I KT hanno l’ultima scelta.',
          prompt:'Vi mancano top e mid. Quale coppia scegliete tra i campioni ancora disponibili? Spiegate come giocate contro Cassiopeia e chi può tenere lontani gli avversari da Kalista.',
          why:'I T1 completano la composizione con Anivia in mid e Gragas in top. La redazione di Sheep Esports identifica Anivia come risposta a Cassiopeia e sottolinea il controllo dello spazio che ha dato ai T1 negli scontri.',
          review:{
            title:'Come si tiene Cassiopeia fuori dal combattimento?',sources:[0,1,2],
            read:'Guardate i due lati dello scontro. Nocturne può raggiungere Caitlyn, ma Kalista deve poter colpire chi le si avvicina. Per contribuire allo stesso ingaggio, Cassiopeia deve trovare un percorso che la porti a distanza utile.',
            trade:'Il muro di Anivia può separare chi è già entrato dai compagni che lo seguono. Gragas può respingere chi arriva su Kalista. La direzione conta per entrambi. Un avversario spinto oltre il muro può anche finire fuori dalla portata dei T1.',
            alternative:'I KT hanno ancora il quinto pick. Prima di confermare la coppia, provate a disegnare due ingressi diversi nel fiume. Un solo muro ne chiude uno. Alla vostra top resta il compito di gestire il secondo.',
            decisionTitle:'La prova per la vostra coppia',
            check:'Con i vostri due pick, chi limita Cassiopeia e chi resta a proteggere Kalista quando Nocturne parte? Indicate una posizione per ciascuno.'
          }},
        {team:'T1',role:'Squadra',phase:'La contesa per l’anima',start:1793,stop:1808,end:1844,
          perspective:'Decidete per i T1 blu. Vi manca un drago per l’anima.',
          prompt:'Nocturne è nella fossa, i KT arrivano dal fiume. Chi resta con lui sul drago e chi tiene il passaggio verso la mid? Dove volete che si trovi Kalista?',
          followUps:[{stop:1828,prompt:'Tahm Kench è fuori. Trundle è ancora vicino al drago e Cassiopeia arriva dall’alto. Continuate a colpire il drago o vi girate? Dividete i compiti fra Nocturne, Kalista e Anivia.'}],
          why:'I T1 dividono i compiti. Nocturne rimane in posizione per assicurarsi l’anima dell’Oceano. Anivia limita l’accesso dal fiume e Kalista continua a colpire durante lo scontro.',
          review:{
            title:'Chi può lasciare il drago per tenere il fiume?',sources:[4,3,2,1],
            read:'Alla prima pausa seguite la distanza fra Nocturne e Trundle. Alla seconda guardate la parete di ghiaccio. Anivia può rallentare l’arrivo dei rinforzi mentre i compagni nella fossa continuano a fare danno.',
            trade:'Mandare tutti su Trundle allontana Nocturne dal drago. Restare tutti nella fossa lascia invece a Cassiopeia un gruppo compatto da colpire. La separazione fra fossa e fiume permette ai T1 di minacciare entrambi gli obiettivi.',
            alternative:'Nella review Faker spiega che, con quelle composizioni, l’anima dell’Oceano e oltre 4.000 oro di vantaggio, considerava la partita già nelle mani dei T1. Quel margine arriva dopo lo scontro. Alla prima pausa il vantaggio è molto più piccolo.',
            decisionTitle:'Quanto vale l’anima',
            check:'Nelle vostre due chiamate chi tiene d’occhio Trundle? Quale segnale autorizza Kalista a cambiare bersaglio senza lasciare solo Nocturne?'
          }},
        {team:'T1',role:'Squadra',phase:'L’assedio in corsia centrale',start:2164,stop:2179,end:2221,
          perspective:'Decidete per i T1 blu, in attacco con il Barone.',
          prompt:'L’ondata avanza in mid e Gragas è sul fianco. Da dove volete entrare? Indicate il passaggio da chiudere e il compagno che deve restare a portata di Kalista.',
          followUps:[{stop:2189,prompt:'Cassiopeia ha appena colpito tre compagni con la suprema. Chiamate la ritirata o continuate? Chi può ancora intervenire e quali avversari possono raggiungervi subito?'}],
          why:'I T1 restano nello scontro. Nella review Faker racconta di aver rassicurato i compagni anche dopo la suprema di Cassiopeia su tre giocatori. Il vantaggio accumulato gli dava fiducia nella possibilità di reggere il primo impatto.',
          review:{
            title:'Tre giocatori bloccati, ma chi può raggiungerli?',sources:[4,3,2,1],
            read:'Alla prima pausa confrontate il percorso di Gragas con quello dell’ondata. Alla seconda cercate Caitlyn sul lato destro. Il controllo di Cassiopeia dura pochi istanti e i KT hanno bisogno di danni immediati per sfruttarlo.',
            trade:'Il muro di Anivia restringe la via di rientro dei KT verso la base, un dettaglio evidenziato da Lee Kyung-tak su ChosunBiz. Restare vicini espone i T1 alla suprema di Cassiopeia, ma permette anche a Renata Glasc di coprire più compagni nello stesso corridoio.',
            alternative:'Faker distingue questa posizione da una partita in parità. Al momento della seconda pausa i T1 hanno circa 12.000 oro di vantaggio. Per valutare la chiamata, confrontate la salute dei tre bersagli con la distanza che Caitlyn deve ancora percorrere per colpirli.',
            decisionTitle:'Il margine dei T1',
            check:'Quale informazione avete comunicato per prima dopo la suprema? Chi poteva vedere la posizione di Caitlyn mentre i compagni erano bloccati?'
          }}
      ]
    },
    'mondiali-2025':{
      event:'Mondiali 2025 · Finale · Gara 5',teams:'KT Rolster vs T1',patch:'15.20',video:'bRcCMofbczU',sides:{KT:'blue',T1:'red'},
      summary:'La torre in mid, lo scontro per Atakhan e la scelta di Galio al drago.',
      result:'T1 vince la finale per 3–2.',
      sources:[
        ['LoL Ninja · Review di Faker, gara 5','https://lolninja.net/2025/11/23/48355/'],
        ['Games of Legends · Cronologia di gara 5','https://gol.gg/game/stats/72984/page-timeline/'],
        ['esports.gg · Cronaca della finale','https://esports.gg/news/league-of-legends/kt-t1-worlds-2025-grand-final/'],
        ['Faker · Diretta originale su SOOP','https://vod.sooplive.co.kr/player/177961927']
      ],
      questions:[
        {team:'T1',role:'Top',phase:'Un altro colpo alla torre?',start:1639,stop:1655,end:1669,
          perspective:'Sei Camille, la top dei T1.',
          prompt:'Yorick difende la torre in mid. Guardati intorno prima di colpirla ancora. Resti per finirla o esci subito? Quale parete vuoi raggiungere e chi può chiuderti il passaggio?',
          why:'Camille resta per abbattere la torre. Nella review Faker spiega che voleva preparare la <span data-game-term="ability" title="Abilità di Camille">Q</span> mentre usava la <span data-game-term="ability" title="Abilità di Camille">E</span> per uscire. Il piano era già quello di allontanarsi durante l’ultimo colpo.',
          review:{
            title:'Il muro di Yorick cambia il costo dell’ultimo colpo',sources:[3,0,1],
            read:'A 27:35 guarda dove si trova Yorick rispetto a Camille e alla parete a sinistra della torre. A 27:40 il recinto è comparso e la torre è ancora in piedi. È qui che il muro di Yorick interrompe la fuga descritta da Faker.',
            trade:'I T1 ottengono la torre, ma la via d’uscita si chiude prima che cada. Camille rimane a portata di Smolder, che la elimina. Il tempo perso nel recinto pesa perché Smolder è già vicino.',
            decisionTitle:'Come valutare la chiamata',
            alternative:'Faker considera comprensibile il tentativo di Camille. Per valutare la vostra chiamata, tornate a 27:35. Dire «ho la <span data-game-term="ability" title="Abilità di Camille">E</span>» spiega come volete uscire. Indicare dove Yorick può bloccarvi chiarisce anche il rischio che state accettando per prendere la torre.',
            check:'Alla pausa avevate già individuato il punto in cui Yorick poteva chiudere il passaggio? Quale informazione vi ha fatto decidere di restare o di uscire?'
          }},
        {team:'T1',role:'Squadra',phase:'La contesa di Atakhan',start:1701,stop:1718,end:1751,
          perspective:'Decidete per i T1, sul lato della bot lane.',
          prompt:'Atakhan sta perdendo salute. Nautilus si avvicina dalla corsia e Camille è sul fianco. Chi continua a colpire l’obiettivo? A chi affidate l’ingresso dalla corsia?',
          followUps:[{stop:1727,prompt:'Avete preso Atakhan. Guardate Nautilus, poi cercate Sejuani nel fiume. Uscite verso la vostra torre o vi girate sui KT? Quale bersaglio possono raggiungere subito più compagni?'}],
          why:'I T1 lasciano Camille sul fianco e mantengono i danni di Miss Fortune su Atakhan. Appena Pantheon prende l’obiettivo, si girano su Nautilus, il bersaglio che più compagni possono colpire insieme.',
          review:{
            title:'Il bersaglio cambia appena cade Atakhan',sources:[3,0,1,2],
            read:'Alla prima pausa guarda chi può entrare dalla corsia e quanto dista Sejuani dalla fossa. Alla seconda riparti dalla posizione di Miss Fortune. Nautilus è già a contatto con i T1, mentre per arrivare a Sejuani bisogna avanzare nel fiume.',
            trade:'Staccare Miss Fortune da Atakhan per colpire Nautilus dà a Sejuani più tempo per arrivare a portata di Punizione. Preso l’obiettivo, quel rischio sparisce. I T1 possono concentrare i danni su Nautilus senza dividersi. Nella review Faker considera il vantaggio ottenuto con Atakhan e le cinque eliminazioni sufficiente per chiudere la partita.',
            alternative:'Se Nautilus può raggiungere Miss Fortune prima che Pantheon finisca Atakhan, serve qualcuno fra i due. Se alla seconda pausa Miss Fortune deve ancora arretrare, inseguire Sejuani allunga la distanza fra chi entra e chi può seguirlo con i danni.',
            check:'Se alla seconda pausa Miss Fortune fosse ancora dal lato della corsia, vi girereste comunque su Nautilus? Chi decide quando interrompere l’inseguimento?'
          }},
        {team:'T1',role:'Mid',phase:'Quando deve entrare Galio?',start:2076,stop:2093,end:2119,
          perspective:'Sei Galio, il mid dei T1.',
          prompt:'I KT sono raccolti davanti al drago. Camille è sotto la fossa e Miss Fortune arriva dal lato opposto. Dove ti posizioni per poter aiutare entrambe? Su chi pensi di usare la suprema?',
          followUps:[{stop:2102,prompt:'Camille è entrata fra i KT. Usi subito la suprema su di lei o aspetti? Guarda dove si trova Miss Fortune. Come si muoverebbero i KT vedendo la zona di atterraggio?'}],
          why:'Galio resta vicino a Miss Fortune e tiene la suprema. Faker spiega che si aspettava che Camille reggesse i primi colpi e che la zona di atterraggio avrebbe fatto arretrare i KT.',
          review:{
            title:'Aspettare con Galio lascia a Miss Fortune un angolo di tiro',sources:[3,0,1],
            read:'Alla prima pausa segui il passaggio tra la fossa e la corsia centrale. Alla seconda guarda la posizione di Ziggs e Nautilus rispetto a Camille. Entrambi sono nel cono che Miss Fortune può coprire con <span data-game-term="ability" title="Abilità di Miss Fortune">Tempesta di proiettili</span>.',
            trade:'Entrare subito offre protezione a Camille, ma avvisa i KT e dà loro il tempo di allargarsi. Aspettando, Galio lascia che gli avversari si stringano su Camille. Miss Fortune può colpirne diversi insieme, al prezzo di lasciare Camille esposta ai primi danni.',
            alternative:'Se Miss Fortune è ancora lontana o deve spostarsi per evitare un ingaggio, trattenere la suprema perde valore. In quel caso Galio può entrare prima per dare a Camille il tempo di uscire.',
            check:'Indicate sul fermo immagine due avversari che potrebbero uscire dal cono di tiro vedendo arrivare Galio. Quale segnale vi farebbe comunque usare subito la suprema?'
          }}
      ]
    },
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
        {team:'BLG',role:'Giungla',phase:'Dal fiume al Barone',start:2638,stop:2655,end:2744,
          label:'Ingresso nel fiume',
          perspective:'Sei Jarvan IV, il jungler dei BLG.',
          prompt:'Xin Zhao si avvicina al fiume e i tuoi compagni arrivano da direzioni diverse. Su chi vuoi iniziare lo scontro? Chi può seguirti subito?',
          followUps:[
            {stop:2669,team:'T1',role:'Squadra',label:'Il secondo ingaggio',
              perspective:'Ora siete i T1.',
              prompt:'Guardate dove si trovano i vostri carry e da dove arriva Jax. Come vi muovete nei prossimi secondi? Chi deve rimanere in zona e per quale obiettivo?'},
            {stop:2685,team:'T1',role:'Squadra',label:'Tre contro quattro',previousKey:'snhbNVsWjoc.3',
              perspective:'Decidete per Gragas, Xin Zhao e Galio dei T1.',
              prompt:'Xayah e Poppy sono fuori. Guardate la posizione di Xin Zhao e di Galio. Preferite ritirarvi o continuare a combattere? Se restate, su chi concentrate i danni?'}
          ],
          review:{
            title:'Come fanno i T1 a ribaltare lo scontro dopo aver perso la bot lane?',
            read:'Jarvan IV va su Xin Zhao nel fiume. Rell è vicina e partecipa all’azione, mentre gli altri giocatori convergono verso lo scontro. Xin Zhao è il primo bersaglio raggiungibile. Fermarlo dà a Rell il tempo di entrare e gli impedisce di scegliere liberamente da dove attaccare. Il rischio per Jarvan IV è avanzare oltre la portata di Kai’Sa e ricevere da solo i danni dei T1.',
            trade:'Alla pausa, segui Jax dal bordo inferiore dello schermo. Xin Zhao è già impegnato verso il centro del fiume. Per Xayah e Poppy, muoversi verso il proprio jungler significa avvicinarsi anche alla traiettoria di Jax. Una ritirata verso la propria giungla può salvare i carry se il passaggio è ancora libero. Nella partita cadono entrambi e lo scontro si sposta in mid.',
            alternative:'Gragas resta nello scontro e Galio raggiunge Xin Zhao in mezzo ai BLG. Il jungler dei T1 elimina Jarvan IV e la squadra prosegue verso il fiume. Xin Zhao offre a Galio un punto di arrivo in mezzo allo scontro. Se Xin Zhao resiste fino all’atterraggio, i T1 possono concentrare i danni nella stessa zona. Quando cade Jarvan IV, i BLG perdono anche il giocatore che potrebbe contestare il Barone con Punizione. Se Xin Zhao avesse già troppo poca salute per reggere fino all’arrivo di Galio, arretrare insieme sarebbe una scelta difendibile. Inseguire Kai’Sa da subito, invece, dividerebbe i danni e lascerebbe Jarvan IV libero di agire.',
            check:'Chi poteva seguire Jarvan IV al primo ingaggio? Quando arriva Jax, chi avvisa i carry dei T1? Confrontate le ultime due chiamate. Che cosa rende possibile rientrare in tre?'
          },
          why:'I BLG perdono Jarvan IV e non possono più contestare con Punizione. I T1 eliminano gli ultimi avversari, tornano nel fiume e conquistano il Barone Nashor.'},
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
          followUps:[{
            stop:3458,previousKey:'5v1f8MdC4wg.4',
            prompt:'I DRX arrivano da destra. Guardate la salute del drago e i minion in corsia inferiore. Confermate la prima chiamata o la cambiate? Chi resta al drago e chi può attaccare la base?'
          }],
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
    const decisions=q=>[q,...(q.followUps||[])];
    function matchTeams(q){
      const change=q.followUps?.find(item=>item.team&&item.team!==q.team);
      return change?`<span class="clip-sides">${teamLabel(q)} → ${teamLabel(change)}</span>`:teamLabel(q);
    }
    function choose(){
      dispose();
      dispose=()=>{};
      root.innerHTML=heading()+`<section class="pro-list situations">
        <div class="situation-head"><h2>Scegli la situazione</h2>${replay(m)}</div>
        ${questions.map((q,i)=>`<button class="situation" data-index="${i}">
          <span class="situation-number">0${i+1}</span>
          <strong>${q.phase}${q.followUps?` <small>· ${decisions(q).length} pause</small>`:''}</strong>
          ${matchTeams(q)}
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
      const stages=decisions(q);
      const answers=stages.map((item,i)=>{
        const note=notes.get(item)?.trim()||'';
        return `<div class="review-note" ${note?'':'hidden'}>
          <strong>${q.followUps?'Chiamata '+(i+1)+' · '+(item.team||q.team)+' · '+time(item.stop):'La vostra chiamata'}</strong>
          <p class="team-call">${esc(note)}</p></div>`;
      });
      const steps=q.label?[
        [q.label,r.read],[stages[1].label,r.trade],[stages[2].label,r.alternative],['Il Barone',q.why]
      ]:[
        ['La scelta dei pro',q.why],
        ['Cosa osservare',r.read],
        ['Vantaggi e rischi',r.trade],
        [r.decisionTitle||'Quando cambiare piano',r.alternative]
      ];
      return `<article class="play-analysis">
        <div class="review-context">
          <span>Analisi tattica</span>
          ${matchTeams(q)}
          <span>${m.event} · ${m.teams} · Patch ${m.patch}</span>
          <span>${q.followUps?'Pause a '+stages.map(item=>time(item.stop)).join(' · '):'Pausa a '+time(q.stop+(q.vodOffset||0))} nella partita integrale</span>
        </div>
        <h3>${r.title}</h3>
        <ol class="play-reading">
          ${steps.map(([title,text],i)=>`<li>
            <h4><span aria-hidden="true">0${i+1}</span>${title}</h4>
            <div><p>${text}</p>
              ${q.label?(answers[i]||''):i===0?answers.join(''):''}
            </div>
          </li>`).join('')}
        </ol>
        <div class="team-question"><h4>Da discutere insieme</h4><p>${q.label?'':`<strong class="clip-perspective">${q.perspective}</strong>`} ${r.check}</p></div>
        ${r.sources?`<div class="match-sources review-sources"><b>Fonti · Patch ${m.patch}</b>
          ${link(['Replay della giocata','https://www.youtube.com/watch?v='+m.video+'&t='+q.start+'s'])}
          ${r.sources.map(i=>link(m.sources[i])).join('')}</div>`:''}
      </article>`;
    }
    function finish(){
      root.innerHTML=heading()+`<div class="pro-round match-summary">
        <div class="meta">Riepilogo delle decisioni</div><h2>${m.result}</h2>
        ${questions.map((q,i)=>`<details ${i===0?'open':''}><summary>${i+1}. ${q.phase} · ${matchTeams(q)}</summary>${analysis(q)}</details>`).join('')}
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
      const stages=decisions(original);
      const multiple=stages.length>1;
      let current=original;
      const stageIndex=()=>stages.indexOf(current);
      const decisionTime=()=>current.stop+offset;
      const nextStage=()=>stages[stageIndex()+1];
      const nextTime=()=>nextStage()?nextStage().stop+offset:q.end;
      const url=t=>'https://www.youtube.com/watch?v='+video+'&t='+t+'s';
      const before=Math.max(0,q.start-60);
      root.innerHTML=heading()+`<button class="clip-switch">&larr; Tutte le situazioni</button><div class="pro-round decision"><div>
        <div class="clip-screen"></div>
        <div class="clip-controls">
        <div class="clip-jumps">
          <button class="clip-before" ${short?"hidden":"disabled"} title="Partita integrale da ${time(before)}">← 1 min prima</button>
          <button class="clip-replay">↺ Inizio clip</button>
          ${stages.map((item,i)=>`<button class="clip-question" hidden>Domanda${multiple?' '+(i+1):''} · ${time(item.stop+offset)}</button>`).join('')}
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
        <p class="clip-intro">${q.draft?'Alla pausa scegliete due campioni. Nel video trovate anche i ban e i campioni esclusi dalle gare precedenti.':q.label?'Tre pause, una sola analisi finale. Iniziate con i BLG blu. Dalla seconda pausa decidete per i T1 rossi.':multiple?'Due pause, una sola analisi finale. Alla seconda pausa potrete rivedere la prima chiamata.':'Avvia la clip. Alla pausa, confrontatevi sulla prossima mossa.'}</p>
        <div class="clip-call" hidden>
          ${q.draft?Object.entries(q.draft).map(([team,picks])=>`<div class="pro-picks">${teamLabel({team,role:'Squadra'})}<div>${picks.map(face).join(' ')}</div></div>`).join(''):''}
          <div class="meta pause-count" hidden></div>
          <div class="previous-call" hidden></div>
          <p class="clip-prompt"></p>
          <label>La vostra chiamata <span>· facoltativa</span>
          <textarea rows="3" placeholder="${q.draft?'Top, mid e motivo delle scelte':'Cosa fate e perché?'}"></textarea></label>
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
      const field=get('textarea'),jumps=[...root.querySelectorAll('.clip-question')];
      const noteKey=item=>'cataclysm.clip.'+(original.video||m.video)+'.'+item.stop;
      for(const item of stages){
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
        const copy=outcome.querySelectorAll('.team-call')[stageIndex()];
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
        jumps.forEach(button=>button.hidden=true);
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
      let unlocked=0;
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
        else if(phase==='pros')pause(false,nextStage());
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
      jumps.forEach((button,i)=>button.onclick=()=>{
        seek(stages[i].stop+offset,false);
        pause(true,stages[i]);
      });
      function perspective(item){
        get('aside > .clip-team').outerHTML=teamLabel(item.team?item:q);
        const text=get('aside > .clip-perspective');
        text.textContent=item.perspective||q.perspective;
        decorateGameMentions(text);
      }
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
        outcome.hidden=true;
        field.value=notes.get(item);
        const prompt=get('.clip-prompt');
        prompt.textContent=item.prompt;
        decorateGameMentions(prompt);
        if(multiple){
          perspective(item);
          const i=stageIndex();
          const count=get('.pause-count'),previous=get('.previous-call');
          count.hidden=false;
          count.textContent='Pausa '+(i+1)+' di '+stages.length+(item.label?' · '+item.label:'');
          previous.innerHTML=stages.slice(0,i).map((prior,n)=>notes.get(prior).trim()?
            `<strong>Chiamata ${n+1} · ${prior.team||q.team}</strong><p>${esc(notes.get(prior))}</p>`:'').join('');
          previous.hidden=!previous.childElementCount;
          decorateGameMentions(previous);
          unlocked=Math.max(unlocked,i);
          jumps.forEach((button,n)=>button.hidden=manual||!ready||n>unlocked);
        }
        if(ready&&stopPlayback)player.pauseVideo();
        status.textContent='In pausa · '+time(decisionTime());
        get('.clip-intro').hidden=true;
        call.hidden=false;
        show.textContent=nextStage()?'Vai alla pausa '+(stageIndex()+2)+' →':q.draft?'Scopri i pick dei T1 →':'Guarda i pro →';show.hidden=false;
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
        if(multiple)perspective(original);
        outcome.hidden=call.hidden=true;
        get('.clip-intro').hidden=false;
        field.value=notes.get(original);
        help.querySelector('p').innerHTML=link(['Apri la clip su YouTube',url(start)])+' e fermala a '+time(q.stop)+'.';
        help.querySelector('button').textContent='Ho fermato il video';
        if(ready&&!manual){
          status.textContent='Pausa automatica a '+time(q.stop);
          play(start,'watch');
          return;
        }
        status.textContent='Pausa a '+time(q.stop);
        play(start,'watch');
      }
      help.querySelector('button').onclick=()=>{
        manual=true;
        jumps.forEach(button=>button.hidden=true);
        earlier.disabled=later.disabled=true;
        clearTimeout(timeout);
        if(phase==='watch')pause();
        else if(phase==='pros'){
          if(nextStage())pause(true,nextStage());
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
              jumps[0].hidden=manual;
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
                else if(nextStage())pause(atCue,nextStage());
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
              else if(phase==='call'&&Math.abs(e.target.getCurrentTime()-decisionTime())<1){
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
