export const HEX_R = 2.02;
export const HEX_SPACING = 2.34;

export const ISLANDS = [
  {
    id: 'jt_1993',
    num: '01',
    name: 'Jegadeesh & Titman (1993)',
    subtitle: 'CROSS-SECTIONAL MOMENTUM',
    district: '動能因子・橫斷面動能',
    category: '動能因子',
    q: 0,
    r: 0,
    accentColor: '#c85a32',
    deckColor: '#efe6d5',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=jt_1993',
    summary: '量化動能投資的奠基論文：買進過去 3–12 個月表現最強的贏家股、賣出輸家股，在未來 3–12 個月可獲得顯著超額報酬。',
    items: [
      { title: '核心機制：買強賣弱', tag: '動能效應', desc: '利用投資人反應不足（Underreaction）與羊群效應賺取趨勢延續報酬。' },
      { title: '台股實戰應用', tag: '台股選股', desc: '篩選過去 6 個月漲幅領先的電子權值股與 AI 供應鏈強勢股。' },
      { title: '風險提示：動能崩盤', tag: '風險控管', desc: '市場急劇反轉時動能股回撤較深，需搭配停損或波動度調節。' }
    ]
  },
  {
    id: 'moskowitz_2012',
    num: '02',
    name: 'Moskowitz, Ooi & Pedersen (2012)',
    subtitle: 'TIME SERIES MOMENTUM',
    district: '動能因子・時間序列動能',
    category: '動能因子',
    q: 1,
    r: 0,
    accentColor: '#d97742',
    deckColor: '#f2e8da',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=moskowitz_2012',
    summary: '時間序列動能（TSMOM）：不與其他資產比較，單純依據資產自身過去 12 個月報酬正負號決定作多或空手／避險。',
    items: [
      { title: '自身趨勢追蹤', tag: 'TSMOM', desc: '過去 12 個月超額報酬為正即作多，為負則減碼或避險。' },
      { title: '台股大盤應用', tag: '0050 擇時', desc: '適用於台灣加權指數期貨或 ETF 的趨勢保護與部位調整。' },
      { title: '波動率目標定權', tag: '部位管理', desc: '依近期波動率反比調整持股權重，維持穩定的風險暴露。' }
    ]
  },
  {
    id: 'carhart_1997',
    num: '03',
    name: 'Carhart (1997)',
    subtitle: 'FOUR-FACTOR MODEL',
    district: '動能因子・四因子模型',
    category: '動能因子',
    q: 0,
    r: -1,
    accentColor: '#3b7ea1',
    deckColor: '#e4ecf0',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=carhart_1997',
    summary: '在 Fama-French 三因子基礎上加入「動能因子（MOM）」，解釋共同基金績效持續性，證明多數基金超額報酬來自因子暴露。',
    items: [
      { title: '四因子架構', tag: 'MKT+SMB+HML+MOM', desc: '市場、規模、價值與動能四大系統性風險因子。' },
      { title: '基金績效拆解', tag: '歸因分析', desc: '區分基金經理人的真實選股能力（Alpha）與因子風格（Beta）。' },
      { title: '台股 ETF 評估', tag: '實務應用', desc: '檢視台股高股息與動能型 ETF 的長期風險調整後報酬。' }
    ]
  },
  {
    id: 'mg_1999',
    num: '04',
    name: 'Moskowitz & Grinblatt (1999)',
    subtitle: 'INDUSTRY MOMENTUM',
    district: '擇時與產業・產業動能',
    category: '擇時與產業',
    q: 1,
    r: -1,
    accentColor: '#8c62aa',
    deckColor: '#ede8f2',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=mg_1999',
    summary: '產業動能研究：個股動能很大一部分源自「產業輪動效應」，買進強勢產業龍頭比單純買強勢個股更具持續性。',
    items: [
      { title: '產業群聚效應', tag: '產業輪動', desc: '半導體、航運、重電與金融等產業常呈現波段集體走強。' },
      { title: '台股族群領頭羊', tag: '台股實戰', desc: '先鎖定強勢產業分類指數，再挑選該產業內基本面佳的標的。' },
      { title: '降低個股雜訊', tag: '組合優勢', desc: '以產業為單位配置動能部位，減少單一公司突發利空衝擊。' }
    ]
  },
  {
    id: 'faber_2007',
    num: '05',
    name: 'Faber (2007)',
    subtitle: 'TACTICAL ASSET ALLOCATION',
    district: '擇時與產業・均線擇時',
    category: '擇時與產業',
    q: 2,
    r: -1,
    accentColor: '#4c8e67',
    deckColor: '#e5efe9',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=faber_2007',
    summary: '經典 10 個月（200 日）均線擇時模型：價格站上長期均線時持有股票，跌破時轉入現金或債券，大幅降低空頭最大回撤。',
    items: [
      { title: '簡單有效的均線規則', tag: 'SMA 200', desc: '每月月底檢視收盤價與 10 個月均線，避免情緒化追高殺低。' },
      { title: '大幅縮減 MDD', tag: '下檔保護', desc: '在 2008 金融海嘯與 2022 升息熊市中有效避開主跌段。' },
      { title: '台股多空濾網', tag: '大盤濾網', desc: '適合作為台股投資組合的總資金水位開關。' }
    ]
  },
  {
    id: 'ff_1993',
    num: '06',
    name: 'Fama & French (1993)',
    subtitle: 'THREE-FACTOR MODEL',
    district: '價值與規模・三因子模型',
    category: '價值與規模',
    q: -1,
    r: 0,
    accentColor: '#2f8f83',
    deckColor: '#e5efec',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=ff_1993',
    summary: '諾貝爾獎級經典三因子模型：除了市場風險（Beta），小型股（SMB）與低股價淨值比價值股（HML）長期擁有風險溢酬。',
    items: [
      { title: '規模溢酬 (SMB)', tag: '中小型股', desc: '台股中小型電子與利基型傳產股在多頭期常展現較高爆發力。' },
      { title: '價值溢酬 (HML)', tag: '低估值', desc: '低 P/B、高現金殖利率的價值股具備長期均值回歸優勢。' },
      { title: '資產定價基準', tag: '學術基石', desc: '現代量化選股與多因子模型不可或缺的基礎框架。' }
    ]
  },
  {
    id: 'asness_2013',
    num: '07',
    name: 'Asness, Moskowitz & Pedersen (2013)',
    subtitle: 'VALUE & MOMENTUM EVERYWHERE',
    district: '價值與規模・價值動能雙因子',
    category: '價值與規模',
    q: -1,
    r: 1,
    accentColor: '#b57c3c',
    deckColor: '#f2eadc',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=asness_2013',
    summary: '價值與動能呈現「負相關」互補特性！將低估值（Value）與強趨勢（Momentum）結合，能顯著提升夏普比率（Sharpe Ratio）。',
    items: [
      { title: '負相關互補效應', tag: '組合優化', desc: '價值股逆勢買便宜、動能股順勢買強者，兩者輪流表現平滑淨值。' },
      { title: '避免價值陷阱', tag: '雙重過濾', desc: '加入動能條件可過濾掉基本面持續惡化的「假便宜股」。' },
      { title: '台股雙因子選股', tag: '實戰核心', desc: '尋找本益比偏低且股價剛轉強站上季線的成長價值股。' }
    ]
  },
  {
    id: 'baker_2011',
    num: '08',
    name: 'Baker, Bradley & Wurgler (2011)',
    subtitle: 'LOW-VOLATILITY ANOMALY',
    district: '低波與品質・低波動異常',
    category: '低波與品質',
    q: 0,
    r: 1,
    accentColor: '#2d8c9e',
    deckColor: '#e3eff2',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=baker_2011',
    summary: '顛覆傳統「高風險高報酬」認知：低波動度股票長期風險調整後報酬反而優於高波動投機股，源自基準指數限制與樂透偏好。',
    items: [
      { title: '低波勝高波之謎', tag: 'Low-Vol', desc: '複利效應下，少賠比大賺更重要，低波動組合長期勝出。' },
      { title: '台股防禦配置', tag: '存股核心', desc: '電信、公用事業、金融與高息低波 ETF 的理論基礎。' },
      { title: '行為財務學成因', tag: '投資心理', desc: '散戶偏好追逐高波動題材股，導致低波動優質股被低估。' }
    ]
  },
  {
    id: 'frazzini_2014',
    num: '09',
    name: 'Frazzini & Pedersen (2014)',
    subtitle: 'BETTING AGAINST BETA',
    district: '低波與品質・BAB 策略',
    category: '低波與品質',
    q: 1,
    r: 1,
    accentColor: '#5b7bb2',
    deckColor: '#e6ebf3',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=frazzini_2014',
    summary: 'Betting Against Beta（BAB）：因多數投資人受限槓桿，被迫買進高 Beta 股以追求高報酬，使低 Beta 股長期具備更高 Alpha。',
    items: [
      { title: '槓桿限制理論', tag: 'BAB 因子', desc: '買進低 Beta 資產並適度配置，風險報酬比優於單純抱高 Beta 股。' },
      { title: '台股低貝他選股', tag: '抗震首選', desc: '在大盤震盪或升息循環中，低 Beta 股展現極佳抗跌力。' },
      { title: '與低波因子互補', tag: '防禦矩陣', desc: '結合波動度與系統性 Beta 雙重指標篩選穩健標的。' }
    ]
  },
  {
    id: 'afp_qmj_2019',
    num: '10',
    name: 'Asness, Frazzini & Pedersen (2019)',
    subtitle: 'QUALITY MINUS JUNK',
    district: '低波與品質・品質因子 QMJ',
    category: '低波與品質',
    q: -1,
    r: 2,
    accentColor: '#c94c6d',
    deckColor: '#f3e5e9',
    transit: '對應策略網站：taiwan-stock-strategy/#paper=afp_qmj_2019',
    summary: 'Quality Minus Junk（QMJ）：以獲利能力、成長性、安全性與配息品質四大維度定義「高品質公司」，長期顯著擊敗垃圾股。',
    items: [
      { title: '品質四大支柱', tag: 'ROE・毛利・低負債', desc: '綜合衡量 ROE、毛利率穩定度、低財務槓桿與盈餘品質。' },
      { title: '台股護城河企業', tag: '基本面選股', desc: '篩選具備定價權與穩定自由現金流的台股產業龍頭。' },
      { title: '空頭避風港', tag: '防禦兼成長', desc: '品質因子在景氣衰退期往往能逆勢創造正超額報酬。' }
    ]
  }
];

