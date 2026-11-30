// =====================================================================
// GunBase 火械基地 — Thermal imaging (热成像 category)
// 这里放「热成像」类新增产品。单独成文件，避免 products.js 由 Excel
// 重新导出时被覆盖。字段与 products.js 完全一致。
// 数据来源：厂商《产品使用说明书·执法者 SIEGE-S213（A7）》72 页，
// 中文 P1-20 / 英文 P21-46 / 俄文 P47-72，全篇只覆盖 SIEGE-S213 一个型号。
// 规格按说明书逐条摘录进 specTable（一行一项），特点摘进 features；
// 不再把整份说明书塞进一段文字。说明书无公司名、电话、邮箱、网址，
// 未写入任何供应商可识别信息，询盘统一由 GunBase 销售窗口受理，价格不公开。
// =====================================================================
window.GUNBASE_THERMAL = [
  {
    id: "GB-095",
    category: "thermal",
    name: { en: "Thermal Sight SIEGE-S213 (A7)", zh: "执法者 SIEGE-S213 热成像方瞄（A7）" },
    sku: "SIEGE-S213",
    desc: {
      en: "Compact 256x192 thermal reflex sight with a 13mm F0.9 objective and a 1.6-inch 360x320 touchscreen. Built for fast target detection in total darkness, smoke, fog and backlight: the sealed body weighs 100 g, takes a 1000 g recoil load and sits on an RMR footprint, so it works on pistols and carbines or as a clip-on thermal module. All inquiries are handled by the GunBase sales window; pricing on request.",
      zh: "紧凑型 256×192 红外热成像方瞄，13mm F0.9 物镜配 1.6 英寸 360×320 触摸屏，可在全黑、烟雾、雾霾及强光逆光环境中快速发现目标。整机仅 100g，抗震 1000g，采用 RMR 底座接口，可装手枪、卡宾枪，也可作为热像模块使用。所有询盘统一由火械基地销售窗口受理，价格另行洽谈。"
    },
    features: {
      en: [
        "Finds targets in total darkness, smoke, fog and backlight: 256x192 thermal module behind a 13mm F0.9 objective",
        "100 g and 43 x 41 x 52 mm, light enough for a pistol without making it nose-heavy",
        "1000 g recoil rating on an RMR footprint: mounts on a gun or doubles as a clip-on thermal module",
        "One touchscreen does the work: long press for the menu, swipe up for reticle size, swipe down for reticle colour, double tap for zoom",
        "Zeroing with freeze-frame, so the reticle is adjusted without holding the aim",
        "Image, reticle and screen brightness adjust separately, so the reticle stays readable against backlight",
        "Five palettes (white / black / iron red / green / red hot) plus hotspot tracking and image enhancement",
        "Records photos and video in the body, so what the shooter sees is saved on the spot"
      ],
      zh: [
        "全黑、烟雾、雾霾、强光逆光下都能抓到目标：256×192 红外模组 + 13mm F0.9 物镜",
        "整机 100g、43×41×52mm，装手枪也不压枪头",
        "1000g 抗震、RMR 底座，可上枪，也能当前串热像模块用",
        "一块触摸屏全搞定：长按出菜单、上滑改分划大小、下滑换分划颜色、双击变倍",
        "校零支持画面冻结，冻住再调，不用一直举枪对着靶",
        "图像 / 分划 / 屏幕三档亮度分开调，逆光下分划也不会糊成一片",
        "白热、黑热、铁红、绿热、红热五种伪彩，配热点跟踪与图像增强",
        "机身直接拍照录像，现场画面随手存证"
      ]
    },
    specTable: {
      en: [
        ["Model", "SIEGE-S213 (A7 thermal reflex sight)"],
        ["Detector", "256 x 192 uncooled infrared module"],
        ["Objective", "13 mm, F0.9"],
        ["Field of view", "13.5° x 10.1° (H x V)"],
        ["Display", "1.6 inch, 360 x 320"],
        ["Image polarity", "White hot / black hot / iron red / green hot / red hot"],
        ["Battery", "2 x 14280 rechargeable"],
        ["Runtime", ">= 5 h on two cells"],
        ["External power", "USB Type-C, 5 V"],
        ["Recoil resistance", "1000 g"],
        ["Operating temperature", "-20 to +50 °C"],
        ["Weight", "100 g (without battery)"],
        ["Dimensions", "43 x 41 x 52 mm"],
        ["Mount", "RMR footprint (M3 socket screws x4 and Allen key included)"],
        ["Optional mounts", "90° side-flip / 45° / quick-release / O-ring Picatinny mounts"],
        ["Controls", "Touchscreen + power button (long press on/off, short press shutter correction) + photo/video button"],
        ["Menu functions", "Zeroing (freeze-frame), contrast, three-way brightness, hotspot tracking, palette, enhancement, date & time, auto power-off, reset, device info"],
        ["Menu language", "English / Chinese"],
        ["Storage", "0 to +55 °C, RH <= 80%"]
      ],
      zh: [
        ["型号", "SIEGE-S213（方瞄 A7）"],
        ["探测器", "256×192 非制冷红外模组"],
        ["物镜", "13mm，F0.9"],
        ["视场角", "13.5°×10.1°（水平×垂直）"],
        ["显示屏", "1.6 英寸，360×320"],
        ["图像极性", "白热 / 黑热 / 铁红 / 绿热 / 红热"],
        ["电池", "14280 可充电电池 ×2"],
        ["续航", "≥5 小时（双节）"],
        ["外接电源", "USB Type-C，5V"],
        ["抗震", "1000g"],
        ["工作温度", "-20 ~ +50 ℃"],
        ["重量", "100g（不含电池）"],
        ["尺寸", "43×41×52mm"],
        ["安装接口", "RMR 底座（随附 M3 内六角沉头螺丝 ×4、内六角扳手）"],
        ["可选支架", "90° 侧翻 / 45° / 快拆 / O 型圈皮卡支架"],
        ["操作方式", "触摸屏 + 电源键（长按开关机、短按快门校正）+ 拍照录像键"],
        ["菜单功能", "校零（可冻结画面）、对比度、三档亮度、热点跟踪、色板、增强、日期时间、自动关机、重置、设备信息"],
        ["菜单语言", "英语 / 中文"],
        ["贮存", "0 ~ +55℃，相对湿度 ≤80%"]
      ]
    },
    specs: {
      en: "Model: SIEGE-S213 (A7) | Detector: 256x192 uncooled infrared | Objective: 13mm F0.9 | FOV: 13.5° x 10.1° | Display: 1.6 inch 360x320 | Palettes: white/black/iron red/green/red hot | Battery: 2 x 14280, >= 5 h | Power: USB Type-C 5V | Recoil: 1000 g | Weight: 100 g | Size: 43 x 41 x 52 mm | Mount: RMR footprint | Language: EN/CN",
      zh: "型号：SIEGE-S213（方瞄 A7）；探测器 256×192 非制冷红外；物镜 13mm F0.9；视场角 13.5°×10.1°；显示屏 1.6 英寸 360×320；五种伪彩；14280 电池×2，续航≥5 小时；Type-C 5V；抗震 1000g；重量 100g；尺寸 43×41×52mm；RMR 底座；菜单语言英/中"
    },
    image: "GB-095.jpg",
    images: ["GB-095.jpg"]
  }
];
