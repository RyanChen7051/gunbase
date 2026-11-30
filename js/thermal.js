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
  },
  {
    id: "GB-096",
    category: "thermal",
    name: { en: "Thermal Fusion Sight HW-THS (HWO-THS)", zh: "悍武 HWO-THS 热成像融合瞄（HW-THS）" },
    sku: "HW-THS",
    desc: {
      en: "Thermal fusion sight that puts a red dot and a thermal image in the same window: a 256x192 uncooled VOx sensor behind a 30 x 23 mm window, overlaid on a 1024 x 768 OLED, so the sight works with both eyes open from midday to total darkness. 1x with no magnification, 7075 aerospace aluminium body cut on CNC and hard anodised, 450 g, IP67 and -40 to +65 C. Zero range +/-40 MOA in 0.5 MOA clicks on a Picatinny quick-release base. All inquiries are handled by the GunBase sales window; pricing on request.",
      zh: "把红点与热像叠加进同一个视窗的热成像融合瞄：256×192 非制冷氧化钒探测器配 30×23mm 视窗，成像叠加在 1024×768 OLED 上，白天到全黑都能双眼睁开使用。1 倍无放大，7075 航空级铝合金 CNC 加工 + 硬质阳极氧化，整机 450g，IP67 防护，工作温度 -40℃ 至 65℃。归零范围 ±40 MOA，0.5 MOA/格微调，皮卡汀尼快拆底座。所有询盘统一由火械基地销售窗口受理，价格另行洽谈。"
    },
    features: {
      en: [
        "Day and night in one sight: red dot and thermal image share the same window, so nothing is swapped over when light drops",
        "256 x 192 uncooled VOx sensor on a 12 um pitch, 50 Hz frame rate: a person-sized heat signature is picked up before the eye finds it",
        "1024 x 768 OLED with three display modes: white hot, black hot and outline for edge-only reading against cluttered backgrounds",
        "1x with no magnification and a 30 x 23 mm window: both eyes stay open, so the sight does not tunnel the shooter's view",
        "Reticle choice in one unit: 3 MOA red dot, 32 MOA red circle or dot-circle combined, plus 7 selectable reticle patterns",
        "20 daytime brightness levels and 10 night-vision compatible levels, so the dot stays usable behind a PVS-14 without blooming",
        "Runs >10,000 h in single dot mode and roughly 20 h in fusion mode on one CR123A in a side-loading tray with low-battery alert",
        "Built for recoil and weather: 7075 aerospace aluminium, CNC machined, hard anodised, 450 g, IP67, -40 to +65 C",
        "Zeroing with +/-40 MOA travel in 0.5 MOA clicks, 38 mm optical axis height, Picatinny quick-release base",
        "USB Type-C port for external power or data"
      ],
      zh: [
        "一镜打通昼夜：红点与热像共用同一个视窗，光线变暗不用换镜",
        "256×192 非制冷氧化钒探测器、12μm 像元、50Hz 帧率，人形热源比肉眼更早发现",
        "1024×768 OLED，白热 / 黑热 / 描边三种显示模式，复杂背景用描边只读轮廓",
        "1 倍无放大 + 30×23mm 视窗，双眼可睁开使用，不把视野压成管道",
        "一机多种分化：3 MOA 红点、32 MOA 红圈、红点加红圈组合，内置 7 种可切换准星分化",
        "日间 20 档 / 夜视兼容 10 档亮度，接 PVS-14 夜视仪时不炸光",
        "单红点模式续航 >10000 小时，融合模式约 20 小时，CR123A 单节侧开电池仓，带低电量提醒",
        "按后坐与天气设计：7075 航空级铝合金 CNC 加工、硬质阳极氧化，450g，IP67，-40℃ 至 65℃",
        "归零 ±40 MOA、0.5 MOA/格微调，光轴高度 38mm，皮卡汀尼快拆底座",
        "Type-C 接口，可外接供电或数据交互"
      ]
    },
    specTable: {
      en: [
        ["Model", "HW-THS (HWO-THS thermal fusion sight)"],
        ["Infrared sensor", "Uncooled VOx thermal sensor"],
        ["Sensor resolution", "256 x 192"],
        ["Pixel pitch", "12 um"],
        ["Frame rate", "50 Hz"],
        ["Display", "OLED, 1024 x 768"],
        ["Display modes", "Black hot / white hot / outline"],
        ["Magnification", "1x (no magnification)"],
        ["Window size", "30 mm x 23 mm"],
        ["Reticle styles", "Red dot / red circle / dot circle combined; 7 selectable reticle patterns"],
        ["Dot size", "3 MOA"],
        ["Circle size", "32 MOA"],
        ["Brightness settings", "20 levels daytime / 10 levels night-vision compatible (red dot mode)"],
        ["Battery", "1 x CR123A (side-loading tray, low-battery alert)"],
        ["Runtime (single dot)", ">10,000 hours"],
        ["Runtime (fusion)", "About 20 h (spec sheet) / 26 h (marketing card)"],
        ["External interface", "USB Type-C (power or data)"],
        ["Zero adjustment range", "+/-40 MOA (elevation & windage)"],
        ["Zero adjustment increment", "0.5 MOA per click"],
        ["Shock resistance", "1000 g (spec sheet) / 2000 g (marketing card)"],
        ["Waterproof rating", "IP67"],
        ["Operating temperature", "-40 C to +65 C"],
        ["Storage temperature", "-45 C to +70 C"],
        ["Material", "Aerospace-grade 7075 aluminium"],
        ["Manufacturing process", "CNC machining"],
        ["Surface finish", "Black hard anodising"],
        ["Mount interface", "Picatinny rail quick-release base"],
        ["Optical axis height", "38 mm"],
        ["Overall dimensions", "95 mm x 55 mm x 90 mm"],
        ["Weight", "450 g"]
      ],
      zh: [
        ["型号", "HW-THS（HWO-THS 热成像融合瞄）"],
        ["传感器类型", "非制冷氧化钒（Uncooled VOx）红外传感器"],
        ["热成像分辨率", "256×192"],
        ["像元间距", "12μm"],
        ["图像帧率", "50Hz"],
        ["显示屏规格", "1024×768 OLED"],
        ["热成像显示模式", "3 种：黑热 Black Hot / 白热 White Hot / 描边 Outline"],
        ["放大倍率", "1x（无倍率）"],
        ["视窗尺寸", "30mm × 23mm"],
        ["分化样式", "红点 Red Dot / 红圈 Red Circle / 红点加红圈组合；内置 7 种可切换准星分化"],
        ["红点尺寸", "3 MOA"],
        ["红圈尺寸", "32 MOA"],
        ["亮度调节档位", "日间 20 档 / 夜视兼容（NV）10 档（红点模式）"],
        ["电池型号", "CR123A ×1（侧面电池仓，支持低电量提醒）"],
        ["单红点模式续航", ">10000 小时"],
        ["融合模式续航", "约 20 小时（规格表）/ 26 小时（宣传图）"],
        ["外接接口", "Type-C（供电或数据交互）"],
        ["归零调节范围", "±40 MOA（高程与风偏）"],
        ["微调精度", "0.5 MOA / 格（Click）"],
        ["抗震等级", "1000G（规格表）/ 2000G（宣传图）"],
        ["防水等级", "IP67"],
        ["工作温度范围", "-40℃ 至 65℃"],
        ["储存温度范围", "-45℃ 至 70℃"],
        ["主体材质", "7075 航空级铝合金"],
        ["加工工艺", "CNC 加工"],
        ["表面处理", "黑色硬质阳极氧化（Hard Anodized）"],
        ["安装接口", "标准皮卡汀尼（Picatinny）导轨快拆底座"],
        ["光轴高度", "38mm"],
        ["外形尺寸", "95mm × 55mm × 90mm"],
        ["整机重量", "450g"]
      ]
    },
    specs: {
      en: "Model: HW-THS | Sensor: uncooled VOx 256x192, 12 um, 50 Hz | Display: 1024x768 OLED, black hot / white hot / outline | Magnification: 1x | Window: 30 x 23 mm | Reticle: 3 MOA dot / 32 MOA circle / combined, 7 patterns | Brightness: 20 day / 10 NV | Battery: 1 x CR123A, >10,000 h dot mode, about 20 h fusion | Zero: +/-40 MOA, 0.5 MOA/click | Shock: 1000 g | Waterproof: IP67 | -40 to +65 C | 7075 aluminium CNC, hard anodised | Picatinny QD | 95 x 55 x 90 mm | 450 g",
      zh: "型号：HW-THS；探测器 非制冷氧化钒 256×192、12μm、50Hz；显示 1024×768 OLED，黑热/白热/描边；1 倍无放大；视窗 30×23mm；分化 3 MOA 红点 / 32 MOA 红圈 / 组合，内置 7 种；亮度 日间20档/夜视10档；CR123A×1，单红点>10000小时，融合约20小时；归零 ±40 MOA、0.5 MOA/格；抗震 1000G；IP67；-40℃~65℃；7075 铝 CNC 硬质阳极氧化；皮卡汀尼快拆；95×55×90mm；450g"
    },
    image: "GB-096.jpg",
    images: ["GB-096.jpg"]
  }
];