// Auto-sync new papers from taiwan-stock-strategy/index.html on page refresh
try {
  const res = await fetch('https://annie752703-svg.github.io/taiwan-stock-strategy/index.html', { cache: 'no-store' });
  if (res.ok) {
    const html = await res.text();
    const existingIds = new Set(ISLANDS.map((i) => i.id));
    const occupied = new Set(ISLANDS.map((i) => `${i.q},${i.r}`));
    const spiralCoords = [
      [0, 2], [2, 0], [2, 1], [-2, 1], [-2, 2], [1, 2], [-2, 0], [2, -2], [0, -2], [-1, -1], [3, -1], [3, 0]
    ];
    const palette = ['#c85a32', '#3b7ea1', '#2f8f83', '#8c62aa', '#4c8e67', '#b57c3c', '#2d8c9e', '#c94c6d'];
    const paperRegex = /id:\s*["']([^"']+)["'][\s\S]*?title:\s*["']([^"']+)["'][\s\S]*?fullTitle:\s*["']([^"']+)["'][\s\S]*?tag:\s*["']([^"']+)["'][\s\S]*?note:\s*["']([^"']+)["']/g;
    let match;
    while ((match = paperRegex.exec(html)) !== null) {
      const [, id, title, fullTitle, tag, note] = match;
      if (existingIds.has(id)) continue;
      existingIds.add(id);
      const coord = spiralCoords.find(([q, r]) => !occupied.has(`${q},${r}`)) || [ISLANDS.length % 4 - 1, Math.floor(ISLANDS.length / 4) + 1];
      occupied.add(`${coord[0]},${coord[1]}`);
      const num = String(ISLANDS.length + 1).padStart(2, '0');
      const color = palette[ISLANDS.length % palette.length];
      ISLANDS.push({
        id,
        num,
        name: title,
        subtitle: fullTitle.toUpperCase().slice(0, 36),
        district: `自動同步・${tag}`,
        category: '動能因子',
        q: coord[0],
        r: coord[1],
        accentColor: color,
        deckColor: '#efe6d5',
        transit: `對應策略網站：taiwan-stock-strategy/#paper=${id}`,
        summary: note,
        items: [
          { title: fullTitle, tag, desc: note },
          { title: '自動同步文獻', tag: '即時更新', desc: '從 taiwan-stock-strategy 自動抓取之最新研究文獻。' }
        ]
      });
    }
  }
} catch (_) {
  // Offline or CORS fallback: use built-in ISLANDS
}

