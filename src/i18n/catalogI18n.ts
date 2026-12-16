import { GlossaryTerm, GuideArticle, Language, ToolMeta } from '../types/market';

interface LocalizedToolFields {
  title: string;
  shortTitle: string;
  category: string;
  description: string;
}

const TOOL_I18N: Record<string, Partial<Record<Language, LocalizedToolFields>>> = {
  'liquidation-calculator': {
    es: {
      title: 'Calculadora de Precio de Liquidación Cripto',
      shortTitle: 'Calc. Liquidación',
      category: 'Riesgo Futuros',
      description: 'Calcula niveles exactos de liquidación aislada y cruzada para contratos perpetuos Long y Short con apalancamiento 1x–125x.',
    },
    de: {
      title: 'Krypto-Liquidationspreis-Rechner',
      shortTitle: 'Liquidation',
      category: 'Futures-Risiko',
      description: 'Berechnen Sie exakte isolierte und Cross-Margin-Liquidationsniveaus für Long- und Short-Perpetuals (1x–125x).',
    },
    zh: {
      title: '加密货币强平价格计算器',
      shortTitle: '强平计算器',
      category: '合约风控',
      description: '精准测算 1x–125x 杠杆下多空永续合约的逐仓与全仓强制平仓价位。',
    },
    ja: {
      title: '仮想通貨 清算価格計算機',
      shortTitle: '清算価格計算',
      category: '先物リスク',
      description: 'ロング・ショート無期限先物の1x〜125xレバレッジにおける分離/クロス清算水準を正確に算出します。',
    },
  },
  'position-size-calculator': {
    es: {
      title: 'Calculadora de Tamaño de Posición y Riesgo/Beneficio',
      shortTitle: 'Tamaño Posición',
      category: 'Gestión Riesgo',
      description: 'Determina el nocional óptimo, cantidad de tokens y ratio R:R según el riesgo porcentual y distancia al stop-loss.',
    },
    de: {
      title: 'Positionsgrößen- & Chance/Risiko-Rechner',
      shortTitle: 'Positionsgröße',
      category: 'Risikomanagement',
      description: 'Bestimmen Sie optimale Positionsgröße, Token-Anzahl und CRV basierend auf Kontorisiko und Stop-Loss-Abstand.',
    },
    zh: {
      title: '仓位大小与盈亏比计算器',
      shortTitle: '仓位计算器',
      category: '仓位管理',
      description: '根据账户固定风险比例与止损距离，自动计算最优开仓名义价值、代币数量与盈亏比。',
    },
    ja: {
      title: '適正ポジションサイズ & R:R計算機',
      shortTitle: 'ポジションサイズ',
      category: '資金管理',
      description: '口座許容リスク(%)と損切り幅に基づき、最適な想定元本・注文数量・リスクリワード比を算出します。',
    },
  },
  'pnl-calculator': {
    es: {
      title: 'Calculadora de PnL y ROE en Futuros Perpetuos',
      shortTitle: 'PnL y ROE',
      category: 'Rendimiento',
      description: 'Calcula beneficio neto realizado, retorno sobre margen (ROE %), comisiones y precio exacto de equilibrio.',
    },
    de: {
      title: 'Perpetual Futures PnL & ROE Rechner',
      shortTitle: 'PnL & ROE',
      category: 'Performance',
      description: 'Berechnen Sie Nettogewinn, Eigenkapitalrendite (ROE %), Börsengebühren und exakten Break-Even-Preis.',
    },
    zh: {
      title: '永续合约盈亏 (PnL) 与 ROE 计算器',
      shortTitle: 'PnL 与 ROE',
      category: '绩效分析',
      description: '精确计算扣除双边手续费后的净盈亏、保证金回报率 (ROE %) 及保本平仓价。',
    },
    ja: {
      title: '無期限先物 損益(PnL) & ROE 計算機',
      shortTitle: 'PnL & ROE',
      category: 'パフォーマンス',
      description: '手数料込みの純損益、証拠金利益率(ROE %)、損益分岐決済価格を瞬時に算出します。',
    },
  },
  'market-cap-comparator': {
    es: {
      title: 'Simulador Comparativo de Capitalización de Mercado',
      shortTitle: 'Simulador MCap',
      category: 'Valoración',
      description: 'Simula el precio objetivo y múltiplo alcista si PEPE, WIF, BONK o POPCAT alcanzaran la capitalización de DOGE, SOL o BTC.',
    },
    de: {
      title: 'Memecoin Marktkapitalisierungs-Simulator',
      shortTitle: 'MCap Simulator',
      category: 'Bewertung',
      description: 'Simulieren Sie Zielpreis und Faktor, falls PEPE, WIF oder BONK die Marktkapitalisierung von DOGE, SOL oder BTC erreichen.',
    },
    zh: {
      title: 'Meme 币目标市值对比模拟器',
      shortTitle: '市值对标器',
      category: '估值模型',
      description: '模拟 PEPE、WIF、BONK 或 POPCAT 达到 DOGE、SHIB、SOL 或 BTC 市值时的理论目标单价与倍数。',
    },
    ja: {
      title: 'ミームコイン 時価総額比較シミュレーター',
      shortTitle: '時価総額比較',
      category: 'バリュエーション',
      description: 'PEPE・WIF・BONK等がDOGE・SOL・BTCの時価総額に到達した場合の想定単価と上昇倍率を試算します。',
    },
  },
  'dca-calculator': {
    es: {
      title: 'Calculadora DCA y Precio Promedio de Entrada',
      shortTitle: 'Promedio DCA',
      category: 'Portafolio',
      description: 'Planifica órdenes escalonadas para calcular tu costo base promedio, capital invertido y porcentaje para empatar.',
    },
    de: {
      title: 'DCA & Durchschnittskurs-Rechner',
      shortTitle: 'DCA Rechner',
      category: 'Portfolio',
      description: 'Planen Sie gestaffelte Kauftranchen für Ihren gewichteten Einstandskurs, Kapitaleinsatz und Break-Even-Abstand.',
    },
    zh: {
      title: '分批定投 (DCA) 与平均成本计算器',
      shortTitle: 'DCA 均价',
      category: '仓位配置',
      description: '规划多档位挂单买入方案，自动计算加权持仓成本、总投入资金及回本所需涨幅。',
    },
    ja: {
      title: 'DCA（分割購入）平均取得単価計算機',
      shortTitle: 'DCA 平均単価',
      category: 'ポートフォリオ',
      description: '複数価格帯の指値買い注文から加重平均取得単価・総投資額・損益分岐までの必要上昇率を算出します。',
    },
  },
  'funding-fee-calculator': {
    es: {
      title: 'Calculadora de Tasa de Financiación y Arbitraje Carry',
      shortTitle: 'Calc. Financiación',
      category: 'Derivados',
      description: 'Proyecta pagos cada 8 horas, costo de tenencia acumulado y rendimiento anualizado TAE en arbitraje delta-neutral.',
    },
    de: {
      title: 'Funding-Gebühren & Carry-Arbitrage-Rechner',
      shortTitle: 'Funding-Rechner',
      category: 'Derivate',
      description: 'Projizieren Sie 8-Stunden-Funding-Zahlungen, Haltekosten und delta-neutrale Spot-Perp-Carry-APR.',
    },
    zh: {
      title: '资金费率成本与期现套利收益计算器',
      shortTitle: '费率套利',
      category: '衍生品工具',
      description: '测算每8小时资金费率收支、累计持仓摩擦成本及 Delta 中性期现套利年化收益率 (APR)。',
    },
    ja: {
      title: '資金調達率コスト & キャリー裁定計算機',
      shortTitle: '資金調達率計算',
      category: 'デリバティブ',
      description: '8時間ごとのファンディング収支、保有コスト、デルタニュートラル裁定取引の年率利回り(APR)を試算します。',
    },
  },
  'impermanent-loss-calculator': {
    es: {
      title: 'Simulador de Pérdida Impermanente (IL) en DEX LP',
      shortTitle: 'Pérdida Imp. (IL)',
      category: 'DeFi y DEX',
      description: 'Compara los rendimientos de un pool AMM frente a mantener HODL bajo distintos escenarios de divergencia de precio.',
    },
    de: {
      title: 'DEX LP Impermanent-Loss-Simulator',
      shortTitle: 'Impermanent Loss',
      category: 'DeFi & DEX',
      description: 'Vergleichen Sie AMM-Liquiditätspools inklusive Gebühren-APR direkt mit reinem HODL bei Preisdivergenzen.',
    },
    zh: {
      title: 'DEX 做市无常损失 (IL) 模拟器',
      shortTitle: '无常损失',
      category: 'DeFi 与 DEX',
      description: '对比恒定乘积 AMM 流动性做市收益与单纯持币 (HODL) 在不同价格偏离情景下的净值差异。',
    },
    ja: {
      title: 'DEX LP インパーマネントロス (IL) シミュレーター',
      shortTitle: '変動損失 (IL)',
      category: 'DeFi & DEX',
      description: 'RaydiumやUniswap等のAMM流動性提供における変動損失(IL)と手数料収入をガチホ(HODL)と比較します。',
    },
  },
  'token-safety-checklist': {
    es: {
      title: 'Auditor On-Chain de Liquidez DEX y Volumen Ficticio',
      shortTitle: 'Auditor DEX',
      category: 'Seguridad On-Chain',
      description: 'Inspecciona profundidad real en DexScreener, ratio Liquidez/FDV, balance compra/venta y riesgo de deslizamiento.',
    },
    de: {
      title: 'On-Chain DEX-Liquiditäts- & Wash-Volume-Prüfer',
      shortTitle: 'DEX Auditor',
      category: 'On-Chain Sicherheit',
      description: 'Prüfen Sie live DexScreener-Pooltiefe, Liq/FDV-Verhältnis, Kauf-/Verkaufsbalance und Slippage-Risiko.',
    },
    zh: {
      title: '链上 DEX 流动性深度与虚假交易审计器',
      shortTitle: 'DEX 审计',
      category: '链上安全',
      description: '调用实时 DexScreener 数据检测池子流动性、流动性/FDV 健康比、买卖订单比与刷量风险。',
    },
    ja: {
      title: 'オンチェーン DEX 流動性 & ウォッシュ取引監査',
      shortTitle: 'DEX 監査',
      category: 'オンチェーン安全',
      description: 'DexScreener実データで流動性深度、流動性/FDV健全度、売買注文バランスとスリッページリスクを検査します。',
    },
  },
};

