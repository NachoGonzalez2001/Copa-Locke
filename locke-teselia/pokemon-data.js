// Datos compartidos por index.html y registro.html

const DEX_ID = {
  "Bulbasaur": 1,
  "Ivysaur": 2,
  "Venusaur": 3,
  "Charmander": 4,
  "Charmeleon": 5,
  "Charizard": 6,
  "Squirtle": 7,
  "Wartortle": 8,
  "Blastoise": 9,
  "Caterpie": 10,
  "Metapod": 11,
  "Butterfree": 12,
  "Weedle": 13,
  "Kakuna": 14,
  "Beedrill": 15,
  "Pidgey": 16,
  "Pidgeotto": 17,
  "Pidgeot": 18,
  "Rattata": 19,
  "Raticate": 20,
  "Spearow": 21,
  "Fearow": 22,
  "Ekans": 23,
  "Arbok": 24,
  "Pikachu": 25,
  "Raichu": 26,
  "Sandshrew": 27,
  "Sandslash": 28,
  "Nidoran♀": 29,
  "Nidorina": 30,
  "Nidoqueen": 31,
  "Nidoran♂": 32,
  "Nidorino": 33,
  "Nidoking": 34,
  "Clefairy": 35,
  "Clefable": 36,
  "Vulpix": 37,
  "Ninetales": 38,
  "Jigglypuff": 39,
  "Wigglytuff": 40,
  "Zubat": 41,
  "Golbat": 42,
  "Oddish": 43,
  "Gloom": 44,
  "Vileplume": 45,
  "Paras": 46,
  "Parasect": 47,
  "Venonat": 48,
  "Venomoth": 49,
  "Diglett": 50,
  "Dugtrio": 51,
  "Meowth": 52,
  "Persian": 53,
  "Psyduck": 54,
  "Golduck": 55,
  "Mankey": 56,
  "Primeape": 57,
  "Growlithe": 58,
  "Arcanine": 59,
  "Poliwag": 60,
  "Poliwhirl": 61,
  "Poliwrath": 62,
  "Abra": 63,
  "Kadabra": 64,
  "Alakazam": 65,
  "Machop": 66,
  "Machoke": 67,
  "Machamp": 68,
  "Bellsprout": 69,
  "Weepinbell": 70,
  "Victreebel": 71,
  "Tentacool": 72,
  "Tentacruel": 73,
  "Geodude": 74,
  "Graveler": 75,
  "Golem": 76,
  "Ponyta": 77,
  "Rapidash": 78,
  "Slowpoke": 79,
  "Slowbro": 80,
  "Magnemite": 81,
  "Magneton": 82,
  "Farfetch'd": 83,
  "Doduo": 84,
  "Dodrio": 85,
  "Seel": 86,
  "Dewgong": 87,
  "Grimer": 88,
  "Muk": 89,
  "Shellder": 90,
  "Cloyster": 91,
  "Gastly": 92,
  "Haunter": 93,
  "Gengar": 94,
  "Onix": 95,
  "Drowzee": 96,
  "Hypno": 97,
  "Krabby": 98,
  "Kingler": 99,
  "Voltorb": 100,
  "Electrode": 101,
  "Exeggcute": 102,
  "Exeggutor": 103,
  "Cubone": 104,
  "Marowak": 105,
  "Hitmonlee": 106,
  "Hitmonchan": 107,
  "Lickitung": 108,
  "Koffing": 109,
  "Weezing": 110,
  "Rhyhorn": 111,
  "Rhydon": 112,
  "Chansey": 113,
  "Tangela": 114,
  "Kangaskhan": 115,
  "Horsea": 116,
  "Seadra": 117,
  "Goldeen": 118,
  "Seaking": 119,
  "Staryu": 120,
  "Starmie": 121,
  "Mr. Mime": 122,
  "Scyther": 123,
  "Jynx": 124,
  "Electabuzz": 125,
  "Magmar": 126,
  "Pinsir": 127,
  "Tauros": 128,
  "Magikarp": 129,
  "Gyarados": 130,
  "Lapras": 131,
  "Ditto": 132,
  "Eevee": 133,
  "Vaporeon": 134,
  "Jolteon": 135,
  "Flareon": 136,
  "Porygon": 137,
  "Omanyte": 138,
  "Omastar": 139,
  "Kabuto": 140,
  "Kabutops": 141,
  "Aerodactyl": 142,
  "Snorlax": 143,
  "Dratini": 147,
  "Dragonair": 148,
  "Dragonite": 149,
  "Chikorita": 152,
  "Bayleef": 153,
  "Meganium": 154,
  "Cyndaquil": 155,
  "Quilava": 156,
  "Typhlosion": 157,
  "Totodile": 158,
  "Croconaw": 159,
  "Feraligatr": 160,
  "Sentret": 161,
  "Furret": 162,
  "Hoothoot": 163,
  "Noctowl": 164,
  "Ledyba": 165,
  "Ledian": 166,
  "Spinarak": 167,
  "Ariados": 168,
  "Crobat": 169,
  "Chinchou": 170,
  "Lanturn": 171,
  "Pichu": 172,
  "Cleffa": 173,
  "Igglybuff": 174,
  "Togepi": 175,
  "Togetic": 176,
  "Natu": 177,
  "Xatu": 178,
  "Mareep": 179,
  "Flaaffy": 180,
  "Ampharos": 181,
  "Bellossom": 182,
  "Marill": 183,
  "Azumarill": 184,
  "Sudowoodo": 185,
  "Politoed": 186,
  "Hoppip": 187,
  "Skiploom": 188,
  "Jumpluff": 189,
  "Aipom": 190,
  "Sunkern": 191,
  "Sunflora": 192,
  "Yanma": 193,
  "Wooper": 194,
  "Quagsire": 195,
  "Espeon": 196,
  "Umbreon": 197,
  "Murkrow": 198,
  "Slowking": 199,
  "Misdreavus": 200,
  "Unown": 201,
  "Wobbuffet": 202,
  "Girafarig": 203,
  "Pineco": 204,
  "Forretress": 205,
  "Dunsparce": 206,
  "Gligar": 207,
  "Steelix": 208,
  "Snubbull": 209,
  "Granbull": 210,
  "Qwilfish": 211,
  "Scizor": 212,
  "Shuckle": 213,
  "Heracross": 214,
  "Sneasel": 215,
  "Teddiursa": 216,
  "Ursaring": 217,
  "Slugma": 218,
  "Magcargo": 219,
  "Swinub": 220,
  "Piloswine": 221,
  "Corsola": 222,
  "Remoraid": 223,
  "Octillery": 224,
  "Delibird": 225,
  "Mantine": 226,
  "Skarmory": 227,
  "Houndour": 228,
  "Houndoom": 229,
  "Kingdra": 230,
  "Phanpy": 231,
  "Donphan": 232,
  "Porygon2": 233,
  "Stantler": 234,
  "Smeargle": 235,
  "Tyrogue": 236,
  "Hitmontop": 237,
  "Smoochum": 238,
  "Elekid": 239,
  "Magby": 240,
  "Miltank": 241,
  "Blissey": 242,
  "Larvitar": 246,
  "Pupitar": 247,
  "Tyranitar": 248,
  "Treecko": 252,
  "Grovyle": 253,
  "Sceptile": 254,
  "Torchic": 255,
  "Combusken": 256,
  "Blaziken": 257,
  "Mudkip": 258,
  "Marshtomp": 259,
  "Swampert": 260,
  "Poochyena": 261,
  "Mightyena": 262,
  "Zigzagoon": 263,
  "Linoone": 264,
  "Wurmple": 265,
  "Silcoon": 266,
  "Beautifly": 267,
  "Cascoon": 268,
  "Dustox": 269,
  "Lotad": 270,
  "Lombre": 271,
  "Ludicolo": 272,
  "Seedot": 273,
  "Nuzleaf": 274,
  "Shiftry": 275,
  "Taillow": 276,
  "Swellow": 277,
  "Wingull": 278,
  "Pelipper": 279,
  "Ralts": 280,
  "Kirlia": 281,
  "Gardevoir": 282,
  "Surskit": 283,
  "Masquerain": 284,
  "Shroomish": 285,
  "Breloom": 286,
  "Slakoth": 287,
  "Vigoroth": 288,
  "Slaking": 289,
  "Nincada": 290,
  "Ninjask": 291,
  "Shedinja": 292,
  "Whismur": 293,
  "Loudred": 294,
  "Exploud": 295,
  "Makuhita": 296,
  "Hariyama": 297,
  "Azurill": 298,
  "Nosepass": 299,
  "Skitty": 300,
  "Delcatty": 301,
  "Sableye": 302,
  "Mawile": 303,
  "Aron": 304,
  "Lairon": 305,
  "Aggron": 306,
  "Meditite": 307,
  "Medicham": 308,
  "Electrike": 309,
  "Manectric": 310,
  "Plusle": 311,
  "Minun": 312,
  "Volbeat": 313,
  "Illumise": 314,
  "Roselia": 315,
  "Gulpin": 316,
  "Swalot": 317,
  "Carvanha": 318,
  "Sharpedo": 319,
  "Wailmer": 320,
  "Wailord": 321,
  "Numel": 322,
  "Camerupt": 323,
  "Torkoal": 324,
  "Spoink": 325,
  "Grumpig": 326,
  "Spinda": 327,
  "Trapinch": 328,
  "Vibrava": 329,
  "Flygon": 330,
  "Cacnea": 331,
  "Cacturne": 332,
  "Swablu": 333,
  "Altaria": 334,
  "Zangoose": 335,
  "Seviper": 336,
  "Lunatone": 337,
  "Solrock": 338,
  "Barboach": 339,
  "Whiscash": 340,
  "Corphish": 341,
  "Crawdaunt": 342,
  "Baltoy": 343,
  "Claydol": 344,
  "Lileep": 345,
  "Cradily": 346,
  "Anorith": 347,
  "Armaldo": 348,
  "Feebas": 349,
  "Milotic": 350,
  "Castform": 351,
  "Kecleon": 352,
  "Shuppet": 353,
  "Banette": 354,
  "Duskull": 355,
  "Dusclops": 356,
  "Tropius": 357,
  "Chimecho": 358,
  "Absol": 359,
  "Wynaut": 360,
  "Snorunt": 361,
  "Glalie": 362,
  "Spheal": 363,
  "Sealeo": 364,
  "Walrein": 365,
  "Clamperl": 366,
  "Huntail": 367,
  "Gorebyss": 368,
  "Relicanth": 369,
  "Luvdisc": 370,
  "Bagon": 371,
  "Shelgon": 372,
  "Salamence": 373,
  "Beldum": 374,
  "Metang": 375,
  "Metagross": 376,
  "Turtwig": 387,
  "Grotle": 388,
  "Torterra": 389,
  "Chimchar": 390,
  "Monferno": 391,
  "Infernape": 392,
  "Piplup": 393,
  "Prinplup": 394,
  "Empoleon": 395,
  "Starly": 396,
  "Staravia": 397,
  "Staraptor": 398,
  "Bidoof": 399,
  "Bibarel": 400,
  "Kricketot": 401,
  "Kricketune": 402,
  "Shinx": 403,
  "Luxio": 404,
  "Luxray": 405,
  "Budew": 406,
  "Roserade": 407,
  "Cranidos": 408,
  "Rampardos": 409,
  "Shieldon": 410,
  "Bastiodon": 411,
  "Burmy": 412,
  "Wormadam": 413,
  "Mothim": 414,
  "Combee": 415,
  "Vespiquen": 416,
  "Pachirisu": 417,
  "Buizel": 418,
  "Floatzel": 419,
  "Cherubi": 420,
  "Cherrim": 421,
  "Shellos": 422,
  "Gastrodon": 423,
  "Ambipom": 424,
  "Drifloon": 425,
  "Drifblim": 426,
  "Buneary": 427,
  "Lopunny": 428,
  "Mismagius": 429,
  "Honchkrow": 430,
  "Glameow": 431,
  "Purugly": 432,
  "Chingling": 433,
  "Stunky": 434,
  "Skuntank": 435,
  "Bronzor": 436,
  "Bronzong": 437,
  "Bonsly": 438,
  "Mime Jr.": 439,
  "Happiny": 440,
  "Chatot": 441,
  "Spiritomb": 442,
  "Gible": 443,
  "Gabite": 444,
  "Garchomp": 445,
  "Munchlax": 446,
  "Riolu": 447,
  "Lucario": 448,
  "Hippopotas": 449,
  "Hippowdon": 450,
  "Skorupi": 451,
  "Drapion": 452,
  "Croagunk": 453,
  "Toxicroak": 454,
  "Carnivine": 455,
  "Finneon": 456,
  "Lumineon": 457,
  "Mantyke": 458,
  "Snover": 459,
  "Abomasnow": 460,
  "Weavile": 461,
  "Magnezone": 462,
  "Lickilicky": 463,
  "Rhyperior": 464,
  "Tangrowth": 465,
  "Electivire": 466,
  "Magmortar": 467,
  "Togekiss": 468,
  "Yanmega": 469,
  "Leafeon": 470,
  "Glaceon": 471,
  "Gliscor": 472,
  "Mamoswine": 473,
  "Porygon-Z": 474,
  "Gallade": 475,
  "Probopass": 476,
  "Dusknoir": 477,
  "Froslass": 478,
  "Rotom": 479,
  "Snivy": 495,
  "Servine": 496,
  "Serperior": 497,
  "Tepig": 498,
  "Pignite": 499,
  "Emboar": 500,
  "Oshawott": 501,
  "Dewott": 502,
  "Samurott": 503,
  "Patrat": 504,
  "Watchog": 505,
  "Lillipup": 506,
  "Herdier": 507,
  "Stoutland": 508,
  "Purrloin": 509,
  "Liepard": 510,
  "Pansage": 511,
  "Simisage": 512,
  "Pansear": 513,
  "Simisear": 514,
  "Panpour": 515,
  "Simipour": 516,
  "Munna": 517,
  "Musharna": 518,
  "Pidove": 519,
  "Tranquill": 520,
  "Unfezant": 521,
  "Blitzle": 522,
  "Zebstrika": 523,
  "Roggenrola": 524,
  "Boldore": 525,
  "Gigalith": 526,
  "Woobat": 527,
  "Swoobat": 528,
  "Drilbur": 529,
  "Excadrill": 530,
  "Audino": 531,
  "Timburr": 532,
  "Gurdurr": 533,
  "Conkeldurr": 534,
  "Tympole": 535,
  "Palpitoad": 536,
  "Seismitoad": 537,
  "Throh": 538,
  "Sawk": 539,
  "Sewaddle": 540,
  "Swadloon": 541,
  "Leavanny": 542,
  "Venipede": 543,
  "Whirlipede": 544,
  "Scolipede": 545,
  "Cottonee": 546,
  "Whimsicott": 547,
  "Petilil": 548,
  "Lilligant": 549,
  "Basculin": 550,
  "Sandile": 551,
  "Krokorok": 552,
  "Krookodile": 553,
  "Darumaka": 554,
  "Darmanitan": 555,
  "Maractus": 556,
  "Dwebble": 557,
  "Crustle": 558,
  "Scraggy": 559,
  "Scrafty": 560,
  "Sigilyph": 561,
  "Yamask": 562,
  "Cofagrigus": 563,
  "Tirtouga": 564,
  "Carracosta": 565,
  "Archen": 566,
  "Archeops": 567,
  "Trubbish": 568,
  "Garbodor": 569,
  "Zorua": 570,
  "Zoroark": 571,
  "Minccino": 572,
  "Cinccino": 573,
  "Gothita": 574,
  "Gothorita": 575,
  "Gothitelle": 576,
  "Solosis": 577,
  "Duosion": 578,
  "Reuniclus": 579,
  "Ducklett": 580,
  "Swanna": 581,
  "Vanillite": 582,
  "Vanillish": 583,
  "Vanilluxe": 584,
  "Deerling": 585,
  "Sawsbuck": 586,
  "Emolga": 587,
  "Karrablast": 588,
  "Escavalier": 589,
  "Foongus": 590,
  "Amoonguss": 591,
  "Frillish": 592,
  "Jellicent": 593,
  "Alomomola": 594,
  "Joltik": 595,
  "Galvantula": 596,
  "Ferroseed": 597,
  "Ferrothorn": 598,
  "Klink": 599,
  "Klang": 600,
  "Klinklang": 601,
  "Tynamo": 602,
  "Eelektrik": 603,
  "Eelektross": 604,
  "Elgyem": 605,
  "Beheeyem": 606,
  "Litwick": 607,
  "Lampent": 608,
  "Chandelure": 609,
  "Axew": 610,
  "Fraxure": 611,
  "Haxorus": 612,
  "Cubchoo": 613,
  "Beartic": 614,
  "Cryogonal": 615,
  "Shelmet": 616,
  "Accelgor": 617,
  "Stunfisk": 618,
  "Mienfoo": 619,
  "Mienshao": 620,
  "Druddigon": 621,
  "Golett": 622,
  "Golurk": 623,
  "Pawniard": 624,
  "Bisharp": 625,
  "Bouffalant": 626,
  "Rufflet": 627,
  "Braviary": 628,
  "Vullaby": 629,
  "Mandibuzz": 630,
  "Heatmor": 631,
  "Durant": 632,
  "Deino": 633,
  "Zweilous": 634,
  "Hydreigon": 635,
  "Larvesta": 636,
  "Volcarona": 637
};

