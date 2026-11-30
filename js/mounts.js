/* 选配支架（源自 SIEGE-S213 说明书「选配组件」章节）
   同一台热成像主机，配四种不同安装座；与主机分开下单。 */
window.GUNBASE_MOUNTS = [
  {
    id: "GB-M01",
    category: "accessories",
    name: { en: "Flip-to-Side Picatinny Mount (90°)", zh: "侧翻皮卡支架（90°）" },
    sku: "GB-M01",
    desc: {
      en: "Picatinny mount with a 90° flip arm: the thermal unit swings out to the side instead of being pulled off the rail, so it can be swapped for a day optic and back without losing the mount. Listed as an optional component for the SIEGE-S213.",
      zh: "皮卡汀尼导轨固定，镜体可向侧面翻出 90°：不必从导轨上拆下主机即可让位给白光镜，翻回后仍在同一位置。说明书列为 SIEGE-S213 选配组件。"
    },
    price: 0,
    moq: "",
    specs: {
      en: "Fits: SIEGE-S213 | Rail: Picatinny | Action: 90° flip to the side | Order separately from the host unit",
      zh: "适配：SIEGE-S213 ｜ 接口：皮卡汀尼导轨 ｜ 动作：90° 侧翻 ｜ 与主机分开订购"
    },
    image: "GB-M01.jpg"
  },
  {
    id: "GB-M02",
    category: "accessories",
    name: { en: "45° Offset Picatinny Mount", zh: "45° 皮卡支架" },
    sku: "GB-M02",
    desc: {
      en: "Fixed 45° offset Picatinny mount: sets the thermal unit on the diagonal of the rail so it sits beside a day scope rather than in front of it. Listed as an optional component for the SIEGE-S213.",
      zh: "固定 45° 斜置皮卡汀尼支架：主机斜挂在导轨对角位，与白光镜并排而不占用其正前视野。说明书列为 SIEGE-S213 选配组件。"
    },
    price: 0,
    moq: "",
    specs: {
      en: "Fits: SIEGE-S213 | Rail: Picatinny | Angle: fixed 45° | Order separately from the host unit",
      zh: "适配：SIEGE-S213 ｜ 接口：皮卡汀尼导轨 ｜ 角度：固定 45° ｜ 与主机分开订购"
    },
    image: "GB-M02.jpg"
  },
  {
    id: "GB-M03",
    category: "accessories",
    name: { en: "Picatinny Quick-Detach Mount", zh: "皮卡快拆支架" },
    sku: "GB-M03",
    desc: {
      en: "Picatinny mount with a throw-lever quick-release: the unit comes off and goes back on by hand, no tools. Listed as an optional component for the SIEGE-S213.",
      zh: "带拨杆快拆的皮卡汀尼支架：手动扳开即可取下与装回，无需工具。说明书列为 SIEGE-S213 选配组件。"
    },
    price: 0,
    moq: "",
    specs: {
      en: "Fits: SIEGE-S213 | Rail: Picatinny | Locking: throw-lever quick release | Order separately from the host unit",
      zh: "适配：SIEGE-S213 ｜ 接口：皮卡汀尼导轨 ｜ 锁紧：拨杆快拆 ｜ 与主机分开订购"
    },
    image: "GB-M03.jpg"
  },
  {
    id: "GB-M04",
    category: "accessories",
    name: { en: "O-Ring Clamp Mount", zh: "O 型圈支架" },
    sku: "GB-M04",
    desc: {
      en: "Ring-clamp mount: a closed circular clamp instead of a rail shoe, for mounting the unit on a round interface. Listed as an optional component for the SIEGE-S213.",
      zh: "环形抱箍式安装座：用闭合圆环代替导轨卡座，适合圆形安装面。说明书列为 SIEGE-S213 选配组件。"
    },
    price: 0,
    moq: "",
    specs: {
      en: "Fits: SIEGE-S213 | Type: ring clamp (O-ring style) | Order separately from the host unit",
      zh: "适配：SIEGE-S213 ｜ 形式：环形抱箍（O 型圈式） ｜ 与主机分开订购"
    },
    image: "GB-M04.jpg"
  }
];
