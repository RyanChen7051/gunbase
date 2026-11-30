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
     parts  optional key into GUNBASE_PARTSETS → the shelf lists that
            platform's real assemblies instead of a six-item summary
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
   Full parts sets — the shelf for a platform that buyers strip down to
   components. Every set is written against the real gun, not a template:
   a roller-delayed MP5 lists its locking piece and rollers, a 1911 lists
   its barrel bushing and link, a P320 lists its fire control unit, an
   AR-15 lists the buffer and action spring that a piston gun does not
   have. `parts: "<setId>"` on a series points here; item ids map to
   `pr_<id>` (shared legacy vocabulary) or to the platform vocabulary in
   js/i18n-parts.js.
   --------------------------------------------------------------------- */
window.GUNBASE_PARTSETS = (function () {
  function g(key, items) { return { key: key, items: items }; }
  function set(groups) { return { groups: groups }; }

  // Parts that fit essentially every AK generation, so they live in one
  // shared group instead of being repeated under each branch.
  var AK_COMMON = [
    "dust_cover", "recoil_spring", "trigger", "safety",
    "mag_catch", "grip", "sling_mount", "cleaning_kit"
  ];
  // The AK-12 already ships a railed top cover and an ambidextrous selector,
  // so listing the plain versions beside them would show the same part twice.
  var AK_COMMON_AK12 = AK_COMMON.filter(function (k) {
    return k !== "dust_cover" && k !== "safety";
  });
  function akSet(core, common) {
    return set([
      g("pg_ak_core", core),
      g("pg_ak_common", common || AK_COMMON)
    ]);
  }

  return {
    /* ================= AR pattern ================= */
    ar: set([
      g("pg_upper", [
        "upper", "barrel", "barrel_nut", "gas_block", "gas_tube",
        "muzzle", "handguard", "charging_handle", "port_cover", "forward_assist"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "cam_pin", "extractor", "ejector"]),
      g("pg_lower", [
        "lower", "trigger", "safety", "mag_catch", "bolt_catch",
        "grip", "buffer_tube", "buffer", "stock", "lpk"
      ]),
      g("pg_feed", ["magazine", "sling_mount"])
    ]),

    /* ================= AK family (by generation) ================= */
    // 7.62x39, milled Type 3 through stamped AKM and its clones (Type 56,
    // M70, WASR, AMD-65).
    ak47: akSet([
      "barrel", "receiver", "carrier", "bolt", "firing_pin", "extractor",
      "gas_block", "gas_tube", "gas_piston", "magazine", "muzzle", "handguard", "stock"
    ]),
    // 5.45x39 with the long two-chamber brake; AKS-74U shares the caliber
    // but takes the short handguard and the side-folding triangle stock.
    ak74: akSet([
      "barrel", "receiver", "carrier", "bolt", "firing_pin", "extractor",
      "gas_block", "gas_tube", "gas_piston", "magazine", "muzzle_brake",
      "handguard", "folding_stock"
    ]),
    // Export family in 5.56 / 5.45 / 7.62 with polymer furniture and the
    // 4.5 mm side-folding telescoping stock.
    ak100: akSet([
      "barrel", "receiver", "carrier", "bolt", "firing_pin", "extractor",
      "gas_block", "gas_tube", "magazine", "muzzle", "handguard", "telescoping_stock"
    ]),
    // Current Russian issue: railed top cover, M-LOK handguard, ambi safety.
    ak12: akSet([
      "barrel", "receiver", "carrier", "bolt", "firing_pin", "extractor",
      "gas_block", "gas_tube", "magazine", "muzzle", "handguard",
      "telescoping_stock", "rail_dust_cover", "ambi_safety"
    ], AK_COMMON_AK12),
    // Squad automatic: long barrel, bipod and the 40/45-round magazine.
    rpk: akSet([
      "barrel", "receiver", "carrier", "bolt", "firing_pin", "extractor",
      "gas_block", "gas_tube", "gas_piston", "extended_mag", "bipod", "stock"
    ]),

    /* ================= piston rifles ================= */
    // Short-stroke piston AR: no gas tube into the receiver, and the buffer
    // is short — the guide rod does the work the buffer tube does on a DI gun.
    hk416: set([
      g("pg_upper", [
        "upper", "barrel", "gas_block", "gas_piston", "op_rod",
        "handguard", "muzzle", "charging_handle"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor", "cam_pin"]),
      g("pg_lower", ["lower", "trigger", "safety", "mag_catch", "grip", "buffer", "stock"]),
      g("pg_feed", ["magazine", "bolt_catch", "sling_mount"])
    ]),
    // SCAR: monolithic receiver, gas regulator at the front, side-folding
    // telescoping stock — no separate upper/lower.
    scar: set([
      g("pg_upper", [
        "receiver", "barrel", "gas_block", "gas_piston", "gas_regulator",
        "handguard", "muzzle", "charging_handle"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor"]),
      g("pg_lower", ["trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // MCX keeps its twin recoil springs inside the upper, which is why the
    // spring sits in the bolt group and not in a buffer tube.
    mcx: set([
      g("pg_upper", [
        "upper", "barrel", "gas_block", "gas_piston", "op_rod",
        "handguard", "muzzle", "charging_handle"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor", "recoil_spring"]),
      g("pg_lower", ["lower", "trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),

    /* ================= bullpups ================= */
    // AUG: quick-change barrel held by a barrel nut, gas cylinder around the
    // barrel, and the whole fire control in a drop-in trigger pack.
    aug: set([
      g("pg_barrel_gas", [
        "barrel", "barrel_nut", "gas_block", "gas_cylinder", "gas_piston",
        "charging_handle", "muzzle"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor"]),
      g("pg_body", ["stock_body", "trigger_pack", "safety", "magazine", "sling_mount"])
    ]),
    // Tavor: flat-top with an integral Picatinny rail and no barrel nut.
    tavor: set([
      g("pg_barrel_gas", [
        "barrel", "gas_block", "gas_cylinder", "gas_piston",
        "charging_handle", "muzzle", "picatinny_rail"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor"]),
      g("pg_body", ["stock_body", "trigger_pack", "safety", "magazine", "grip"])
    ]),

    /* ================= other rifles ================= */
    // Bren 2: upper/lower split like an AR but short-stroke piston driven.
    bren: set([
      g("pg_upper", [
        "upper", "barrel", "gas_block", "gas_piston", "gas_regulator",
        "handguard", "muzzle", "charging_handle"
      ]),
      g("pg_bcg", ["bcg", "bolt", "firing_pin", "extractor"]),
      g("pg_lower", ["lower", "trigger", "safety", "mag_catch", "folding_stock", "magazine", "sling_mount"])
    ]),
    // Galil: AK-pattern working parts in a milled receiver, plus the ARM bipod.
    galil: set([
      g("pg_barrel_gas", [
        "barrel", "receiver", "gas_block", "gas_tube", "gas_piston",
        "handguard", "muzzle", "bipod"
      ]),
      g("pg_bcg", ["carrier", "bolt", "firing_pin", "extractor"]),
      g("pg_lower", ["dust_cover", "trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // FAL: tilting bolt, gas regulator under the handguard, folding charging
    // handle on the left side of the receiver.
    fal: set([
      g("pg_barrel_gas", [
        "receiver", "barrel", "gas_block", "gas_regulator", "gas_piston",
        "gas_tube", "handguard", "muzzle"
      ]),
      g("pg_bcg", ["carrier", "bolt", "firing_pin", "extractor"]),
      g("pg_lower", [
        "dust_cover", "trigger", "safety", "mag_catch", "grip",
        "folding_stock", "magazine", "charging_handle"
      ])
    ]),

    /* ================= submachine guns ================= */
    // MP5: roller-delayed blowback — the locking piece and the roller set are
    // the parts that actually wear, plus the cocking handle tube.
    mp5: set([
      g("pg_smg_body", ["receiver", "barrel", "cocking_tube", "handguard", "muzzle"]),
      g("pg_smg_bolt", [
        "bolt_head", "carrier", "roller_set", "locking_piece",
        "recoil_spring", "firing_pin", "extractor"
      ]),
      g("pg_smg_lower", ["trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // MPX: short-stroke pushrod gas, rotating bolt, AR-style controls.
    mpx: set([
      g("pg_smg_body", ["upper", "barrel", "gas_block", "gas_piston", "op_rod", "handguard", "muzzle"]),
      g("pg_smg_bolt", ["bcg", "bolt", "firing_pin", "extractor", "recoil_spring"]),
      g("pg_smg_lower", ["lower", "trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // Vector: Super V delayed blowback — the counterweight is the signature part.
    vector: set([
      g("pg_smg_body", ["upper", "barrel", "handguard", "muzzle", "charging_handle"]),
      g("pg_smg_bolt", ["bcg", "bolt", "counterweight", "recoil_spring", "firing_pin", "extractor"]),
      g("pg_smg_lower", ["lower", "trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // UZI: straight blowback, square receiver, top cover and barrel nut.
    uzi: set([
      g("pg_smg_body", ["receiver", "barrel", "barrel_nut", "dust_cover", "muzzle"]),
      g("pg_smg_bolt", ["bolt", "recoil_spring", "firing_pin", "extractor"]),
      g("pg_smg_lower", ["trigger", "safety", "mag_catch", "grip", "folding_stock", "magazine"])
    ]),
    // P90: bullpup with the 50-round magazine lying on top of the receiver.
    p90: set([
      g("pg_smg_body", ["stock_body", "barrel", "muzzle", "charging_handle", "magazine"]),
      g("pg_smg_bolt", ["bcg", "bolt", "firing_pin", "extractor", "recoil_spring"]),
      g("pg_smg_lower", ["trigger_pack", "safety", "sling_mount"])
    ]),
    // Scorpion EVO 3: straight blowback in a polymer upper/lower, bolt catch.
    evo3: set([
      g("pg_smg_body", ["upper", "barrel", "handguard", "muzzle", "charging_handle"]),
      g("pg_smg_bolt", ["bolt", "recoil_spring", "firing_pin", "extractor"]),
      g("pg_smg_lower", [
        "lower", "trigger", "safety", "mag_catch", "bolt_catch",
        "grip", "folding_stock", "magazine"
      ])
    ]),

    /* ================= bolt-action / precision ================= */
    // Remington 700: hinged floorplate bottom metal, no detachable box.
    r700: set([
      g("pg_action", [
        "receiver", "barrel", "bolt_body", "bolt_head", "bolt_handle",
        "extractor", "ejector", "firing_pin"
      ]),
      g("pg_trigger_metal", ["trigger", "bottom_metal", "magazine", "recoil_lug"]),
      g("pg_stock", ["stock", "picatinny_rail", "muzzle_brake", "sling_mount"])
    ]),
    // AI: chassis rifle with folding stock and AW-pattern box magazine.
    ai: set([
      g("pg_action", [
        "receiver", "barrel", "bolt_body", "bolt_head", "bolt_handle",
        "extractor", "firing_pin"
      ]),
      g("pg_trigger_mag", ["trigger", "magazine", "picatinny_rail"]),
      g("pg_stock", ["chassis", "folding_stock", "muzzle_brake", "sling_mount"])
    ]),
    // Barrett M82/M107 is short-recoil semi-auto, not bolt action: barrel
    // extension, buffer spring and a bolt carrier.
    barrett: set([
      g("pg_upper", ["receiver", "barrel", "barrel_extension", "muzzle_brake", "bipod"]),
      g("pg_bcg", ["bolt", "carrier", "recoil_spring", "firing_pin", "extractor"]),
      g("pg_lower", ["trigger", "safety", "magazine", "stock", "charging_handle"])
    ]),
    // Sako TRG: skeleton stock with a folding option.
    trg: set([
      g("pg_action", [
        "receiver", "barrel", "bolt_body", "bolt_head", "bolt_handle",
        "extractor", "firing_pin"
      ]),
      g("pg_trigger_mag", ["trigger", "magazine", "picatinny_rail"]),
      g("pg_stock", ["stock", "folding_stock", "muzzle_brake", "bipod"])
    ]),
    // Tikka T3x: light sporter, single-stack magazine, recoil lug in the stock.
    tikka: set([
      g("pg_action", [
        "receiver", "barrel", "bolt_body", "bolt_head", "bolt_handle",
        "extractor", "firing_pin"
      ]),
      g("pg_trigger_mag", ["trigger", "magazine", "recoil_lug"]),
      g("pg_stock", ["stock", "picatinny_rail", "muzzle_brake", "sling_mount"])
    ]),
    // Ruger Precision: chassis rifle that takes AR grips and stocks.
    rpr: set([
      g("pg_action", [
        "receiver", "barrel", "bolt_body", "bolt_head", "bolt_handle",
        "extractor", "firing_pin"
      ]),
      g("pg_trigger_mag", ["trigger", "magazine", "picatinny_rail"]),
      g("pg_stock", ["chassis", "folding_stock", "grip", "muzzle_brake", "bipod"])
    ]),

    /* ================= shotguns ================= */
    // Remington 870: pump with a single action bar and a magazine tube.
    rem870: set([
      g("pg_shot_barrel", ["barrel", "mag_tube", "choke"]),
      g("pg_shot_action", ["bolt", "action_bars", "handguard", "shell_lifter"]),
      g("pg_shot_trigger", ["trigger", "safety", "stock", "sling_mount"])
    ]),
    // Mossberg 500/590: dual action bars and the 590 heat shield.
    m500: set([
      g("pg_shot_barrel", ["barrel", "mag_tube", "choke", "heat_shield"]),
      g("pg_shot_action", ["bolt", "action_bars", "handguard", "shell_lifter"]),
      g("pg_shot_trigger", ["trigger", "safety", "stock"])
    ]),
    // Benelli M4: gas-operated auto with the ARGO cylinder, no pump parts.
    benm4: set([
      g("pg_shot_barrel", ["barrel", "mag_tube", "choke"]),
      g("pg_shot_action", [
        "gas_cylinder", "gas_piston", "bolt", "carrier", "recoil_spring", "charging_handle"
      ]),
      g("pg_shot_trigger", ["trigger", "stock", "handguard", "sling_mount"])
    ]),
    // Beretta 1301: B-Link gas system with a bolt release on the receiver.
    b1301: set([
      g("pg_shot_barrel", ["barrel", "mag_tube", "choke"]),
      g("pg_shot_action", [
        "gas_cylinder", "gas_piston", "bolt", "carrier", "recoil_spring", "bolt_release"
      ]),
      g("pg_shot_trigger", ["trigger", "stock", "handguard", "sling_mount"])
    ]),
    // Kel-Tec KSG: bullpup pump with two selectable magazine tubes.
    ksg: set([
      g("pg_shot_barrel", ["barrel", "choke", "dual_tube"]),
      g("pg_shot_action", ["bolt", "action_bars", "handguard", "shell_lifter"]),
      g("pg_shot_trigger", ["trigger", "stock_body", "sling_mount"])
    ]),

    /* ================= grenade launchers ================= */
    // M203: sliding-barrel break action hung off the handguard.
    m203: set([
      g("pg_lch_tube", ["launcher_tube", "barrel", "breech"]),
      g("pg_lch_fire", ["trigger", "safety", "leaf_sight"]),
      g("pg_lch_mount", ["mounting_bracket", "picatinny_rail"])
    ]),
    // M320: side-opening break action, usable standalone with a folding stock.
    m320: set([
      g("pg_lch_tube", ["launcher_tube", "barrel", "breech"]),
      g("pg_lch_fire", ["trigger", "safety", "leaf_sight"]),
      g("pg_lch_mount", ["folding_stock", "mounting_bracket", "picatinny_rail"])
    ]),
    // Mk 19: automatic and belt-fed — a feed tray instead of a break action.
    mk19: set([
      g("pg_lch_tube", ["barrel", "breech", "muzzle"]),
      g("pg_lch_fire", ["trigger", "safety", "leaf_sight"]),
      g("pg_mg_feed", ["feed_tray", "bolt", "carrier", "recoil_spring", "charging_handle"]),
      g("pg_lch_mount", ["mounting_bracket", "picatinny_rail"])
    ]),
    // Milkor MGL: revolver-type launcher, the six-shot cylinder is the part.
    mgl: set([
      g("pg_lch_tube", ["launcher_tube", "barrel", "cylinder"]),
      g("pg_lch_fire", ["trigger", "safety", "leaf_sight", "picatinny_rail"]),
      g("pg_lch_mount", ["folding_stock", "sling_mount"])
    ]),
    // GP-25: muzzle-loaded, clamps straight onto the AK bayonet lug.
    gp25: set([
      g("pg_lch_tube", ["launcher_tube", "barrel"]),
      g("pg_lch_fire", ["trigger", "safety", "leaf_sight", "mounting_bracket"])
    ]),

    /* ================= machine guns ================= */
    // M249: quick-change barrel with its own handle, belt or STANAG feed.
    m249: set([
      g("pg_mg_barrel", ["barrel", "gas_block", "gas_regulator", "barrel_change_handle"]),
      g("pg_mg_bolt", ["bolt", "carrier", "recoil_spring", "firing_pin"]),
      g("pg_mg_feed", ["feed_tray", "feed_cover", "links"]),
      g("pg_mg_mount", ["bipod", "stock", "sling_mount"])
    ]),
    // M240: gas regulator and long-stroke piston, no quick-change handle.
    m240: set([
      g("pg_mg_barrel", ["barrel", "gas_regulator", "gas_piston", "muzzle"]),
      g("pg_mg_bolt", ["bolt", "carrier", "recoil_spring", "firing_pin"]),
      g("pg_mg_feed", ["feed_tray", "feed_cover", "links"]),
      g("pg_mg_mount", ["bipod", "stock", "sling_mount"])
    ]),
    // PKM: long-stroke piston under the barrel, right-hand belt feed.
    pkm: set([
      g("pg_mg_barrel", ["barrel", "gas_block", "gas_regulator", "muzzle_brake"]),
      g("pg_mg_bolt", ["bolt", "carrier", "gas_piston", "recoil_spring"]),
      g("pg_mg_feed", ["feed_tray", "feed_cover", "links"]),
      g("pg_mg_mount", ["bipod", "stock", "sling_mount"])
    ]),
    // M60: gas cylinder around the barrel, straight-line feed.
    m60: set([
      g("pg_mg_barrel", ["barrel", "gas_cylinder", "gas_piston", "muzzle"]),
      g("pg_mg_bolt", ["bolt", "carrier", "recoil_spring", "firing_pin"]),
      g("pg_mg_feed", ["feed_tray", "feed_cover", "links"]),
      g("pg_mg_mount", ["bipod", "stock"])
    ]),

    /* ================= pistols ================= */
    // Glock: striker-fired, trigger bar instead of a sear, polymer frame.
    glock: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["striker", "extractor", "trigger_bar"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "slide_stop"])
    ]),
    // P320 / P365: the fire control unit is the serial-numbered gun, the grip
    // module is a replaceable shell.
    sigp: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["fcu", "striker", "extractor"]),
      g("pg_pistol_grip", ["grip_module", "magazine", "magazine_release", "trigger_shoe"])
    ]),
    // M&P: striker-fired with a slide stop lever on the left.
    sw: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["striker", "sear", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "slide_stop"])
    ]),
    // Ruger: striker-fired with a frame-mounted manual safety.
    ruger: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["striker", "sear", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // XD: the grip safety is the defining part of the line.
    spring: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["striker", "sear", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "grip_safety"])
    ]),
    // Beretta 92: falling locking block under the barrel, open-top slide.
    beretta: set([
      g("pg_pistol_top", ["slide", "barrel", "locking_block", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["hammer", "sear", "firing_pin"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // Walther PDP: striker-fired, the trigger shoe is the tuning part.
    walther: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["striker", "sear", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "trigger_shoe"])
    ]),
    // HK USP / P30: hammer-fired, firing pin and safety on the slide.
    hkp: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["hammer", "firing_pin", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // CZ 75: the slide rides inside the frame rails, hammer-fired.
    czp: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["hammer", "sear", "firing_pin"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // 1911: barrel bushing and swinging link are what set it apart.
    colt: set([
      g("pg_pistol_top", [
        "slide", "barrel", "barrel_bushing", "barrel_link", "recoil_spring", "sights"
      ]),
      g("pg_pistol_fire", ["hammer", "sear", "firing_pin", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // Hi-Power: no bushing, the barrel locks straight into the slide.
    browning: set([
      g("pg_pistol_top", ["slide", "barrel", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["hammer", "sear", "firing_pin", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ]),
    // Kimber Series II 1911: the firing pin block is the generation marker.
    kimber: set([
      g("pg_pistol_top", ["slide", "barrel", "barrel_bushing", "recoil_spring", "sights"]),
      g("pg_pistol_fire", ["hammer", "sear", "firing_pin", "fp_block", "extractor"]),
      g("pg_pistol_grip", ["frame", "magazine", "magazine_release", "safety_lever"])
    ])
  };
})();

window.GUNBASE_SERIES = [
  /* ---------- rifle platforms ---------- */
  { id: "ar15",   group: "rifle", parts: "ar", name: { en: "AR-15 / M4",              zh: "AR-15 / M4 系列" },        aka: "AR-15 · M4 · M16 · AR9" },
  { id: "ar10",   group: "rifle", parts: "ar", name: { en: "AR-10 / LR-308",          zh: "AR-10 / LR-308 系列" },    aka: "AR-10 · LR-308 · SR-25" },
  /* The AK family is split by generation: parts do not interchange between a
     7.62x39 AKM, a 5.45x39 AK-74 and an AK-12, so each branch gets its own
     shelf instead of one vague "AK" card. */
  { id: "ak47",   group: "rifle", parts: "ak47", name: { en: "AK-47 / AKM",   zh: "AK-47 / AKM 系列" },  aka: "AK-47 · AKM · AKMS · Type 56 · M70 · WASR-10 · AMD-65" },
  { id: "ak74",   group: "rifle", parts: "ak74", name: { en: "AK-74 / AKS-74U", zh: "AK-74 / AKS-74U 系列" }, aka: "AK-74 · AKS-74 · AKS-74U · AK-74M" },
  { id: "ak100",  group: "rifle", parts: "ak100", name: { en: "AK-100 Series", zh: "AK-100 系列" },      aka: "AK-101 · AK-102 · AK-103 · AK-104 · AK-105" },
  { id: "ak12",   group: "rifle", parts: "ak12", name: { en: "AK-12 / AK-15",  zh: "AK-12 / AK-15 系列" }, aka: "AK-12 · AK-12K · AK-15 · AK-19" },
  { id: "hk416",  group: "rifle", parts: "hk416", name: { en: "HK416 / HK417",           zh: "HK416 / HK417 系列" },     aka: "HK416 · HK417 · MR556" },
  { id: "scar",   group: "rifle", parts: "scar",  name: { en: "FN SCAR",                 zh: "FN SCAR 系列" },           aka: "SCAR-L · SCAR-H · 16S · 17S" },
  { id: "mcx",    group: "rifle", parts: "mcx",   name: { en: "SIG MCX / SPEAR",         zh: "SIG MCX / SPEAR 系列" },   aka: "MCX · Virtus · SPEAR-LT" },
  { id: "aug",    group: "rifle", parts: "aug",   name: { en: "Steyr AUG",               zh: "Steyr AUG 系列" },         aka: "AUG A1 · A2 · A3 · A3 M1" },
  { id: "tavor",  group: "rifle", parts: "tavor", name: { en: "IWI Tavor",               zh: "IWI Tavor 系列" },         aka: "Tavor 21 · X95 · TS12" },
  { id: "bren",   group: "rifle", parts: "bren",  name: { en: "CZ Bren 2",               zh: "CZ Bren 2 系列" },         aka: "Bren 2 Ms · Bren 2 BR" },
  { id: "galil",  group: "rifle", parts: "galil", name: { en: "IWI Galil",               zh: "IWI Galil 系列" },         aka: "Galil ARM · SAR · ACE 21 / 22 / 31 / 32" },
  { id: "fal",    group: "rifle", parts: "fal",   name: { en: "FN FAL",                  zh: "FN FAL 系列" },            aka: "FAL · L1A1 · SA58" },

  /* ---------- submachine guns ---------- */
  { id: "mp5",    group: "smg",   parts: "mp5",    name: { en: "HK MP5",             zh: "HK MP5 系列" },            aka: "MP5 · MP5K · MP5SD · SP5" },
  { id: "mpx",    group: "smg",   parts: "mpx",    name: { en: "SIG MPX",            zh: "SIG MPX 系列" },           aka: "MPX · MPX-K · Copperhead" },
  { id: "vector", group: "smg",   parts: "vector", name: { en: "KRISS Vector",       zh: "KRISS Vector 系列" },      aka: "Vector SDP · SBR · Gen II" },
  { id: "uzi",    group: "smg",   parts: "uzi",    name: { en: "IMI UZI",            zh: "IMI UZI 系列" },           aka: "UZI · Mini UZI · Micro UZI" },
  { id: "p90",    group: "smg",   parts: "p90",    name: { en: "FN P90",             zh: "FN P90 系列" },            aka: "P90 · PS90 · P90 TR" },
  { id: "evo3",   group: "smg",   parts: "evo3",   name: { en: "CZ Scorpion EVO 3",  zh: "CZ Scorpion EVO 3 系列" }, aka: "EVO 3 A1 · S1 · Micro" },

  /* ---------- sniper / precision ---------- */
  { id: "r700",   group: "sniper", parts: "r700",    name: { en: "Remington 700",          zh: "Remington 700 系列" },     aka: "700 · 700P · M24 · M40" },
  { id: "ai",     group: "sniper", parts: "ai",      name: { en: "Accuracy International", zh: "Accuracy International 系列" }, aka: "AT · AX · AXMC · AW" },
  { id: "barrett",group: "sniper", parts: "barrett", name: { en: "Barrett M82 / M107",     zh: "Barrett M82 / M107 系列" }, aka: "M82A1 · M107 · MRAD" },
  { id: "trg",    group: "sniper", parts: "trg",     name: { en: "Sako TRG",               zh: "Sako TRG 系列" },          aka: "TRG 22 · TRG 42 · TRG M10" },
  { id: "tikka",  group: "sniper", parts: "tikka",   name: { en: "Tikka T3x",              zh: "Tikka T3x 系列" },         aka: "T3 · T3x · TAC A1" },
  { id: "rpr",    group: "sniper", parts: "rpr",     name: { en: "Ruger Precision",        zh: "Ruger Precision 系列" },   aka: "RPR · Precision Rimfire" },

  /* ---------- shotguns ---------- */
  { id: "rem870", group: "shotgun", parts: "rem870", name: { en: "Remington 870",      zh: "Remington 870 系列" },     aka: "870 · 870P · 870 Express" },
  { id: "m500",   group: "shotgun", parts: "m500",   name: { en: "Mossberg 500 / 590", zh: "Mossberg 500 / 590 系列" }, aka: "500 · 590 · 590A1 · Shockwave" },
  { id: "benm4",  group: "shotgun", parts: "benm4",  name: { en: "Benelli M4",         zh: "Benelli M4 系列" },        aka: "M4 · M1014 · M2 · M3" },
  { id: "b1301",  group: "shotgun", parts: "b1301",  name: { en: "Beretta 1301",       zh: "Beretta 1301 系列" },      aka: "1301 · A300 · 1301 Tactical" },
  { id: "ksg",    group: "shotgun", parts: "ksg",    name: { en: "Kel-Tec KSG",        zh: "Kel-Tec KSG 系列" },       aka: "KSG · KS7 · RDB" },

  /* ---------- grenade launchers ---------- */
  { id: "m203",   group: "launcher", parts: "m203", name: { en: "M203",           zh: "M203 系列" },              aka: "M203 · M203A1 · M203A2" },
  { id: "m320",   group: "launcher", parts: "m320", name: { en: "HK M320 / AG36", zh: "HK M320 / AG36 系列" },    aka: "M320 · AG36 · G36 UGL" },
  { id: "mk19",   group: "launcher", parts: "mk19", name: { en: "Mk 19 AGL",      zh: "Mk 19 系列" },             aka: "Mk 19 Mod 3 · Mk 47 Striker" },
  { id: "mgl",    group: "launcher", parts: "mgl",  name: { en: "Milkor MGL",     zh: "Milkor MGL 系列" },        aka: "MGL · M32A1" },
  { id: "gp25",   group: "launcher", parts: "gp25", name: { en: "GP-25 / GP-30",  zh: "GP-25 / GP-30 系列" },     aka: "GP-25 · GP-30 · GP-34" },

  /* ---------- machine guns ---------- */
  { id: "m249",   group: "mg",    parts: "m249", name: { en: "M249 / Minimi", zh: "M249 / Minimi 系列" },     aka: "M249 · Minimi · M249S" },
  { id: "m240",   group: "mg",    parts: "m240", name: { en: "M240 / MAG",    zh: "M240 / MAG 系列" },        aka: "M240B · M240L · MAG 58" },
  { id: "pkm",    group: "mg",    parts: "pkm",  name: { en: "PKM",           zh: "PKM 系列" },               aka: "PKM · PKP Pecheneg · PK" },
  { id: "rpk",    group: "mg",    parts: "rpk",  name: { en: "RPK / RPK-74",  zh: "RPK / RPK-74 系列" },      aka: "RPK · RPK-74 · RPK-16" },
  { id: "m60",    group: "mg",    parts: "m60",  name: { en: "M60",           zh: "M60 系列" },               aka: "M60 · M60E4 · M60E6" },

  /* ---------- pistol platforms (top market shares + requested brands) ---------- */
  { id: "glock",   group: "pistol", parts: "glock",   name: { en: "Glock",              zh: "格洛克 Glock 系列" },      aka: "G17 · G19 · G19X · G43X · G45 · G48" },
  { id: "sigp",    group: "pistol", parts: "sigp",    name: { en: "SIG Sauer",          zh: "SIG Sauer 系列" },         aka: "P320 · P365 · P226 · P229 · P938" },
  { id: "sw",      group: "pistol", parts: "sw",      name: { en: "Smith & Wesson",     zh: "史密斯韦森 S&W 系列" },    aka: "M&P 9 · Shield Plus · M&P 2.0 · SD9" },
  { id: "ruger",   group: "pistol", parts: "ruger",   name: { en: "Ruger",              zh: "鲁格 Ruger 系列" },        aka: "SR9 · Security-9 · EC9s · LCP II · Mark IV" },
  { id: "spring",  group: "pistol", parts: "spring",  name: { en: "Springfield Armory", zh: "春田 Springfield 系列" },  aka: "XD · XD-M · Hellcat · Echelon · 1911" },
  { id: "beretta", group: "pistol", parts: "beretta", name: { en: "Beretta",            zh: "伯莱塔 Beretta 系列" },    aka: "92FS · M9 · PX4 · APX · 92X" },
  { id: "walther", group: "pistol", parts: "walther", name: { en: "Walther",            zh: "瓦尔特 Walther 系列" },    aka: "PDP · PPQ · PPS · CCP · PK380" },
  { id: "hkp",     group: "pistol", parts: "hkp",     name: { en: "Heckler & Koch",     zh: "黑克勒-科赫 HK 系列" },    aka: "USP · P30 · VP9 · HK45 · SFP9" },
  { id: "czp",     group: "pistol", parts: "czp",     name: { en: "CZ",                 zh: "CZ 系列" },                aka: "75 · 75B · P-07 · P-10 C · Shadow 2" },
  { id: "colt",    group: "pistol", parts: "colt",    name: { en: "Colt",               zh: "柯尔特 Colt 系列" },       aka: "1911 · Government · Python · King Cobra" },
  { id: "browning",group: "pistol", parts: "browning",name: { en: "Browning",           zh: "勃朗宁 Browning 系列" },   aka: "Hi-Power · 1911-380 · Buck Mark" },
  { id: "kimber",  group: "pistol", parts: "kimber",  name: { en: "Kimber",             zh: "金伯 Kimber 系列" },       aka: "1911 Custom · Micro 9 · K6s" }
];