// Also sync custom papers added via UI (stored in same-origin localStorage)
try {
  const customRaw = localStorage.getItem('paperalpha_custom_papers_v1');
  if (customRaw) {
    const customList = JSON.parse(customRaw);
    const existingIds = new Set(ISLANDS.map((i) => i.id));
    const occupied = new Set(ISLANDS.map((i) => `${i.q},${i.r}`));
    const spiralCoords = [
      [0, 2], [2, 0], [2, 1], [-2, 1], [-2, 2], [1, 2], [-2, 0], [2, -2], [0, -2], [-1, -1], [3, -1], [3, 0]
    ];
    const palette = ['#c85a32', '#3b7ea1', '#2f8f83', '#8c62aa', '#4c8e67', '#b57c3c', '#2d8c9e', '#c94c6d'];
    const catMap = {
      momentum: '動能因子',
      defensive: '低波與品質',
      value: '價值與規模',
      timing: '擇時與產業'
    };
    for (const raw of customList) {
      const p = (raw && raw.paper) ? raw.paper : raw;
      if (!p || (!p.id && !p.title)) continue;
      const pid = p.id || `custom_${p.title}`;
      if (existingIds.has(pid)) continue;
      existingIds.add(pid);
      const coord = spiralCoords.find(([q, r]) => !occupied.has(`${q},${r}`)) || [ISLANDS.length % 4 - 1, Math.floor(ISLANDS.length / 4) + 1];
      occupied.add(`${coord[0]},${coord[1]}`);
      ISLANDS.push({
        id: pid,
        num: String(ISLANDS.length + 1).padStart(2, '0'),
        name: p.title || pid,
        subtitle: (p.fullTitle || p.title || '').toUpperCase().slice(0, 36),
        district: `自訂論文・${p.tag || '量化因子'}`,
        category: (raw && catMap[raw.category]) || '動能因子',
        q: coord[0],
        r: coord[1],
        accentColor: palette[ISLANDS.length % palette.length],
        deckColor: '#efe6d5',
        transit: `對應策略網站：taiwan-stock-strategy/#paper=${pid}`,
        summary: p.note || p.actionDesc || '使用者自訂新增之量化研究文獻。',
        items: [
          { title: p.fullTitle || p.title || '自訂文獻', tag: p.tag || '自訂', desc: p.note || '由網站介面新增之研究策略。' }
        ]
      });
    }
  }
} catch (_) {
  // Ignore localStorage parse errors
}

