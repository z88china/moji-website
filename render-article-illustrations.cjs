const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const OUT = path.join(__dirname, 'public', 'images');
const CREAM = '#FBF3E7';
const CREAM_LIGHT = '#FFF9F0';
const TAN = '#F2DECB';
const TAN_DARK = '#E5B995';
const CLAY = '#C96F3D';
const CLAY_LIGHT = '#DFA17C';
const COFFEE = '#31251B';
const OUTLINE = '#7B5A45';

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function baseSvg({ page, section, title, subtitle, body, footer, seed }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${CREAM_LIGHT}"/>
      <stop offset="0.5" stop-color="${CREAM}"/>
      <stop offset="1" stop-color="#F4E4D2"/>
    </linearGradient>
    <radialGradient id="light" cx="13%" cy="3%" r="82%">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.7"/>
      <stop offset="0.52" stop-color="#FFF6E9" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${CREAM}" stop-opacity="0"/>
    </radialGradient>
    <filter id="paperShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="${COFFEE}" flood-opacity="0.13"/>
    </filter>
    <filter id="smallShadow" x="-40%" y="-40%" width="180%" height="190%">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="${COFFEE}" flood-opacity="0.12"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="${seed}" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.12"/>
      </feComponentTransfer>
    </filter>
    <pattern id="dotGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="1.2" fill="${COFFEE}" opacity="0.055"/>
    </pattern>
    <clipPath id="pageClip"><rect x="40" y="40" width="1520" height="820" rx="3"/></clipPath>
  </defs>

  <rect width="1600" height="900" fill="url(#bg)"/>
  <rect width="1600" height="900" fill="url(#light)"/>
  <rect x="36" y="36" width="1528" height="828" fill="url(#dotGrid)" opacity="0.72"/>
  <g clip-path="url(#pageClip)">
    <g fill="none" stroke="${COFFEE}" opacity="0.12">
      <rect x="38" y="38" width="1524" height="824" rx="2"/>
      <path d="M64 78H1536"/>
    </g>

    <g font-family="Noto Sans SC, Microsoft YaHei, sans-serif" fill="${COFFEE}">
      <circle cx="68" cy="51" r="7" fill="${CLAY}"/>
      <text x="88" y="58" font-size="17" font-weight="600" letter-spacing="2">FIELD NOTES / 方法手记</text>
      <text x="1536" y="58" text-anchor="end" font-size="14" font-weight="600" letter-spacing="1.7" opacity="0.55">ILLUSTRATION ${page}</text>
      <text x="64" y="116" font-size="16" font-weight="700" letter-spacing="3" fill="${CLAY}">${section}</text>
      <text x="62" y="166" font-family="Source Han Serif SC Heavy, Noto Serif CJK SC, SimSun, serif" font-size="49" font-weight="900" letter-spacing="-0.8">${esc(title)}</text>
      <text x="64" y="202" font-size="20" font-weight="400" opacity="0.66">${esc(subtitle)}</text>
    </g>

    ${body}

    <g font-family="Noto Sans SC, Microsoft YaHei, sans-serif" fill="${COFFEE}">
      <path d="M64 827H1536" stroke="${COFFEE}" opacity="0.17"/>
      <text x="64" y="857" font-size="15" font-weight="500" opacity="0.6">${esc(footer)}</text>
      <text x="1536" y="857" text-anchor="end" font-size="12" font-weight="700" letter-spacing="1.8" fill="${CLAY}">PAPER STUDY · ${section}</text>
    </g>
  </g>
  <rect width="1600" height="900" fill="url(#grain)" opacity="0.23"/>
</svg>`;
}

function card({
  x,
  y,
  width,
  height,
  fill = CREAM_LIGHT,
  rotate = 0,
  radius = 8,
  stroke = 'none',
  strokeWidth = 0,
  filter = 'paperShadow',
  content = '',
}) {
  return `<g transform="rotate(${rotate} ${x + width / 2} ${y + height / 2})">
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" filter="url(#${filter})"/>
    ${content}
  </g>`;
}

function tspanText(x, y, size, lines, { fill = COFFEE, weight = 400, lineHeight = 29, family = 'Noto Sans SC, Microsoft YaHei, sans-serif', opacity = 1 } = {}) {
  return `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" font-weight="${weight}" opacity="${opacity}">
    ${lines.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`).join('')}
  </text>`;
}

function arrow(x1, y1, x2, y2, color = CLAY) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 11;
  const p1x = x2 - head * Math.cos(angle - Math.PI / 6);
  const p1y = y2 - head * Math.sin(angle - Math.PI / 6);
  const p2x = x2 - head * Math.cos(angle + Math.PI / 6);
  const p2y = y2 - head * Math.sin(angle + Math.PI / 6);
  return `<path d="M${x1} ${y1}L${x2} ${y2}M${p1x} ${p1y}L${x2} ${y2}L${p2x} ${p2y}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function iconDoc(x, y, scale = 1, color = CLAY) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M5 3H55L76 24V91H5Z" fill="${CREAM_LIGHT}" stroke="${color}" stroke-width="2.5"/>
    <path d="M55 3V24H76" fill="none" stroke="${color}" stroke-width="2.5"/>
    <path d="M20 39H59M20 53H62M20 67H48" fill="none" stroke="${COFFEE}" stroke-opacity="0.38" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function iconSpeech(x, y, scale = 1, color = CLAY) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M6 8H82C89 8 94 13 94 20V58C94 65 89 70 82 70H44L25 87L29 70H6C-1 70-6 65-6 58V20C-6 13-1 8 6 8Z" fill="${color}"/>
    <path d="M17 31H71M17 45H56" fill="none" stroke="${CREAM_LIGHT}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function iconBrainTools(x, y, scale = 1, color = CLAY) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <circle cx="36" cy="38" r="30" fill="none" stroke="${color}" stroke-width="3"/>
    <path d="M17 48C24 34 32 51 41 36C48 24 58 47 63 31M35 8V3M35 73V68M8 38H2M71 38H65M13 15L18 20M59 58L64 63M59 17L54 22M18 59L13 64" fill="none" stroke="${COFFEE}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M91 67L105 53M101 45L121 65L113 73L93 53Z" fill="${CLAY}"/>
  </g>`;
}

function iconOutput(x, y, scale = 1, color = CLAY) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="3" y="8" width="82" height="72" rx="7" fill="${CREAM_LIGHT}" stroke="${color}" stroke-width="2.5"/>
    <path d="M18 28H45M18 42H62M18 56H53" fill="none" stroke="${COFFEE}" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>
    <circle cx="67" cy="28" r="15" fill="${CLAY}"/>
    <path d="M59 28L65 34L76 21" fill="none" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

const illustrations = {};

illustrations['post-ai-formula-01-v2'] = baseSvg({
  page: '01',
  section: 'FORMULA / 04 PARTS',
  title: '一个公式看懂 AI 干活',
  subtitle: '输入源 + 提示词 + AI 大脑 + 工具调用 = 可交付的输出端',
  footer: '原料决定上限，提示词决定精度，工具决定想法能不能真正落地。',
  seed: 11,
  body: `
    <path d="M388 445H455M772 445H839M1156 445H1223" stroke="${CLAY}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
    <g font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="40" font-weight="900" fill="${CLAY}">
      <text x="421" y="457">+</text><text x="805" y="457">+</text><text x="1189" y="457">=</text>
    </g>
    ${card({
      x: 64, y: 236, width: 320, height: 405, fill: TAN, rotate: -0.8,
      content: `<rect x="64" y="236" width="320" height="75" rx="8" fill="${CLAY_LIGHT}" opacity="0.26"/>
        <text x="90" y="270" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">01 / INPUT</text>
        ${iconDoc(91, 327, 0.92)}
        <text x="90" y="464" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="30" font-weight="900" fill="${COFFEE}">输入源</text>
        ${tspanText(90, 500, 18, ['文字 / 文件 / 截图 / 表格', '你给什么，它才能看见什么'], { lineHeight: 31, opacity: 0.68 })}
        <path d="M90 596H356" stroke="${COFFEE}" stroke-opacity="0.12"/>
        <text x="90" y="618" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${CLAY}">决定信息上限</text>`,
    })}
    ${card({
      x: 448, y: 236, width: 320, height: 405, fill: CREAM_LIGHT, rotate: 0.7,
      content: `<rect x="448" y="236" width="320" height="75" rx="8" fill="${TAN}" opacity="0.7"/>
        <text x="474" y="270" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">02 / PROMPT</text>
        ${iconSpeech(490, 329, 0.88, CLAY)}
        <text x="474" y="464" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="30" font-weight="900" fill="${COFFEE}">提示词</text>
        ${tspanText(474, 500, 18, ['约束：要什么、不要什么', '匹配：按哪张表、什么规则'], { lineHeight: 31, opacity: 0.68 })}
        <path d="M474 596H740" stroke="${COFFEE}" stroke-opacity="0.12"/>
        <text x="474" y="618" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${CLAY}">决定结果精度</text>`,
    })}
    ${card({
      x: 832, y: 236, width: 320, height: 405, fill: COFFEE, rotate: -0.5,
      content: `<rect x="832" y="236" width="320" height="75" rx="8" fill="${CREAM_LIGHT}" opacity="0.07"/>
        <text x="858" y="270" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY_LIGHT}">03 / AI + TOOLS</text>
        ${iconBrainTools(884, 327, 0.9, CLAY_LIGHT)}
        <text x="858" y="464" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="30" font-weight="900" fill="${CREAM_LIGHT}">AI + 工具</text>
        ${tspanText(858, 500, 18, ['大脑负责理解与判断', '工具负责真正动手'], { lineHeight: 31, fill: CREAM_LIGHT, opacity: 0.72 })}
        <path d="M858 596H1124" stroke="${CREAM_LIGHT}" stroke-opacity="0.14"/>
        <text x="858" y="618" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${CLAY_LIGHT}">决定能否落地</text>`,
    })}
    ${card({
      x: 1216, y: 236, width: 320, height: 405, fill: TAN_DARK, rotate: 0.6,
      content: `<rect x="1216" y="236" width="320" height="75" rx="8" fill="${CLAY}" opacity="0.18"/>
        <text x="1242" y="270" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${COFFEE}">04 / OUTPUT</text>
        ${iconOutput(1268, 335, 0.9, COFFEE)}
        <text x="1242" y="464" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="30" font-weight="900" fill="${COFFEE}">输出端</text>
        ${tspanText(1242, 500, 18, ['表格 / 一段话 / 文件', '拿来就能用的结果'], { lineHeight: 31, opacity: 0.7 })}
        <path d="M1242 596H1508" stroke="${COFFEE}" stroke-opacity="0.12"/>
        <text x="1242" y="618" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${COFFEE}">交付才算完成</text>`,
    })}
    ${card({
      x: 64, y: 678, width: 1472, height: 102, fill: CREAM_LIGHT, rotate: 0, filter: 'smallShadow',
      content: `<rect x="64" y="678" width="9" height="102" rx="4.5" fill="${CLAY}"/>
        <text x="100" y="720" font-family="Noto Sans SC, sans-serif" font-size="18" font-weight="700" fill="${COFFEE}">先把链条想清楚，再决定在哪一环使劲。</text>
        <text x="100" y="750" font-family="Noto Sans SC, sans-serif" font-size="15" fill="${COFFEE}" opacity="0.55">输入源 × 提示词 × AI × 工具，任何一块缺位，结果都会打折。</text>
        <text x="1496" y="734" text-anchor="end" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="42" font-weight="900" fill="${CLAY}" opacity="0.28">04</text>`,
    })}
  `,
});

illustrations['post-ai-formula-02-v2'] = baseSvg({
  page: '02',
  section: 'METAPHOR / EYES TO HANDS',
  title: '一个比喻讲透它',
  subtitle: '眼睛看输入，耳朵听要求，大脑想办法，手脚去干活，最后交出作品',
  footer: '整套手 = 技能；跑顺一次的流程，可以固化下来反复调用。',
  seed: 12,
  body: `
    <path d="M224 455C304 390 341 523 419 455C495 390 536 522 617 455C693 390 739 523 815 455C889 390 934 522 1010 455C1090 389 1129 522 1209 455C1287 391 1368 514 1450 455" fill="none" stroke="${CLAY}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity="0.82"/>
    ${arrow(292, 476, 326, 476)}
    ${arrow(672, 476, 706, 476)}
    ${arrow(1052, 476, 1086, 476)}
    ${arrow(1432, 476, 1466, 476)}
    ${card({
      x: 74, y: 270, width: 270, height: 330, fill: TAN, rotate: -1.2,
      content: `<rect x="74" y="270" width="270" height="68" rx="8" fill="${CLAY_LIGHT}" opacity="0.25"/>
        <text x="98" y="301" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="700" letter-spacing="2" fill="${CLAY}">01 / SEE</text>
        <path d="M110 390C143 348 181 348 214 390C181 432 143 432 110 390Z" fill="${CREAM_LIGHT}" stroke="${CLAY}" stroke-width="2.5"/>
        <circle cx="162" cy="390" r="17" fill="${CLAY}"/>
        <circle cx="162" cy="390" r="6" fill="${COFFEE}"/>
        <text x="98" y="468" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="27" font-weight="900" fill="${COFFEE}">眼睛 = 输入</text>
        ${tspanText(98, 510, 16, ['看文件、截图、表格', '先把原料看全'], { lineHeight: 27, opacity: 0.66 })}`,
    })}
    ${card({
      x: 382, y: 282, width: 270, height: 330, fill: CREAM_LIGHT, rotate: 0.8,
      content: `<rect x="382" y="282" width="270" height="68" rx="8" fill="${TAN}" opacity="0.65"/>
        <text x="406" y="313" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="700" letter-spacing="2" fill="${CLAY}">02 / LISTEN</text>
        <path d="M442 369C442 346 460 330 485 330C502 330 515 340 520 354C535 356 546 369 546 384C546 402 530 417 512 417H457C439 417 424 403 424 386C424 376 431 368 442 369Z" fill="${TAN_DARK}" stroke="${CLAY}" stroke-width="2.3"/>
        <path d="M461 381C470 392 481 397 492 397C505 397 518 390 528 378" fill="none" stroke="${COFFEE}" stroke-width="2.5" stroke-linecap="round"/>
        <text x="406" y="468" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="27" font-weight="900" fill="${COFFEE}">耳朵 = 提示</text>
        ${tspanText(406, 510, 16, ['听清目的与标准', '别只丢一个动作名'], { lineHeight: 27, opacity: 0.66 })}`,
    })}
    ${card({
      x: 690, y: 270, width: 270, height: 330, fill: TAN_DARK, rotate: -0.5,
      content: `<rect x="690" y="270" width="270" height="68" rx="8" fill="${CLAY}" opacity="0.16"/>
        <text x="714" y="301" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="700" letter-spacing="2" fill="${COFFEE}">03 / THINK</text>
        <circle cx="826" cy="385" r="49" fill="none" stroke="${COFFEE}" stroke-width="3"/>
        <path d="M794 396C803 374 812 401 826 378C837 360 848 398 856 371M825 330V319M825 442V451M773 385H762M891 385H880M780 341L790 351M861 422L871 432M860 341L850 351M791 429L781 439" fill="none" stroke="${CLAY}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="826" cy="385" r="6" fill="${COFFEE}"/>
        <text x="714" y="468" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="27" font-weight="900" fill="${COFFEE}">大脑 = AI</text>
        ${tspanText(714, 510, 16, ['理解、判断、想办法', '把零散信息串起来'], { lineHeight: 27, opacity: 0.66 })}`,
    })}
    ${card({
      x: 998, y: 282, width: 270, height: 330, fill: CREAM_LIGHT, rotate: 0.9,
      content: `<rect x="998" y="282" width="270" height="68" rx="8" fill="${TAN}" opacity="0.65"/>
        <text x="1022" y="313" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="700" letter-spacing="2" fill="${CLAY}">04 / MAKE</text>
        <path d="M1079 358C1091 343 1111 341 1127 350L1107 370L1113 394L1137 400L1157 380C1166 398 1161 419 1145 431C1131 441 1115 442 1102 435L1074 466L1054 445L1082 413C1073 401 1072 376 1079 358Z" fill="${CLAY}"/>
        <circle cx="1062" cy="445" r="8" fill="${COFFEE}"/>
        <text x="1022" y="468" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="27" font-weight="900" fill="${COFFEE}">手 = 工具</text>
        ${tspanText(1022, 510, 16, ['真正去查、去写、去跑', '把判断变成动作'], { lineHeight: 27, opacity: 0.66 })}`,
    })}
    ${card({
      x: 1306, y: 270, width: 230, height: 330, fill: COFFEE, rotate: -0.8,
      content: `<rect x="1306" y="270" width="230" height="68" rx="8" fill="${CREAM_LIGHT}" opacity="0.08"/>
        <text x="1330" y="301" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="700" letter-spacing="2" fill="${CLAY_LIGHT}">05 / DELIVER</text>
        <rect x="1344" y="344" width="137" height="91" rx="5" fill="${CREAM_LIGHT}"/>
        <path d="M1364 370H1458M1364 388H1436M1364 406H1418" stroke="${COFFEE}" stroke-opacity="0.34" stroke-width="3" stroke-linecap="round"/>
        <circle cx="1474" cy="434" r="20" fill="${CLAY}"/>
        <path d="M1464 434L1471 441L1485 425" fill="none" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round"/>
        <text x="1330" y="468" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="27" font-weight="900" fill="${CREAM_LIGHT}">作品 = 交付</text>
        ${tspanText(1330, 510, 16, ['表格、文件或结论', '能直接用才算完成'], { lineHeight: 27, fill: CREAM_LIGHT, opacity: 0.7 })}`,
    })}
    ${card({
      x: 64, y: 666, width: 1472, height: 116, fill: TAN, rotate: 0, filter: 'smallShadow',
      content: `<circle cx="111" cy="724" r="21" fill="${CLAY}"/>
        <path d="M99 724L107 732L124 712" fill="none" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="151" y="717" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="25" font-weight="900" fill="${COFFEE}">整套手 = 技能</text>
        <text x="151" y="746" font-family="Noto Sans SC, sans-serif" font-size="15" fill="${COFFEE}" opacity="0.58">把跑顺的流程固化下来，下次一句话就能复用。</text>`,
    })}
  `,
});

illustrations['post-ai-formula-03-v2'] = baseSvg({
  page: '03',
  section: 'COMPARE / ASK CLEARLY',
  title: '别这样问，要这样问',
  subtitle: '同一个需求，两种说法，结果可能差好几轮来回',
  footer: '说目的，不止说动作；说标准，也不忘交付形态。',
  seed: 13,
  body: `
    ${card({
      x: 72, y: 244, width: 660, height: 440, fill: TAN, rotate: -1, stroke: CLAY, strokeWidth: 2,
      content: `<rect x="72" y="244" width="660" height="78" rx="8" fill="${CLAY_LIGHT}" opacity="0.25"/>
        <text x="104" y="282" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" letter-spacing="2.3" fill="${CLAY}">LESS CLEAR / BEFORE</text>
        <text x="104" y="352" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">别这样问</text>
        ${card({ x: 104, y: 382, width: 594, height: 128, fill: CREAM_LIGHT, rotate: 0.4, filter: 'smallShadow',
          content: `<text x="130" y="430" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="34" font-weight="900" fill="${COFFEE}">「批号查询」</text>
            <path d="M130 452H219" stroke="${CLAY}" stroke-width="3"/>
            <text x="130" y="484" font-family="Noto Sans SC, sans-serif" font-size="15" fill="${COFFEE}" opacity="0.5">一句话丢过去，剩下的全靠它猜。</text>` })}
        ${tspanText(104, 558, 18, ['查什么？按哪张表？要什么格式？', '一个都没说，只能来回追问。'], { lineHeight: 32, opacity: 0.68 })}
        <path d="M571 468C574 390 669 350 706 410C722 436 679 506 552 525" fill="none" stroke="${CLAY}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
    })}
    <g transform="translate(800 464)">
      <circle cx="0" cy="0" r="42" fill="${COFFEE}" filter="url(#smallShadow)"/>
      <text y="7" text-anchor="middle" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="18" font-weight="900" fill="${CREAM_LIGHT}">VS</text>
    </g>
    ${card({
      x: 868, y: 244, width: 660, height: 440, fill: CREAM_LIGHT, rotate: 0.8,
      content: `<rect x="868" y="244" width="660" height="78" rx="8" fill="${CLAY}"/>
        <text x="900" y="282" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" letter-spacing="2.3" fill="${CREAM_LIGHT}">CLEAR / AFTER</text>
        <text x="900" y="352" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">要这样问</text>
        ${card({ x: 900, y: 382, width: 594, height: 154, fill: TAN, rotate: -0.3, filter: 'smallShadow',
          content: `<text x="926" y="423" font-family="Noto Sans SC, sans-serif" font-size="23" font-weight="700" fill="${COFFEE}">「帮我查批号 20240512-03，</text>
            <text x="926" y="459" font-family="Noto Sans SC, sans-serif" font-size="23" font-weight="700" fill="${COFFEE}">找台账里的生产日期和数量，</text>
            <text x="926" y="495" font-family="Noto Sans SC, sans-serif" font-size="23" font-weight="700" fill="${COFFEE}">整理成一张表。」</text>` })}
        ${tspanText(900, 580, 18, ['目的是查货；标准是台账字段；交付是一张表。', '三样说清，第一轮就能贴近结果。'], { lineHeight: 32, opacity: 0.68 })}
        <circle cx="1455" cy="356" r="25" fill="${CLAY}" opacity="0.2"/>
        <path d="M1443 356L1452 365L1469 346" fill="none" stroke="${CLAY}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    })}
    ${card({
      x: 72, y: 712, width: 1456, height: 82, fill: COFFEE, rotate: 0,
      content: `<text x="104" y="746" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${CLAY_LIGHT}">REMEMBER</text>
        <text x="104" y="774" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="23" font-weight="900" fill="${CREAM_LIGHT}">把它当人说话，别当搜索引擎。</text>
        <text x="1494" y="758" text-anchor="end" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="42" font-weight="900" fill="${CREAM_LIGHT}" opacity="0.1">ASK</text>`,
    })}
  `,
});

illustrations['post-ai-formula-04-v2'] = baseSvg({
  page: '04',
  section: 'TACTICS / THREE SMALL MOVES',
  title: '三个提要求的小套路',
  subtitle: '给样板、划边界、留退路——都是几句话的事，效果立竿见影',
  footer: '不满意就在原对话里说「按 XX 改」，前面纠正过的内容都还在。',
  seed: 14,
  body: `
    ${card({
      x: 68, y: 250, width: 448, height: 410, fill: TAN, rotate: -0.9,
      content: `<rect x="68" y="250" width="448" height="76" rx="8" fill="${CLAY_LIGHT}" opacity="0.25"/>
        <text x="96" y="283" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">01 / SHOW</text>
        <g transform="translate(108 337) rotate(-4)">
          <rect x="27" y="22" width="126" height="92" rx="5" fill="${TAN_DARK}" stroke="${COFFEE}" stroke-opacity="0.16"/>
          <rect x="14" y="11" width="126" height="92" rx="5" fill="${CREAM_LIGHT}" stroke="${COFFEE}" stroke-opacity="0.16"/>
          <rect x="0" y="0" width="126" height="92" rx="5" fill="${CREAM_LIGHT}" stroke="${CLAY}" stroke-width="2"/>
          <path d="M22 25H102M22 45H91M22 65H72" stroke="${COFFEE}" stroke-opacity="0.33" stroke-width="3" stroke-linecap="round"/>
        </g>
        <text x="96" y="495" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">给样板</text>
        ${tspanText(96, 534, 18, ['「照这个样子做。」', '旧文案、旧表头、旧报表，', '比十句形容词更有用。'], { lineHeight: 32, opacity: 0.68 })}`,
    })}
    ${card({
      x: 576, y: 238, width: 448, height: 410, fill: CREAM_LIGHT, rotate: 0.5,
      content: `<rect x="576" y="238" width="448" height="76" rx="8" fill="${TAN}" opacity="0.7"/>
        <text x="604" y="271" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">02 / LIMIT</text>
        <rect x="630" y="335" width="190" height="118" rx="8" fill="${TAN}" stroke="${CLAY}" stroke-width="2.5" stroke-dasharray="10 8"/>
        <path d="M659 398H792" stroke="${CLAY}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="826" cy="354" r="28" fill="${CLAY}"/>
        <path d="M815 354H837M826 343V365" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round"/>
        <text x="604" y="495" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">划边界</text>
        ${tspanText(604, 534, 18, ['「只改错别字，不要改结构。」', '告诉它哪里不许碰，', '边界越明确，返工越少。'], { lineHeight: 32, opacity: 0.68 })}`,
    })}
    ${card({
      x: 1084, y: 250, width: 448, height: 410, fill: COFFEE, rotate: -0.6,
      content: `<rect x="1084" y="250" width="448" height="76" rx="8" fill="${CREAM_LIGHT}" opacity="0.08"/>
        <text x="1112" y="283" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY_LIGHT}">03 / ASK</text>
        <circle cx="1167" cy="375" r="61" fill="none" stroke="${CLAY_LIGHT}" stroke-width="3"/>
        <text x="1167" y="394" text-anchor="middle" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="68" font-weight="900" fill="${CLAY_LIGHT}">?</text>
        <path d="M1243 400C1284 358 1334 441 1379 394C1413 358 1444 393 1472 374" fill="none" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 9"/>
        <path d="M1459 369L1474 373L1469 388" fill="none" stroke="${CREAM_LIGHT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="1112" y="495" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${CREAM_LIGHT}">留退路</text>
        ${tspanText(1112, 534, 18, ['「不确定的地方先问我，不要编。」', '缺信息时先停一下，', '比看似完整的猜测省时间。'], { lineHeight: 32, fill: CREAM_LIGHT, opacity: 0.72 })}`,
    })}
    ${card({
      x: 68, y: 690, width: 1464, height: 104, fill: TAN, rotate: 0, filter: 'smallShadow',
      content: `<text x="98" y="724" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${CLAY}">ONE MORE THING</text>
        <text x="98" y="759" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="25" font-weight="900" fill="${COFFEE}">不满意就直说「不对，重来，按 XX 改」。</text>
        <text x="1502" y="742" text-anchor="end" font-family="Noto Sans SC, sans-serif" font-size="15" fill="${COFFEE}" opacity="0.56">不要重新开一个对话</text>`,
    })}
  `,
});

illustrations['post-ai-flow-01-v2'] = baseSvg({
  page: '05',
  section: 'PROCESS / THREE QUESTIONS',
  title: '从需求入手，把业务做成流程',
  subtitle: '动手之前先回答三个问题，比直接让它「试试看」快得多',
  footer: '约束越明确，精度越高；先想输出，再倒推输入。',
  seed: 15,
  body: `
    <path d="M464 455H537M1042 455H1115" stroke="${CLAY}" stroke-width="3" stroke-linecap="round"/>
    ${arrow(526, 455, 543, 455)}
    ${arrow(1104, 455, 1121, 455)}
    ${card({
      x: 68, y: 244, width: 410, height: 430, fill: TAN, rotate: -1,
      content: `<circle cx="126" cy="307" r="31" fill="${CLAY}"/>
        <text x="126" y="316" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${CREAM_LIGHT}">01</text>
        <text x="173" y="317" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">输入源</text>
        <path d="M98 364H448" stroke="${COFFEE}" stroke-opacity="0.12"/>
        ${tspanText(98, 412, 19, ['这个活儿的原料是什么？', '', '批号、到货单照片，', '还是一整列清单？', '', '先把输入形态列全。'], { lineHeight: 34, opacity: 0.68 })}
        <rect x="98" y="600" width="350" height="42" rx="21" fill="${CREAM_LIGHT}" opacity="0.72"/>
        <text x="273" y="627" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" fill="${CLAY}">决定信息能走多远</text>`,
    })}
    ${card({
      x: 586, y: 232, width: 410, height: 430, fill: CREAM_LIGHT, rotate: 0.8,
      content: `<circle cx="644" cy="295" r="31" fill="${CLAY_LIGHT}"/>
        <text x="644" y="304" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${COFFEE}">02</text>
        <text x="691" y="305" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${COFFEE}">判断标准</text>
        <path d="M616 352H966" stroke="${COFFEE}" stroke-opacity="0.12"/>
        ${tspanText(616, 400, 19, ['要什么，不要什么？', '按哪张表、什么规则？', '', '精确匹配还是近似？', '', '存疑、缺失怎么标？'], { lineHeight: 33, opacity: 0.68 })}
        <rect x="616" y="588" width="350" height="42" rx="21" fill="${TAN_DARK}" opacity="0.62"/>
        <text x="791" y="615" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" fill="${COFFEE}">决定结果准不准</text>`,
    })}
    ${card({
      x: 1104, y: 244, width: 410, height: 430, fill: COFFEE, rotate: -0.7,
      content: `<circle cx="1162" cy="307" r="31" fill="${CLAY}"/>
        <text x="1162" y="316" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="15" font-weight="700" fill="${CREAM_LIGHT}">03</text>
        <text x="1209" y="317" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="31" font-weight="900" fill="${CREAM_LIGHT}">输出端</text>
        <path d="M1134 364H1484" stroke="${CREAM_LIGHT}" stroke-opacity="0.13"/>
        ${tspanText(1134, 412, 19, ['交付物长什么样？', '', '表格、一段话，', '还是能直接发送的文件？', '', '先定输出，再倒推输入。'], { lineHeight: 34, fill: CREAM_LIGHT, opacity: 0.72 })}
        <rect x="1134" y="600" width="350" height="42" rx="21" fill="${CREAM_LIGHT}" opacity="0.09"/>
        <text x="1309" y="627" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" fill="${CLAY_LIGHT}">决定最终好不好用</text>`,
    })}
    ${card({
      x: 68, y: 700, width: 1446, height: 91, fill: TAN, rotate: 0, filter: 'smallShadow',
      content: `<path d="M98 726H1180" stroke="${CLAY}" stroke-width="3"/>
        <text x="98" y="764" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="25" font-weight="900" fill="${COFFEE}">这三问想清楚了，写提示词基本就是照抄。</text>
        <text x="1492" y="752" text-anchor="end" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="40" font-weight="900" fill="${CLAY}" opacity="0.22">03</text>`,
    })}
  `,
});

illustrations['post-ai-flow-02-v2'] = baseSvg({
  page: '06',
  section: 'MODULES / FIVE SMALL SKILLS',
  title: '大技能，是小技能拼出来的',
  subtitle: '五个小模块串起来，就是一个能独立干活的批号查询助手',
  footer: '模块拆对了，出错能定位，好用能复用，进度也能一点点往前推。',
  seed: 16,
  body: `
    ${card({
      x: 78, y: 224, width: 1444, height: 500, fill: TAN_DARK, rotate: -0.35,
      content: `<path d="M78 265H335L370 225H78Z" fill="${CLAY_LIGHT}"/>
        <text x="112" y="256" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${COFFEE}">BATCH LOOKUP / SKILL FOLDER</text>
        <rect x="107" y="280" width="1386" height="408" rx="8" fill="${CREAM}" opacity="0.9"/>
        <path d="M107 280H1493" stroke="${COFFEE}" stroke-opacity="0.15"/>
        <text x="128" y="314" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="1.6" fill="${CLAY}">MODULE MAP</text>
        <text x="1473" y="314" text-anchor="end" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="600" fill="${COFFEE}" opacity="0.45">RUN ONCE · KEEP FOREVER</text>`,
    })}
    ${[
      ['01', '听懂', '批号归一化：去空格、统一大小写、识别手写与截图', CLAY, CREAM_LIGHT],
      ['02', '找到', '定位《生产台账》文件与对应工作表', TAN_DARK, COFFEE],
      ['03', '查准', '精确匹配 → 近似匹配 → 标记可疑', CREAM_LIGHT, COFFEE],
      ['04', '说清', '结果表 + 一句结论，把存疑和缺失点出来', COFFEE, CREAM_LIGHT],
      ['05', '记住', '跑顺就存成技能，下次一句话直接调用', CLAY_LIGHT, COFFEE],
    ].map(([num, name, detail, fill, text], index) => {
      const x = 128 + (index % 2 === 0 ? 0 : 6);
      const y = 340 + index * 64;
      return `<g transform="rotate(${index % 2 === 0 ? -0.3 : 0.35} ${x + 670} ${y + 26})">
        <rect x="${x}" y="${y}" width="1322" height="52" rx="7" fill="${fill}" filter="url(#smallShadow)"/>
        <circle cx="${x + 28}" cy="${y + 26}" r="14" fill="${text}" opacity="0.13"/>
        <text x="${x + 28}" y="${y + 31}" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="11" font-weight="700" fill="${text}">${num}</text>
        <text x="${x + 62}" y="${y + 33}" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="21" font-weight="900" fill="${text}">${name}</text>
        <text x="${x + 176}" y="${y + 32}" font-family="Noto Sans SC, sans-serif" font-size="16" fill="${text}" opacity="0.66">${detail}</text>
        <path d="M${x + 1292} ${y + 18}L${x + 1300} ${y + 26}L${x + 1292} ${y + 34}" fill="none" stroke="${text}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.58"/>
      </g>`;
    }).join('')}
    <path d="M848 323C916 344 962 320 986 366C1011 413 904 431 988 470C1062 504 1154 450 1240 486" fill="none" stroke="${CLAY}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>
    ${card({
      x: 78, y: 746, width: 1444, height: 51, fill: CREAM_LIGHT, rotate: 0, filter: 'smallShadow',
      content: `<rect x="78" y="746" width="8" height="51" rx="4" fill="${CLAY}"/>
        <text x="106" y="778" font-family="Noto Sans SC, sans-serif" font-size="16" font-weight="600" fill="${COFFEE}">前两模块管「听懂、找到」，后三模块管「查准、说清、记住」。</text>`,
    })}
  `,
});

illustrations['post-ai-flow-03-v2'] = baseSvg({
  page: '07',
  section: 'CONVERSATION / REUSABLE ASSET',
  title: '一个对话 = 一个输出端 = 一个技能',
  subtitle: '对话不是聊天记录，而是你可以反复调用的工具',
  footer: '改名、分组、沉淀——三个小动作，慢慢把经验变成资产。',
  seed: 17,
  body: `
    ${card({
      x: 68, y: 236, width: 448, height: 326, fill: TAN, rotate: -0.9,
      content: `<rect x="68" y="236" width="448" height="72" rx="8" fill="${CLAY_LIGHT}" opacity="0.25"/>
        <text x="96" y="268" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">01 / RENAME</text>
        <rect x="104" y="338" width="360" height="82" rx="8" fill="${CREAM_LIGHT}" filter="url(#smallShadow)"/>
        <text x="126" y="369" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="600" fill="${COFFEE}" opacity="0.46">CONVERSATION TITLE</text>
        <text x="126" y="402" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="28" font-weight="900" fill="${COFFEE}">批号查询</text>
        <path d="M420 371L428 379L420 387" fill="none" stroke="${CLAY}" stroke-width="2.5" stroke-linecap="round"/>
        ${tspanText(96, 467, 18, ['把「新对话」改成具体任务名。', '三天后回来，一眼就能找到。'], { lineHeight: 31, opacity: 0.68 })}`,
    })}
    ${card({
      x: 576, y: 224, width: 448, height: 326, fill: CREAM_LIGHT, rotate: 0.7,
      content: `<rect x="576" y="224" width="448" height="72" rx="8" fill="${TAN}" opacity="0.7"/>
        <text x="604" y="256" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY}">02 / GROUP</text>
        <g transform="translate(626 328)">
          <path d="M0 24H52L66 38H183V108H0Z" fill="${TAN_DARK}" stroke="${CLAY}" stroke-width="2"/>
          <rect x="20" y="53" width="149" height="72" rx="5" fill="${CREAM_LIGHT}"/>
          <text x="39" y="80" font-family="Noto Sans SC, sans-serif" font-size="12" font-weight="600" fill="${COFFEE}" opacity="0.46">QUERY</text>
          <path d="M39 92H142" stroke="${CLAY}" stroke-width="2"/>
        </g>
        ${tspanText(604, 467, 18, ['查询类、写作类、数据类分别归档。', '同类活儿，优先从旧资产里改。'], { lineHeight: 31, opacity: 0.68 })}`,
    })}
    ${card({
      x: 1084, y: 236, width: 448, height: 326, fill: COFFEE, rotate: -0.6,
      content: `<rect x="1084" y="236" width="448" height="72" rx="8" fill="${CREAM_LIGHT}" opacity="0.08"/>
        <text x="1112" y="268" font-family="Noto Sans SC, sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="${CLAY_LIGHT}">03 / KEEP</text>
        <circle cx="1252" cy="390" r="58" fill="${CLAY}"/>
        <path d="M1230 390L1246 406L1276 371" fill="none" stroke="${CREAM_LIGHT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M1330 357H1467M1330 390H1441M1330 423H1390" stroke="${CREAM_LIGHT}" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round"/>
        ${tspanText(1112, 467, 18, ['跑顺一次，直接存成技能。', '下次只说一句话，就能复用。'], { lineHeight: 31, fill: CREAM_LIGHT, opacity: 0.72 })}`,
    })}
    <path d="M292 574V605H768M800 574V605H1308M768 605H1308" fill="none" stroke="${CLAY}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
    <path d="M756 594L770 605L756 616M1296 594L1310 605L1296 616" fill="none" stroke="${CLAY}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${card({
      x: 438, y: 618, width: 724, height: 148, fill: TAN_DARK, rotate: 0,
      content: `<rect x="438" y="618" width="724" height="148" rx="8" fill="${TAN_DARK}" stroke="${COFFEE}" stroke-opacity="0.11"/>
        <path d="M470 648H1128" stroke="${CLAY}" stroke-width="3"/>
        <text x="470" y="687" font-family="Noto Sans SC, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${CLAY}">SINGLE RESPONSIBILITY</text>
        <text x="470" y="724" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="28" font-weight="900" fill="${COFFEE}">一个对话只跑一件事，别混用。</text>
        <text x="1146" y="700" text-anchor="end" font-family="Source Han Serif SC Heavy, SimSun, serif" font-size="56" font-weight="900" fill="${CLAY}" opacity="0.18">1 : 1</text>`,
    })}
  `,
});

async function render() {
  for (const [name, svg] of Object.entries(illustrations)) {
    const svgPath = path.join(OUT, `${name}.svg`);
    const webpPath = path.join(OUT, `${name}.webp`);
    fs.writeFileSync(svgPath, svg, 'utf8');
    const info = await sharp(Buffer.from(svg), { density: 144 })
      .resize(1600, 900)
      .webp({ quality: 92, effort: 6 })
      .toFile(webpPath);
    console.log(`${name}.webp ${info.width}x${info.height} ${info.size} bytes`);
  }
}

render().catch((error) => {
  console.error(error);
  process.exit(1);
});
