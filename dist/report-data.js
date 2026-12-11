// Trascrizione dei due resoconti RTF del coach, in ordine di mese.
const reportMonths = [
  {
    "roles": {
      "mid": {
        "lane": 48.1,
        "overall": 50.7,
        "goals": [
          "Confidence / morti sotto il 7 di kda",
          "Ampliare champ pool"
        ],
        "details": [
          "48.1%",
          "/mid 131 games",
          "50.7%",
          "/overall 296 games",
          "D.T. = 2,3%"
        ],
        "emotional": "Superare la noia + gestione delle call",
        "dt": 2.3,
        "observations": []
      },
      "jungler": {
        "lane": 50.8,
        "overall": 50.2,
        "goals": [
          "Confidence / clearing camps/ calls / gameplans",
          "Communication skills"
        ],
        "details": [
          "50.8%",
          "/jungle",
          "300V 293S",
          "50.2%",
          "/overall",
          "D.T. = 2,7%"
        ],
        "record": {
          "wins": 300,
          "losses": 293
        },
        "dt": 2.7,
        "observations": []
      },
      "top": {
        "lane": 49.2,
        "overall": 48.9,
        "goals": [
          "Gestione del vantaggio, macro in lane, movimenti in mappa, comunicazione, gameplans",
          "Communication skills + gestione del vantaggio"
        ],
        "details": [
          "49.2%",
          "/toplane",
          "284V 295S",
          "48.9%",
          "/overall",
          "D.T. = 2.1%"
        ],
        "record": {
          "wins": 284,
          "losses": 295
        },
        "dt": 2.1,
        "observations": []
      },
      "adc": {
        "lane": 51.9,
        "overall": 52,
        "goals": [
          "Comunicazione, gestione della macro (waves), safe spots (quando muoversi a molla con il support), trade patterns",
          "Communication skills + gestione del proprio support vocalmente + last hits minions (basso cs x minute) + movimenti in mappa (rotations on obj.)"
        ],
        "details": [
          "51.9%",
          "/adc",
          "474V 464S",
          "52%",
          "/overall (jungle)",
          "D.T. = 2.9%"
        ],
        "record": {
          "wins": 474,
          "losses": 464
        },
        "dt": 2.9,
        "observations": []
      },
      "support": {
        "lane": 48.2,
        "overall": 47.9,
        "goals": [
          "Comunicazione, gestione della macro e dei blind spots (punti dove avere visione), gestione della vision generale, gestione delle calls, gestione dei movimenti, macro overall del ruolo",
          "Communication skills + gestione vocale delle proprie azioni + azioni prese in lane + vision points"
        ],
        "details": [
          "48.2%",
          "/support",
          "167V 181S",
          "47.9%",
          "/overall",
          "D.T.= 1.8%"
        ],
        "record": {
          "wins": 167,
          "losses": 181
        },
        "dt": 1.8,
        "observations": []
      }
    },
    "ratings": {
      "Lavoro sulla comunicazione": 2,
      "Lavoro sulla champion pool": 6,
      "Lavoro sulle calls": 4,
      "Lavoro sui game fuori allenamento tra teammates": 5,
      "Lavoro sulla gestione emotiva in allenamento": 1,
      "Lavoro sul climbing in solo q": 1
    },
    "teamDelta": [
      "19% + 1.9",
      "20.9%",
      "1/10"
    ]
  },
  {
    "roles": {
      "mid": {
        "lane": 47.8,
        "overall": 49.5,
        "goals": [
          "Confidence / morti sotto il 7 di kda",
          "Trade Pattern",
          "Mechanical skill",
          "Più game con champion consistent",
          "Gestione dei timers di jungle"
        ],
        "details": [
          "47.8%    -2.2% WR Ultimo mese",
          "/mid 131 games",
          "49.5%",
          "/overall 296 games",
          "D.T. = 1,2%",
          "545V 559S"
        ],
        "emotional": "Superare la noia + gestione delle call",
        "record": {
          "wins": 545,
          "losses": 559
        },
        "dt": 1.2,
        "observations": [
          "47.8%    -2.2% WR Ultimo mese"
        ]
      },
      "jungler": {
        "lane": 51.2,
        "overall": 50.2,
        "goals": [
          "Confidence / clearing camps/ calls / gameplans",
          "Communication skills",
          "Sync livelli dei campi",
          "Angle di dive + invade on vision & info con vision"
        ],
        "details": [
          "51.2%     +1.8 wr ultimi 30 game",
          "/jungle",
          "333V 323S",
          "50.2%",
          "/overall",
          "D.T. = 2,7%"
        ],
        "record": {
          "wins": 333,
          "losses": 323
        },
        "dt": 2.7,
        "observations": [
          "51.2%     +1.8 wr ultimi 30 game"
        ]
      },
      "top": {
        "lane": 49.1,
        "overall": 48.7,
        "goals": [
          "Gestione del vantaggio, macro in lane, movimenti in mappa, comunicazione, gameplans",
          "Communication skills + gestione del vantaggio",
          "Giocare di più (TI PREGO)",
          "Meno morti in lane",
          "Parlare di più",
          "Lane assignement"
        ],
        "details": [
          "49.1%",
          "/toplane",
          "293V 301S",
          "48.7%",
          "/overall",
          "D.T. = 2.1%"
        ],
        "record": {
          "wins": 293,
          "losses": 301
        },
        "dt": 2.1,
        "observations": []
      },
      "adc": {
        "lane": 52,
        "overall": 52.1,
        "goals": [
          "Comunicazione",
          "Rotation timers & Timer dei campi",
          "Timer delle wave per rotation pre missione del ruolo (quest)",
          "Communication skills + gestione del proprio support + movimenti in mappa (rotations on obj.)",
          "Share di gold in jungle e quando farlo"
        ],
        "details": [
          "52.0% +1.1% wr in più in un mese",
          "/adc",
          "541V 528S",
          "52.1%",
          "/overall (jungle) 0.1% wr in + del mese scorso",
          "D.T. = 2.9%"
        ],
        "record": {
          "wins": 541,
          "losses": 528
        },
        "dt": 2.9,
        "observations": [
          "52.0% +1.1% wr in più in un mese",
          "/overall (jungle) 0.1% wr in + del mese scorso"
        ]
      },
      "support": {
        "lane": 50.1,
        "overall": 49.9,
        "goals": [
          "2:45 timers + vari timers di rotations e visions (appreso ma da allenare)",
          "livello 2 meelee + ranged in base ai matchups",
          "No more camping (ti prego)",
          "Timers per roam",
          "Gestione delle waves ad altre lane al di fuori dell'adc",
          "Communication skills + gestione vocale delle proprie azioni + azioni prese in lane + vision points"
        ],
        "details": [
          "50.1%   +4% wr rispetto al mese scorso",
          "/support",
          "220V 222S",
          "49.9%",
          "/overall",
          "D.T.= 3.1%"
        ],
        "record": {
          "wins": 220,
          "losses": 222
        },
        "dt": 3.1,
        "observations": [
          "50.1%   +4% wr rispetto al mese scorso"
        ]
      }
    },
    "ratings": {
      "Lavoro sulla comunicazione": 6,
      "Lavoro sulla champion pool": 7,
      "Lavoro sulle calls": 6,
      "Lavoro sui game fuori allenamento tra teammates": 8,
      "Lavoro sulla gestione emotiva in allenamento": 5,
      "Lavoro sul climbing in solo q": 7
    },
    "teamDelta": [
      "36% + 2.3",
      "30.2%",
      "7/10"
    ]
  }
];
