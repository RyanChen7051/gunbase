/* =====================================================================
   GunBase — firearm-parts platform series (sub-categories)
   ---------------------------------------------------------------------
   The "Firearm Parts" tab is organised by weapon family, the way a
   gunsmith or an armorer actually buys parts: pick the platform first
   (AR-15, AK, Glock …), then the part. Each entry is a browse target,
   not a sellable SKU: a product joins a series through `series: "ar15"`.

   Fields
     id     stable deep-link token  → #accessories/ar15
     group  wall grouping           → one of GUNBASE_SERIES_GROUPS
     name   {en, zh} display name   → other languages reuse en, zh-TW is
                                      converted from zh by the S2T map
     aka    model aliases, searchable and shown as the sub-line
   ===================================================================== */
window.GUNBASE_SERIES_GROUPS = [
  { id: "rifle",    key: "sg_g_rifle"    },
  { id: "smg",      key: "sg_g_smg"      },
  { id: "sniper",   key: "sg_g_sniper"   },
  { id: "shotgun",  key: "sg_g_shotgun"  },
  { id: "launcher", key: "sg_g_launcher" },
  { id: "mg",       key: "sg_g_mg"       },
  { id: "pistol",   key: "sg_g_pistol"   }
];

/* ---------------------------------------------------------------------
   Full parts sets — used when a platform is common enough that buyers
   expect the whole exploded view, not a six-item summary.
   `parts: "<setId>"` on a series points here; the shelf then renders one
   titled group per assembly. Item ids map to `pr_<id>` in i18n-series.js.
   --------------------------------------------------------------------- */
window.GUNBASE_PARTSETS = {
  ar: {
    groups: [
      { key: "pg_upper", items: [
        "upper", "barrel", "barrel_nut", "gas_block", "gas_tube",
        "muzzle", "handguard", "charging_handle", "port_cover", "forward_assist"
      ] },
      { key: "pg_bcg", items: [
        "bcg", "bolt", "firing_pin", "cam_pin", "extractor", "ejector"
      ] },
      { key: "pg_lower", items: [
        "lower", "trigger", "safety", "mag_catch", "bolt_catch",
        "grip", "buffer_tube", "buffer", "stock", "lpk"
      ] },
      { key: "pg_feed", items: [
        "magazine", "sling_mount"
      ] }
    ]
  }
};