const MEDALS = [
  {
    num: 1,
    label: "1.ª medalla",
    pokemon: "Caterpie, Weedle, Rattata, Spearow, Pidgey, Sentret, Hoothoot, Ledyba, Spinarak, Hoppip, Zigzagoon, Wurmple, Poochyena, Seedot, Wingull, Bidoof, Starly, Kricketot, Shinx, Budew, Patrat, Lillipup, Purrloin, Pidove, Blitzle, Pichu, Magikarp, Ralts, Slakoth, Trapinch, Feebas, Cleffa, Igglybuff, Unown, Burmy, Surskit, Shroomish, Skitty, Aron, Volbeat, Illumise, Wailmer, Cacnea, Wynaut, Spheal, Clamperl, Sunkern, Metapod, Kakuna, Silcoon, Cascoon, Kricketune, Butterfree, Beedrill, Beautifly, Dustox, Azurill"
  },
  {
    num: 2,
    label: "2.ª medalla",
    pokemon: "Ekans, Sandshrew, Zubat, Oddish, Paras, Poliwag, Abra, Machop, Bellsprout, Tentacool, Geodude, Slowpoke, Magnemite, Koffing, Voltorb, Krabby, Tangela, Mareep, Wooper, Dunsparce, Snubbull, Swinub, Pineco, Shuckle, Teddiursa, Remoraid, Delibird, Aipom, Qwilfish, Houndour, Slugma, Corsola, Lotad, Nincada, Whismur, Makuhita, Electrike, Gulpin, Numel, Carvanha, Spoink, Swablu, Barboach, Corphish, Baltoy, Lileep, Anorith, Shuppet, Chimecho, Snorunt, Buizel, Shellos, Buneary, Bronzor, Pachirisu, Stunky, Mime Jr., Happiny, Skorupi, Croagunk, Finneon, Snover, Cherubi, Drifloon, Glameow, Chingling, Munna, Roggenrola, Woobat, Timburr, Tympole, Venipede, Cottonee, Petilil, Sandile, Darumaka, Dwebble, Scraggy, Trubbish, Minccino, Yamask, Zorua, Gothita, Solosis, Ducklett, Vanillite, Deerling, Emolga, Karrablast, Shelmet, Foongus, Frillish, Joltik, Ferroseed, Klink, Tynamo, Elgyem, Cubchoo, Mienfoo, Golett, Pawniard, Rufflet, Vullaby, Pidgeotto, Raticate, Fearow, Skiploom, Flaaffy, Lombre, Nuzleaf, Loudred, Staravia, Luxio, Herdier, Tranquill, Pikachu, Combee, Nidoran♀, Nidoran♂, Chinchou, Taillow, Plusle, Minun, Pansage, Pansear, Panpour, Drilbur, Sewaddle, Smoochum, Elekid, Magby, Bonsly, Farfetch'd, Doduo, Seel, Grimer, Drowzee, Cubone, Goldeen, Mankey, Duskull, Mothim, Watchog, Vulpix, Jigglypuff, Venonat, Diglett, Meowth, Psyduck, Horsea, Nosepass, Swadloon, Liepard, Furret, Noctowl, Ledian, Ariados, Natu, Marill, Sunflora, Tyrogue, Linoone, Masquerain, Delcatty, Spinda, Castform, Luvdisc, Bibarel, Wormadam"
  },
  {
    num: 3,
    label: "3.ª medalla",
    pokemon: "Girafarig, Torkoal, Zangoose, Seviper, Lunatone, Solrock, Tropius, Carnivine, Tirtouga, Archen, Alomomola, Stunfisk, Vigoroth, Audino, Throh, Sawk, Basculin, Maractus, Absol, Skarmory, Litwick, Yanma, Murkrow, Misdreavus, Gligar, Phanpy, Sableye, Mawile, Meditite, Nidorina, Nidorino, Clefairy, Ponyta, Shellder, Gastly, Onix, Hitmonlee, Hitmonchan, Rhyhorn, Staryu, Mr. Mime, Jynx, Eevee, Porygon, Omanyte, Kabuto, Togepi, Togetic, Riolu, Hippopotas, Mantyke, Arbok, Sandslash, Golbat, Gloom, Poliwhirl, Kadabra, Weepinbell, Graveler, Haunter, Kirlia, Quagsire, Granbull, Roselia, Gurdurr, Palpitoad, Whirlipede, Mightyena, Munchlax, Lickitung, Exeggcute, Growlithe, Cranidos, Shieldon, Sudowoodo, Wobbuffet, Stantler, Swellow, Pelipper, Ninjask, Shedinja, Kecleon, Chatot, Ditto, Cherrim"
  },
  {
    num: 4,
    label: "4.ª medalla",
    pokemon: "Cryogonal, Bouffalant, Heatmor, Durant, Escavalier, Druddigon, Rotom, Sigilyph, Scyther, Electabuzz, Magmar, Pinsir, Tauros, Machoke, Krokorok, Raichu, Venomoth, Dugtrio, Persian, Primeape, Hypno, Kingler, Electrode, Marowak, Lanturn, Xatu, Azumarill, Jumpluff, Forretress, Steelix, Sneasel, Ursaring, Octillery, Mantine, Houndoom, Donphan, Smeargle, Hitmontop, Miltank, Ludicolo, Shiftry, Breloom, Hariyama, Manectric, Roserade, Swalot, Sharpedo, Whiscash, Crawdaunt, Huntail, Gorebyss, Relicanth, Floatzel, Gastrodon, Ambipom, Drifblim, Lopunny, Mismagius, Spiritomb, Lumineon, Zebstrika, Boldore, Swoobat, Scolipede, Whimsicott, Lilligant, Zoroark, Vespiquen, Simisage, Simisear, Simipour, Musharna, Leavanny, Cinccino, Accelgor, Parasect, Wigglytuff"
  },
  {
    num: 5,
    label: "5.ª medalla",
    pokemon: "Seadra, Aerodactyl, Piloswine, Sealeo, Lairon, Gothorita, Duosion, Golduck, Dewgong, Seaking, Crobat, Espeon, Umbreon, Vaporeon, Jolteon, Flareon, Glaceon, Leafeon, Gliscor, Heracross, Camerupt, Grumpig, Cacturne, Honchkrow, Bronzong, Lucario, Stoutland, Unfezant, Conkeldurr, Crustle, Cofagrigus, Sawsbuck, Excadrill, Lapras, Gyarados, Snorlax, Arcanine, Poliwrath, Politoed, Machamp, Victreebel, Golem, Slowking, Magneton, Cloyster, Exeggutor, Chansey, Kangaskhan, Porygon2, Gardevoir, Milotic, Froslass, Starmie, Nidoking, Nidoqueen, Clefable, Ninetales, Vileplume, Bellossom, Ampharos, Dodrio, Tentacruel, Luxray, Bastiodon, Skuntank, Lickilicky, Probopass, Gigalith, Vibrava"
  },
  {
    num: 6,
    label: "6.ª medalla",
    pokemon: "Amoonguss, Dusclops, Klang, Lampent, Vanillish, Eelektrik, Jellicent, Muk, Magcargo, Exploud, Medicham, Wailord, Altaria, Claydol, Cradily, Armaldo, Banette, Glalie, Walrein, Purugly, Drapion, Toxicroak, Abomasnow, Seismitoad, Darmanitan, Scrafty, Carracosta, Archeops, Reuniclus, Swanna, Vanilluxe, Galvantula, Ferrothorn, Eelektross, Beheeyem, Beartic, Mienshao, Golurk, Bisharp, Braviary, Mandibuzz, Krookodile, Garbodor, Gothitelle, Alakazam, Rapidash, Slowbro, Gengar, Rhydon, Scizor, Kingdra, Blissey, Slaking, Aggron, Omastar, Kabutops, Tangrowth, Magnezone, Rhyperior, Electivire, Magmortar, Togekiss, Weavile, Mamoswine, Gallade, Dusknoir, Porygon-Z, Chandelure, Klinklang, Pidgeot, Weezing, Staraptor, Rampardos, Hippowdon, Yanmega, Flygon"
  },
  {
    num: 7,
    label: "7.ª medalla",
    pokemon: "Bulbasaur, Ivysaur, Venusaur, Charmander, Charmeleon, Charizard, Squirtle, Wartortle, Blastoise, Chikorita, Bayleef, Meganium, Cyndaquil, Quilava, Typhlosion, Totodile, Croconaw, Feraligatr, Treecko, Grovyle, Sceptile, Torchic, Combusken, Blaziken, Mudkip, Marshtomp, Swampert, Turtwig, Grotle, Torterra, Chimchar, Monferno, Infernape, Piplup, Prinplup, Empoleon, Snivy, Servine, Serperior, Tepig, Pignite, Emboar, Oshawott, Dewott, Samurott"
  },
  {
    num: 8,
    label: "8.ª medalla",
    pokemon: "Axew, Fraxure, Haxorus, Dratini, Dragonair, Dragonite, Larvitar, Pupitar, Tyranitar, Bagon, Shelgon, Salamence, Beldum, Metang, Metagross, Gible, Gabite, Garchomp, Deino, Zweilous, Hydreigon, Larvesta, Volcarona"
  }
];