export function getLocalizedTool(tool: ToolMeta, lang: Language): {
  title: string;
  shortTitle: string;
  category: string;
  description: string;
} {
  if (lang === 'en') {
    return {
      title: tool.title,
      shortTitle: tool.shortTitle,
      category: tool.category,
      description: tool.description,
    };
  }
  const tr = TOOL_I18N[tool.slug]?.[lang];
  if (tr) return tr;
  return {
    title: tool.title,
    shortTitle: tool.shortTitle,
    category: tool.category,
    description: tool.description,
  };
}

interface LocalizedGuideData {
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
  faqs: { q: string; a: string }[];
}

const GUIDE_I18N: Record<string, Partial<Record<Language, LocalizedGuideData>>> = {
  'liquidation-heatmap-strategy': {
    es: {
      title: 'Cómo Leer Mapas de Liquidaciones Cripto Como un Market Maker',
      category: 'Derivados',
      readTime: '6 min lectura',
      publishedAt: 'Diciembre 2026',
      summary: 'Descubre por qué el precio gravita hacia bolsones densos de apalancamiento 25x–100x y cómo evitar barridos en PEPE, WIF y BTC.',
      sections: [
        {
          heading: 'Por Qué los Clústeres Funcionan Como Imanes de Liquidez',
          body: [
            'En futuros perpetuos, los operadores colocan órdenes de liquidación forzada a distancias matemáticas fijas respecto a máximos y mínimos recientes. Posiciones largas 50x crean densos pools de venta forzada cerca de un 1.6% debajo de la entrada.',
            'Los grandes proveedores de liquidez necesitan contrapartida masiva para ejecutar órdenes sin deslizamiento. Barrer un bolsón de liquidación genera la clásica reversión con mecha larga.',
          ],
        },
        {
          heading: 'Combinar el Delta de Interés Abierto con Confirmación de Barrido',
          body: [
            'Nunca operes en contra solo porque haya un clúster cercano. Verifica si el Interés Abierto (OI) cae bruscamente al perforar la zona, confirmando liquidación forzada y no nuevo dinero tendencial.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Los mapas de liquidación muestran órdenes límite ocultas exactas?',
          a: 'No. Modelan bandas estimadas de liquidación forzada según niveles de apalancamiento (10x–100x) y acumulación de Interés Abierto.',
        },
        {
          q: '¿Qué temporalidad funciona mejor para memecoins?',
          a: 'Para tokens volátiles como PEPE, WIF y POPCAT, los horizontes de 24 horas y 3 días capturan con mayor precisión los bolsones intradía.',
        },
      ],
    },
    de: {
      title: 'Krypto-Liquidations-Heatmaps Wie ein Market Maker Lesen',
      category: 'Derivate',
      readTime: '6 Min. Lesezeit',
      publishedAt: 'Dezember 2026',
      summary: 'Erfahren Sie, warum Kurse zu dichten 25x–100x Hebel-Liquidationszonen tendieren und wie Sie Stop-Hunts bei PEPE, WIF und BTC umgehen.',
      sections: [
        {
          heading: 'Warum Liquidationscluster als Liquiditätsmagnete wirken',
          body: [
            'Im Perpetual-Handel entstehen kalkulierbare Zwangsliquidationsbänder in festen Abständen zu markanten Hochs und Tiefs. Eine Häufung von 50x Longs bildet etwa 1,6% unter dem Einstieg dichte Verkaufscluster.',
            'Große Liquiditätsanbieter nutzen diese erzwungenen Market-Orders, um große Positionen mit minimalem Slippage auszuführen – oft gefolgt von scharfen Umkehrdochten.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Zeigen Liquidations-Heatmaps exakte versteckte Limit-Orders?',
          a: 'Nein. Sie modellieren geschätzte Zwangsliquidationsbänder anhand von Hebelstufen (10x–100x) und Open-Interest-Aufbau.',
        },
      ],
    },
    zh: {
      title: '如何像做市商一样读懂加密货币清算热力图',
      category: '衍生品策略',
      readTime: '6 分钟阅读',
      publishedAt: '2026年12月',
      summary: '深入理解价格为何频频被 25x–100x 高杠杆强平池吸引，并在 PEPE、WIF 与 BTC 交易中避开插针扫损。',
      sections: [
        {
          heading: '为什么强平密集区会充当流动性磁铁？',
          body: [
            '在永续合约市场中，大量杠杆交易者会在关键高低点附近以固定数学比例触发强制平仓。例如 50 倍多单会在入场价下方约 1.6% 处聚集密集的强制卖盘。',
            '大型做市商与量化执行算法需要庞大对手盘来减少滑点。集中扫清强平池后，往往就会出现常见的长影线反转行情。',
          ],
        },
      ],
      faqs: [
        {
          q: '清算热力图展示的是精确隐藏限价单吗？',
          a: '不是。热力图基于交易所杠杆层级（10x–100x）及未平仓合约堆积推算强制强平价格区间。',
        },
      ],
    },
    ja: {
      title: 'マーケットメイカーのように仮想通貨清算ヒートマップを読む方法',
      category: 'デリバティブ',
      readTime: '読了目安 6分',
      publishedAt: '2026年12月',
      summary: '価格が25x–100xの高レバレッジ清算帯に引き寄せられるメカニズムと、PEPE・WIF・BTCでの狩り回避策を解説。',
      sections: [
        {
          heading: 'なぜ清算クラスターは流動性の磁石になるのか',
          body: [
            '無期限先物市場では、レバレッジ勢の強制ロスカット水準が高値・安値の周辺に数学的に集中します。例えば50倍ロングはエントリーから約1.6%下に膨大な強制売り注文を作ります。',
            '大口流動性プロバイダーはスリッページを抑えて大口注文を約定させるため、こうした強制注文プールを掃きに行く動きを見せます。',
          ],
        },
      ],
      faqs: [
        {
          q: '清算ヒートマップは取引所の隠れた指値注文そのものを表示していますか？',
          a: 'いいえ。各取引所のレバレッジ帯(10x〜100x)と建玉(OI)の蓄積から推定される強制清算ゾーンを可視化しています。',
        },
      ],
    },
  },
  'funding-rate-arbitrage': {
    es: {
      title: 'Arbitraje de Tasas de Financiación: Rendimiento Delta-Neutral en Memecoins',
      category: 'Arbitraje',
      readTime: '5 min lectura',
      publishedAt: 'Diciembre 2026',
      summary: 'Cómo capturar entre 30% y 120% TAE anualizado emparejando spot y contratos cortos perpetuos durante euforia especulativa.',
      sections: [
        {
          heading: 'Mecánica de los Pagos de Financiación Perpetua',
          body: [
            'A diferencia de los futuros trimestrales, los perpetuos anclan su precio al índice spot mediante transferencias periódicas cada 8 horas (o cada hora en Hyperliquid).',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Cuál es el mayor riesgo del arbitraje de financiación?',
          a: 'Picos alcistas repentinos pueden liquidar la pata corta si el margen es ajustado, o la tasa puede volverse negativa bruscamente.',
        },
      ],
    },
    de: {
      title: 'Funding-Rate-Arbitrage: Delta-Neutrale Renditen bei Memecoins',
      category: 'Arbitrage',
      readTime: '5 Min. Lesezeit',
      publishedAt: 'Dezember 2026',
      summary: 'Wie institutionelle Desks 30%–120% APR erzielen, indem sie Spot-Bestände mit Short-Perpetuals absichern.',
      sections: [
        {
          heading: 'Mechanik der Perpetual-Funding-Zahlungen',
          body: [
            'Bei positiver Finanzierung zahlen Long-Trader alle 8 Stunden an Short-Trader, um den Kontraktpreis nahe am Spot-Index zu halten.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Was ist das größte Risiko bei Funding-Arbitrage?',
          a: 'Schnelle Aufwärtsspikes können ein knapp besichertes Short-Leg liquidieren, oder Funding-Raten drehen rasch ins Negative.',
        },
      ],
    },
    zh: {
      title: '资金费率套利：在 Meme 币中捕获 Delta 中性年化收益',
      category: '套利策略',
      readTime: '5 分钟阅读',
      publishedAt: '2026年12月',
      summary: '机构交易台如何在狂热行情中通过“现货多单 + 1倍永续空单”稳定赚取 30%–120% 年化费率收益。',
      sections: [
        {
          heading: '永续合约资金费率运作机制',
          body: [
            '当永续合约市场看涨情绪过热时，资金费率为正，多头每 8 小时（Hyperliquid 为每小时）向空头支付资金费率，年化 APR 常超过 30%。',
          ],
        },
      ],
      faqs: [
        {
          q: '资金费率套利最大的风险是什么？',
          a: '极端单边暴涨可能导致空单保证金不足被强平，或市场降温后资金费率迅速转为负值。',
        },
      ],
    },
    ja: {
      title: 'ファンディングレート裁定取引：ミームコインでのデルタニュートラル運用',
      category: 'アービトラージ',
      readTime: '読了目安 5分',
      publishedAt: '2026年12月',
      summary: '現物ロングと1倍無期限ショートを両建てし、相場高騰時に年率30%〜120%の資金調達率を受け取るプロ手法。',
      sections: [
        {
          heading: '無期限先物ファンディングの仕組み',
          body: [
            '強気相場で無期限価格が現物を上回ると資金調達率がプラスとなり、ロング保有者が8時間ごとにショート保有者へ支払います。',
          ],
        },
      ],
      faqs: [
        {
          q: 'FR裁定取引における最大のリスクは何ですか？',
          a: '急騰時にショート側の証拠金維持率が圧迫されて強制決済されるリスクと、急激なFRマイナス転換です。',
        },
      ],
    },
  },
  'open-interest-divergences': {
    es: {
      title: 'Divergencias de Interés Abierto vs Precio: Detectar Techos de Agotamiento',
      category: 'Estructura de Mercado',
      readTime: '5 min lectura',
      publishedAt: 'Noviembre 2026',
      summary: 'Interpreta los cuatro cuadrantes Precio-OI para saber si una ruptura tiene capital nuevo o solo cierre de cortos.',
      sections: [
        {
          heading: 'Los Cuatro Cuadrantes de Precio e Interés Abierto',
          body: [
            'Precio Sube + OI Sube confirma expansión saludable de tendencia. Precio Sube + OI Cae revela un rally impulsado por cobertura de cortos propenso a frenarse.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿El Interés Abierto mide compras frente a ventas?',
          a: 'No directamente. Combina el cambio de OI con la dirección del precio y las tasas de financiación para identificar al agresor.',
        },
      ],
    },
    de: {
      title: 'Open Interest vs. Preis-Divergenzen: Erschöpfungshochs Erkennen',
      category: 'Marktstruktur',
      readTime: '5 Min. Lesezeit',
      publishedAt: 'November 2026',
      summary: 'Analysieren Sie die vier Preis-OI-Quadranten, um echte Ausbrüche von Short-Covering-Rallyes zu trennen.',
      sections: [
        {
          heading: 'Die vier Preis- und Open-Interest-Regime',
          body: [
            'Preis steigt + OI steigt signalisiert frisches Kapital. Preis steigt + OI fällt zeigt häufig reine Short-Eindeckungen.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Misst Open Interest direkt Kauf- oder Verkaufsdruck?',
          a: 'Nein, jeder Kontrakt hat Käufer und Verkäufer. Erst in Kombination mit Preis und Funding zeigt sich der Treiber.',
        },
      ],
    },
    zh: {
      title: '持仓量 (OI) 与价格背离：精准识别行情见顶信号',
      category: '市场结构',
      readTime: '5 分钟阅读',
      publishedAt: '2026年11月',
      summary: '掌握价格与未平仓合约的四种经典象限，区分增量资金推动与空头回补假突破。',
      sections: [
        {
          heading: '价格与持仓量的四大象限矩阵',
          body: [
            '价涨量升且 OI 上升代表增量多头进场；若价格上涨但 OI 持续下降，则说明主要为空头平仓推动，上涨动能往往难以持续。',
          ],
        },
      ],
      faqs: [
        {
          q: '未平仓合约能直接区分主买还是主卖吗？',
          a: '不能。每份合约都有买卖双方，需结合价格趋势与资金费率综合判断主导力量。',
        },
      ],
    },
    ja: {
      title: '建玉 (OI) と価格のダイバージェンス：天井反転の見極め方',
      category: '市場構造',
      readTime: '読了目安 5分',
      publishedAt: '2026年11月',
      summary: '価格と建玉推移の4象限を読み解き、本物のトレンドかショートの買い戻し一巡かを見抜く方法。',
      sections: [
        {
          heading: '価格と建玉 (OI) の4つの基本パターン',
          body: [
            '価格上昇＋OI増加は新規資金流入、価格上昇＋OI減少はショートカバー主導であり失速しやすい兆候です。',
          ],
        },
      ],
      faqs: [
        {
          q: '建玉の増減だけで買いと売りのどちらが多いか分かりますか？',
          a: '単独では判別できません。価格変動と資金調達率を組み合わせて主導サイドを判断します。',
        },
      ],
    },
  },
  'memecoin-liquidity-cycles': {
    es: {
      title: 'Ciclos de Liquidez en Memecoins de Solana vs. Ethereum',
      category: 'DEX On-Chain',
      readTime: '6 min lectura',
      publishedAt: 'Noviembre 2026',
      summary: 'Comprende cómo rota el capital desde BTC y SOL hacia pools de Raydium, Base L2 y futuros en grandes exchanges.',
      sections: [
        {
          heading: 'Velocidad frente a Profundidad entre Cadenas',
          body: [
            'Solana lidera la velocidad especulativa por sus bajas comisiones, mientras Ethereum y Base ofrecen pools más profundos para tickets institucionales.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Cuál es un ratio Liquidez/FDV saludable en DEX?',
          a: 'Tokens consolidados mantienen entre 3% y 10% de liquidez respecto a su FDV; por debajo del 1% hay alto riesgo de deslizamiento.',
        },
      ],
    },
    de: {
      title: 'Solana vs. Ethereum Memecoin-Liquiditätszyklen Erklärt',
      category: 'On-Chain DEX',
      readTime: '6 Min. Lesezeit',
      publishedAt: 'November 2026',
      summary: 'Verstehen Sie die Kapitalrotation von BTC & SOL in Raydium-Midcaps, Base L2 und CEX-Perpetuals.',
      sections: [
        {
          heading: 'Geschwindigkeit vs. Pooltiefe zwischen Blockchains',
          body: [
            'Solana dominiert beim Umschlagtempo, während Ethereum und Base tiefere Stablecoin-Pools für größere Ticketgrößen bereitstellen.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Welches Liquidität/FDV-Verhältnis gilt als gesund?',
          a: 'Etablierte DEX-Token halten meist 3% bis 10% Liquidität im Verhältnis zum FDV.',
        },
      ],
    },
    zh: {
      title: '深度解析 Solana 与以太坊 Meme 币流动性轮动周期',
      category: '链上 DEX',
      readTime: '6 分钟阅读',
      publishedAt: '2026年11月',
      summary: '掌握资金如何从 BTC、SOL 外溢至 Raydium、Base 生态并最终进入一线中心化交易所永续合约。',
      sections: [
        {
          heading: '跨链交易速度与流动池深度对比',
          body: [
            'Solana 凭借极低手续费统治散户高频轮动，而以太坊与 Base 则凭借更深的稳定币流动池承接更大体量的资金配置。',
          ],
        },
      ],
      faqs: [
        {
          q: 'DEX 代币健康的流动性/FDV比例是多少？',
          a: '成熟币种通常维持在 3%–10% 之间，低于 1% 则意味着极高的滑点与大户砸盘风险。',
        },
      ],
    },
    ja: {
      title: 'Solana vs Ethereum ミームコインの流動性サイクル徹底解説',
      category: 'オンチェーンDEX',
      readTime: '読了目安 6分',
      publishedAt: '2026年11月',
      summary: 'BTCやSOLからRaydium・Baseエコシステム・CEX無期限上場へと資金が循環する構造を解析。',
      sections: [
        {
          heading: 'チェーンごとの回転速度と流動性深度の違い',
          body: [
            'Solanaは超低コストにより個人投資家の回転率が極めて高く、EthereumやBaseは深いLPプールにより大口資金を受け入れます。',
          ],
        },
      ],
      faqs: [
        {
          q: 'DEXトークンにおける健全な流動性/FDV比率の目安は？',
          a: '一般的にFDVの3%〜10%が健全とされ、1%未満はスリッページリスクが極めて高い状態です。',
        },
      ],
    },
  },
  'position-sizing-perps': {
    es: {
      title: 'Tamaño de Posición y Matemática de Apalancamiento en Memecoins',
      category: 'Gestión de Riesgo',
      readTime: '5 min lectura',
      publishedAt: 'Octubre 2026',
      summary: 'Por qué tu riesgo en dólares depende de la distancia al stop-loss y el tamaño nocional, no del multiplicador.',
      sections: [
        {
          heading: 'Separar el Apalancamiento de Margen del Riesgo de Cuenta',
          body: [
            'Con $10,000 arriesgando 1.5% ($150) y un stop del 5%, el tamaño correcto es $3,000 nocionales sin importar si usas 3x o 10x, siempre que la liquidación quede lejos del stop.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Cuál es el límite seguro de apalancamiento en memecoins?',
          a: 'La mayoría de traders sistemáticos limitan su apalancamiento efectivo a 2x–5x debido a mechas intradía del 8%–15%.',
        },
      ],
    },
    de: {
      title: 'Positionsgröße & Hebel-Mathematik für Volatile Memecoins',
      category: 'Risikomanagement',
      readTime: '5 Min. Lesezeit',
      publishedAt: 'Oktober 2026',
      summary: 'Warum Stop-Loss-Abstand und Positionswert Ihr Dollar-Risiko bestimmen – und wie Sie 20% Schwankungen überleben.',
      sections: [
        {
          heading: 'Margin-Hebel vom Kontorisiko entkoppeln',
          body: [
            'Bei 10.000 $ Kapital, 1,5% Risiko (150 $) und 5% Stop-Loss beträgt die Positionsgröße exakt 3.000 $ – unabhängig vom Hebel-Regler.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Welcher Hebel gilt bei Memecoin-Perpetuals als sicher?',
          a: 'Systematische Trader begrenzen den effektiven Hebel meist auf 2x–5x.',
        },
      ],
    },
    zh: {
      title: '高波动 Meme 币永续合约的仓位管理与杠杆数学',
      category: '风险控制',
      readTime: '5 分钟阅读',
      publishedAt: '2026年10月',
      summary: '彻底理清决定实际亏损的是止损距离与名义仓位，而非界面上的杠杆倍数。',
      sections: [
        {
          heading: '将杠杆倍数与单笔账户风险解耦',
          body: [
            '10,000 美元账户单笔只亏 1.5%（150 美元），若止损幅为 5%，则开仓总名义价值应固定为 3,000 美元。只要强平价在止损之外，使用 3x 或 10x 止损亏损完全相同。',
          ],
        },
      ],
      faqs: [
        {
          q: 'Meme 币永续交易的安全杠杆上限是多少？',
          a: '由于经常出现 8%–15% 的日内上下插针，多数系统化交易员会将实际有效杠杆控制在 2x–5x 以内。',
        },
      ],
    },
    ja: {
      title: '高ボラティリティ銘柄のためのポジションサイズとレバレッジ数学',
      category: 'リスク管理',
      readTime: '読了目安 5分',
      publishedAt: '2026年10月',
      summary: '損失額を決めるのはレバレッジ倍率ではなく損切り幅と名目ポジション額であることを数式で解説。',
      sections: [
        {
          heading: 'レバレッジ倍率と口座リスクを切り離す',
          body: [
            '資金10,000ドル・許容リスク1.5%（150ドル）・損切り幅5%なら想定元本は3,000ドルです。清算価格が損切りの外にあれば倍率設定に関わらず損失額は同一です。',
          ],
        },
      ],
      faqs: [
        {
          q: 'ミームコイン無期限先物の安全なレバレッジ上限は？',
          a: '日中で8%〜15%のヒゲが頻発するため、実効レバレッジは2x〜5x以内に抑えるのが定石です。',
        },
      ],
    },
  },
  'dex-rug-risk-metrics': {
    es: {
      title: 'Detectar Volumen Ficticio, Liquidez Escasa y Riesgo de Rug en DEX',
      category: 'Seguridad On-Chain',
      readTime: '5 min lectura',
      publishedAt: 'Octubre 2026',
      summary: 'Usa el ratio compra/venta, múltiplo Volumen/Liquidez y revisión FDV para filtrar pares manipulados.',
      sections: [
        {
          heading: 'Tres Señales Cuantitativas de Alerta en DexScreener',
          body: [
            'Cuando el volumen 24h supera 40x–80x la liquidez del pool con tamaños repetitivos, suele tratarse de wash trading artificial.',
          ],
        },
      ],
      faqs: [
        {
          q: '¿Cómo auditar un par DEX antes de comprar?',
          a: 'Introduce el ticker o dirección del contrato en el Auditor DEX de MemeTrack para verificar Liquidez/FDV automáticamente.',
        },
      ],
    },
    de: {
      title: 'Wash Trading, Dünne Liquidität & Rug-Risiken auf DEXs Erkennen',
      category: 'On-Chain Sicherheit',
      readTime: '5 Min. Lesezeit',
      publishedAt: 'Oktober 2026',
      summary: 'Nutzen Sie Kauf/Verkauf-Verhältnisse, Volumen/Liquiditäts-Multiples und FDV-Checks als Frühwarnsystem.',
      sections: [
        {
          heading: 'Drei quantitative Warnsignale auf DexScreener',
          body: [
            'Übersteigt das 24h-Volumen das 40- bis 80-fache der Pool-Liquidität bei gleichförmigen Trades, liegt häufig künstliches Wash Trading vor.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Wie prüfe ich einen DEX-Pool vor dem Kauf?',
          a: 'Fügen Sie das Symbol oder die Adresse in den MemeTrack DEX Auditor ein.',
        },
      ],
    },
    zh: {
      title: '在 DEX 扫描器上识破虚假刷量、浅池子与 Rug 风险',
      category: '链上安全',
      readTime: '5 分钟阅读',
      publishedAt: '2026年10月',
      summary: '结合买卖交易笔数比、成交额/流动性倍数与 FDV 比率提前过滤操纵池。',
      sections: [
        {
          heading: 'DexScreener 上的三大定量红旗警报',
          body: [
            '当 24 小时成交额超过流动池规模的 40–80 倍且成交金额高度雷同时，极大概率存在机器人刷量行为。',
          ],
        },
      ],
      faqs: [
        {
          q: '买入前如何快速审计 DEX 池子？',
          a: '将代币符号或合约地址粘贴至 MemeTrack DEX 安全审计工具，一键查看流动性与买卖均衡度。',
        },
      ],
    },
    ja: {
      title: 'DEXスクリーナーでウォッシュ取引・薄商い・ラグリスクを見抜く方法',
      category: 'オンチェーン安全',
      readTime: '読了目安 5分',
      publishedAt: '2026年10月',
      summary: '売買トランザクション比率や出来高/流動性倍率を使って操作されたペアを事前に排除。',
      sections: [
        {
          heading: 'DexScreenerで見るべき3つの定量レッドフラッグ',
          body: [
            '24時間出来高がプール流動性の40〜80倍を超え、同額注文が反復している場合はボットによる仮装売買（ウォッシュ取引）の兆候です。',
          ],
        },
      ],
      faqs: [
        {
          q: '購入前にDEXペアをどう監査すればよいですか？',
          a: 'MemeTrackのDEX流動性監査ツールに銘柄またはコントラクトアドレスを入力して自動検証できます。',
        },
      ],
    },
  },
};

export function getLocalizedGuide(guide: GuideArticle, lang: Language): LocalizedGuideData {
  if (lang === 'en') {
    return {
      title: guide.title,
      category: guide.category,
      readTime: guide.readTime,
      publishedAt: guide.publishedAt,
      summary: guide.summary,
      sections: guide.sections.map((s) => ({ heading: s.heading, body: s.body })),
      faqs: guide.faqs,
    };
  }
  const found = GUIDE_I18N[guide.slug]?.[lang];
  if (found) return found;
  return {
    title: guide.title,
    category: guide.category,
    readTime: guide.readTime,
    publishedAt: guide.publishedAt,
    summary: guide.summary,
    sections: guide.sections.map((s) => ({
      heading: s.heading,
      body: s.body,
    })),
    faqs: guide.faqs,
  };
}

interface LocalizedGlossaryItem {
  term: string;
  category: string;
  shortDef: string;
  example: string;
}

const GLOSSARY_I18N: Record<string, Partial<Record<Language, LocalizedGlossaryItem>>> = {
  'Open Interest (OI)': {
    es: {
      term: 'Interés Abierto (Open Interest - OI)',
      category: 'Derivados',
      shortDef: 'Valor total en USD o número de contratos de futuros perpetuos activos y aún no cerrados en los exchanges.',
      example: 'Si el OI de PEPE sube +16% al romper resistencia, el nuevo apalancamiento confirma la ruptura.',
    },
    de: {
      term: 'Open Interest (OI)',
      category: 'Derivate',
      shortDef: 'Gesamter USD-Wert oder Anzahl aller aktiven, noch nicht glattgestellten Futures- und Perpetual-Kontrakte.',
      example: 'Steigt das PEPE-OI beim Ausbruch um +16%, bestätigt frisches Kapital die Bewegung.',
    },
    zh: {
      term: '未平仓合约 (Open Interest, OI)',
      category: '衍生品',
      shortDef: '当前全网各大交易所尚未平仓交割的所有有效永续及期货合约总价值。',
      example: '若 PEPE 突破阻力位同时 OI 大增 +16%，说明新进杠杆资金正在确认突破有效性。',
    },
    ja: {
      term: '未決済建玉 (Open Interest / OI)',
      category: 'デリバティブ',
      shortDef: '現在取引所で決済されずに残っているアクティブな先物・無期限契約の総価値または数量。',
      example: 'PEPEがレジスタンス突破と同時にOIが+16%増加すれば、新規レバレッジ資金の流入を示します。',
    },
  },
  'Funding Rate': {
    es: {
      term: 'Tasa de Financiación (Funding Rate)',
      category: 'Derivados',
      shortDef: 'Pago periódico entre largos y cortos para mantener el precio del contrato perpetuo anclado al índice spot.',
      example: 'Con +0.025% cada 8h, una posición Long de $100,000 paga $25 cada 8h ($75/día).',
    },
    de: {
      term: 'Funding Rate (Finanzierungsrate)',
      category: 'Derivate',
      shortDef: 'Periodische Zahlung zwischen Long- und Short-Positionen zur Bindung des Perpetual-Preises an den Spot-Index.',
      example: 'Bei +0,025% (8h) zahlt eine $100.000-Long-Position alle 8 Stunden $25 ($75/Tag).',
    },
    zh: {
      term: '资金费率 (Funding Rate)',
      category: '衍生品',
      shortDef: '永续合约多空双方定期互付的费用机制，用于将合约标记价格锚定在现货指数附近。',
      example: '当 8h 资金费率为 +0.025% 时，10万美元多单每 8 小时需向空头支付 25 美元（每日 75 美元）。',
    },
    ja: {
      term: '資金調達率 (ファンディングレート)',
      category: 'デリバティブ',
      shortDef: '無期限先物価格を現物インデックスに連動させるため、ロングとショート間で定期的に授受される手数料。',
      example: '8時間あたり+0.025%の場合、10万ドルのロングは8時間ごとに25ドル（日額75ドル）を支払います。',
    },
  },
  'Liquidation Cascade': {
    es: {
      term: 'Cascada de Liquidaciones',
      category: 'Derivados',
      shortDef: 'Reacción en cadena donde cierres forzados empujan el precio hacia clústeres vecinos detonando más liquidaciones.',
      example: 'Una caída del 4% en WIF puede liquidar largos 25x y acelerar el movimiento a -9% en minutos.',
    },
    de: {
      term: 'Liquidationskaskade',
      category: 'Derivate',
      shortDef: 'Kettenreaktion, bei der erzwungene Schließungen den Kurs in benachbarte Hebel-Cluster drücken.',
      example: 'Ein 4%-Rückgang bei WIF kann 25x-Longs liquidieren und den Kurs binnen Minuten auf -9% beschleunigen.',
    },
    zh: {
      term: '清算瀑布 (Liquidation Cascade)',
      category: '衍生品',
      shortDef: '连环强平产生的强制市价抛盘推动价格击穿相邻杠杆聚集区，引发雪崩式多米诺清算。',
      example: 'WIF 下跌 4% 即可触发 25x 多头强平，并在数分钟内将跌幅放大至 -9%。',
    },
    ja: {
      term: '清算カスケード（連鎖ロスカット）',
      category: 'デリバティブ',
      shortDef: '強制成行決済が隣接するレバレッジ清算帯を次々と巻き込み、急激な値動きを増幅させる連鎖反応。',
      example: 'WIFの4%下落が25倍ロングを清算し、数分で-9%の急落へと加速することがあります。',
    },
  },
  'Long / Short Ratio': {
    es: {
      term: 'Ratio Long / Short',
      category: 'Derivados',
      shortDef: 'Proporción de cuentas o volumen neto largo frente a cuentas netas cortas en plataformas de derivados.',
      example: 'Un ratio superior a 2.0 suele advertir exceso de optimismo minorista vulnerable a un barrido.',
    },
    de: {
      term: 'Long / Short Verhältnis',
      category: 'Derivate',
      shortDef: 'Verhältnis von Netto-Long-Konten bzw. -Volumen zu Netto-Short-Positionen an Terminbörsen.',
      example: 'Werte über 2,0 signalisieren oft überfüllte Long-Positionen mit Rückschlagpotenzial.',
    },
    zh: {
      term: '多空持仓比 (Long / Short Ratio)',
      category: '衍生品',
      shortDef: '衍生品交易平台上净多头账户数（或持仓规模）与净空头账户数的比值。',
      example: '散户多空比高于 2.0 往往预示多头过度拥挤，存在向下插针清算风险。',
    },
    ja: {
      term: 'ロング・ショート比率 (L/S比)',
      category: 'デリバティブ',
      shortDef: 'デリバティブ取引所におけるネットロング口座数・建玉とネットショート口座数・建玉の比率。',
      example: '2.0を超える極端な傾きはロング過密によるロスカット急落リスクを示唆します。',
    },
  },
  'Mark Price': {
    es: {
      term: 'Precio de Marca (Mark Price)',
      category: 'Derivados',
      shortDef: 'Precio de referencia justo basado en promedios spot para evitar liquidaciones por mechas manipuladas.',
      example: 'Aunque el último precio cruce tu nivel brevemente, solo se liquida si el Mark Price lo alcanza.',
    },
    de: {
      term: 'Mark Price (Referenzpreis)',
      category: 'Derivate',
      shortDef: 'Fair-Value-Referenzpreis aus Spot-Indizes zur Auslösung von Liquidationen ohne Einzelbörsen-Dochte.',
      example: 'Ein kurzer Ausreißer im Last Price löst keine Liquidation aus, solange der Mark Price sicher bleibt.',
    },
    zh: {
      term: '标记价格 (Mark Price)',
      category: '衍生品',
      shortDef: '交易所综合多个现货指数加权计算的公允参考价，专用于触发强平以防止单一盘口插针操纵。',
      example: '即便最新成交价出现瞬间极端插针，只要标记价格未触及强平线就不会被强平。',
    },
    ja: {
      term: 'マーク価格 (Mark Price)',
      category: 'デリバティブ',
      shortDef: '単一取引所の異常値による強制決済を防ぐため、複数現物指数から算出される公正参照価格。',
      example: '最終取引価格が一瞬飛んでも、マーク価格が到達しない限りロスカットは発動しません。',
    },
  },
  'Maintenance Margin Rate (MMR)': {
    es: {
      term: 'Tasa de Margen de Mantenimiento (MMR)',
      category: 'Riesgo y Ejecución',
      shortDef: 'Porcentaje mínimo de garantía requerido para mantener abierta una posición antes de la liquidación.',
      example: 'La mayoría de perpetuos de gran liquidez aplican un MMR entre 0.5% y 2.0%.',
    },
    de: {
      term: 'Maintenance Margin Rate (MMR)',
      category: 'Risiko & Ausführung',
      shortDef: 'Minimaler Sicherheitsprozentsatz, der vor Eingreifen der Liquidations-Engine gehalten werden muss.',
      example: 'Gängige Perpetuals liegen je nach Positionsgröße meist zwischen 0,5% und 2,0% MMR.',
    },
    zh: {
      term: '维持保证金率 (MMR)',
      category: '风控与执行',
      shortDef: '交易所强制清算引擎接管仓位之前，维持杠杆仓位所需的最低保证金比例。',
      example: '主流永续合约的维持保证金率通常在 0.5% 至 2.0% 之间（随仓位档位递增）。',
    },
    ja: {
      term: '維持証拠金率 (MMR)',
      category: 'リスク管理',
      shortDef: '取引所の清算エンジンが介入せずポジションを保有し続けるために必要な最低証拠金割合。',
      example: '主要銘柄のMMRは建玉サイズに応じ通常0.5%〜2.0%に設定されます。',
    },
  },
  'Fully Diluted Valuation (FDV)': {
    es: {
      term: 'Valoración Totalmente Diluida (FDV)',
      category: 'Estructura de Mercado',
      shortDef: 'Capitalización teórica si el 100% del suministro máximo —incluidos tokens bloqueados— circulara hoy.',
      example: 'Un token con $500M de Cap. y $5B FDV enfrenta un 90% de dilución futura.',
    },
    de: {
      term: 'Fully Diluted Valuation (FDV)',
      category: 'Marktstruktur',
      shortDef: 'Theoretische Marktkapitalisierung bei vollständigem Umlauf des maximalen Token-Angebots.',
      example: 'Ein Token mit $500M Market Cap und $5B FDV trägt 90% zukünftige Verwässerung.',
    },
    zh: {
      term: '全稀释估值 (FDV)',
      category: '市场结构',
      shortDef: '假设包括团队锁仓与未解锁份额在内的 100% 最大代币总量全部流通时的理论市值。',
      example: '流通市值 5 亿美元但 FDV 高达 50 亿美元的代币，意味着未来仍有 90% 的潜在解锁抛压。',
    },
    ja: {
      term: '完全希薄化時価総額 (FDV)',
      category: '市場構造',
      shortDef: 'ロック中を含む最大総供給量の100%が市場流通したと仮定した場合の理論時価総額。',
      example: '時価総額5億ドル・FDV 50億ドルの銘柄は今後90%分のアンロック希薄化圧力を抱えています。',
    },
  },
  'Impermanent Loss (IL)': {
    es: {
      term: 'Pérdida Impermanente (IL)',
      category: 'DEX On-Chain',
      shortDef: 'Costo de oportunidad que sufren los proveedores de liquidez AMM frente a simplemente hacer HODL.',
      example: 'Un movimiento relativo de 2x entre Token A y SOL produce -5.72% de IL antes de comisiones.',
    },
    de: {
      term: 'Impermanent Loss (IL)',
      category: 'On-Chain DEX',
      shortDef: 'Wertnachteil für AMM-Liquiditätsanbieter im Vergleich zum reinen Halten der Tokens bei Preisverschiebung.',
      example: 'Eine 2x-Relativebewegung verursacht vor Gebühren -5,72% Impermanent Loss.',
    },
    zh: {
      term: '无常损失 (Impermanent Loss, IL)',
      category: '链上 DEX',
      shortDef: '由于 AMM 做市池内资产相对价格偏离，流动性提供者相对于单纯持币 (HODL) 所产生的净值差额。',
      example: '若代币相对 SOL 翻倍 (2x)，在计入手续费前会产生约 -5.72% 的无常损失。',
    },
    ja: {
      term: 'インパーマネントロス (IL / 変動損失)',
      category: 'オンチェーンDEX',
      shortDef: 'AMM流動性プールに預けたペア資産の価格比率変化により、単純保有(HODL)と比べて生じる機会損失。',
      example: 'ペア資産の相対価格が2倍になると、手数料収入前で約-5.72%の変動損失が生じます。',
    },
  },
  'Delta-Neutral Carry': {
    es: {
      term: 'Estrategia Carry Delta-Neutral',
      category: 'Derivados',
      shortDef: 'Estrategia neutral que combina spot largo con corto perpetuo equivalente para cobrar tasas de financiación.',
      example: 'Comprar $50k spot PEPE + vender $50k corto perpetuo captura APR positivo sin riesgo direccional.',
    },
    de: {
      term: 'Delta-Neutrales Carry-Trading',
      category: 'Derivate',
      shortDef: 'Marktneutrale Kombination aus Spot-Long und gleich großem Perpetual-Short zur Vereinnahmung von Funding-Zinsen.',
      example: '$50k Spot PEPE + $50k Short-Perp vereinnahmt positive Funding-Spitzen richtungsunabhängig.',
    },
    zh: {
      term: 'Delta 中性期现套利',
      category: '衍生品',
      shortDef: '同步持有等值现货多头与 1x 永续空头对冲价格波动，稳定收取正资金费率的低风险策略。',
      example: '买入 5 万美元现货 PEPE 并开 5 万美元 1x 空单，可在牛市高费率期间稳吃 +30% 至 +80% 年化。',
    },
    ja: {
      term: 'デルタニュートラル・キャリー戦略',
      category: 'デリバティブ',
      shortDef: '現物買いと同額の無期限売りを組み合わせて価格変動リスクを相殺し、プラスの資金調達率を得る手法。',
      example: 'PEPE現物5万ドル＋無期限ショート5万ドルで方向性リスクなく高いAPRを獲得できます。',
    },
  },
  'Wash Trading': {
    es: {
      term: 'Volumen Ficticio (Wash Trading)',
      category: 'DEX On-Chain',
      shortDef: 'Volumen artificial creado por billeteras coordinadas operando entre sí para figurar en tendencias.',
      example: 'Volumen 24h superior a 50x la liquidez con operaciones repetitivas de $250 es una señal clara.',
    },
    de: {
      term: 'Wash Trading (Scheinhandel)',
      category: 'On-Chain DEX',
      shortDef: 'Künstlich erzeugtes Handelsvolumen koordinierter Wallets zur Manipulation von DEX-Rankings.',
      example: '24h-Volumen über dem 50-fachen der Pool-Liquidität mit identischen Ordergrößen.',
    },
    zh: {
      term: '虚假刷量 (Wash Trading)',
      category: '链上 DEX',
      shortDef: '关联钱包组通过左右倒手自买自卖制造虚假成交量，以冲上 DEX 热门榜单吸引散户接盘。',
      example: '24 小时成交额超过流动池规模 50 倍且频繁出现固定金额交易是典型刷量特征。',
    },
    ja: {
      term: 'ウォッシュ取引（仮装売買）',
      category: 'オンチェーンDEX',
      shortDef: '関連ウォレット間で売買を繰り返し、DEXトレンドランキングを不正に上げるための架空出来高作り。',
      example: '24時間出来高がプール流動性の50倍以上で同額注文ばかりが並ぶケースが典型です。',
    },
  },
  'Slippage': {
    es: {
      term: 'Deslizamiento (Slippage)',
      category: 'Riesgo y Ejecución',
      shortDef: 'Diferencia entre el precio esperado y el precio promedio real ejecutado por poca profundidad.',
      example: 'Ejecutar una compra de $100k en un pool de $300k genera un impacto severo salvo que se divida vía TWAP.',
    },
    de: {
      term: 'Slippage (Kursabweichung)',
      category: 'Risiko & Ausführung',
      shortDef: 'Differenz zwischen erwartetem Kurs und tatsächlichem Ausführungspreis infolge geringer Markttiefe.',
      example: 'Eine $100k-Market-Order in einem $300k-DEX-Pool verursacht hohen Price Impact.',
    },
    zh: {
      term: '滑点 (Slippage)',
      category: '风控与执行',
      shortDef: '由于订单簿或 AMM 流动池深度不足，下单预期价格与实际成交均价之间的偏差。',
      example: '在仅 30 万美元流动性的池子里直接市价买入 10 万美元会产生极高滑点，需使用 TWAP 拆单。',
    },
    ja: {
      term: 'スリッページ',
      category: 'リスク管理',
      shortDef: '板やAMMプールの流動性不足により、発注時の想定価格と実際の約定平均価格にズレが生じる現象。',
      example: '流動性30万ドルのプールで10万ドルを成行買いすると極めて大きな価格インパクトが発生します。',
    },
  },
  'OI / Market Cap Ratio': {
    es: {
      term: 'Ratio OI / Capitalización',
      category: 'Estructura de Mercado',
      shortDef: 'Mide cuánto apalancamiento en futuros acumula un token frente a su valoración spot circulante.',
      example: 'Tokens con OI/MCap superior al 20% exhiben explosiva volatilidad bidireccional.',
    },
    de: {
      term: 'OI / Marktkapitalisierung',
      category: 'Marktstruktur',
      shortDef: 'Misst das Verhältnis von gehebeltem Open Interest zur zirkulierenden Spot-Marktkapitalisierung.',
      example: 'Memecoins mit über 20% OI/MCap zeigen oft explosive Bewegungen in beide Richtungen.',
    },
    zh: {
      term: 'OI / 市值比率',
      category: '市场结构',
      shortDef: '衡量代币期货未平仓合约规模相对于其流通现货市值的杠杆拥挤度指标。',
      example: '当 OI/市值超过 20%（如 WIF 或 FARTCOIN）时，通常会出现剧烈的双向插针行情。',
    },
    ja: {
      term: 'OI / 時価総額比率',
      category: '市場構造',
      shortDef: '現物の流通時価総額に対してどれほどレバレッジ建玉が積み上がっているかを測る指標。',
      example: '比率が20%を超えるWIFやFARTCOINのような銘柄は上下に爆発的なボラティリティを生みます。',
    },
  },
};

export function getLocalizedGlossary(item: GlossaryTerm, lang: Language): LocalizedGlossaryItem {
  if (lang === 'en') {
    return {
      term: item.term,
      category: item.category,
      shortDef: item.shortDef,
      example: item.example,
    };
  }
  const found = GLOSSARY_I18N[item.term]?.[lang];
  if (found) return found;
  return {
    term: item.term,
    category: item.category,
    shortDef: item.shortDef,
    example: item.example,
  };
}

export function getLiqHeatmapFaqs(lang: Language): { q: string; a: string }[] {
  const byLang: Record<Language, { q: string; a: string }[]> = {
    en: [
      {
        q: 'What is a crypto liquidation heatmap?',
        a: 'A crypto liquidation heatmap is a 2D thermal visualization overlaid on candlestick price action that models where leveraged long and short perpetual futures positions (10x to 100x) will be forcibly closed by exchange liquidation engines.',
      },
      {
        q: 'Why does price move toward bright yellow zones on a liquidation heatmap?',
        a: 'Bright yellow and cyan horizontal bands represent dense clusters of forced market orders. Large liquidity providers and execution algorithms frequently target these pockets because sweeping them fills high-volume orders with minimal slippage.',
      },
      {
        q: 'Which timeframes work best for reading liquidation heatmaps?',
        a: 'Intraday traders rely on 12h and 24h liquidation heatmaps to spot immediate 50x–100x stop hunts, while swing traders use 7d and 30d heatmaps to identify major 10x–25x structural liquidity magnets across Bitcoin, Solana, and top memecoins.',
      },
      {
        q: 'How is MemeTrack liquidation heatmap data calculated across 100+ coins?',
        a: 'MemeTrack combines live OHLC candlestick price and volume data with multi-exchange Open Interest across Binance, Bybit, OKX, Bitget, and Hyperliquid, tracking untouched leverage bands while attenuating levels already swept by candle wicks.',
      },
    ],
    es: [
      {
        q: '¿Qué es un mapa de calor de liquidaciones cripto?',
        a: 'Es una visualización térmica 2D sobre velas OHLC que modela dónde serán cerradas forzosamente las posiciones apalancadas 10x–100x en futuros perpetuos.',
      },
      {
        q: '¿Por qué el precio suele dirigirse a las franjas amarillas brillantes?',
        a: 'Las bandas amarillas representan agrupaciones densas de órdenes forzadas; los grandes operadores buscan barrerlas para ejecutar volumen alto con mínimo deslizamiento.',
      },
      {
        q: '¿Qué temporalidades son mejores para operar con mapas de liquidación?',
        a: 'Traders intradía usan 12h y 24h para detectar barridos 50x–100x, mientras swing traders utilizan 7d y 30d para imanes estructurales.',
      },
      {
        q: '¿Cómo calcula MemeTrack los datos en más de 100 monedas?',
        a: 'Combina velas OHLC en vivo con Interés Abierto multi-exchange de Binance, Bybit, OKX, Bitget e Hyperliquid, limpiando bandas ya barridas por mechas previas.',
      },
    ],
    de: [
      {
        q: 'Was ist eine Krypto-Liquidations-Heatmap?',
        a: 'Eine 2D-Thermalansicht auf OHLC-Kerzen, die berechnet, auf welchen Kursniveaus 10x–100x gehebelte Long- und Short-Positionen zwangsgeschlossen werden.',
      },
      {
        q: 'Warum steuert der Kurs oft auf hellgelbe Zonen zu?',
        a: 'Hellgelbe Bänder bündeln erzwungene Market-Orders, die großen Marktteilnehmern als Liquiditätspool zur Ausführung großer Orders dienen.',
      },
      {
        q: 'Welche Zeitrahmen eignen sich am besten?',
        a: 'Daytrader nutzen 12h/24h für schnelle 50x–100x Sweeps, während Swingtrader 7d/30d für übergeordnete 10x–25x Magnetzonen verwenden.',
      },
      {
        q: 'Wie berechnet MemeTrack die Daten für über 100 Coins?',
        a: 'Live-OHLC-Daten werden mit dem Open Interest von Binance, Bybit, OKX, Bitget und Hyperliquid verknüpft; bereits durchstochene Dochte werden gedämpft.',
      },
    ],
    zh: [
      {
        q: '什么是加密货币清算热力图？',
        a: '清算热力图是叠加在 K 线上的 2D 热力分布模型，用于展示永续合约市场上 10x–100x 多空杠杆仓位将被交易所强制平仓的密集价位。',
      },
      {
        q: '为什么价格经常向亮黄色高密度区域移动？',
        a: '亮黄色水平带代表大量被动强制市价单聚集区；做市商与大型执行算法常借扫清这些流动性池来低滑点成交大单。',
      },
      {
        q: '查看清算热力图用哪个时间周期最好？',
        a: '短线交易员多观察 12h 与 24h 捕捉 50x–100x 插针点，波段交易员则重点参考 7d 与 30d 大级别磁吸带。',
      },
      {
        q: 'MemeTrack 如何计算前 100 币种的热力图数据？',
        a: '系统融合实时 OHLC K线与 Binance、Bybit、OKX、Bitget、Hyperliquid 持仓量数据，并动态衰减已被前期K线影线扫清的价格档位。',
      },
    ],
    ja: [
      {
        q: '仮想通貨の清算ヒートマップとは何ですか？',
        a: 'ローソク足上に10x〜100xレバレッジのロング・ショート建玉が強制ロスカットされる推定価格帯をサーマルカラーで可視化した2D分析ツールです。',
      },
      {
        q: 'なぜ価格は明るい黄色の帯に吸い寄せられやすいのですか？',
        a: '黄色の水平帯には強制成行注文が密集しており、大口流動性プロバイダーがスリッページを抑えて大口約定を行うターゲットになりやすいためです。',
      },
      {
        q: 'どの時間軸を見るのが最も効果的ですか？',
        a: 'スキャル・デイトレには12hと24h、スイングには7dと30dの主要10x–25xマグネット帯が適しています。',
      },
      {
        q: 'MemeTrackは100銘柄以上のヒートマップをどのように算出していますか？',
        a: 'リアルタイムOHLC足と主要5取引所の建玉(OI)を組み合わせ、過去ヒゲが通過して消化済みの帯域を減衰させて残存クラスターを表示します。',
      },
    ],
  };
  return byLang[lang] || byLang.en;
}