window.GUNBASE_SERIES = [
  /* ---------- rifle platforms ---------- */
  { id: "ar15",   group: "rifle", parts: "ar", name: { en: "AR-15 / M4",              zh: "AR-15 / M4 系列" },        aka: "AR-15 · M4 · M16 · AR9" },
  { id: "ar10",   group: "rifle", parts: "ar", name: { en: "AR-10 / LR-308",          zh: "AR-10 / LR-308 系列" },    aka: "AR-10 · LR-308 · SR-25" },
  { id: "ak",     group: "rifle", name: { en: "AK Series",               zh: "AK 系列" },                aka: "AK-47 · AKM · AK-74 · AK-12 · RPK" },
  { id: "hk416",  group: "rifle", name: { en: "HK416 / HK417",           zh: "HK416 / HK417 系列" },     aka: "HK416 · HK417 · MR556" },
  { id: "scar",   group: "rifle", name: { en: "FN SCAR",                 zh: "FN SCAR 系列" },           aka: "SCAR-L · SCAR-H · 16S · 17S" },
  { id: "mcx",    group: "rifle", name: { en: "SIG MCX / SPEAR",         zh: "SIG MCX / SPEAR 系列" },   aka: "MCX · Virtus · SPEAR-LT" },
  { id: "aug",    group: "rifle", name: { en: "Steyr AUG",               zh: "Steyr AUG 系列" },         aka: "AUG A1 · A2 · A3 · A3 M1" },
  { id: "tavor",  group: "rifle", name: { en: "IWI Tavor",               zh: "IWI Tavor 系列" },         aka: "Tavor 21 · X95 · TS12" },
  { id: "bren",   group: "rifle", name: { en: "CZ Bren 2",               zh: "CZ Bren 2 系列" },         aka: "Bren 2 Ms · Bren 2 BR" },
  { id: "galil",  group: "rifle", name: { en: "IWI Galil",               zh: "IWI Galil 系列" },         aka: "Galil ARM · SAR · ACE 21 / 22 / 31 / 32" },
  { id: "fal",    group: "rifle", name: { en: "FN FAL",                  zh: "FN FAL 系列" },            aka: "FAL · L1A1 · SA58" },

  /* ---------- submachine guns ---------- */
  { id: "mp5",    group: "smg",   name: { en: "HK MP5",                  zh: "HK MP5 系列" },            aka: "MP5 · MP5K · MP5SD · SP5" },
  { id: "mpx",    group: "smg",   name: { en: "SIG MPX",                 zh: "SIG MPX 系列" },           aka: "MPX · MPX-K · Copperhead" },
  { id: "vector", group: "smg",   name: { en: "KRISS Vector",            zh: "KRISS Vector 系列" },      aka: "Vector SDP · SBR · Gen II" },
  { id: "uzi",    group: "smg",   name: { en: "IMI UZI",                 zh: "IMI UZI 系列" },           aka: "UZI · Mini UZI · Micro UZI" },
  { id: "p90",    group: "smg",   name: { en: "FN P90",                  zh: "FN P90 系列" },            aka: "P90 · PS90 · P90 TR" },
  { id: "evo3",   group: "smg",   name: { en: "CZ Scorpion EVO 3",       zh: "CZ Scorpion EVO 3 系列" }, aka: "EVO 3 A1 · S1 · Micro" },

  /* ---------- sniper / precision ---------- */
  { id: "r700",   group: "sniper", name: { en: "Remington 700",          zh: "Remington 700 系列" },     aka: "700 · 700P · M24 · M40" },
  { id: "ai",     group: "sniper", name: { en: "Accuracy International", zh: "Accuracy International 系列" }, aka: "AT · AX · AXMC · AW" },
  { id: "barrett",group: "sniper", name: { en: "Barrett M82 / M107",     zh: "Barrett M82 / M107 系列" }, aka: "M82A1 · M107 · MRAD" },
  { id: "trg",    group: "sniper", name: { en: "Sako TRG",               zh: "Sako TRG 系列" },          aka: "TRG 22 · TRG 42 · TRG M10" },
  { id: "tikka",  group: "sniper", name: { en: "Tikka T3x",              zh: "Tikka T3x 系列" },         aka: "T3 · T3x · TAC A1" },
  { id: "rpr",    group: "sniper", name: { en: "Ruger Precision",        zh: "Ruger Precision 系列" },   aka: "RPR · Precision Rimfire" },

  /* ---------- shotguns ---------- */
  { id: "rem870", group: "shotgun", name: { en: "Remington 870",         zh: "Remington 870 系列" },     aka: "870 · 870P · 870 Express" },
  { id: "m500",   group: "shotgun", name: { en: "Mossberg 500 / 590",    zh: "Mossberg 500 / 590 系列" }, aka: "500 · 590 · 590A1 · Shockwave" },
  { id: "benm4",  group: "shotgun", name: { en: "Benelli M4",            zh: "Benelli M4 系列" },        aka: "M4 · M1014 · M2 · M3" },
  { id: "b1301",  group: "shotgun", name: { en: "Beretta 1301",          zh: "Beretta 1301 系列" },      aka: "1301 · A300 · 1301 Tactical" },
  { id: "ksg",    group: "shotgun", name: { en: "Kel-Tec KSG",           zh: "Kel-Tec KSG 系列" },       aka: "KSG · KS7 · RDB" },

  /* ---------- grenade launchers ---------- */
  { id: "m203",   group: "launcher", name: { en: "M203",                 zh: "M203 系列" },              aka: "M203 · M203A1 · M203A2" },
  { id: "m320",   group: "launcher", name: { en: "HK M320 / AG36",       zh: "HK M320 / AG36 系列" },    aka: "M320 · AG36 · G36 UGL" },
  { id: "mk19",   group: "launcher", name: { en: "Mk 19 AGL",            zh: "Mk 19 系列" },             aka: "Mk 19 Mod 3 · Mk 47 Striker" },
  { id: "mgl",    group: "launcher", name: { en: "Milkor MGL",           zh: "Milkor MGL 系列" },        aka: "MGL · M32A1" },
  { id: "gp25",   group: "launcher", name: { en: "GP-25 / GP-30",        zh: "GP-25 / GP-30 系列" },     aka: "GP-25 · GP-30 · GP-34" },

  /* ---------- machine guns ---------- */
  { id: "m249",   group: "mg",    name: { en: "M249 / Minimi",           zh: "M249 / Minimi 系列" },     aka: "M249 · Minimi · M249S" },
  { id: "m240",   group: "mg",    name: { en: "M240 / MAG",              zh: "M240 / MAG 系列" },        aka: "M240B · M240L · MAG 58" },
  { id: "pkm",    group: "mg",    name: { en: "PKM",                     zh: "PKM 系列" },               aka: "PKM · PKP Pecheneg · PK" },
  { id: "m60",    group: "mg",    name: { en: "M60",                     zh: "M60 系列" },               aka: "M60 · M60E4 · M60E6" },

  /* ---------- pistol platforms (top market shares + requested brands) ---------- */
  { id: "glock",   group: "pistol", name: { en: "Glock",                 zh: "格洛克 Glock 系列" },      aka: "G17 · G19 · G19X · G43X · G45 · G48" },
  { id: "sigp",    group: "pistol", name: { en: "SIG Sauer",             zh: "SIG Sauer 系列" },         aka: "P320 · P365 · P226 · P229 · P938" },
  { id: "sw",      group: "pistol", name: { en: "Smith & Wesson",        zh: "史密斯韦森 S&W 系列" },    aka: "M&P 9 · Shield Plus · M&P 2.0 · SD9" },
  { id: "ruger",   group: "pistol", name: { en: "Ruger",                 zh: "鲁格 Ruger 系列" },        aka: "SR9 · Security-9 · EC9s · LCP II · Mark IV" },
  { id: "spring",  group: "pistol", name: { en: "Springfield Armory",    zh: "春田 Springfield 系列" },  aka: "XD · XD-M · Hellcat · Echelon · 1911" },
  { id: "beretta", group: "pistol", name: { en: "Beretta",               zh: "伯莱塔 Beretta 系列" },    aka: "92FS · M9 · PX4 · APX · 92X" },
  { id: "walther", group: "pistol", name: { en: "Walther",               zh: "瓦尔特 Walther 系列" },    aka: "PDP · PPQ · PPS · CCP · PK380" },
  { id: "hkp",     group: "pistol", name: { en: "Heckler & Koch",        zh: "黑克勒-科赫 HK 系列" },    aka: "USP · P30 · VP9 · HK45 · SFP9" },
  { id: "czp",     group: "pistol", name: { en: "CZ",                    zh: "CZ 系列" },                aka: "75 · 75B · P-07 · P-10 C · Shadow 2" },
  { id: "colt",    group: "pistol", name: { en: "Colt",                  zh: "柯尔特 Colt 系列" },       aka: "1911 · Government · Python · King Cobra" },
  { id: "browning",group: "pistol", name: { en: "Browning",              zh: "勃朗宁 Browning 系列" },   aka: "Hi-Power · 1911-380 · Buck Mark" },
  { id: "kimber",  group: "pistol", name: { en: "Kimber",                zh: "金伯 Kimber 系列" },       aka: "1911 Custom · Micro 9 · K6s" }
];