// Cada línea es un camino completo hasta una evolución final.
// Las variantes (Eevee, Ralts...) tienen un camino por cada evolución final.
// Los Pokémon que no aparecen acá no evolucionan.
const EVOLUTION_PATHS = `
Bulbasaur>Ivysaur>Venusaur
Charmander>Charmeleon>Charizard
Squirtle>Wartortle>Blastoise
Caterpie>Metapod>Butterfree
Weedle>Kakuna>Beedrill
Pidgey>Pidgeotto>Pidgeot
Rattata>Raticate
Spearow>Fearow
Ekans>Arbok
Pichu>Pikachu>Raichu
Sandshrew>Sandslash
Nidoran♀>Nidorina>Nidoqueen
Nidoran♂>Nidorino>Nidoking
Cleffa>Clefairy>Clefable
Vulpix>Ninetales
Igglybuff>Jigglypuff>Wigglytuff
Zubat>Golbat>Crobat
Oddish>Gloom>Vileplume
Oddish>Gloom>Bellossom
Paras>Parasect
Venonat>Venomoth
Diglett>Dugtrio
Meowth>Persian
Psyduck>Golduck
Mankey>Primeape
Growlithe>Arcanine
Poliwag>Poliwhirl>Poliwrath
Poliwag>Poliwhirl>Politoed
Abra>Kadabra>Alakazam
Machop>Machoke>Machamp
Bellsprout>Weepinbell>Victreebel
Tentacool>Tentacruel
Geodude>Graveler>Golem
Ponyta>Rapidash
Slowpoke>Slowbro
Slowpoke>Slowking
Magnemite>Magneton>Magnezone
Doduo>Dodrio
Seel>Dewgong
Grimer>Muk
Shellder>Cloyster
Gastly>Haunter>Gengar
Onix>Steelix
Drowzee>Hypno
Krabby>Kingler
Voltorb>Electrode
Exeggcute>Exeggutor
Cubone>Marowak
Tyrogue>Hitmonlee
Tyrogue>Hitmonchan
Tyrogue>Hitmontop
Lickitung>Lickilicky
Koffing>Weezing
Rhyhorn>Rhydon>Rhyperior
Happiny>Chansey>Blissey
Tangela>Tangrowth
Horsea>Seadra>Kingdra
Goldeen>Seaking
Staryu>Starmie
Mime Jr.>Mr. Mime
Scyther>Scizor
Smoochum>Jynx
Elekid>Electabuzz>Electivire
Magby>Magmar>Magmortar
Magikarp>Gyarados
Eevee>Vaporeon
Eevee>Jolteon
Eevee>Flareon
Eevee>Espeon
Eevee>Umbreon
Eevee>Leafeon
Eevee>Glaceon
Porygon>Porygon2>Porygon-Z
Omanyte>Omastar
Kabuto>Kabutops
Munchlax>Snorlax
Dratini>Dragonair>Dragonite
Chikorita>Bayleef>Meganium
Cyndaquil>Quilava>Typhlosion
Totodile>Croconaw>Feraligatr
Sentret>Furret
Hoothoot>Noctowl
Ledyba>Ledian
Spinarak>Ariados
Chinchou>Lanturn
Togepi>Togetic>Togekiss
Natu>Xatu
Mareep>Flaaffy>Ampharos
Azurill>Marill>Azumarill
Bonsly>Sudowoodo
Hoppip>Skiploom>Jumpluff
Aipom>Ambipom
Sunkern>Sunflora
Yanma>Yanmega
Wooper>Quagsire
Murkrow>Honchkrow
Misdreavus>Mismagius
Wynaut>Wobbuffet
Pineco>Forretress
Gligar>Gliscor
Snubbull>Granbull
Sneasel>Weavile
Teddiursa>Ursaring
Slugma>Magcargo
Swinub>Piloswine>Mamoswine
Remoraid>Octillery
Mantyke>Mantine
Houndour>Houndoom
Phanpy>Donphan
Larvitar>Pupitar>Tyranitar
Treecko>Grovyle>Sceptile
Torchic>Combusken>Blaziken
Mudkip>Marshtomp>Swampert
Poochyena>Mightyena
Zigzagoon>Linoone
Wurmple>Silcoon>Beautifly
Wurmple>Cascoon>Dustox
Lotad>Lombre>Ludicolo
Seedot>Nuzleaf>Shiftry
Taillow>Swellow
Wingull>Pelipper
Ralts>Kirlia>Gardevoir
Ralts>Kirlia>Gallade
Surskit>Masquerain
Shroomish>Breloom
Slakoth>Vigoroth>Slaking
Nincada>Ninjask
Nincada>Shedinja
Whismur>Loudred>Exploud
Makuhita>Hariyama
Nosepass>Probopass
Skitty>Delcatty
Aron>Lairon>Aggron
Meditite>Medicham
Electrike>Manectric
Budew>Roselia>Roserade
Gulpin>Swalot
Carvanha>Sharpedo
Wailmer>Wailord
Numel>Camerupt
Spoink>Grumpig
Trapinch>Vibrava>Flygon
Cacnea>Cacturne
Swablu>Altaria
Barboach>Whiscash
Corphish>Crawdaunt
Baltoy>Claydol
Lileep>Cradily
Anorith>Armaldo
Feebas>Milotic
Shuppet>Banette
Duskull>Dusclops>Dusknoir
Chingling>Chimecho
Snorunt>Glalie
Snorunt>Froslass
Spheal>Sealeo>Walrein
Clamperl>Huntail
Clamperl>Gorebyss
Bagon>Shelgon>Salamence
Beldum>Metang>Metagross
Turtwig>Grotle>Torterra
Chimchar>Monferno>Infernape
Piplup>Prinplup>Empoleon
Starly>Staravia>Staraptor
Bidoof>Bibarel
Kricketot>Kricketune
Shinx>Luxio>Luxray
Cranidos>Rampardos
Shieldon>Bastiodon
Burmy>Wormadam
Burmy>Mothim
Combee>Vespiquen
Buizel>Floatzel
Cherubi>Cherrim
Shellos>Gastrodon
Drifloon>Drifblim
Buneary>Lopunny
Glameow>Purugly
Stunky>Skuntank
Bronzor>Bronzong
Gible>Gabite>Garchomp
Riolu>Lucario
Hippopotas>Hippowdon
Skorupi>Drapion
Croagunk>Toxicroak
Finneon>Lumineon
Snover>Abomasnow
Snivy>Servine>Serperior
Tepig>Pignite>Emboar
Oshawott>Dewott>Samurott
Patrat>Watchog
Lillipup>Herdier>Stoutland
Purrloin>Liepard
Pansage>Simisage
Pansear>Simisear
Panpour>Simipour
Munna>Musharna
Pidove>Tranquill>Unfezant
Blitzle>Zebstrika
Roggenrola>Boldore>Gigalith
Woobat>Swoobat
Drilbur>Excadrill
Timburr>Gurdurr>Conkeldurr
Tympole>Palpitoad>Seismitoad
Sewaddle>Swadloon>Leavanny
Venipede>Whirlipede>Scolipede
Cottonee>Whimsicott
Petilil>Lilligant
Sandile>Krokorok>Krookodile
Darumaka>Darmanitan
Dwebble>Crustle
Scraggy>Scrafty
Yamask>Cofagrigus
Tirtouga>Carracosta
Archen>Archeops
Trubbish>Garbodor
Zorua>Zoroark
Minccino>Cinccino
Gothita>Gothorita>Gothitelle
Solosis>Duosion>Reuniclus
Ducklett>Swanna
Vanillite>Vanillish>Vanilluxe
Deerling>Sawsbuck
Karrablast>Escavalier
Foongus>Amoonguss
Frillish>Jellicent
Joltik>Galvantula
Ferroseed>Ferrothorn
Klink>Klang>Klinklang
Tynamo>Eelektrik>Eelektross
Elgyem>Beheeyem
Litwick>Lampent>Chandelure
Axew>Fraxure>Haxorus
Cubchoo>Beartic
Shelmet>Accelgor
Mienfoo>Mienshao
Golett>Golurk
Pawniard>Bisharp
Rufflet>Braviary
Vullaby>Mandibuzz
Deino>Zweilous>Hydreigon
Larvesta>Volcarona
`.trim().split(/\r?\n/).map(path => path.split(">"));
