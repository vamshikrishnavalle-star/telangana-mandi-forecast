import { Language } from '../context/LanguageContext';
import { KnowledgeChunk, PROJECT_KNOWLEDGE } from '../data/chatbotKnowledge';
import {
  Crop,
  ForecastResult,
  MetaData,
  ModelMetrics,
  SeasonalData,
  YardSnapshot,
  loadForecast,
  loadMeta,
  loadModels,
  loadSeasonal,
  loadSnapshot,
} from './dataLoader';

export interface ChatbotDataProvider {
  loadMeta: () => Promise<MetaData & { lastPipelineRun?: string }>;
  loadModels: () => Promise<ModelMetrics[]>;
  loadSnapshot: (crop: Crop) => Promise<YardSnapshot[]>;
  loadForecast: (crop: Crop, yard: string, horizon: 7 | 14) => Promise<ForecastResult>;
  loadSeasonal: (crop: Crop) => Promise<SeasonalData>;
}

const defaultProvider: ChatbotDataProvider = {
  loadMeta,
  loadModels,
  loadSnapshot,
  loadForecast,
  loadSeasonal,
};

export interface ChatbotReply {
  text: string;
  sourceLabel: string;
  route?: string;
  routeLabel?: string;
  followUps: string[];
}

const CROP_ALIASES: Record<Crop, string[]> = {
  Cotton: ['cotton', 'kapas', 'పత్తి'],
  Chilli: ['chilli', 'chili', 'mirchi', 'మిర్చి'],
  Maize: ['maize', 'corn', 'మొక్కజొన్న'],
  Paddy: ['paddy', 'rice', 'dhan', 'వరి', 'ధాన్యం'],
  Turmeric: ['turmeric', 'haldi', 'పసుపు'],
};