export const FLOWS = [
  {
    id: 'F1',
    title: '動能雙核心串聯',
    from: 'jt_1993',
    to: 'moskowitz_2012',
    color: '#c85a32',
    resource: '橫斷面 × 時間序列',
    desc: '結合個股相對強弱（JT 1993）與大盤趨勢濾網（TSMOM 2012），提升動能策略穩定度。'
  },
  {
    id: 'F2',
    title: '價值與動能互補線',
    from: 'ff_1993',
    to: 'asness_2013',
    color: '#2f8f83',
    resource: 'Value + Momentum',
    desc: '從三因子價值出發，結合動能因子形成負相關互補組合。'
  },
  {
    id: 'F3',
    title: '動能與產業輪動線',
    from: 'jt_1993',
    to: 'mg_1999',
    color: '#8c62aa',
    resource: '產業動能歸因',
    desc: '拆解個股動能背後的產業群聚效應，掌握台股主流族群輪動。'
  },
  {
    id: 'F4',
    title: '均線擇時保護線',
    from: 'mg_1999',
    to: 'faber_2007',
    color: '#4c8e67',
    resource: 'SMA 200 風控',
    desc: '以長期均線作為多空總開關，保護產業動能部位免於熊市重挫。'
  },
  {
    id: 'F5',
    title: '低波防禦雙因子線',
    from: 'baker_2011',
    to: 'frazzini_2014',
    color: '#2d8c9e',
    resource: 'Low-Vol + BAB',
    desc: '結合低波動異常與 Betting Against Beta，打造抗震防禦核心。'
  },
  {
    id: 'F6',
    title: '品質與低波護城河',
    from: 'baker_2011',
    to: 'afp_qmj_2019',
    color: '#c94c6d',
    resource: 'Quality + Low-Vol',
    desc: '低波動搭配高 ROE 與低負債品質指標，篩選長抱型台股標的。'
  },
  {
    id: 'F7',
    title: '多因子模型演進線',
    from: 'ff_1993',
    to: 'carhart_1997',
    color: '#3b7ea1',
    resource: '三因子 → 四因子',
    desc: '從 Fama-French 三因子演進至加入動能因子的 Carhart 四因子模型。'
  }
];

