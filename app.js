/* 英阅脚手架 ReadScaffold — 前端应用逻辑（本地持久化版） */
(function () {
  "use strict";
  const DATA = window.SCAFFOLD_DATA;
  const KEY_USERS = "rs_users_v1";
  const KEY_SESSION = "rs_session_v1";
  const KEY_PROGRESS = "rs_progress_v1"; // { userId: { unitId: {...} } }
  const KEY_CONFIG = "rs_config_v1";     // { unitId: { enabledStages:[], extraPreQuestions:[], customNote:'', vocabLimit, sentenceLimit } }
  const KEY_OVERRIDES = "rs_overrides_v1"; // { unitId: { vocab:[], sentences:[], questions:[], answers:{pre,think,structure,tasks} } }

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function load(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { toast("本地存储空间不足，保存失败"); }
  }

  let users = load(KEY_USERS, []);
  let allProgress = load(KEY_PROGRESS, {});
  let config = load(KEY_CONFIG, {});
  let overrides = load(KEY_OVERRIDES, {});
  let session = load(KEY_SESSION, null);
  let currentUser = () => users.find((u) => u.id === session) || null;

  // 各单元默认的语言支架数量（按课文篇幅与难度差异化，教师可在工作台调整）
  const DEFAULT_LIMITS = {
    b1u1: { vocab: 15, sentences: 4 }, b1u2: { vocab: 16, sentences: 4 },
    b1u3: { vocab: 15, sentences: 4 }, b1u4: { vocab: 14, sentences: 4 },
    b2u1: { vocab: 15, sentences: 4 }, b2u2: { vocab: 15, sentences: 4 },
    b2u3: { vocab: 15, sentences: 4 }, b2u4: { vocab: 14, sentences: 4 },
    b3u1: { vocab: 16, sentences: 4 }, b3u2: { vocab: 15, sentences: 4 },
    b3u3: { vocab: 15, sentences: 4 }, b3u4: { vocab: 15, sentences: 4 }
  };

  const state = {
    view: "library",
    bookFilter: "all",
    unitId: null,
    stage: "pre",
    fade: load("rs_fade_v1", "full"),
    authMode: "register",
    authRole: "student",
    teacherTab: "students",
    teacherUnit: "b1u1"
  };

  const QUOTES = [
    { en: "Reading is to the mind what exercise is to the body.", cn: "阅读之于心智，犹如运动之于身体。", by: "Joseph Addison" },
    { en: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.", cn: "读得越多，懂得越多；学得越多，走得越远。", by: "Dr. Seuss" },
    { en: "A journey of a thousand miles begins with a single step.", cn: "千里之行，始于足下。", by: "Lao-Zu" },
    { en: "Knowledge is power.", cn: "知识就是力量。", by: "Francis Bacon" },
    { en: "Live as if you were to die tomorrow. Learn as if you were to live forever.", cn: "像明天就会离去那样去生活，像永远活着那样去学习。", by: "Mahatma Gandhi" },
    { en: "Education is the most powerful weapon which you can use to change the world.", cn: "教育是改变世界最有力的武器。", by: "Nelson Mandela" },
    { en: "The beautiful thing about learning is that no one can take it away from you.", cn: "学习最美妙之处在于，没有人能把它从你身上夺走。", by: "B. B. King" },
    { en: "Books are a uniquely portable magic.", cn: "书籍是一种独一无二的、可以随身携带的魔法。", by: "Stephen King" },
    { en: "The secret of getting ahead is getting started.", cn: "取得进步的秘诀，就是开始行动。", by: "Mark Twain" },
    { en: "Learning never exhausts the mind.", cn: "学习永远不会使心智枯竭。", by: "Leonardo da Vinci" },
    { en: "It does not matter how slowly you go as long as you do not stop.", cn: "走得慢不要紧，只要不停下来。", by: "Confucius" },
    { en: "He who asks a question is a fool for five minutes; he who does not ask remains a fool forever.", cn: "提问的人会糊涂五分钟，不提问的人会糊涂一辈子。", by: "Chinese Proverb" }
  ];
  let quoteIdx = -1;
  let lastQuote = load("rs_quote_v1", -1);
  function nextQuote() {
    if (QUOTES.length < 2) return QUOTES[0];
    let n;
    do { n = Math.floor(Math.random() * QUOTES.length); } while (n === quoteIdx || n === lastQuote);
    quoteIdx = n; lastQuote = n; save("rs_quote_v1", n);
    return QUOTES[n];
  }
  function currentQuote() { return QUOTES[quoteIdx >= 0 ? quoteIdx : 0]; }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getUnit(id) {
    const base = DATA.units.find((u) => u.id === id);
    if (!base) return null;
    const ov = overrides[id] || {};
    const merged = Object.assign({}, base);
    ["preQuestions", "vocab", "sentences", "questions"].forEach((k) => {
      if (Array.isArray(ov[k])) merged[k] = ov[k];
    });
    if (ov.cloze && typeof ov.cloze === "object") merged.cloze = ov.cloze;
    return merged;
  }
  function getAnswers(id) {
    const base = (window.SCAFFOLD_ANSWERS || {})[id] || {};
    const ov = (overrides[id] || {}).answers || {};
    return Object.assign({}, base, ov);
  }
  function getLimits(id) {
    const d = DEFAULT_LIMITS[id] || { vocab: 9, sentences: 2 };
    const c = config[id] || {};
    const u = getUnit(id) || { vocab: [], sentences: [] };
    const clamp = (v, max, def) => {
      const n = Number(v);
      return (isFinite(n) && n >= 1) ? Math.min(Math.round(n), max) : Math.min(def, max);
    };
    return {
      vocab: clamp(c.vocabLimit, u.vocab.length, d.vocab),
      sentences: clamp(c.sentenceLimit, u.sentences.length, d.sentences)
    };
  }
  function unitConfig(id) {
    return config[id] || { enabledStages: DATA.meta.stages.map((s) => s.id), extraPreQuestions: [], customNote: "", vocabLimit: null, sentenceLimit: null };
  }
  function stageEnabled(unitId, stageId) { return unitConfig(unitId).enabledStages.includes(stageId); }

  function defaultProgress() {
    return { preAnswers: [], kwl: { know: "", want: "", learned: "" }, wReview: {}, wFollowUp: "", cloze: {}, clozeChecked: false, done: {}, writing: {}, fade: "full", fadeUse: { full: 0, half: 0, release: 0 }, stageVisits: {}, updatedAt: "" };
  }
  function getProgress(unitId) {
    if (!session) return defaultProgress();
    allProgress[session] = allProgress[session] || {};
    allProgress[session][unitId] = allProgress[session][unitId] || defaultProgress();
    return allProgress[session][unitId];
  }
  function updateProgress(unitId, mutator) {
    const p = getProgress(unitId);
    mutator(p);
    p.updatedAt = new Date().toLocaleString("zh-CN");
    save(KEY_PROGRESS, allProgress);
  }
  function unitCompletion(unitId) {
    const p = getProgress(unitId);
    const enabled = unitConfig(unitId).enabledStages;
    const doneCount = enabled.filter((s) => p.done && p.done[s]).length;
    return { done: doneCount, total: enabled.length, pct: enabled.length ? Math.round(doneCount / enabled.length * 100) : 0 };
  }
  function userStats(uid) {
    const up = allProgress[uid] || {};
    let completed = 0, pctSum = 0;
    DATA.units.forEach((u) => {
      const p = up[u.id] || defaultProgress();
      const enabled = unitConfig(u.id).enabledStages;
      const d = enabled.filter((s) => p.done && p.done[s]).length;
      pctSum += enabled.length ? d / enabled.length : 0;
      if (enabled.length && d === enabled.length) completed++;
    });
    return { completed, avg: Math.round(pctSum / DATA.units.length * 100) };
  }

  /* ---------- Speech synthesis (en-GB neural first, en-US fallback, user selector) ---------- */
  let voiceCache = [];
  function voiceScore(v) {
    let s = 0;
    const n = v.name || "", l = (v.lang || "").replace("_", "-");
    // 1) 口音优先：en-GB 神经网络语音 > 其他 en-GB > en-US 神经网络 > 其他 en-US > 其他英语
    if (/^en-GB/i.test(l)) s += 100;
    else if (/^en-US/i.test(l)) s += 40;
    else s += 10;
    // 2) 神经网络 / 自然语音优先（如 Microsoft Susan Neural、Apple Daniel、Google UK English）
    if (/neural/i.test(n)) s += 60;
    else if (/natural|enhanced|premium|online|siri/i.test(n)) s += 45;
    else if (/google/i.test(n)) s += 30;
    // 3) 已知高质量自然音色加权
    if (/susan|daniel|serena|oliver|kate|amy|brian|libby|sonia|aria|jenny|ava|samantha|allison|karen|moira/i.test(n)) s += 25;
    // 4) 明显机械音降权
    if (/microsoft (david|mark|alex|fred|george)|espeak|festival|compact|novelty|whisper|bad news|good news/i.test(n)) s -= 80;
    return s;
  }
  function englishVoices() {
    const vs = voiceCache.length ? voiceCache : (("speechSynthesis" in window) ? window.speechSynthesis.getVoices() || [] : []);
    const sorted = vs.filter((v) => /^en/i.test(v.lang || "")).slice().sort((a, b) => voiceScore(b) - voiceScore(a));
    const gb = sorted.filter((v) => /^en-GB/i.test(v.lang || ""));
    const us = sorted.filter((v) => /^en-US/i.test(v.lang || ""));
    // 只保留全部英式 en-GB + 排名第一的美式 en-US（如 Samantha），不显示其他英语音色
    return gb.concat(us.slice(0, 1));
  }
  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    const before = voiceCache.length;
    voiceCache = window.speechSynthesis.getVoices() || [];
    if (!before && voiceCache.length && state.view === "unit" && (state.stage === "pre" || state.stage === "decode")) render();
  }
  if ("speechSynthesis" in window) {
    refreshVoices();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    else window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  function selectedVoice() {
    const vs = englishVoices();
    if (!vs.length) return null;
    const chosen = load("rs_voice_v1", "");
    return vs.find((v) => v.name === chosen) || vs[0];
  }
  function voiceSelectHtml() {
    const vs = englishVoices();
    if (!vs.length) return "";
    const cur = selectedVoice();
    const groups = [
      ["英式英语 en-GB（优先）", vs.filter((v) => /^en-GB/i.test(v.lang || ""))],
      ["美式英语 en-US（备选）", vs.filter((v) => /^en-US/i.test(v.lang || ""))],
      ["其他英语", vs.filter((v) => !/^en-(GB|US)/i.test(v.lang || ""))]
    ];
    const opts = groups.filter(([, arr]) => arr.length).map(([label, arr]) =>
      '<optgroup label="' + esc(label) + '">' + arr.map((v) => {
        const tag = /neural|natural|enhanced|premium|online/i.test(v.name) ? " · 自然" : "";
        return '<option value="' + esc(v.name) + '" ' + (v.name === cur.name ? "selected" : "") + '>' +
          esc(v.name.replace(/^Microsoft\s+/i, "") + tag) + '</option>';
      }).join("") + '</optgroup>'
    ).join("");
    return '<span class="muted">音色</span><select id="voiceSel" title="选择朗读音色，优先推荐英式神经网络语音">' + opts + '</select>';
  }
  function rateSelectHtml() {
    const saved = Number(load("rs_rate_v1", 0.95));
    const v = (saved >= 0.7 && saved <= 1.2) ? saved : 0.95;
    const opts = [];
    for (let i = 0; i <= 10; i++) {
      const val = (0.7 + i * 0.05).toFixed(2);
      opts.push('<option value="' + val + '" ' + (Math.abs(Number(val) - v) < 0.001 ? "selected" : "") + '>' + val + '×' + (val === "0.95" ? " 标准" : "") + '</option>');
    }
    return '<span class="muted">语速</span><select id="rateSel" title="朗读语速 0.7–1.2，适合英语阅读">' + opts.join("") + '</select>';
  }
  function speak(text, rate) {
    if (!("speechSynthesis" in window)) { toast("当前浏览器不支持语音朗读，建议使用 Chrome / Edge / Safari"); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    const voice = selectedVoice();
    const raw = String(text || "");
    // 按句切分逐句朗读，语调更自然
    const chunks = raw.replace(/([.!?])\s+(?=[A-Z"“])/g, "$1\u0001").split("\u0001").map((s) => s.trim()).filter(Boolean);
    (chunks.length ? chunks : [raw]).forEach((chunk) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = voice ? voice.lang : "en-GB";
      if (voice) u.voice = voice;
      u.rate = rate ? Number(rate) : 0.95;
      u.pitch = 1.0;
      u.volume = 1;
      synth.speak(u);
    });
  }

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(msg || "已复制到剪贴板")).catch(() => fallbackCopy(text, msg));
    } else fallbackCopy(text, msg);
  }
  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast(msg || "已复制到剪贴板"); } catch (e) { toast("复制失败，请手动选取文本"); }
    document.body.removeChild(ta);
  }

  /* ---------- Auth ---------- */
  function renderAuthArea() {
    const u = currentUser();
    if (!u) {
      $("#authArea").innerHTML = '<button class="btn primary sm" id="btnLogin">登录 / 注册</button>';
      $("#btnLogin").onclick = () => openAuth("register");
    } else {
      const initial = esc(u.name.slice(0, 1));
      $("#authArea").innerHTML =
        '<div class="user-chip"><span class="avatar ' + (u.role === "teacher" ? "teacher" : "") + '">' + initial + '</span>' +
        '<span class="meta"><b>' + esc(u.name) + '</b><small>' + (u.role === "teacher" ? "教师" : "学生") + ' · ' + esc(u.group) + '</small></span></div>' +
        '<button class="btn ghost sm" id="btnLogout">退出</button>';
      $("#btnLogout").onclick = () => { session = null; save(KEY_SESSION, null); render(); toast("已退出登录"); };
    }
  }

  function openAuth(mode) {
    state.authMode = mode;
    $("#authModal").classList.remove("hidden");
    updateAuthModal();
  }
  function updateAuthModal() {
    const isReg = state.authMode === "register";
    $("#authModalTitle").textContent = isReg ? "注册并登录" : "账号登录";
    $("#authSubmit").textContent = isReg ? "注册并登录" : "登录";
    $("#authSwitch").textContent = isReg ? "已有账号？直接登录" : "没有账号？立即注册";
    $("#authMsg").textContent = "";
    document.querySelectorAll(".role-tab").forEach((t) => t.classList.toggle("active", t.dataset.role === state.authRole));
    $("#roleTabs").classList.toggle("hidden", !isReg);
  }

  function bindAuth() {
    $("#closeAuth").onclick = () => $("#authModal").classList.add("hidden");
    $("#authModal").addEventListener("click", (e) => { if (e.target.id === "authModal") $("#authModal").classList.add("hidden"); });
    document.querySelectorAll(".role-tab").forEach((t) => t.onclick = () => { state.authRole = t.dataset.role; updateAuthModal(); });
    $("#authSwitch").onclick = () => { state.authMode = state.authMode === "register" ? "login" : "register"; updateAuthModal(); };
    $("#authForm").onsubmit = (e) => {
      e.preventDefault();
      const name = $("#authName").value.trim();
      const group = $("#authGroup").value.trim();
      const account = $("#authAccount").value.trim();
      const pass = $("#authPass").value;
      const msg = $("#authMsg");
      if (!name || !group || account.length < 3 || pass.length < 4) { msg.textContent = "请完整填写各项信息（账号≥3位，密码≥4位）"; return; }
      if (state.authMode === "register") {
        if (users.some((u) => u.account.toLowerCase() === account.toLowerCase())) { msg.textContent = "该账号已被注册，请直接登录或更换账号"; return; }
        const u = { id: "u_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, group, account, pass, role: state.authRole, createdAt: new Date().toLocaleString("zh-CN") };
        users.push(u); save(KEY_USERS, users);
        session = u.id; save(KEY_SESSION, session);
        $("#authModal").classList.add("hidden");
        $("#authForm").reset();
        render(); toast("注册成功，欢迎使用英阅脚手架！");
      } else {
        const u = users.find((x) => x.account.toLowerCase() === account.toLowerCase() && x.pass === pass);
        if (!u) { msg.textContent = "账号或密码不正确"; return; }
        session = u.id; save(KEY_SESSION, session);
        $("#authModal").classList.add("hidden");
        $("#authForm").reset();
        render(); toast("欢迎回来，" + u.name);
      }
    };
  }

  /* ---------- Views ---------- */
  function render() {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === state.view));
    renderAuthArea();
    const app = $("#app");
    if (state.view === "library") app.innerHTML = viewLibrary();
    else if (state.view === "unit") app.innerHTML = viewUnit();
    else if (state.view === "archive") app.innerHTML = viewArchive();
    else if (state.view === "teacher") app.innerHTML = viewTeacher();
    bindView();
    // 关闭答题框的浏览器自动补全与文本预测，避免打一半自动补全后半句
    document.querySelectorAll("#app textarea").forEach((ta) => {
      ta.setAttribute("autocomplete", "off");
      ta.setAttribute("autocorrect", "off");
      ta.setAttribute("autocapitalize", "off");
      ta.setAttribute("spellcheck", "false");
    });
  }

  function viewLibrary() {
    const books = ["all"].concat(DATA.meta.books);
    const filtered = state.bookFilter === "all" ? DATA.units : DATA.units.filter((u) => u.book === state.bookFilter);
    const cards = filtered.map((u) => {
      const c = unitCompletion(u.id);
      return '<article class="unit-card" data-unit="' + u.id + '">' +
        '<div class="unit-top"><span class="badge">' + esc(u.book) + ' · ' + esc(u.unit) + '</span><span class="badge genre">' + esc(u.genre) + '</span></div>' +
        '<h3>' + esc(u.title) + '</h3><div class="cn">' + esc(u.cnTitle) + '</div>' +
        '<p class="lead">' + esc(u.lead) + '</p>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge theme">' + esc(u.theme.split(" · ")[0]) + '</span><span class="badge level">约 ' + u.words + ' 词 · ' + u.minutes + ' 分钟</span></div>' +
        '<div class="unit-foot"><span>脚手架完成度</span><div style="display:flex;align-items:center;gap:8px"><div class="progress-mini"><i style="width:' + c.pct + '%"></i></div><b>' + c.pct + '%</b></div></div>' +
        '</article>';
    }).join("");
    const flow = DATA.meta.stages.map((s) => '<div class="flow-step"><b>' + s.icon + ' ' + esc(s.name) + '</b><span>' + esc(s.desc) + '</span></div>').join("");
    const q = currentQuote();
    return '<section class="hero">' +
      '<div class="hero-quote"><div class="hq-text"><div class="hq-en">“' + esc(q.en) + '”</div><div class="hq-meta">' + esc(q.cn) + ' <span>— ' + esc(q.by) + '</span></div></div>' +
      '<button class="btn ghost sm hq-next no-print" id="nextQuote" type="button">换一条 ↻</button></div>' +
      '<h1>让每一篇 Reading 都有一副“可调节的脚手架”</h1>' +
      '<p>面向译林版高中英语必修一～三 12 个单元 Reading 课文，按“读前激活 → 语言解码 → 语篇分析 → 思维进阶 → 迁移产出”五阶递进，提供词汇、句法、语篇、思维、策略分层支持；支架强度可随能力增长逐步淡出，实现“扶—半扶—放”。</p>' +
      '</section>' +
      '<div class="section-head"><div><h2>单元库 · Reading 课文导航</h2><p>选择任意单元进入五阶脚手架学习；点击卡片开始</p></div>' +
      '<div class="filter-bar">' + books.map((b) => '<button class="chip ' + (b === state.bookFilter ? "active" : "") + '" data-book="' + b + '">' + (b === "all" ? "全部 12 单元" : b) + '</button>').join("") + '</div></div>' +
      '<div class="flow-strip">' + flow + '</div>' +
      '<div class="unit-grid">' + cards + '</div>';
  }

  function viewUnit() {
    const u = getUnit(state.unitId);
    if (!u) { state.view = "library"; return viewLibrary(); }
    const c = unitCompletion(u.id);
    const uconf = unitConfig(u.id);
    const nav = DATA.meta.stages.filter((s) => stageEnabled(u.id, s.id)).map((s) =>
      '<button class="' + (state.stage === s.id ? "active" : "") + '" data-stage="' + s.id + '"><span>' + s.icon + '</span><span>' + esc(s.name) + '</span>' + (getProgress(u.id).done[s.id] ? '<span class="tick">✓</span>' : '') + '</button>'
    ).join("");
    const fadeOpts = [
      ["full", "全支架", "提示全部展开", "词义、句法、思路点拨直接可见"],
      ["half", "半支架", "点击才显示", "提示默认收起，需要时自己点开"],
      ["release", "无支架", "只留文本与任务", "隐藏全部提示，独立阅读"]
    ];
    const fadeBtns = fadeOpts.map(([v, name, tag, desc]) =>
      '<button type="button" class="fade-opt' + (state.fade === v ? " active" : "") + '" data-fade="' + v + '">' +
      '<span class="fo-top"><b>' + name + '</b><em>' + tag + '</em></span><small>' + desc + '</small></button>'
    ).join("");
    const curFade = fadeOpts.find((f) => f[0] === state.fade) || fadeOpts[0];
    return '<div class="workspace-head">' +
      '<div><button class="btn ghost sm" id="backLib" style="margin-bottom:8px">← 返回单元库</button>' +
      '<h1>' + esc(u.title) + '</h1><div class="muted" style="font-size:14px">' + esc(u.cnTitle) + ' · ' + esc(u.lead) + '</div>' +
      '<div class="meta-line"><span class="badge">' + esc(u.book) + ' ' + esc(u.unit) + '</span><span class="badge genre">' + esc(u.genre) + '</span><span class="badge theme">' + esc(u.theme) + '</span><span class="badge level">约 ' + u.words + ' 词 · ' + u.minutes + ' 分钟</span></div></div>' +
      '<div style="text-align:right"><div class="muted" style="font-size:12px">本单元脚手架完成度</div><div style="font-size:30px;font-weight:800;color:var(--brand)">' + c.pct + '%</div><div class="muted" style="font-size:12px">' + c.done + ' / ' + c.total + ' 阶段</div></div>' +
      '</div>' +
      '<div class="fade-banner fade-' + state.fade + '"><span class="fb-tag">当前支架 · ' + esc(curFade[1]) + '</span><b>' + esc(curFade[2]) + '</b><span>' + esc(curFade[3]) + '</span></div>' +
      '<div class="workspace-layout"><aside class="sidebar">' +
      '<h4>五阶阅读路径</h4><div class="stage-nav">' + nav + '</div>' +
      '<div class="sidebar-divider"></div><div class="fade-control"><label><b>支架渐隐</b><span>Scaffolding Fading</span></label>' +
      '<div class="fade-opts">' + fadeBtns + '</div>' +
      '<p class="fade-note">随能力提升逐步撤架：全支架 → 半支架 → 无支架。</p></div>' +
      '<div class="sidebar-divider"></div><button class="btn ghost sm" id="exportSheet" style="width:100%">导出本单元学习单</button>' +
      '</aside><section class="panel" id="stagePanel">' + renderStage(u, uconf) + '</section></div>';
  }

  function hintWrap(content, label) {
    if (state.fade === "full") return content;
    if (state.fade === "release") return ""; // 撤架：彻底移除词义、句法与思路提示，独立阅读
    // 半扶：默认收起，学生可按需点击「显示…」查看支架
    return '<div class="fade-locked"><button class="btn ghost sm reveal-btn" type="button" data-label="' + esc(label || "提示") + '">显示' + esc(label || "提示") + '</button><div class="revealed hidden">' + content + '</div></div>';
  }

  function kwlReviewHtml(p) {
    const raw = String((p.kwl && p.kwl.want) || "").trim();
    const lines = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean);
    const items = lines.length > 1 ? lines : (raw ? raw.split(/[。？！?!;；]+/).map((s) => s.trim()).filter(Boolean) : []);
    const rev = p.wReview || {};
    const list = items.length ? items.map((it, i) => {
      const st = rev[i] || "";
      return '<div class="wrev-item"><span class="wrev-q">' + (i + 1) + '. ' + esc(it) + '</span>' +
        '<span class="wrev-btns">' +
        '<button type="button" class="wrev-btn' + (st === "solved" ? " on" : "") + '" data-wrev="' + i + '" data-val="solved">✓ 已解决</button>' +
        '<button type="button" class="wrev-btn' + (st === "pending" ? " on pending" : "") + '" data-wrev="' + i + '" data-val="pending">? 待课后探究</button>' +
        '</span></div>';
    }).join("") : '<p class="muted" style="font-size:13px;margin:0">请先在「① 读前·激活图式」的 K-W-L 表中写下 W（我想知道）的问题，读完后回来逐条勾选。</p>';
    const solved = items.filter((_, i) => rev[i] === "solved").length;
    const pending = items.filter((_, i) => rev[i] === "pending").length;
    return '<div class="subhead">K-W-L 出口 · 读后回看 W（课后探究）</div>' +
      '<div class="tipbox tipbox-blue"><b>怎么用：</b>对照你在读前写下的 W「我想知道」，逐条勾选<b>已解决</b>或<b>待课后探究</b>；未解决的问题会自动汇总，作为课后延伸学习的起点。</div>' +
      (items.length ? '<div class="wrev-sum"><span>共 ' + items.length + ' 个问题</span><span class="ok">✓ 已解决 ' + solved + '</span><span class="wait">? 待课后探究 ' + pending + '</span></div>' : '') +
      '<div class="wrev-list">' + list + '</div>' +
      '<div class="subhead" style="margin-top:16px">课后探究计划 / 待查资料</div>' +
      '<textarea id="wFollowUp" class="free-textarea" placeholder="例：查阅 XX 资料、采访同学、下节课向老师提问...">' + esc(p.wFollowUp || "") + '</textarea>';
  }

  function clozeNorm(s) { return String(s || "").trim().toLowerCase().replace(/[.,!?;:"'’“”]/g, ""); }
  function clozeOk(val, ans) {
    const v = clozeNorm(val);
    return !!v && String(ans || "").split("|").some((a) => clozeNorm(a) === v);
  }
  function clozeHtml(u, p) {
    const c = u.cloze;
    if (!c) return "";
    const answers = c.answers || [], hints = c.hints || [], vals = p.cloze || {};
    const checked = !!p.clozeChecked;
    const parts = String(c.text).split(/(\{\{\d+\}\})/g);
    const body = parts.map((seg) => {
      const m = /^\{\{(\d+)\}\}$/.exec(seg);
      if (!m) return esc(seg);
      const i = Number(m[1]) - 1, v = vals[i] || "", ok = clozeOk(v, answers[i]);
      const cls = checked ? (ok ? " ok" : " bad") : "";
      return '<span class="cloze-slot"><input class="cloze-in' + cls + '" type="text" data-ci="' + i + '" value="' + esc(v) + '"' +
        ' autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="第' + (i + 1) + '空" />' +
        '<sup>' + (i + 1) + '</sup>' +
        (checked && !ok ? '<span class="cloze-fix">' + esc(String(answers[i] || "").split("|")[0]) + '</span>' : '') + '</span>';
    }).join("");
    const filled = answers.filter((_, i) => String(vals[i] || "").trim()).length;
    const correct = answers.filter((a, i) => clozeOk(vals[i], a)).length;
    return '<div class="subhead">课文简写复述 · 语法填空（关系代词 / 人称代词等）</div>' +
      '<div class="tipbox tipbox-blue"><b>任务说明：</b>下面是《' + esc(u.title) + '》的简写复述版，共 ' + answers.length + ' 空。根据上下文填入恰当的关系代词、人称 / 物主 / 反身代词、连词或介词（每空一词）。先独立完成，再点「核对答案」；部分空有多个合理答案均可接受。</div>' +
      '<div class="cloze-box">' + body + '</div>' +
      '<div class="cloze-bar"><span class="cloze-stat" id="clozeStat">已填 ' + filled + ' / ' + answers.length + (checked ? ' · 正确 ' + correct + ' / ' + answers.length : '') + '</span>' +
      '<div class="cloze-btns">' +
      '<button type="button" class="btn primary sm" id="clozeCheck">✓ 核对答案</button>' +
      '<button type="button" class="btn ghost sm" id="clozeShow">查看参考答案与提示 ▾</button>' +
      '<button type="button" class="btn ghost sm" id="clozeReset">清空重填</button>' +
      '<button type="button" class="btn ghost sm" id="speakCloze">🔊 朗读简写版</button>' + rateSelectHtml() + voiceSelectHtml() + '</div></div>' +
      '<div class="cloze-answers hidden" id="clozeAnswers">' +
      answers.map((a, i) => '<div class="cloze-ans-row"><b>' + (i + 1) + '.</b> <span class="cloze-ans-w">' + esc(a.replace(/\|/g, " / ")) + '</span><span class="muted">' + esc(hints[i] || "") + '</span></div>').join("") +
      '</div>';
  }

  function renderStage(u, uconf) {
    const p = getProgress(u.id);
    const title = DATA.meta.stages.find((s) => s.id === state.stage);
    const ans = getAnswers(u.id);
    const samplePre = ans.pre || [];
    const sampleThink = ans.think || [];
    const sampleStructure = ans.structure || "";
    const sampleTasks = ans.tasks || [];
    const sampleNotice = '<div class="sample-notice"><b>关于参考答案示例：</b>以下问题均为开放性问题，<b>没有标准答案</b>。建议先独立完成，再点击「查看参考答案示例」对照思路；示例仅作参考，欢迎用自己的语言表达。</div>';
    const sampleBtn = (text, label) => {
      const lb = label || "参考答案示例";
      return '<div class="sample-wrap"><button class="btn ghost sm sample-toggle" type="button" data-label="' + esc(lb) + '">查看' + esc(lb) + ' ▾</button><div class="sample-box hidden"><div class="sample-en">' + esc(text) + '</div></div></div>';
    };
    let body = "";
    if (state.stage === "pre") {
      const qs = u.preQuestions.concat(uconf.extraPreQuestions || []);
      body = '<div class="panel-head"><div><h2>' + title.icon + ' ' + esc(title.name) + '</h2><p>Activate prior knowledge · 激活图式，建立阅读期待</p></div><span class="badge theme">读前 Pre-reading</span></div>' +
        '<div class="tipbox"><b>背景微胶囊：</b>' + esc(u.background) + '</div>' +
        (uconf.customNote ? '<div class="tipbox tipbox-green"><b>教师寄语：</b>' + esc(uconf.customNote) + '</div>' : '') +
        '<div class="subhead">教材读前问题（先预测，再阅读验证）</div>' +
        sampleNotice +
        qs.map((q, i) => '<div class="q-card"><div class="q-text">' + (i + 1) + '. ' + esc(q) + '</div>' +
          '<textarea data-pre="' + i + '" placeholder="写下你的预测或想法（英文更佳，可中英混写）">' + esc(p.preAnswers[i] || "") + '</textarea>' +
          (samplePre[i] ? sampleBtn(samplePre[i]) : '') + '</div>').join("") +
        '<div class="subhead">K-W-L 结构化记录表</div>' +
        '<div class="kwl">' +
        ['know|K · 我已经知道', 'want|W · 我想知道', 'learned|L · 读后我学到了'].map((item) => {
          const [k, label] = item.split("|");
          return '<div><h5>' + label + '</h5><textarea data-kwl="' + k + '" placeholder="记录要点...">' + esc(p.kwl[k] || "") + '</textarea></div>';
        }).join("") + '</div>' +
        '<p class="muted" style="font-size:12.5px;margin:8px 0 0">💡 读完课文后，请到「⑤ 读后 · 迁移产出」用 K-W-L 出口逐条核对 W（我想知道）的解决情况，未解决的留作课后探究。</p>' +
        '<div class="tipbox tipbox-blue" style="margin-top:16px"><b>阅读策略：</b>' + esc(u.strategy) + '</div>' +
        '<div class="audio-tools"><span>🔊 听读导入</span><button class="btn ghost sm" id="speakPre">朗读读前问题</button>' + rateSelectHtml() + voiceSelectHtml() + '</div>';
    } else if (state.stage === "decode") {
      const lim = getLimits(u.id);
      const vocab = u.vocab.slice(0, lim.vocab);
      const sents = u.sentences.slice(0, lim.sentences);
      body = '<div class="panel-head"><div><h2>' + title.icon + ' ' + esc(title.name) + '</h2><p>Decode · 分级词汇、长难句拆解与语音跟读</p></div><span class="badge genre">读中 While-reading</span></div>' +
        (u.textbookTip ? '<div class="tipbox"><b>教材策略 Tip：</b>' + esc(u.textbookTip) + '</div>' : '') +
        '<div class="subhead">核心词汇与表达（' + vocab.length + ' 项，点词后 🔊 可单独跟读）</div><div class="vocab-list">' +
        vocab.map((v, i) => '<div class="vocab-item"><div class="vocab-head"><span class="vnum">' + (i + 1) + '</span><span class="vw">' + esc(v.w) + '</span><span class="vp">' + esc(v.p) + '</span>' +
          '<button class="vocab-speak" type="button" data-speak="' + esc(v.w) + '" title="朗读 ' + esc(v.w) + '" aria-label="朗读 ' + esc(v.w) + '">🔊</button></div>' +
          hintWrap('<div class="vc">' + esc(v.c) + '</div><div class="vs">' + esc(v.s) + '</div>', "释义与例句") + '</div>').join("") + '</div>' +
        '<div class="subhead">长难句 / 特色句式支架（' + sents.length + ' 句）</div>' +
        sents.map((s) => '<div class="sentence-card"><div class="en">' + esc(s.en) + '</div>' +
          hintWrap('<div class="note"><b>' + esc(s.type) + '</b> · ' + esc(s.note) + '</div><div class="cn">' + esc(s.cn) + '</div>', "句法拆解与译文") +
          '<div class="bar"><button class="btn ghost sm speak-btn" data-text="' + esc(s.en) + '">🔊 朗读此句</button><span class="badge level">' + esc(s.type) + '</span></div></div>').join("") +
        '<div class="audio-tools"><span>🔊 语音跟读</span><button class="btn ghost sm" id="speakAllVocab">朗读核心词汇</button>' + rateSelectHtml() + voiceSelectHtml() + '</div>';
    } else if (state.stage === "structure") {
      body = '<div class="panel-head"><div><h2>' + title.icon + ' ' + esc(title.name) + '</h2><p>Analyze · 语篇结构图谱、逻辑连接词与信息梳理</p></div><span class="badge theme">读中 While-reading</span></div>' +
        '<div class="tipbox"><b>体裁聚焦：</b>本文为 <b>' + esc(u.genre) + '</b>。' + esc(u.strategy) + '</div>' +
        '<div class="subhead">语篇结构可视化图谱（' + u.structure.length + ' 个模块）</div><div class="structure-list">' +
        u.structure.map((n) => '<div class="structure-node"><b>' + esc(n.label) + '</b><span>' + esc(n.text) + '</span></div>').join("") + '</div>' +
        '<div class="subhead">逻辑连接词与衔接手段</div><div class="logic-chips">' + u.logic.map((l) => '<span>' + esc(l) + '</span>').join("") + '</div>' +
        sampleNotice +
        '<div class="subhead">自主梳理区（用自己的话写出本文结构图）</div>' +
        '<textarea id="structNote" class="free-textarea" placeholder="例：Para 1 导入 → Para 2 原因 → ...；也可画出思维导图后拍照上传至班级群">' + esc(p.structNote || "") + '</textarea>' +
        (sampleStructure ? sampleBtn(sampleStructure) : '');
    } else if (state.stage === "thinking") {
      body = '<div class="panel-head"><div><h2>' + title.icon + ' ' + esc(title.name) + '</h2><p>Evaluate · 布鲁姆认知层级递进提问，发展思维品质</p></div><span class="badge level">高阶思维</span></div>' +
        '<div class="tipbox"><b>提问梯度：</b>理解 → 分析 → 评价 → 创造。建议先独立作答，再小组讨论；教师可用这些题目组织分层任务。</div>' +
        sampleNotice +
        '<div class="bloom-list">' + u.questions.map((q, i) =>
          '<div class="bloom-q"><div class="q-top"><span class="badge level">' + esc(q.level) + '</span><span class="q-text">Q' + (i + 1) + '. ' + esc(q.q) + '</span></div>' +
          hintWrap('<p class="hint">💡 思路点拨：' + esc(q.hint) + '</p>', "思路点拨") +
          '<textarea data-think="' + i + '" class="free-textarea" placeholder="写下你的回答或关键词...">' + esc(p.thinkAnswers && p.thinkAnswers[i] ? p.thinkAnswers[i] : "") + '</textarea>' +
          (sampleThink[i] ? sampleBtn(sampleThink[i]) : '') + '</div>'
        ).join("") + '</div>';
    } else if (state.stage === "post") {
      const prompt = '你是高中英语阅读课助教。请针对译林版必修教材课文《' + u.title + '》(' + u.genre + '，主题：' + u.theme + ')，为一名高一学生完成以下读后任务提供分层反馈：\n1) 先用 3 条 bullet 指出内容与任务要求的契合度；\n2) 用 3 条 bullet 指出语言（词汇/句式/衔接）可改进处并给出修改示例；\n3) 给出 1 条更高阶的拓展建议；\n4) 全程使用鼓励性语气，不直接代写整篇作文。\n\n学生习作：\n【此处粘贴学生作品】';
      body = '<div class="panel-head"><div><h2>' + title.icon + ' ' + esc(title.name) + '</h2><p>Produce · 课文复述、分层产出与 AI 辅助反馈</p></div><span class="badge theme">读后 Post-reading</span></div>' +
        clozeHtml(u, p) +
        kwlReviewHtml(p) +
        '<div class="subhead">分层输出任务（任选一项，鼓励逐级挑战）</div>' +
        sampleNotice +
        u.tasks.map((t, i) => '<div class="task-card"><div class="t-head"><span class="badge ' + (i === 0 ? "theme" : i === 1 ? "genre" : "level") + '">' + esc(t.level) + '</span><span class="muted" style="font-size:12px">任务 ' + (i + 1) + '</span></div>' +
          '<p class="t-desc">' + esc(t.text) + '</p>' +
          '<textarea data-write="' + i + '" placeholder="在此直接写作，内容自动保存在本机...">' + esc(p.writing[i] || "") + '</textarea>' +
          '<div class="t-foot"><span class="wc" data-wc="' + i + '">词数：' + countWords(p.writing[i] || "") + '</span><button class="btn ghost sm ai-feedback" data-task="' + i + '">✨ 生成 AI 反馈提示词</button></div>' +
          (sampleTasks[i] ? sampleBtn(sampleTasks[i], "任务 " + (i + 1) + " 参考答案示例") : '') + '</div>').join("") +
        '<div class="subhead">AI 辅助评价提示词（可复制到豆包 / DeepSeek / 通义 / Kimi 等）</div>' +
        '<div class="prompt-box">' + esc(prompt) + '</div>' +
        '<button class="btn primary sm no-print" id="copyPrompt">📋 复制 AI 反馈提示词</button>' +
        '<div class="subhead">本单元全部参考答案示例（完成学习后对照）</div>' +
        sampleNotice +
        '<button class="btn ghost sm sample-toggle" type="button" data-label="本单元全部参考答案示例">查看本单元全部参考答案示例 ▾</button>' +
        '<div class="sample-box hidden">' +
        '<h4 style="margin:0 0 8px;font-weight:900">读前问题示例</h4>' +
        u.preQuestions.map((q, i) => samplePre[i] ? '<div class="q-card"><div class="q-text">' + (i + 1) + '. ' + esc(q) + '</div><div class="sample-en">' + esc(samplePre[i]) + '</div></div>' : '').join("") +
        '<h4 style="margin:14px 0 8px;font-weight:900">语篇结构梳理示例</h4>' +
        (sampleStructure ? '<div class="sample-en">' + esc(sampleStructure) + '</div>' : '') +
        '<h4 style="margin:14px 0 8px;font-weight:900">思维问题示例</h4>' +
        u.questions.map((q, i) => sampleThink[i] ? '<div class="q-card"><div class="q-text">Q' + (i + 1) + '. ' + esc(q.q) + '</div><div class="sample-en">' + esc(sampleThink[i]) + '</div></div>' : '').join("") +
        '<h4 style="margin:14px 0 8px;font-weight:900">读后分层任务示例</h4>' +
        u.tasks.map((t, i) => sampleTasks[i] ? '<div class="q-card"><div class="q-text">' + esc(t.level) + ' · 任务 ' + (i + 1) + '：' + esc(t.text) + '</div><div class="sample-en">' + esc(sampleTasks[i]) + '</div></div>' : '').join("") +
        '</div>';
    }
    return body + '<div class="stage-actions no-print"><span class="muted" style="font-size:12.5px">学习进度自动保存在当前浏览器</span><div style="display:flex;gap:8px">' +
      '<button class="btn ghost sm" id="markUndone">取消完成标记</button><button class="btn primary sm" id="markDone">' + (p.done[state.stage] ? "✓ 已完成本阶段" : "标记本阶段完成") + '</button></div></div>';
  }

  function countWords(s) { const m = String(s || "").trim().match(/[A-Za-z0-9'-]+/g); return m ? m.length : 0; }

  /* ---------- Archive ---------- */
  function viewArchive() {
    const u = currentUser();
    if (!u) return '<div class="login-prompt"><h2>登录后查看个人学习档案</h2><p class="muted">学生与教师均可自行注册，学习记录自动保存在本机。</p><button class="btn primary" id="promptLogin">立即登录 / 注册</button></div>';
    const up = allProgress[u.id] || {};
    const st = userStats(u.id);
    const rows = DATA.units.map((unit) => {
      const p = up[unit.id] || defaultProgress();
      const c = unitCompletion(unit.id);
      const doneStages = DATA.meta.stages.filter((s) => p.done[s]).map((s) => s.icon).join(" ") || "—";
      return '<tr><td>' + esc(unit.book) + ' ' + esc(unit.unit) + '</td><td><b>' + esc(unit.title) + '</b></td><td>' + doneStages + '</td>' +
        '<td><div style="display:flex;align-items:center;gap:8px"><div class="progress-mini"><i style="width:' + c.pct + '%"></i></div>' + c.pct + '%</div></td>' +
        '<td>' + esc(p.updatedAt || "尚未开始") + '</td><td><button class="btn ghost sm go-unit" data-unit="' + unit.id + '">继续</button></td></tr>';
    }).join("");
    const works = [];
    DATA.units.forEach((unit) => {
      const p = up[unit.id] || {};
      Object.keys(p.writing || {}).forEach((k) => {
        if (p.writing[k] && p.writing[k].trim()) works.push({ unit, task: unit.tasks[Number(k)], text: p.writing[k] });
      });
    });
    return '<div class="section-head"><div><h2>我的学习档案</h2><p>' + esc(u.name) + ' · ' + esc(u.group) + ' · ' + (u.role === "teacher" ? "教师" : "学生") + '</p></div></div>' +
      '<div class="stat-row"><div class="stat-box"><b>' + st.completed + ' / 12</b><span>完整完成的 Reading 单元</span></div>' +
      '<div class="stat-box"><b>' + st.avg + '%</b><span>总体脚手架完成度</span></div>' +
      '<div class="stat-box"><b>' + works.length + '</b><span>已保存读后产出</span></div></div>' +
      '<div class="card"><h3 style="margin-top:0">单元学习进度总览</h3><div style="overflow-x:auto"><table><thead><tr><th>教材单元</th><th>课文标题</th><th>已完成阶段</th><th>完成度</th><th>最近学习</th><th>操作</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="card"><h3 style="margin-top:0">我的读后产出（写作档案）</h3>' +
      (works.length ? works.map((w) => '<div class="q-card"><div style="display:flex;justify-content:space-between;gap:10px"><b>' + esc(w.unit.title) + ' · ' + esc(w.task.level) + '任务</b><span class="muted">' + countWords(w.text) + ' 词</span></div><p style="margin:6px 0;color:var(--ink-2);font-size:13.5px;white-space:pre-wrap">' + esc(w.text) + '</p></div>').join("") : '<p class="muted">暂无写作记录，进入任意单元的「读后·迁移产出」开始写作吧。</p>') + '</div>';
  }

  /* ---------- Teacher desk ---------- */
  const AI_PROMPTS = [
    { name: "① 读前预测与背景微胶囊生成", text: "你是高中英语阅读教学专家。请为译林版必修【单元/课文标题】设计：1) 2 个读前预测问题（对应教材）；2) 80 词英文背景导入（词距适合高一，附中文注释 3 条）；3) 一张 K-W-L 表格的填写示例。要求体现图式理论，激活学生已有经验。" },
    { name: "② 分层词汇与长难句支架", text: "请针对课文【粘贴段落/标题】为高一学生制作阅读脚手架：1) 按「课标核心词 / 派生词 / 固定搭配 / 文化负载词」四级分类，给出英文释义+中文+例句；2) 挑选 2 个长难句，用「主干 / 从句 / 修饰成分 / 译文」四步拆解；3) 给出 3 条避免逐字翻译的阅读提示。" },
    { name: "③ 布鲁姆层级问题与分层作业", text: "请围绕译林版【课文标题】设计布鲁姆认知层级递进的 6 个阅读理解问题（记忆、理解、应用、分析、评价、创造各 1 题），每题附「答案要点 + 思路点拨 + 对应英语学科核心素养」。再设计基础/提升/挑战三档读后输出任务。" },
    { name: "④ 学情数据与 intervention 建议", text: "以下是本班学生在阅读脚手架平台上的阶段完成情况：【粘贴学生进度表】。请分析：1) 哪一层支架（读前/词汇/语篇/思维/产出）完成率最低；2) 可能的认知障碍；3) 给出下一节课 15 分钟的分层干预教学建议与分组方案。" }
  ];

  function studentStageLabel(s) {
    const up = allProgress[s.id] || {};
    let best = null;
    DATA.units.forEach((unit) => {
      const p = up[unit.id];
      if (p && p.updatedAt && (!best || p.updatedAt > best.at)) best = { at: p.updatedAt, stage: p.lastStage || "", unit: unit };
    });
    if (!best) return "尚未开始";
    const st = DATA.meta.stages.find((x) => x.id === best.stage);
    return (st ? st.icon + " " + st.name : "浏览中") + " · " + best.unit.unit;
  }
  function bloomStats(students) {
    const levels = ["理解", "分析", "评价", "创造"];
    return levels.map((lv) => {
      let answered = 0, total = 0;
      students.forEach((s) => DATA.units.forEach((unit) => {
        const p = (allProgress[s.id] || {})[unit.id] || defaultProgress();
        unit.questions.forEach((q, i) => {
          if (q.level !== lv) return;
          total++;
          if (p.thinkAnswers && String(p.thinkAnswers[i] || "").trim()) answered++;
        });
      }));
      return { level: lv, answered, total, pct: total ? Math.round(answered / total * 100) : 0 };
    });
  }
  function allWorks() {
    const out = [];
    users.filter((x) => x.role === "student").forEach((s) => {
      DATA.units.forEach((unit) => {
        const p = (allProgress[s.id] || {})[unit.id] || defaultProgress();
        Object.keys(p.writing || {}).forEach((k) => {
          if (p.writing[k] && String(p.writing[k]).trim()) out.push({ student: s, unit, task: unit.tasks[Number(k)], text: p.writing[k], at: p.updatedAt || "" });
        });
      });
    });
    return out;
  }
  function serializeOverride(unit, ov) {
    const vocab = (ov.vocab || unit.vocab).map((v) => [v.w, v.p, v.c, v.s].join(" | ")).join("\n");
    const sentences = (ov.sentences || unit.sentences).map((s) => [s.en, s.type, s.note, s.cn].join(" | ")).join("\n");
    const questions = (ov.questions || unit.questions).map((q) => [q.level, q.q, q.hint].join(" | ")).join("\n");
    const ans = getAnswers(unit.id);
    const c = ov.cloze || unit.cloze;
    const cloze = c ? c.text + "\n---\n" + (c.answers || []).map((a, i) => a + " || " + ((c.hints || [])[i] || "")).join("\n") : "";
    return { vocab, sentences, questions, pre: (ans.pre || []).join("\n"), think: (ans.think || []).join("\n"), structure: ans.structure || "", tasks: (ans.tasks || []).join("\n\n"), cloze };
  }

  function viewTeacher() {
    const u = currentUser();
    if (!u) return '<div class="login-prompt"><h2>教师工作台需登录后使用</h2><p class="muted">注册时选择「我是教师」即可进入，可查看班级学情、配置脚手架与导出学习单。</p><button class="btn primary" id="promptLogin">立即登录 / 注册</button></div>';
    const students = users.filter((x) => x.role === "student");
    const tabs = [["students", "班级学情总览"], ["works", "写作产出汇总"], ["content", "支架内容编辑"], ["config", "脚手架配置"], ["prompts", "AI 备课提示词库"]];
    let content = "";
    if (state.teacherTab === "students") {
      const bs = bloomStats(students);
      const works = allWorks();
      const fullFadeUsers = students.filter((s) => {
        const up = allProgress[s.id] || {};
        let full = 0, total = 0;
        DATA.units.forEach((unit) => {
          const p = up[unit.id]; if (!p) return;
          const fu = p.fadeUse || {};
          full += fu.full || 0; total += (fu.full || 0) + (fu.half || 0) + (fu.release || 0);
        });
        return total >= 3 && full / total >= 0.7;
      });
      const rows = students.map((s) => {
        const st = userStats(s.id);
        const up = allProgress[s.id] || {};
        let fu = { full: 0, half: 0, release: 0 };
        DATA.units.forEach((unit) => {
          const p = up[unit.id]; if (!p || !p.fadeUse) return;
          fu.full += p.fadeUse.full || 0; fu.half += p.fadeUse.half || 0; fu.release += p.fadeUse.release || 0;
        });
        const fTotal = fu.full + fu.half + fu.release;
        const heavy = fTotal >= 3 && fu.full / fTotal >= 0.7;
        const details = DATA.units.map((unit) => {
          const p = up[unit.id] || defaultProgress();
          const n = p.done ? Object.values(p.done).filter(Boolean).length : 0;
          return '<span class="badge ' + (n ? "theme" : "") + '" title="' + esc(unit.title) + '">' + esc(unit.unit) + ':' + n + '</span>';
        }).join(" ");
        return '<tr><td><b>' + esc(s.name) + '</b></td><td>' + esc(s.group) + '</td><td>' + esc(studentStageLabel(s)) + '</td>' +
          '<td>' + st.completed + ' / 12</td><td>' + st.avg + '%</td>' +
          '<td>' + (fTotal ? '全 ' + fu.full + ' / 半 ' + fu.half + ' / 无 ' + fu.release + (heavy ? ' <span class="badge genre">长期使用全支架</span>' : '') : '<span class="muted">暂无记录</span>') + '</td>' +
          '<td style="line-height:2">' + details + '</td></tr>';
      }).join("");
      const bloomHtml = bs.map((b) => '<div class="bloom-stat"><div class="bs-head"><b>' + b.level + '</b><span>' + b.answered + ' / ' + b.total + ' · ' + b.pct + '%</span></div>' +
        '<div class="progress-mini" style="width:100%;height:12px"><i style="width:' + b.pct + '%"></i></div></div>').join("");
      content = '<div class="stat-row"><div class="stat-box"><b>' + students.length + '</b><span>已注册学生（本机）</span></div>' +
        '<div class="stat-box"><b>' + fullFadeUsers.length + '</b><span>长期使用全支架学生</span></div>' +
        '<div class="stat-box"><b>' + works.length + '</b><span>全班读后写作产出</span></div>' +
        '<div class="stat-box"><b>12</b><span>可配置 Reading 单元</span></div></div>' +
        '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">班级学生学习进度</h3>' +
        '<button class="btn primary sm" id="exportClass">📦 批量导出班级学习记录</button></div>' +
        '<p class="muted" style="font-size:12.5px;margin:6px 0 12px">展示每位学生读到哪一步、支架使用偏好（长期使用全支架会高亮）及各单元阶段完成数。演示版数据保存在当前浏览器，接入云后端后可跨设备汇总。</p>' +
        (students.length ? '<div style="overflow-x:auto"><table><thead><tr><th>姓名</th><th>班级</th><th>读到哪一步</th><th>完整单元</th><th>平均完成度</th><th>支架使用偏好</th><th>各单元阶段完成数（12单元）</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '<p class="muted">暂无学生注册账号。学生可在登录弹窗中选择「我是学生」自行注册。</p>') + '</div>' +
        '<div class="card"><h3 style="margin-top:0">Bloom 四类问题完成情况（课堂诊断）</h3><p class="muted" style="font-size:12.5px;margin-top:-4px">按「理解 / 分析 / 评价 / 创造」统计全班已作答比例，快速定位薄弱认知层级，用于分层教学与课堂干预。</p>' +
        '<div class="bloom-grid">' + bloomHtml + '</div></div>';
    } else if (state.teacherTab === "works") {
      const works = allWorks();
      content = '<div class="card"><h3 style="margin-top:0">全班学生写作产出汇总（' + works.length + ' 篇）</h3><p class="muted" style="font-size:12.5px;margin-top:-4px">汇总所有学生在「读后·迁移产出」提交的写作，可按学生与单元开展互评与讲评。</p>' +
        (works.length ? works.map((w) => '<div class="q-card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>' + esc(w.student.name) + '（' + esc(w.student.group) + '） · ' + esc(w.unit.unit + " " + w.unit.title) + ' · ' + esc(w.task.level) + '任务</b><span class="muted">' + countWords(w.text) + ' 词' + (w.at ? ' · ' + esc(w.at) : '') + '</span></div><p style="margin:6px 0;color:var(--ink-2);font-size:13.5px;white-space:pre-wrap">' + esc(w.text) + '</p></div>').join("") : '<p class="muted">暂无学生写作产出。</p>') + '</div>';
    } else if (state.teacherTab === "content") {
      const unit = getUnit(state.teacherUnit) || DATA.units[0];
      const ov = overrides[unit.id] || {};
      const txt = serializeOverride(unit, ov);
      const editArea = (id, label, val, hint, rows) => '<div class="subhead">' + label + '</div>' +
        '<p class="muted" style="font-size:12px;margin:-4px 0 6px">' + hint + '</p>' +
        '<textarea id="' + id + '" class="free-textarea" style="min-height:' + (rows || 90) + 'px;font-family:\'Times New Roman\',serif">' + esc(val) + '</textarea>';
      content = '<div class="card"><h3 style="margin-top:0">教师自定义支架内容（适配本班学情）</h3>' +
        '<label style="font-size:13px;font-weight:700">选择单元：<select id="cfgUnit" style="margin-left:8px;padding:6px 10px;border:var(--border-sm);border-radius:var(--radius)">' +
        DATA.units.map((x) => '<option value="' + x.id + '" ' + (x.id === unit.id ? "selected" : "") + '>' + esc(x.book + " " + x.unit + " · " + x.title) + '</option>').join("") + '</select></label>' +
        '<p class="muted" style="font-size:12.5px;margin:8px 0 0">修改后学生端同步生效；留空对应字段则恢复该单元原始内容。每行一条，字段间用 <b>|</b> 分隔。</p>' +
        editArea("edVocab", "核心词汇与表达", txt.vocab, "格式：单词或短语 | 词性 | 中文释义 | 课文例句", 130) +
        editArea("edSentences", "长难句 / 特色句式", txt.sentences, "格式：英文原句 | 句式类型 | 句法拆解 | 中文译文", 110) +
        editArea("edQuestions", "布鲁姆层级思考题", txt.questions, "格式：理解/分析/评价/创造 | 问题 | 思路点拨", 120) +
        editArea("edPreAns", "读前问题参考答案示例", txt.pre, "每行一条，顺序对应读前问题", 80) +
        editArea("edThinkAns", "思维问题参考答案示例", txt.think, "每行一条，顺序对应思考题", 100) +
        editArea("edStructAns", "语篇结构梳理示例", txt.structure, "一段文字", 70) +
        editArea("edTaskAns", "读后分层任务示例", txt.tasks, "用空行分隔三档任务示例", 120) +
        editArea("edCloze", "读后 · 课文简写填空", txt.cloze, "第一部分为简写课文正文，用 {{1}} {{2}}... 标出空格；换行后单独一行 ---；其后每行一条「答案 || 中文提示」，多个可接受答案用 | 分隔（例：that|which || 关系代词，修饰…）", 220) +
        '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary sm" id="edSave">保存支架内容</button>' +
        '<button class="btn ghost sm" id="edReset">恢复本单元默认内容</button> <button class="btn ghost sm" id="cfgSheet">预览/打印学习单</button></div></div>';
    } else if (state.teacherTab === "config") {
      const unit = getUnit(state.teacherUnit) || DATA.units[0];
      const uc = unitConfig(unit.id);
      const lim = getLimits(unit.id);
      content = '<div class="card"><h3 style="margin-top:0">单元脚手架开关与补充</h3>' +
        '<label style="font-size:13px;font-weight:600">选择单元：<select id="cfgUnit" style="margin-left:8px;padding:6px 10px;border:var(--border-sm);border-radius:var(--radius)">' +
        DATA.units.map((x) => '<option value="' + x.id + '" ' + (x.id === unit.id ? "selected" : "") + '>' + esc(x.book + " " + x.unit + " · " + x.title) + '</option>').join("") + '</select></label>' +
        '<div class="subhead">启用哪些脚手架阶段（实现差异化教学）</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' + DATA.meta.stages.map((s) =>
          '<label style="display:flex;align-items:center;gap:6px;background:var(--surface-2);border:var(--border-sm);padding:8px 12px;border-radius:var(--radius);font-size:13px"><input type="checkbox" class="cfg-stage" value="' + s.id + '" ' + (uc.enabledStages.includes(s.id) ? "checked" : "") + ' /> ' + esc(s.icon + " " + s.name) + '</label>'
        ).join("") + '</div>' +
        '<div class="subhead">按课文调整语言支架数量</div>' +
        '<div style="display:flex;gap:16px;flex-wrap:wrap;font-size:13px;font-weight:700">' +
        '<label>核心词汇数量：<input type="number" id="cfgVocabLimit" min="1" max="' + unit.vocab.length + '" value="' + lim.vocab + '" style="width:72px;padding:6px 8px;border:var(--border-sm);border-radius:var(--radius);margin-left:6px" /> / ' + unit.vocab.length + '</label>' +
        '<label>长难句数量：<input type="number" id="cfgSentLimit" min="1" max="' + unit.sentences.length + '" value="' + lim.sentences + '" style="width:72px;padding:6px 8px;border:var(--border-sm);border-radius:var(--radius);margin-left:6px" /> / ' + unit.sentences.length + '</label></div>' +
        '<p class="muted" style="font-size:12px;margin:6px 0 0">不同课文默认配置不同数量，可按班级水平灵活增减。</p>' +
        '<div class="subhead">补充读前问题（每行一条，学生端同步显示）</div>' +
        '<textarea id="cfgQuestions" class="free-textarea" placeholder="例：What will you do if you face the same situation?">' + esc((uc.extraPreQuestions || []).join("\n")) + '</textarea>' +
        '<div class="subhead">教师寄语 / 补充学习要求</div>' +
        '<textarea id="cfgNote" class="free-textarea">' + esc(uc.customNote || "") + '</textarea>' +
        '<div style="margin-top:14px"><button class="btn primary sm" id="cfgSave">保存配置</button> <button class="btn ghost sm" id="cfgSheet">预览/打印学习单</button></div></div>';
    } else {
      content = '<div class="card"><h3 style="margin-top:0">AI 备课与学情分析提示词库</h3><p class="muted" style="font-size:12.5px;margin-top:-4px">一键复制，粘贴至豆包 / DeepSeek / 通义千问 / Kimi / 讯飞星火等大模型即可使用；所有提示词均留出教师二次审核空间。</p>' +
        AI_PROMPTS.map((p, i) => '<div class="q-card"><div class="q-text">' + esc(p.name) + '</div><div class="prompt-box" style="margin-top:6px">' + esc(p.text) + '</div><button class="btn ghost sm copy-ai" data-i="' + i + '" style="margin-top:8px">📋 复制提示词 ' + (i + 1) + '</button></div>').join("") + '</div>';
    }
    return '<div class="section-head"><div><h2>教师工作台</h2><p>学情可视化 · 写作汇总 · 支架自定义 · AI 备课提效</p></div>' +
      '<div class="filter-bar">' + tabs.map(([k, t]) => '<button class="chip ' + (state.teacherTab === k ? "active" : "") + '" data-ttab="' + k + '">' + t + '</button>').join("") + '</div></div>' + content;
  }

  /* ---------- Sheet export (含已保存的学生作答) ---------- */
  function exportSheet(unitId) {
    const u = getUnit(unitId);
    if (!u) return;
    const w = window.open("", "_blank", "width=860,height=900");
    if (!w) { toast("请允许浏览器弹出窗口以导出学习单"); return; }
    const p = getProgress(unitId);
    const who = currentUser();
    const comp = unitCompletion(unitId);
    const fill = (text, rows) => {
      const t = String(text || "").trim();
      if (t) return '<div class="ans">' + esc(t) + '</div>';
      return Array.from({ length: rows || 2 }, () => '<div class="line"></div>').join("");
    };
    const lim = getLimits(unitId);
    const vocabOut = u.vocab.slice(0, lim.vocab);
    const sentsOut = u.sentences.slice(0, lim.sentences);
    const clozeBlock = (() => {
      const c = u.cloze;
      if (!c) return "";
      const vals = p.cloze || {};
      const txt = String(c.text).replace(/\{\{(\d+)\}\}/g, (_, n) => {
        const v = String(vals[Number(n) - 1] || "").trim();
        return v ? '<span class="cfill">' + esc(v) + '</span>' : '<span class="cblank">(' + n + ')</span>';
      });
      const rows = (c.answers || []).map((a, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(a.replace(/\|/g, " / ")) + '</td><td>' + esc((c.hints || [])[i] || "") + '</td></tr>').join("");
      return '<h2>⑤ 读后 · 课文简写复述（语法填空）</h2>' +
        '<div class="box"><b>根据上下文填入关系代词、人称代词、连词或介词（每空一词）</b>' +
        '<p style="font-family:\'Times New Roman\',serif;margin:8px 0">' + txt + '</p></div>' +
        '<details style="font-size:13px"><summary style="cursor:pointer;font-weight:700">参考答案与提示（供核对）</summary>' +
        '<table style="margin-top:8px"><tr><th>空</th><th>答案</th><th>提示</th></tr>' + rows + '</table></details>';
    })();
    const html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>学习单 · ' + esc(u.title) + '</title>' +
      '<style>body{font-family:"Times New Roman",Times,"PingFang SC",sans-serif;max-width:760px;margin:32px auto;color:#121212;line-height:1.7;padding:0 20px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;color:#121212;border:2px solid #121212;background:#ffd83d;padding:4px 10px;margin:22px 0 8px}.meta{color:#555;font-size:12px;margin-bottom:8px}.status{font-size:12px;background:#e9f7ee;border:2px solid #121212;padding:6px 10px;margin-bottom:16px}.box{border:2px solid #121212;padding:10px 14px;margin:8px 0;background:#fffdf6}.ans{white-space:pre-wrap;background:#fffbe6;border-left:4px solid #121212;padding:7px 10px;margin-top:7px;font-size:14px}.line{border-bottom:1px dashed #121212;height:28px;margin:6px 0}table{width:100%;border-collapse:collapse;font-size:13px}td,th{border:2px solid #121212;padding:7px 9px;text-align:left;vertical-align:top}th{background:#ffd83d}td.fill{white-space:pre-wrap;background:#fffbe6}.cfill{background:#fffbe6;border-bottom:2px solid #121212;font-weight:700;padding:0 3px}.cblank{display:inline-block;min-width:34px;border-bottom:1px dashed #121212;color:#888;font-size:12px;text-align:center}@media print{button{display:none}}</style></head><body>' +
      '<button onclick="window.print()" style="padding:8px 16px;margin-bottom:16px;border:2px solid #121212;border-radius:4px;background:#ffd83d;color:#121212;font-weight:800;box-shadow:3px 3px 0 #121212;cursor:pointer">打印 / 另存为 PDF</button>' +
      '<h1>' + esc(u.title) + ' <small style="font-weight:400;color:#667">(' + esc(u.cnTitle) + ')</small></h1>' +
      '<div class="meta">' + esc(u.book + " " + u.unit + " · " + u.genre + " · " + u.theme + " · 约 " + u.words + " 词") + '</div>' +
      '<div class="status"><b>' + (who ? esc(who.name + "（" + who.group + "）") : "未登录") + '</b> · 已完成 ' + comp.done + '/' + comp.total + ' 个阶段' +
      (p.updatedAt ? ' · 最后保存：' + esc(p.updatedAt) : '') + ' · 黄色底为已作答内容，空白处可手写</div>' +
      '<h2>① 读前 · 激活图式</h2>' + u.preQuestions.map((q, i) => '<div class="box"><b>' + (i + 1) + '. ' + esc(q) + '</b>' + fill(p.preAnswers && p.preAnswers[i], 2) + '</div>').join("") +
      '<div class="box"><b>K-W-L 表</b><table><tr><th>K 我知道</th><th>W 我想知道</th><th>L 我学到了</th></tr><tr>' +
      ['know', 'want', 'learned'].map((k) => '<td class="fill" height="70">' + esc((p.kwl && p.kwl[k]) || "") + '</td>').join("") + '</tr></table></div>' +
      '<h2>② 读中 · 语言支架</h2><table><tr><th>词汇/表达</th><th>词性</th><th>中文释义</th><th>课文例句</th></tr>' +
      vocabOut.map((v) => '<tr><td>' + esc(v.w) + '</td><td>' + esc(v.p) + '</td><td>' + esc(v.c) + '</td><td>' + esc(v.s) + '</td></tr>').join("") + '</table>' +
      '<div class="box"><b>长难句拆解（' + sentsOut.length + ' 句）</b>' +
      sentsOut.map((s) => '<div style="margin:8px 0"><b>' + esc(s.en) + '</b><div class="meta">[' + esc(s.type) + '] ' + esc(s.note) + '</div><div>' + esc(s.cn) + '</div></div>').join("") + '</div>' +
      '<h2>③ 读中 · 语篇结构</h2>' + u.structure.map((n) => '<div class="box"><b>' + esc(n.label) + '</b>：' + esc(n.text) + '</div>').join("") +
      (p.structNote ? '<div class="box"><b>我的结构梳理</b>' + fill(p.structNote, 1) + '</div>' : '') +
      '<h2>④ 读中 · 思维进阶（Bloom）</h2>' + u.questions.map((q, i) => '<div class="box"><b>[' + esc(q.level) + '] Q' + (i + 1) + '. ' + esc(q.q) + '</b>' + fill(p.thinkAnswers && p.thinkAnswers[i], 2) + '</div>').join("") +
      clozeBlock +
      '<h2>⑥ 读后 · 迁移产出</h2>' +
      (p.wFollowUp ? '<div class="box"><b>课后探究计划 / 待查资料</b>' + fill(p.wFollowUp, 1) + '</div>' : '') +
      u.tasks.map((t, i) => {
        const txt = p.writing && p.writing[i] ? String(p.writing[i]).trim() : "";
        return '<div class="box"><b>[' + esc(t.level) + ']</b> ' + esc(t.text) +
          (txt ? '<div class="meta" style="margin-top:6px">词数：' + countWords(txt) + '</div>' : '') +
          fill(txt, 3) + '</div>';
      }).join("") +
      '<p style="font-size:11px;color:#889;margin-top:24px">英阅脚手架 ReadScaffold · 学习单 · 供课堂教学使用</p></body></html>';
    w.document.write(html); w.document.close();
  }

  /* ---------- Class records batch export ---------- */
  function exportClassRecords() {
    const w = window.open("", "_blank", "width=980,height=900");
    if (!w) { toast("请允许浏览器弹出窗口以导出班级记录"); return; }
    const students = users.filter((x) => x.role === "student");
    const bs = bloomStats(students);
    const works = allWorks();
    const bloom = bs.map((b) => '<tr><td>' + b.level + '</td><td>' + b.answered + ' / ' + b.total + '</td><td>' + b.pct + '%</td></tr>').join("");
    const rows = students.map((s) => {
      const st = userStats(s.id);
      const up = allProgress[s.id] || {};
      let fu = { full: 0, half: 0, release: 0 };
      DATA.units.forEach((unit) => {
        const p = up[unit.id]; if (!p || !p.fadeUse) return;
        fu.full += p.fadeUse.full || 0; fu.half += p.fadeUse.half || 0; fu.release += p.fadeUse.release || 0;
      });
      const details = DATA.units.map((unit) => {
        const p = up[unit.id] || defaultProgress();
        const n = p.done ? Object.values(p.done).filter(Boolean).length : 0;
        return esc(unit.unit) + ':' + n;
      }).join(" / ");
      const ans = DATA.units.map((unit) => {
        const p = up[unit.id] || defaultProgress();
        const pre = (p.preAnswers || []).filter((x) => x && x.trim()).length;
        const th = Object.keys(p.thinkAnswers || {}).filter((k) => String(p.thinkAnswers[k] || "").trim()).length;
        const wr = Object.keys(p.writing || {}).filter((k) => String(p.writing[k] || "").trim()).length;
        const cz = (unit.cloze && unit.cloze.answers) || [], vals = p.cloze || {};
        const czOk = cz.filter((a, k) => clozeOk(vals[k], a)).length;
        return (pre + th + wr + czOk) ? esc(unit.unit) + '(读前' + pre + '/思维' + th + '/填空' + czOk + '/' + cz.length + '/写作' + wr + ')' : "";
      }).filter(Boolean).join("；");
      return '<tr><td><b>' + esc(s.name) + '</b></td><td>' + esc(s.group) + '</td><td>' + esc(studentStageLabel(s)) +
        '</td><td>' + st.completed + '/12</td><td>' + st.avg + '%</td><td>全' + fu.full + '/半' + fu.half + '/无' + fu.release +
        '</td><td>' + details + '</td><td>' + (ans || "—") + '</td></tr>';
    }).join("");
    const workHtml = works.map((x) => '<div class="box"><b>' + esc(x.student.name) + ' · ' + esc(x.unit.unit + " " + x.unit.title) + ' · ' + esc(x.task.level) + '</b>（' + countWords(x.text) + ' 词）<div class="ans">' + esc(x.text) + '</div></div>').join("");
    const html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>班级学习记录 · 英阅脚手架</title>' +
      '<style>body{font-family:"Times New Roman",Times,"PingFang SC",sans-serif;max-width:960px;margin:28px auto;color:#121212;line-height:1.6;padding:0 20px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;border:2px solid #121212;background:#ffd83d;padding:4px 10px;margin:22px 0 8px}.meta{color:#555;font-size:12px;margin-bottom:14px}.box{border:2px solid #121212;padding:10px 14px;margin:8px 0;background:#fffdf6}.ans{white-space:pre-wrap;background:#fffbe6;border-left:4px solid #121212;padding:7px 10px;margin-top:7px;font-size:13.5px}table{width:100%;border-collapse:collapse;font-size:12px}td,th{border:2px solid #121212;padding:6px 8px;text-align:left}th{background:#ffd83d}@media print{button{display:none}}</style></head><body>' +
      '<button onclick="window.print()" style="padding:8px 16px;margin-bottom:16px;border:2px solid #121212;background:#ffd83d;color:#121212;font-weight:800;box-shadow:3px 3px 0 #121212;cursor:pointer">打印 / 另存为 PDF</button>' +
      '<h1>班级学习记录汇总 · 英阅脚手架 ReadScaffold</h1><div class="meta">导出时间：' + esc(new Date().toLocaleString("zh-CN")) + ' · 学生 ' + students.length + ' 人 · 写作 ' + works.length + ' 篇</div>' +
      '<h2>一、学生进度与支架使用明细</h2>' +
      (students.length ? '<table><thead><tr><th>姓名</th><th>班级</th><th>读到哪一步</th><th>完整单元</th><th>平均完成度</th><th>支架使用</th><th>各单元阶段完成数</th><th>作答汇总</th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="meta">暂无学生记录</p>') +
      '<h2>二、Bloom 四类问题完成情况</h2><table><thead><tr><th>认知层级</th><th>已作答 / 应作答</th><th>完成率</th></tr></thead><tbody>' + bloom + '</tbody></table>' +
      '<h2>三、全班写作产出（' + works.length + ' 篇）</h2>' + (workHtml || '<p class="meta">暂无写作产出</p>') +
      '<p class="meta" style="margin-top:24px">英阅脚手架 ReadScaffold · 班级学习记录 · 供教学诊断使用</p></body></html>';
    w.document.write(html); w.document.close();
  }

  /* ---------- Event binding ---------- */
  function bindView() {
    const app = $("#app");
    if ($("#nextQuote")) $("#nextQuote").onclick = () => { nextQuote(); render(); };
    app.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => { state.view = b.dataset.view; render(); });
    app.querySelectorAll("[data-book]").forEach((b) => b.onclick = () => { state.bookFilter = b.dataset.book; render(); });
    app.querySelectorAll(".unit-card, .go-unit").forEach((el) => el.onclick = () => {
      state.unitId = el.dataset.unit; state.stage = "pre";
      state.fade = (getProgress(state.unitId).fade) || state.fade;
      state.view = "unit"; render(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
    if ($("#promptLogin")) $("#promptLogin").onclick = () => openAuth("register");
    if ($("#backLib")) $("#backLib").onclick = () => { state.view = "library"; nextQuote(); render(); };
    app.querySelectorAll("[data-stage]").forEach((b) => b.onclick = () => {
      state.stage = b.dataset.stage;
      if (session && state.unitId) updateProgress(state.unitId, (p) => { p.lastStage = state.stage; });
      render();
    });
    app.querySelectorAll(".fade-opt").forEach((b) => b.onclick = () => {
      state.fade = b.dataset.fade; save("rs_fade_v1", state.fade);
      if (session && state.unitId) updateProgress(state.unitId, (p) => {
        p.fade = state.fade;
        p.fadeUse = p.fadeUse || { full: 0, half: 0, release: 0 };
        p.fadeUse[state.fade] = (p.fadeUse[state.fade] || 0) + 1;
      });
      render();
      const names = { full: "全支架（提示全部展开）", half: "半支架（点击才显示）", release: "无支架（只留文本与任务）" };
      toast("已切换为：" + names[state.fade]);
    });
    if ($("#markDone")) $("#markDone").onclick = () => {
      if (!session) { toast("请先登录以保存学习进度"); openAuth("register"); return; }
      updateProgress(state.unitId, (p) => { p.done[state.stage] = true; p.lastStage = state.stage; });
      render(); toast("已标记本阶段完成 ✓");
    };
    if ($("#markUndone")) $("#markUndone").onclick = () => {
      if (!session) return;
      updateProgress(state.unitId, (p) => { p.done[state.stage] = false; });
      render(); toast("已取消完成标记");
    };
    if ($("#exportSheet")) $("#exportSheet").onclick = () => exportSheet(state.unitId);
    if ($("#cfgSheet")) $("#cfgSheet").onclick = () => exportSheet(state.teacherUnit);
    app.querySelectorAll(".reveal-btn").forEach((b) => b.onclick = () => {
      const box = b.nextElementSibling;
      box.classList.toggle("hidden");
      b.textContent = box.classList.contains("hidden") ? "显示" + (b.dataset.label || "提示") : "隐藏" + (b.dataset.label || "提示");
    });
    app.querySelectorAll(".speak-btn").forEach((b) => b.onclick = () => {
      const r = $("#rateSel"); speak(b.dataset.text, r ? Number(r.value) : 0.95);
    });
    app.querySelectorAll(".vocab-speak").forEach((b) => b.onclick = () => {
      const r = $("#rateSel"); speak(b.dataset.speak, r ? Number(r.value) : 0.95);
    });
    if ($("#voiceSel")) $("#voiceSel").onchange = (e) => { save("rs_voice_v1", e.target.value); toast("朗读音色已切换，点小喇叭试听"); };
    if ($("#rateSel")) $("#rateSel").onchange = (e) => { save("rs_rate_v1", Number(e.target.value)); toast("朗读语速已设为：" + e.target.value + "×"); };
    app.querySelectorAll(".sample-toggle").forEach((b) => b.onclick = () => {
      const box = b.nextElementSibling;
      const label = b.dataset.label || "参考答案示例";
      box.classList.toggle("hidden");
      b.textContent = box.classList.contains("hidden") ? "查看" + label + " ▾" : "收起" + label + " ▴";
    });
    if ($("#speakPre")) $("#speakPre").onclick = () => {
      const u = getUnit(state.unitId); const r = $("#rateSel");
      speak(u.preQuestions.join(" "), r ? Number(r.value) : 0.95);
    };
    if ($("#speakAllVocab")) $("#speakAllVocab").onclick = () => {
      const u = getUnit(state.unitId); const r = $("#rateSel");
      speak(u.vocab.map((v) => v.w).join(", "), r ? Number(r.value) : 0.95);
    };

    // W 回看勾选（已解决 / 待课后探究）
    app.querySelectorAll(".wrev-btn").forEach((b) => b.onclick = () => {
      if (!session) { toast("请先登录以保存回看记录"); openAuth("register"); return; }
      const i = Number(b.dataset.wrev), val = b.dataset.val;
      updateProgress(state.unitId, (p) => {
        p.wReview = p.wReview || {};
        p.wReview[i] = (p.wReview[i] === val) ? "" : val;
      });
      render();
    });
    // Auto-save textareas
    app.querySelectorAll("textarea[data-pre], textarea[data-kwl], textarea[data-think], textarea[data-write], #structNote, #wFollowUp").forEach((ta) => {
      ta.oninput = () => {
        if (!session) return;
        updateProgress(state.unitId, (p) => {
          if (ta.dataset.pre != null) p.preAnswers[Number(ta.dataset.pre)] = ta.value;
          else if (ta.dataset.kwl) p.kwl[ta.dataset.kwl] = ta.value;
          else if (ta.dataset.think != null) { p.thinkAnswers = p.thinkAnswers || []; p.thinkAnswers[Number(ta.dataset.think)] = ta.value; }
          else if (ta.dataset.write != null) p.writing[Number(ta.dataset.write)] = ta.value;
          else if (ta.id === "structNote") p.structNote = ta.value;
          else if (ta.id === "wFollowUp") p.wFollowUp = ta.value;
        });
        if (ta.dataset.write != null) {
          const wc = app.querySelector('[data-wc="' + ta.dataset.write + '"]');
          if (wc) wc.textContent = "词数：" + countWords(ta.value);
        }
      };
    });
    // 课文简写填空（逐空保存 + 核对 + 参考答案 + 清空 + 朗读）
    app.querySelectorAll(".cloze-in").forEach((inp) => {
      inp.oninput = () => {
        if (!session) return;
        const i = Number(inp.dataset.ci);
        updateProgress(state.unitId, (p) => { p.cloze = p.cloze || {}; p.cloze[i] = inp.value; });
        if (inp.classList.contains("ok") || inp.classList.contains("bad")) {
          inp.classList.remove("ok", "bad");
          const fix = inp.parentNode.querySelector(".cloze-fix");
          if (fix) fix.remove();
        }
        const u = getUnit(state.unitId), p = getProgress(state.unitId);
        const ans = (u.cloze && u.cloze.answers) || [], vals = p.cloze || {};
        const filled = ans.filter((_, k) => String(vals[k] || "").trim()).length;
        const correct = ans.filter((a, k) => clozeOk(vals[k], a)).length;
        const stat = $("#clozeStat");
        if (stat) stat.textContent = "已填 " + filled + " / " + ans.length + (p.clozeChecked ? " · 正确 " + correct + " / " + ans.length : "");
      };
    });
    if ($("#clozeCheck")) $("#clozeCheck").onclick = () => {
      if (!session) { toast("请先登录以保存填空作答"); openAuth("register"); return; }
      const u = getUnit(state.unitId), p = getProgress(state.unitId);
      const ans = (u.cloze && u.cloze.answers) || [], vals = p.cloze || {};
      const correct = ans.filter((a, k) => clozeOk(vals[k], a)).length;
      updateProgress(state.unitId, (x) => { x.clozeChecked = true; });
      render();
      toast("核对完成：正确 " + correct + " / " + ans.length + " 空，可展开参考答案与提示对照");
    };
    if ($("#clozeShow")) $("#clozeShow").onclick = () => {
      const box = $("#clozeAnswers"), b = $("#clozeShow");
      box.classList.toggle("hidden");
      b.textContent = box.classList.contains("hidden") ? "查看参考答案与提示 ▾" : "收起参考答案与提示 ▴";
    };
    if ($("#clozeReset")) $("#clozeReset").onclick = () => {
      if (!session) return;
      updateProgress(state.unitId, (p) => { p.cloze = {}; p.clozeChecked = false; });
      render(); toast("已清空本单元填空作答");
    };
    if ($("#speakCloze")) $("#speakCloze").onclick = () => {
      const c = getUnit(state.unitId).cloze;
      if (!c) return;
      const full = String(c.text).replace(/\{\{(\d+)\}\}/g, (_, n) => String((c.answers || [])[Number(n) - 1] || "").split("|")[0]);
      const r = $("#rateSel"); speak(full, r ? Number(r.value) : 0.95);
    };
    if ($("#copyPrompt")) $("#copyPrompt").onclick = () => copyText($(".prompt-box").textContent, "AI 反馈提示词已复制，可粘贴至大模型使用");
    app.querySelectorAll(".ai-feedback").forEach((b) => b.onclick = () => {
      const u = getUnit(state.unitId);
      const task = u.tasks[Number(b.dataset.task)];
      const t = '你是高中英语写作反馈助手。请针对以下读后任务，给高一学生提供鼓励性的分层反馈（不代写）：\n任务：' + task.text + '\n请从「内容契合 / 语言准确 / 语篇衔接 / 拓展建议」四个维度各给 1 条具体建议。\n学生习作：\n【粘贴习作】';
      copyText(t, "该任务的 AI 反馈提示词已复制");
    });

    // Teacher
    app.querySelectorAll("[data-ttab]").forEach((b) => b.onclick = () => { state.teacherTab = b.dataset.ttab; render(); });
    if ($("#cfgUnit")) $("#cfgUnit").onchange = (e) => { state.teacherUnit = e.target.value; render(); };
    if ($("#cfgSave")) $("#cfgSave").onclick = () => {
      const enabled = Array.from(document.querySelectorAll(".cfg-stage:checked")).map((x) => x.value);
      if (!enabled.length) { toast("至少启用一个脚手架阶段"); return; }
      const unit = getUnit(state.teacherUnit);
      const vl = $("#cfgVocabLimit"), sl = $("#cfgSentLimit");
      config[state.teacherUnit] = {
        enabledStages: enabled,
        extraPreQuestions: $("#cfgQuestions").value.split("\n").map((s) => s.trim()).filter(Boolean),
        customNote: $("#cfgNote").value.trim(),
        vocabLimit: vl ? Math.min(Math.max(1, Number(vl.value) || 1), unit.vocab.length) : null,
        sentenceLimit: sl ? Math.min(Math.max(1, Number(sl.value) || 1), unit.sentences.length) : null
      };
      save(KEY_CONFIG, config);
      toast("脚手架配置已保存，学生端同步生效");
    };
    if ($("#edSave")) $("#edSave").onclick = () => {
      const unit = getUnit(state.teacherUnit);
      const parseRows = (str, n) => String(str || "").split("\n").map((s) => s.trim()).filter(Boolean).map((line) => {
        const p = line.split("|").map((x) => x.trim());
        while (p.length < n) p.push("");
        return p;
      });
      const vocab = parseRows($("#edVocab").value, 4).map((p) => ({ w: p[0], p: p[1], c: p[2], s: p[3] }));
      const sentences = parseRows($("#edSentences").value, 4).map((p) => ({ en: p[0], type: p[1], note: p[2], cn: p[3] }));
      const questions = parseRows($("#edQuestions").value, 3).map((p) => ({ level: p[0], q: p[1], hint: p[2] }));
      const answers = {
        pre: $("#edPreAns").value.split("\n").map((s) => s.trim()).filter(Boolean),
        think: $("#edThinkAns").value.split("\n").map((s) => s.trim()).filter(Boolean),
        structure: $("#edStructAns").value.trim(),
        tasks: $("#edTaskAns").value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)
      };
      overrides[state.teacherUnit] = { vocab, sentences, questions, answers };
      const cz = $("#edCloze").value.trim();
      if (cz) {
        const parts = cz.split("\n---\n");
        if (parts.length >= 2 && parts[0].trim()) {
          const text = parts[0].trim();
          const lines = parts[1].split("\n").map((s) => s.trim()).filter(Boolean);
          const cAns = [], cHints = [];
          lines.forEach((line) => {
            const pr = line.split(" || ");
            cAns.push((pr[0] || "").trim());
            cHints.push((pr[1] || "").trim());
          });
          const n = (text.match(/\{\{\d+\}\}/g) || []).length;
          if (n && n === cAns.length) overrides[state.teacherUnit].cloze = { text, answers: cAns, hints: cHints };
          else toast("简写填空的空格数（" + n + "）与答案条数（" + cAns.length + "）不一致，填空部分未保存");
        }
      }
      save(KEY_OVERRIDES, overrides);
      toast("支架内容已保存，学生端同步生效");
    };
    if ($("#edReset")) $("#edReset").onclick = () => {
      delete overrides[state.teacherUnit];
      save(KEY_OVERRIDES, overrides);
      render(); toast("已恢复本单元默认支架内容");
    };
    if ($("#exportClass")) $("#exportClass").onclick = exportClassRecords;
    app.querySelectorAll(".copy-ai").forEach((b) => b.onclick = () => copyText(AI_PROMPTS[Number(b.dataset.i)].text, "备课提示词已复制"));
  }

  /* ---------- Global nav (topbar lives outside #app) ---------- */
  function bindGlobalNav() {
    document.querySelectorAll(".nav-btn").forEach((b) => b.onclick = () => {
      state.view = b.dataset.view;
      if (state.view === "library") nextQuote();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    if ($("#navHome")) $("#navHome").onclick = () => {
      state.view = "library";
      nextQuote();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  nextQuote();
  bindAuth();
  bindGlobalNav();
  render();
})();