const YARD_ALIASES: { canonical: string; aliases: string[] }[] = [
  { canonical: 'Hyderabad RCI Market', aliases: ['hyderabad', 'rci', 'హైదరాబాద్'] },
  { canonical: 'Warangal Gurramguda', aliases: ['warangal', 'gurramguda', 'వరంగల్'] },
  { canonical: 'Karimnagar BCCL Market', aliases: ['karimnagar', 'bccl', 'కరీంనగర్'] },
  { canonical: 'Nizamabad', aliases: ['nizamabad', 'నిజామాబాద్'] },
  { canonical: 'Khammam', aliases: ['khammam', 'ఖమ్మం'] },
  { canonical: 'Adilabad', aliases: ['adilabad', 'ఆదిలాబాద్'] },
  { canonical: 'Medak', aliases: ['medak', 'మెదక్'] },
  { canonical: 'Suryapet', aliases: ['suryapet', 'సూర్యాపేట'] },
  { canonical: 'Mahbubnagar', aliases: ['mahbubnagar', 'mahabubnagar', 'మహబూబ్'] },
  { canonical: 'Nalgonda', aliases: ['nalgonda', 'నల్గొండ'] },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function detectCrop(q: string): Crop | null {
  for (const [crop, aliases] of Object.entries(CROP_ALIASES) as [Crop, string[]][]) {
    const hasWholeWordMatch = aliases.some((alias) => {
      const re = new RegExp(`(?:^|[^\\p{L}\\p{M}\\p{N}])${escapeRegex(alias)}(?:$|[^\\p{L}\\p{M}\\p{N}])`, 'u');
      return re.test(q);
    });
    if (hasWholeWordMatch) return crop;
  }
  return null;
}

function detectYard(q: string): string | null {
  for (const entry of YARD_ALIASES) {
    if (entry.aliases.some((a) => q.includes(a))) return entry.canonical;
  }
  return null;
}

function detectHorizon(q: string): 7 | 14 {
  if (q.includes('14') || q.includes('two week') || q.includes('2 week') || q.includes('14-day')) {
    return 14;
  }
  return 7;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function scoreKnowledgeChunk(qLower: string, qTokens: string[], chunk: KnowledgeChunk): number {
  let score = 0;

  for (const kw of chunk.keywords) {
    const k = kw.toLowerCase();
    if (k.includes(' ')) {
      if (qLower.includes(k)) score += 5.0;
    } else if (qTokens.includes(k)) {
      score += 3.2;
    } else if (qTokens.some((t) => k.includes(t) && t.length >= 4)) {
      score += 1.4;
    }
  }

  for (const syn of chunk.synonyms) {
    if (qLower.includes(syn.toLowerCase())) {
      score += 5.5;
    }
  }

  const titleTokens = tokenize(`${chunk.titleEn} ${chunk.titleTe}`);
  for (const t of qTokens) {
    if (titleTokens.includes(t)) score += 1.8;
  }

  return score;
}

function formatInr(val: number): string {
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

export async function answerProjectQuestion(
  rawQuery: string,
  language: Language,
  provider: ChatbotDataProvider = defaultProvider
): Promise<ChatbotReply> {
  const q = rawQuery.trim().toLowerCase();
  const isTe = language === 'te';

  if (!q) {
    return {
      text: isTe
        ? 'దయచేసి స్మార్ట్ మండి ప్రాజెక్ట్ లేదా ఈరోజు పంట ధరల గురించి ఒక ప్రశ్న అడగండి.'
        : 'Please ask a question about the Smart Mandi project, ML models, or today’s Telangana mandi prices.',
      sourceLabel: isTe ? 'స్మార్ట్ మండి సహాయకుడు' : 'Smart Mandi Assistant',
      followUps: isTe
        ? ['ఈరోజు పత్తి ధర ఎంత?', 'Random Forest ఎందుకు గెలిచింది?', 'Sell/Wait ఎలా పనిచేస్తుంది?']
        : ["What is today's Cotton price?", 'Why did Random Forest win?', 'How does Sell/Wait work?'],
    };
  }

  const crop = detectCrop(q);
  const yard = detectYard(q);
  const horizon = detectHorizon(q);

  // 1. Live Metadata / Last Update Query
  const asksMeta =
    /\b(last update|updated|as of|asof|latest date|when.*sync|freshness)\b/.test(q) ||
    q.includes('ఎప్పుడు అప్‌డేట్') ||
    q.includes('తాజా తేదీ');
  if (asksMeta) {
    try {
      const meta = await provider.loadMeta();
      const runTime = meta.lastPipelineRun ? meta.lastPipelineRun.slice(0, 19).replace('T', ' ') : meta.asOf;
      return {
        text: isTe
          ? `**తాజా డేటా స్థితి:**\n• **డేటా తేదీ (As Of):** ${meta.asOf}\n• **చివరి పైప్‌లైన్ రన్:** ${runTime}\n• **మొత్తం రికార్డులు:** ${meta.totalRecords.toLocaleString('en-IN')} (${meta.period})\n• **మూలం:** ${meta.source}`
          : `**Live Data Status:**\n• **As Of Date:** ${meta.asOf}\n• **Last Pipeline Run:** ${runTime}\n• **Total Dataset:** ${meta.totalRecords.toLocaleString('en-IN')} records (${meta.period})\n• **Source:** ${meta.source}`,
        sourceLabel: isTe ? 'లైవ్ meta.json' : 'Live meta.json',
        route: '/',
        routeLabel: isTe ? 'హోమ్ పేజీ చూడండి' : 'View Home Dashboard',
        followUps: isTe
          ? ['ఈరోజు పత్తి ధర ఎంత?', 'రోజువారీ పైప్‌లైన్ ఎలా పనిచేస్తుంది?']
          : ["What is today's Cotton price?", 'How does the daily pipeline work?'],
      };
    } catch {
      // Fall through to knowledge base
    }
  }

  // 2. Live Forecast Query
  const asksForecast =
    /\b(forecast|predict|prediction|projection|next week|7-day|14-day|7 day|14 day)\b/.test(q) ||
    q.includes('అంచనా');
  if (asksForecast && (crop || yard)) {
    const targetCrop: Crop = crop || 'Cotton';
    const targetYard = yard || 'Hyderabad RCI Market';
    try {
      const fc = await provider.loadForecast(targetCrop, targetYard, horizon);
      const sign = fc.expectedChangePct >= 0 ? '+' : '';
      const hasIntervalPoints = Array.isArray(fc.points) && fc.points.length > 0;
      const intervalMin = hasIntervalPoints
        ? Math.min(...fc.points.map((p) => p.lower))
        : fc.rangeMin;
      const intervalMax = hasIntervalPoints
        ? Math.max(...fc.points.map((p) => p.upper))
        : fc.rangeMax;
      return {
        text: isTe
          ? `**${targetCrop} — ${targetYard} (${horizon}-రోజుల అంచనా):**\n• **ప్రస్తుత ధర:** ${formatInr(fc.currentPrice)}/q\n• **${horizon} రోజుల అంచనా ధర:** ${formatInr(fc.forecastPrice)}/q (${sign}${fc.expectedChangePct.toFixed(2)}%)\n• **95% అంచనా పరిధి:** ${formatInr(intervalMin)} – ${formatInr(intervalMax)}/q\n• **మోడల్ & విశ్వాసం:** ${fc.model} (${Math.round(fc.confidence * 100)}% confidence, ${fc.asOf} నాటికి)`
          : `**${targetCrop} — ${targetYard} (${horizon}-Day Forecast):**\n• **Current Price:** ${formatInr(fc.currentPrice)}/q\n• **Day-${horizon} Forecast:** ${formatInr(fc.forecastPrice)}/q (${sign}${fc.expectedChangePct.toFixed(2)}%)\n• **95% Range:** ${formatInr(intervalMin)} – ${formatInr(intervalMax)}/q\n• **Model & Confidence:** ${fc.model} (${Math.round(fc.confidence * 100)}% confidence, as of ${fc.asOf})`,
        sourceLabel: isTe ? 'లైవ్ ఫోర్‌కాస్ట్ JSON' : 'Live Forecast JSON',
        route: '/forecast',
        routeLabel: isTe ? 'పూర్తి ఫోర్‌కాస్ట్ చార్ట్ చూడండి' : 'Open Price Forecast Chart',
        followUps: isTe
          ? [`${targetCrop} అన్ని యార్డుల ధరలు చూపించు`, 'Sell/Wait సలహా ఎలా లెక్కిస్తారు?']
          : [`Compare all yards for ${targetCrop}`, 'How does the Sell/Wait formula work?'],
      };
    } catch {
      // Fall through
    }
  }

  // 3. Live Seasonal Query (when crop is specified)
  const asksSeasonal =
    /\b(seasonal|season|kharif|rabi|discount|month|monthly)\b/.test(q) ||
    q.includes('సీజనల్') ||
    q.includes('ఖరీఫ్') ||
    q.includes('రబీ');
  if (asksSeasonal) {
    const targetCrop: Crop = crop || 'Cotton';
    try {
      const s = await provider.loadSeasonal(targetCrop);
      return {
        text: isTe
          ? `**${targetCrop} సీజనల్ విశ్లేషణ (ఖరీఫ్ vs రబీ):**\n• **ఖరీఫ్ సగటు:** ${formatInr(s.kharifAvg)}/q\n• **రబీ సగటు:** ${formatInr(s.rabiAvg)}/q\n• **ఖరీఫ్ డిస్కౌంట్:** ${s.discountPct.toFixed(1)}% (పంట కోత రాకలు ఎక్కువగా ఉండటం వల్ల)\n• ఇతర పంటల నెలవారీ సైకిల్స్ చూడటానికి Seasonal Patterns పేజీని తెరవండి.`
          : `**${targetCrop} Seasonal Analysis (Kharif vs. Rabi):**\n• **Kharif Average:** ${formatInr(s.kharifAvg)}/q\n• **Rabi Average:** ${formatInr(s.rabiAvg)}/q\n• **Kharif vs. Rabi Discount:** ${s.discountPct.toFixed(1)}% (driven by peak monsoon harvest arrivals)\n• Open Seasonal Patterns for full monthly and 2020–2026 annual curves.`,
        sourceLabel: isTe ? 'లైవ్ సీజనల్ JSON' : 'Live Seasonal JSON',
        route: '/seasonal',
        routeLabel: isTe ? 'సీజనల్ పేజీ చూడండి' : 'Open Seasonal Patterns',
        followUps: isTe
          ? ['ఈరోజు పత్తి ధర ఎంత?', 'Random Forest ఎందుకు గెలిచింది?']
          : ["What is today's Cotton price?", 'Why did Random Forest win?'],
      };
    } catch {
      // Fall through
    }
  }

  // 4. Live Model Metrics Table Query (skip if user asks for metric definitions)
  const asksMetricDef =
    /\b(what is|explain|meaning|definition)\b/.test(q) ||
    q.includes('అర్థం') ||
    q.includes('వివరణ') ||
    q.includes('అంటే ఏమిటి') ||
    q.includes('ఏమిటి');
  const asksLiveMetrics =
    !asksMetricDef &&
    (/\b(mae|rmse|mape|mase|directional|metrics|scores|leaderboard|table|benchmark)\b/.test(q) ||
      q.includes('మెట్రిక్స్') ||
      q.includes('పట్టిక'));
  if (asksLiveMetrics) {
    try {
      const models = await provider.loadModels();
      const lines = models
        .map(
          (m) =>
            `• **${m.model}:** MAE ₹${m.mae.toFixed(2)}/q · RMSE ₹${m.rmse.toFixed(2)} · MAPE ${m.mape.toFixed(2)}% · MASE ${m.mase.toFixed(3)} · Dir. Acc. ${m.directionalAccuracy.toFixed(2)}%`
        )
        .join('\n');
      return {
        text: isTe
          ? `**లైవ్ హోల్డ్-అవుట్ మోడల్ మెట్రిక్స్ (30-రోజుల టెస్ట్):**\n${lines}\n\n**విజేత:** Random Forest అత్యల్ప MAE మరియు అత్యధిక Directional Accuracy (81.20%) సాధించింది.`
          : `**Live 30-Day Holdout Model Metrics:**\n${lines}\n\n**Winner:** Random Forest leads on MAE, MAPE, MASE, and Directional Accuracy (81.20%).`,
        sourceLabel: isTe ? 'లైవ్ models.json' : 'Live models.json',
        route: '/models',
        routeLabel: isTe ? 'మోడల్ పనితీరు పేజీ చూడండి' : 'Open Model Performance',
        followUps: isTe
          ? ['Random Forest ఎందుకు ARIMA కంటే మెరుగు?', '12 ఫీచర్లు ఏమిటి?']
          : ['Why did Random Forest beat ARIMA?', 'What are the 12 engineered features?'],
      };
    } catch {
      // Fall through
    }
  }

  // 5. Live Market Snapshot / Price / Best Yard / Sell-or-Wait for a Crop
  const asksLivePrice =
    /\b(price|rate|today|current|best yard|best market|highest|compare|snapshot|sell or wait|should i sell)\b/.test(
      q
    ) ||
    q.includes('ధర') ||
    q.includes('అమ్మాలా') ||
    q.includes('ఎక్కువ ధర');
  if (asksLivePrice && (crop || yard)) {
    const targetCrop: Crop = crop || 'Cotton';
    try {
      const snaps = await provider.loadSnapshot(targetCrop);
      const sorted = [...snaps].sort((a, b) => b.price - a.price);
      const best = sorted[0];
      const lowest = sorted[sorted.length - 1];
      const specific = yard ? snaps.find((s) => s.yard === yard) : null;

      if (specific) {
        const trendSign = specific.change7d >= 0 ? '+' : '';
        return {
          text: isTe
            ? `**${targetCrop} — ${specific.yard} (ఈరోజు):**\n• **మోడల్ ధర:** ${formatInr(specific.price)}/q (${trendSign}${specific.change7d.toFixed(1)}% 7-రోజుల ట్రెండ్)\n• **సలహా:** ${specific.advice}\n• **తెలంగాణలో అత్యధిక ధర:** ${best.yard} (${formatInr(best.price)}/q)`
            : `**${targetCrop} — ${specific.yard} (Latest Snapshot):**\n• **Modal Price:** ${formatInr(specific.price)}/q (${trendSign}${specific.change7d.toFixed(1)}% 7d trend)\n• **Advice:** ${specific.advice}\n• **Highest Yard Today:** ${best.yard} (${formatInr(best.price)}/q)`,
          sourceLabel: isTe ? 'లైవ్ స్నాప్‌షాట్ JSON' : 'Live Snapshot JSON',
          route: '/market-comparison',
          routeLabel: isTe ? 'అన్ని యార్డులను పోల్చండి' : 'Compare All 10 Yards',
          followUps: isTe
            ? [`${targetCrop} ${specific.yard} 7-రోజుల అంచనా`, 'Sell/Wait సూత్రం ఏమిటి?']
            : [`7-day ${targetCrop} forecast in ${specific.yard}`, 'How does Sell/Wait work?'],
        };
      }

      const top3 = sorted
        .slice(0, 3)
        .map(
          (s, idx) =>
            `${idx + 1}. **${s.yard}:** ${formatInr(s.price)}/q (${s.change7d >= 0 ? '+' : ''}${s.change7d.toFixed(1)}%, ${s.advice})`
        )
        .join('\n');

      return {
        text: isTe
          ? `**${targetCrop} — ఈరోజు టాప్ మార్కెట్ యార్డులు:**\n${top3}\n\n• **గరిష్ట–కనిష్ట తేడా (Spread):** ${formatInr(best.price - lowest.price)}/q (${best.yard} vs ${lowest.yard})`
          : `**${targetCrop} — Top Paying Yards Today:**\n${top3}\n\n• **Cross-Yard Spread:** ${formatInr(best.price - lowest.price)}/q (${best.yard} vs. ${lowest.yard})`,
        sourceLabel: isTe ? 'లైవ్ స్నాప్‌షాట్ JSON' : 'Live Snapshot JSON',
        route: '/market-comparison',
        routeLabel: isTe ? 'మార్కెట్ పోలిక చూడండి' : 'Open Market Comparison',
        followUps: isTe
          ? [`${targetCrop} 7-రోజుల అంచనా చూపించు`, 'రవాణా ఖర్చు ఎలా లెక్కిస్తారు?']
          : [`Show ${targetCrop} 7-day forecast`, 'How is transport cost calculated?'],
      };
    } catch {
      // Fall through
    }
  }

  // 6. Grounded Project Knowledge Base Retrieval
  const qTokens = tokenize(q);
  let bestChunk: KnowledgeChunk | null = null;
  let bestScore = 0;

  for (const chunk of PROJECT_KNOWLEDGE) {
    const sc = scoreKnowledgeChunk(q, qTokens, chunk);
    if (sc > bestScore) {
      bestScore = sc;
      bestChunk = chunk;
    }
  }

  if (bestChunk && bestScore >= 2.5) {
    return {
      text: isTe ? bestChunk.answerTe : bestChunk.answerEn,
      sourceLabel: isTe ? bestChunk.titleTe : bestChunk.titleEn,
      route: bestChunk.route,
      routeLabel: isTe ? bestChunk.routeLabelTe : bestChunk.routeLabelEn,
      followUps: isTe ? bestChunk.followUpsTe : bestChunk.followUpsEn,
    };
  }

  // 7. Out-of-scope / Low-confidence Grounded Fallback
  return {
    text: isTe
      ? 'నేను **స్మార్ట్ మండి (Smart Mandi)** ప్రాజెక్ట్, తెలంగాణ మండి ధరలు (Cotton, Chilli, Maize, Paddy, Turmeric), ML మోడల్స్ (Random Forest, XGBoost, ARIMA), Sell/Wait సూత్రం, మరియు టెక్ స్టాక్ గురించి మాత్రమే సమాధానం ఇవ్వగలను.\n\nకింది ప్రశ్నలలో ఒకదాన్ని ప్రయత్నించండి:'
      : 'I am grounded specifically in the **Smart Mandi** project and live Telangana mandi data. I can answer questions about:\n• Live crop prices, 7/14-day forecasts & top-paying yards\n• Preprocessing, 12 leakage-free features & dataset (`76,710` records)\n• Why Random Forest won (`MAE ₹159.88/q`, `81.20%` Dir. Acc.)\n• Sell/Wait storage-risk math, Haversine freight & daily GitHub Actions pipeline',
    sourceLabel: isTe ? 'సహాయ మార్గదర్శి' : 'Topic Guide',
    followUps: isTe
      ? ['ఈరోజు పత్తి ధర ఎంత?', 'Random Forest ఎందుకు గెలిచింది?', 'ప్రాజెక్ట్ టెక్ స్టాక్ ఏమిటి?']
      : ["What is today's Cotton price?", 'Why did Random Forest win?', 'Explain the tech stack & pipeline'],
  };
}