export const DAY_PRESETS = {
  dawn: {
    label: '清晨',
    zenith: '#6488b8',
    horizon: '#f7c59f',
    ground: '#e9c7b0',
    sunPos: [30, 12, 16],
    sunColor: '#ffbe82',
    sunIntensity: 1.45,
    hemiSky: '#ffd9b8',
    hemiGround: '#7e6d68',
    hemiIntensity: 0.95,
    waterColor: '#5c9aa8',
    nightFactor: 0.15
  },
  day: {
    label: '白天',
    zenith: '#7ab9d9',
    horizon: '#f7efe3',
    ground: '#e7d9cd',
    sunPos: [20, 28, 16],
    sunColor: '#fff5e4',
    sunIntensity: 2.15,
    hemiSky: '#fffaf0',
    hemiGround: '#8b7b70',
    hemiIntensity: 1.15,
    waterColor: '#5db1b6',
    nightFactor: 0.0
  },
  dusk: {
    label: '黃昏',
    zenith: '#464d7a',
    horizon: '#ee8b68',
    ground: '#9d6a64',
    sunPos: [-28, 10, 14],
    sunColor: '#ff8e5c',
    sunIntensity: 1.55,
    hemiSky: '#ff9d78',
    hemiGround: '#51414e',
    hemiIntensity: 0.85,
    waterColor: '#48798e',
    nightFactor: 0.45
  },
  night: {
    label: '夜晚',
    zenith: '#11192e',
    horizon: '#263455',
    ground: '#161c2c',
    sunPos: [-14, 20, -16],
    sunColor: '#9ab6ff',
    sunIntensity: 0.72,
    hemiSky: '#435a8a',
    hemiGround: '#1b2030',
    hemiIntensity: 0.58,
    waterColor: '#214559',
    nightFactor: 1.0
  }
};
