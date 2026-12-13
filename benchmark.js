const benchmark = {
  "docs": {
    "ferry-sail": {
      "id": "ferry-sail",
      "lang": "en",
      "text": "Harbour Chalk | Passenger ferry dispatch. When a crossing is cancelled, we name the affected pier and post the departure time of the next ferry still running."
    },
    "ferry-refund": {
      "id": "ferry-refund",
      "lang": "zh",
      "text": "湾口退票台｜客轮服务频道。停航公告按码头列出，同时附上对应船班的退票申请入口。"
    },
    "ferry-access": {
      "id": "ferry-access",
      "lang": "ru",
      "text": "Причал без ступеней | Канал доступности паромов. При поломке пандуса указываем причал и ближайший другой причал с исправным безбарьерным входом."
    },
    "ferry-repair": {
      "id": "ferry-repair",
      "lang": "es",
      "text": "Rampa de la Bahía | Avisos de accesibilidad del ferry. Publicamos el muelle con la rampa fuera de servicio y la fecha prevista de reparación."
    },
    "ferry-bike-fare": {
      "id": "ferry-bike-fare",
      "lang": "de",
      "text": "Rad an Bord | Fährservice für Radfahrende. Für jede Abfahrt nennen wir die Zahl der noch freien Fahrradplätze und den aktuellen Aufpreis pro Fahrrad."
    },
    "ferry-bike-rack": {
      "id": "ferry-bike-rack",
      "lang": "ar",
      "text": "دراجات المرفأ | خدمة لركاب العبّارات. ننشر عدد الأماكن المتبقية للدراجات في كل رحلة ونوضح على خريطة السطح أين يمكن تثبيت الدراجة."
    },
    "water-threshold": {
      "id": "water-threshold",
      "lang": "zh",
      "text": "水尺旁｜河流水位频道。逐站发布最新实测水位、本地警戒线，以及当前读数距警戒线多少厘米。"
    },
    "water-table": {
      "id": "water-table",
      "lang": "ru",
      "text": "Речная тетрадь | Канал гидропостов. Публикуем последние измерения уровня воды по станциям и еженедельный файл CSV со всеми почасовыми показаниями."
    },
    "water-backup": {
      "id": "water-backup",
      "lang": "es",
      "text": "Agua de la Plaza | Avisos sobre los puntos de reparto de agua potable. Identificamos el punto cerrado y damos la dirección de otro punto abierto en el barrio."
    },
    "water-reopen": {
      "id": "water-reopen",
      "lang": "de",
      "text": "Trinkwasser vor Ort | Meldungen zu öffentlichen Ausgabestellen für Trinkwasser. Bei einer Schließung nennen wir die betroffene Stelle und den voraussichtlichen Wiedereröffnungstag."
    },
    "water-next-test": {
      "id": "water-next-test",
      "lang": "ar",
      "text": "عين الشاطئ | قناة لفحوص مياه السباحة. ننشر أحدث عدد لبكتيريا الإشريكية القولونية في كل شاطئ وتاريخ أخذ العينة التالية."
    },
    "water-swim-ban": {
      "id": "water-swim-ban",
      "lang": "en",
      "text": "Shore Sample Desk | Beach monitoring channel. Each bulletin pairs the latest E. coli count at a swimming beach with the current official swimming advisory or closure for that beach."
    },
    "power-restore": {
      "id": "power-restore",
      "lang": "ru",
      "text": "Свет по улицам | Отключения электричества. Публикуем названия затронутых улиц и расчётное время восстановления подачи для каждой зоны."
    },
    "power-claim": {
      "id": "power-claim",
      "lang": "es",
      "text": "Expediente de Luz | Cortes de electricidad. Cada aviso enumera las calles afectadas y el número de incidencia que la compañía pide para presentar una reclamación."
    },
    "power-export-alert": {
      "id": "power-export-alert",
      "lang": "de",
      "text": "Dachstrom-Ticker | Kanal für kleine Solaranlagen. Wir veröffentlichen stündliche Einspeisepreise und markieren im Voraus die Stunden mit negativem Preis für eingespeisten Strom."
    },
    "power-export-calc": {
      "id": "power-export-calc",
      "lang": "ar",
      "text": "حساب السطح | قناة لأصحاب الألواح الشمسية. ننشر سعر بيع فائض الكهرباء للشبكة لكل ساعة مع مثال يومي يحسب العائد من كميات التصدير بالساعة."
    },
    "power-plug": {
      "id": "power-plug",
      "lang": "en",
      "text": "Kerbside Socket | Public EV charging updates. Each site lists the number of working, unoccupied bays now and the plug standard fitted to each available bay."
    },
    "power-price": {
      "id": "power-price",
      "lang": "zh",
      "text": "街角充电牌｜公共电动车充电站动态。逐站更新可用空闲充电位数以及该站当前每千瓦时的充电价格。"
    }
  },
  "questions": [
    {
      "id": "en-1",
      "lang": "en",
      "type": "planning",
      "text": "My ferry is cancelled. Which pier is affected and when does the next boat that is still running leave?",
      "grades": {
        "ferry-sail": 3,
        "ferry-refund": 1
      },
      "rationale": "Both name cancelled piers. Only the direct channel supplies the next running departure.",
      "top3": {
        "bm25": [
          "ferry-sail",
          "water-swim-ban",
          "power-plug"
        ],
        "dense": [
          "ferry-sail",
          "ferry-repair",
          "ferry-refund"
        ],
        "rrf": [
          "ferry-sail",
          "ferry-repair",
          "water-swim-ban"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          0.9828422279067397,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "en-2",
      "lang": "en",
      "type": "planning",
      "text": "If a drinking-water pickup point shuts, which channel names the closed site and gives an address where I can collect water instead?",
      "grades": {
        "water-backup": 3,
        "water-reopen": 1
      },
      "rationale": "Both identify the closed drinking-water point. Only the direct channel gives an alternative pickup address.",
      "top3": {
        "bm25": [
          "power-plug",
          "ferry-sail",
          "water-swim-ban"
        ],
        "dense": [
          "water-backup",
          "water-reopen",
          "water-threshold"
        ],
        "rrf": [
          "power-plug",
          "ferry-sail",
          "water-swim-ban"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "en-3",
      "lang": "en",
      "type": "current_status",
      "text": "Which channel shows how many public EV charging bays are free right now and whether their plugs fit my car?",
      "grades": {
        "power-plug": 3,
        "power-price": 1
      },
      "rationale": "Both list free working EV bays. Only the direct channel identifies connector standards.",
      "top3": {
        "bm25": [
          "power-plug",
          "water-swim-ban",
          "ferry-sail"
        ],
        "dense": [
          "power-plug",
          "power-price",
          "power-export-alert"
        ],
        "rrf": [
          "power-plug",
          "water-swim-ban",
          "ferry-sail"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "zh-1",
      "lang": "zh",
      "type": "resource_lookup",
      "text": "想推自行车上渡轮，哪里能同时查到这班船剩几个自行车位，以及甲板上固定自行车的位置图？",
      "grades": {
        "ferry-bike-rack": 3,
        "ferry-bike-fare": 1
      },
      "rationale": "Both report remaining bicycle places. Only the direct channel includes a deck map of securing points.",
      "top3": {
        "bm25": [
          "ferry-refund",
          "water-threshold",
          "power-price"
        ],
        "dense": [
          "ferry-bike-rack",
          "ferry-bike-fare",
          "ferry-access"
        ],
        "rrf": [
          "ferry-refund",
          "water-threshold",
          "power-price"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "zh-2",
      "lang": "zh",
      "type": "current_status",
      "text": "有没有频道列出每个河道站今天最新水位，并告诉我离当地警戒水位还差几厘米？",
      "grades": {
        "water-threshold": 3,
        "water-table": 1
      },
      "rationale": "Both provide station readings. Only the direct channel compares the latest level with its warning threshold.",
      "top3": {
        "bm25": [
          "water-threshold",
          "ferry-refund"
        ],
        "dense": [
          "water-threshold",
          "water-table",
          "water-backup"
        ],
        "rrf": [
          "water-threshold",
          "ferry-refund",
          "water-table"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9828422279067397,
          1.0
        ]
      }
    },
    {
      "id": "zh-3",
      "lang": "zh",
      "type": "planning",
      "text": "我家屋顶光伏向电网卖余电。哪个频道列出逐小时上网价，并提前标明哪些时段价格会是负数？",
      "grades": {
        "power-export-alert": 3,
        "power-export-calc": 1
      },
      "rationale": "Both publish hourly export prices. Only the direct channel explicitly flags upcoming negative-price hours.",
      "top3": {
        "bm25": [
          "ferry-refund",
          "power-price",
          "water-threshold"
        ],
        "dense": [
          "power-export-calc",
          "power-export-alert",
          "power-price"
        ],
        "rrf": [
          "power-price",
          "water-threshold",
          "ferry-refund"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          0.7098097413968655,
          1.0
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "ru-1",
      "lang": "ru",
      "type": "planning",
      "text": "Пандус на паром сломан. На каком причале поломка и с какого другого причала я смогу уехать на коляске?",
      "grades": {
        "ferry-access": 3,
        "ferry-repair": 1
      },
      "rationale": "Both identify the failed ramp. Only the direct channel points to another accessible pier.",
      "top3": {
        "bm25": [
          "ferry-access",
          "power-restore",
          "water-table"
        ],
        "dense": [
          "ferry-access",
          "ferry-repair",
          "ferry-refund"
        ],
        "rrf": [
          "ferry-access",
          "water-table",
          "power-restore"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "ru-2",
      "lang": "ru",
      "type": "current_status",
      "text": "Где вместе с последним показателем кишечной палочки для пляжа можно узнать, разрешено ли сейчас там купаться?",
      "grades": {
        "water-swim-ban": 3,
        "water-next-test": 1
      },
      "rationale": "Both give beach E. coli counts. Only the direct channel also provides the current swimming advisory.",
      "top3": {
        "bm25": [
          "power-restore",
          "ferry-access"
        ],
        "dense": [
          "water-next-test",
          "water-swim-ban",
          "water-backup"
        ],
        "rrf": [
          "ferry-access",
          "power-restore",
          "water-next-test"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          0.7098097413968655,
          1.0
        ],
        "rrf": [
          0.06552281519378265,
          0.5
        ]
      }
    },
    {
      "id": "ru-3",
      "lang": "ru",
      "type": "current_status",
      "text": "На каких улицах сейчас отключили электричество и к какому часу там обещают восстановить подачу?",
      "grades": {
        "power-restore": 3,
        "power-claim": 1
      },
      "rationale": "Both name affected streets. Only the direct channel estimates the restoration time.",
      "top3": {
        "bm25": [
          "power-restore",
          "ferry-access",
          "water-table"
        ],
        "dense": [
          "power-restore",
          "water-reopen",
          "power-price"
        ],
        "rrf": [
          "power-restore",
          "ferry-access",
          "water-table"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          0.9173194127129571,
          0.5
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "es-1",
      "lang": "es",
      "type": "current_status",
      "text": "¿Qué canal indica cuántas plazas para bicicletas quedan en mi ferry y cuánto cuesta subir una bici?",
      "grades": {
        "ferry-bike-fare": 3,
        "ferry-bike-rack": 1
      },
      "rationale": "Both report remaining bicycle places. Only the direct channel gives the bicycle fare.",
      "top3": {
        "bm25": [
          "power-claim",
          "water-backup",
          "ferry-repair"
        ],
        "dense": [
          "ferry-bike-fare",
          "ferry-bike-rack",
          "water-threshold"
        ],
        "rrf": [
          "ferry-repair",
          "water-backup",
          "ferry-sail"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "es-2",
      "lang": "es",
      "type": "resource_lookup",
      "text": "¿Dónde consulto el último nivel del río por estación y descargo la semana de mediciones horarias en CSV?",
      "grades": {
        "water-table": 3,
        "water-threshold": 1
      },
      "rationale": "Both report river levels by station. Only the direct channel offers the downloadable hourly series.",
      "top3": {
        "bm25": [
          "ferry-repair",
          "water-backup",
          "power-claim"
        ],
        "dense": [
          "water-table",
          "water-threshold",
          "water-reopen"
        ],
        "rrf": [
          "ferry-repair",
          "water-table",
          "water-backup"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.5787641110093001,
          0.5
        ]
      }
    },
    {
      "id": "es-3",
      "lang": "es",
      "type": "resource_lookup",
      "text": "Para reclamar por un apagón, ¿dónde compruebo si mi calle está afectada y qué número de incidencia debe llevar la reclamación?",
      "grades": {
        "power-claim": 3,
        "power-restore": 1
      },
      "rationale": "Both list streets with outages. Only the direct channel supplies the utility incident reference.",
      "top3": {
        "bm25": [
          "power-claim",
          "ferry-repair",
          "water-backup"
        ],
        "dense": [
          "power-claim",
          "power-restore",
          "water-reopen"
        ],
        "rrf": [
          "power-claim",
          "water-backup",
          "ferry-repair"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "de-1",
      "lang": "de",
      "type": "current_status",
      "text": "An welchem Fähranleger ist die Rollstuhlrampe defekt, und für welchen Tag ist die Reparatur vorgesehen?",
      "grades": {
        "ferry-repair": 3,
        "ferry-access": 1
      },
      "rationale": "Both identify a disabled ramp. The direct channel supplies the repair date.",
      "top3": {
        "bm25": [
          "ferry-bike-fare",
          "power-export-alert",
          "water-reopen"
        ],
        "dense": [
          "ferry-repair",
          "water-reopen",
          "ferry-bike-rack"
        ],
        "rrf": [
          "water-reopen",
          "ferry-bike-fare",
          "power-export-alert"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          0.9173194127129571,
          0.5
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "de-2",
      "lang": "de",
      "type": "planning",
      "text": "Welche Trinkwasserausgabe ist geschlossen, und an welchem Tag soll sie wieder öffnen?",
      "grades": {
        "water-reopen": 3,
        "water-backup": 1
      },
      "rationale": "Both identify closures. Only the direct channel gives an expected reopening day.",
      "top3": {
        "bm25": [
          "ferry-bike-fare",
          "water-reopen",
          "power-export-alert"
        ],
        "dense": [
          "water-reopen",
          "water-backup",
          "water-table"
        ],
        "rrf": [
          "water-reopen",
          "power-export-alert",
          "ferry-bike-fare"
        ]
      },
      "scores": {
        "bm25": [
          0.5787641110093001,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "de-3",
      "lang": "de",
      "type": "resource_lookup",
      "text": "Wo sehe ich an einer öffentlichen Ladesäule die aktuell freien Ladeplätze und den Preis je Kilowattstunde?",
      "grades": {
        "power-price": 3,
        "power-plug": 1
      },
      "rationale": "Both list free EV bays. Only the direct channel gives the current retail price per kWh.",
      "top3": {
        "bm25": [
          "water-reopen",
          "ferry-bike-fare",
          "power-export-alert"
        ],
        "dense": [
          "power-price",
          "power-export-calc",
          "power-export-alert"
        ],
        "rrf": [
          "water-reopen",
          "power-export-alert",
          "ferry-bike-fare"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          0.9173194127129571,
          0.5
        ],
        "rrf": [
          0.0,
          0.0
        ]
      }
    },
    {
      "id": "ar-1",
      "lang": "ar",
      "type": "resource_lookup",
      "text": "أين أجد اسم الرصيف الذي أُلغيت رحلته ورابط طلب استرداد ثمن تذكرة العبّارة؟",
      "grades": {
        "ferry-refund": 3,
        "ferry-sail": 1
      },
      "rationale": "Both identify the affected pier. Only the direct channel links to the refund request.",
      "top3": {
        "bm25": [
          "ferry-bike-rack"
        ],
        "dense": [
          "ferry-refund",
          "ferry-repair",
          "ferry-sail"
        ],
        "rrf": [
          "ferry-bike-rack",
          "ferry-refund",
          "ferry-repair"
        ]
      },
      "scores": {
        "bm25": [
          0.0,
          0.0
        ],
        "dense": [
          0.9828422279067397,
          1.0
        ],
        "rrf": [
          0.5787641110093001,
          0.5
        ]
      }
    },
    {
      "id": "ar-2",
      "lang": "ar",
      "type": "planning",
      "text": "أريد أحدث نتيجة لفحص الإشريكية القولونية في مياه الشاطئ وموعد أخذ العينة المقبلة. أي قناة تجمعهما؟",
      "grades": {
        "water-next-test": 3,
        "water-swim-ban": 1
      },
      "rationale": "Both report the beach E. coli measurement. Only the direct channel gives the next sampling date.",
      "top3": {
        "bm25": [
          "water-next-test",
          "ferry-bike-rack",
          "power-export-calc"
        ],
        "dense": [
          "water-next-test",
          "water-swim-ban",
          "water-threshold"
        ],
        "rrf": [
          "water-next-test",
          "ferry-bike-rack",
          "power-export-calc"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9173194127129571,
          0.5
        ]
      }
    },
    {
      "id": "ar-3",
      "lang": "ar",
      "type": "resource_lookup",
      "text": "أين أجد سعر بيع فائض الطاقة الشمسية لكل ساعة مع مثال يحسب دخل اليوم من الكميات التي بعتها؟",
      "grades": {
        "power-export-calc": 3,
        "power-export-alert": 1
      },
      "rationale": "Both give hourly export prices. Only the direct channel works through a daily earnings calculation.",
      "top3": {
        "bm25": [
          "power-export-calc",
          "ferry-bike-rack"
        ],
        "dense": [
          "power-export-calc",
          "power-export-alert",
          "power-price"
        ],
        "rrf": [
          "power-export-calc",
          "ferry-bike-rack",
          "power-export-alert"
        ]
      },
      "scores": {
        "bm25": [
          0.9173194127129571,
          0.5
        ],
        "dense": [
          1.0,
          1.0
        ],
        "rrf": [
          0.9828422279067397,
          1.0
        ]
      }
    }
  ]
};
