/* =============================================================
   📦 占卜結果資料 — 集中管理，方便修改主題
   =============================================================
   每筆資料格式：
   {
     type    : 運勢名稱
     emoji   : 代表 Emoji
     stars   : 星等 (1~5)
     desc    : 總運概述
     work    : 工作運勢
     study   : 學業運勢
     love    : 愛情運勢
     money   : 金錢運勢
     lucky   : 幸運小物
     quote   : 結語 (趣味/鼓勵)
   }
   ============================================================= */

const FORTUNE_DATA = [
  {
    type: "大吉",
    emoji: "🌟",
    stars: 5,
    desc: "今天是萬事如意的一天！宇宙為你開啟了最耀眼的星門，所有事情都將順風順水。",
    work: "貴人運極旺，領導對你刮目相看，適合大膽提案或談判。",
    study: "思路清晰如流水，讀什麼懂什麼，考試穩穩上分。",
    love: "桃花炸裂！單身的你可能在不經意間遇到命中注定的人。",
    money: "財運亨通，投資小有收穫，別忘了請朋友喝杯飲料。",
    lucky: "金色原子筆",
    quote: "今天出門記得帶上你的微笑，因為好運已經排隊等你了！😎"
  },
  {
    type: "中吉",
    emoji: "✨",
    stars: 4,
    desc: "整體運勢相當不錯，穩中求進是今日的關鍵字。把握機會，你會有意想不到的收穫。",
    work: "團隊合作順暢，適合推動跨部門專案，效率倍增。",
    study: "專注力強，適合規劃長期學習計畫，今天打下的基礎很穩。",
    love: "已有伴的人甜蜜升溫；單身者適合參加社交活動。",
    money: "正財穩定，可小額投資，但不宜冒大風險。",
    lucky: "薰衣草香氛",
    quote: "穩穩地走，每一步都算數。你比自己想像的更厲害！💪"
  },
  {
    type: "小吉",
    emoji: "🌙",
    stars: 3,
    desc: "小確幸的一天，雖然沒有驚天動地的好事，但處處都有溫暖的小甜點等著你。",
    work: "日常工作順利完成，偶有小驚喜，注意細節會更好。",
    study: "適合複習舊知識，溫故而知新，會有新的理解。",
    love: "感情平穩，適合和伴侶散步聊天，享受簡單的幸福。",
    money: "收支平衡，意外可能收到小紅包或折扣優惠。",
    lucky: "粉色馬克杯",
    quote: "幸福不必轟轟烈烈，一杯好茶配一本好書就是完美的一天 ☕"
  },
  {
    type: "吉",
    emoji: "🍀",
    stars: 4,
    desc: "幸運之神眷顧，今天做什麼都帶著一點小幸運，像是兜裡隨時有四葉草。",
    work: "靈感湧現，適合創意發想或文案寫作，產出質量超高。",
    study: "學習效率良好，尤其在語文和藝術類科目表現突出。",
    love: "魅力加成中！一個微笑就能融化對方的心。",
    money: "適合記帳和理財規劃，打好基礎未來會感謝自己。",
    lucky: "綠色植物盆栽",
    quote: "好運就像蒲公英，你吹出去的善意都會飛回來 🌿"
  },
  {
    type: "末吉",
    emoji: "🌤️",
    stars: 3,
    desc: "起初可能有些烏雲，但只要保持耐心，太陽終究會露臉。先苦後甜的一天！",
    work: "上午可能卡關，下午效率提升，適合把重要工作排晚一點。",
    study: "一開始坐不住？試試換個環境，下午狀態回升。",
    love: "小磨合帶來更深的了解，別怕溝通，說開了就好。",
    money: "先別急著花錢，晚點會有更好的選擇出現。",
    lucky: "藍色筆記本",
    quote: "烏雲只是太陽在換裝，再等等，彩虹就來了 🌈"
  },
  {
    type: "半吉",
    emoji: "⚖️",
    stars: 3,
    desc: "好壞參半的一天，像是薛丁格的運勢——一切取決於你如何應對。",
    work: "可能遇到突發狀況，但也是展現應變能力的好機會。",
    study: "容易分心，建議用番茄鐘工作法，25 分鐘專注一次。",
    love: "今天適合坦誠溝通，把一直想說的話說出來吧。",
    money: "有進有出，注意不要衝動消費。",
    lucky: "銀色手環",
    quote: "人生就是一場即興表演，忘詞了就微笑吧 😄"
  },
  {
    type: "小凶",
    emoji: "🌧️",
    stars: 2,
    desc: "今天可能會下點小雨，但別擔心，帶把傘就能安然度過。小心謹慎是護身符。",
    work: "容易出小差錯，建議凡事多確認一次再送出。",
    study: "注意力不太集中，可以嘗試換個科目或休息片刻。",
    love: "說話前先想三秒，避免無心的話傷到對方。",
    money: "不宜做重大投資決定，守好荷包就是勝利。",
    lucky: "紫色雨傘",
    quote: "下雨天也有下雨天的浪漫，踩水窪也是一種快樂 🌧️"
  },
  {
    type: "凶",
    emoji: "💨",
    stars: 2,
    desc: "今天的風有點大，但風箏在逆風時飛得最高。挑戰是讓你變更強的維他命。",
    work: "事情可能不如預期，深呼吸，把眼光放遠。",
    study: "遇到瓶頸不要硬撐，休息是為了走更長的路。",
    love: "感情需要空間，給彼此一點獨處的時間。",
    money: "節流重於開源，今天不適合大額支出。",
    lucky: "白色圍巾",
    quote: "就算今天不順利，明天的你還是會帥氣 / 美麗地出場！✊"
  },
  {
    type: "大凶",
    emoji: "🌊",
    stars: 1,
    desc: "暴風雨來了？沒關係，最強的船長都是在暴風雨中誕生的。今天適合低調、養精蓄銳。",
    work: "避免重大決策，能拖就拖（這次拖延有理）！",
    study: "不適合硬拼，不如整理筆記或放鬆一下。",
    love: "今天適合獨處，好好愛自己最重要。",
    money: "絕對不要借錢或投資，今天只適合存錢。",
    lucky: "黑巧克力",
    quote: "連大凶都抽到了，運氣已經觸底反彈，明天一定大吉！🚀"
  },
  {
    type: "超吉",
    emoji: "🎆",
    stars: 5,
    desc: "恭喜你抽到隱藏版超吉籤！今天的運勢像煙火一樣璀璨，什麼好事都可能發生！",
    work: "升職加薪的氣場已經 Ready，展現你的實力吧！",
    study: "學神附體！考試遇到的題目剛好都複習過。",
    love: "浪漫指數破表，適合告白或來一場甜蜜的約會。",
    money: "偏財運極佳，但記得見好就收喔。",
    lucky: "紅色絲帶",
    quote: "你今天被宇宙特別標記了，盡情享受這獨一無二的好運吧！🎉"
  },
  {
    type: "奇運",
    emoji: "🦄",
    stars: 4,
    desc: "你抽到了獨角獸般稀有的奇運！今天可能發生意想不到的好事，保持開放的心。",
    work: "突如其來的機會可能找上門，保持手機暢通！",
    study: "跨領域學習收穫最大，試試看你平常不碰的科目。",
    love: "意想不到的人可能對你示好，保持敏銳的雷達。",
    money: "可能在路上撿到錢或收到意外的回饋獎勵。",
    lucky: "彩虹貼紙",
    quote: "生活就像一盒巧克力，今天你剛好拿到最好吃的那一顆 🍫"
  },
  {
    type: "平運",
    emoji: "☁️",
    stars: 3,
    desc: "平靜的一天，像一杯溫開水——不驚豔但很舒服。適合做日常規劃和反思。",
    work: "按部就班完成工作即可，不用追求超常表現。",
    study: "穩定輸出，適合做練習題或整理複習筆記。",
    love: "感情穩定如常，適合一起做些生活中的小事。",
    money: "收支正常，是盤點財務狀況的好日子。",
    lucky: "灰色帆布袋",
    quote: "不是每天都要精彩紛呈，平凡也是一種幸福 ☺️"
  }
];

/* =============================================================
   DOM 元素
   ============================================================= */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const homeSection       = $("#home");
const divinationSection = $("#divination");
const resultSection     = $("#result");
const startBtn          = $("#startBtn");
const backBtn           = $("#backBtn");
const retryBtn          = $("#retryBtn");
const homeBtn           = $("#homeBtn");
const numberGrid        = $("#numberGrid");

/* =============================================================
   星空背景
   ============================================================= */
function createStars() {
  const container = $("#stars");
  const count = Math.min(80, Math.floor(window.innerWidth * window.innerHeight / 8000));
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top  = Math.random() * 100 + "%";
    star.style.setProperty("--dur", (2 + Math.random() * 4) + "s");
    star.style.animationDelay = (Math.random() * 5) + "s";
    container.appendChild(star);
  }
}

/* =============================================================
   水晶球 Canvas 繪製
   ============================================================= */
function drawCrystalBall() {
  const canvas = $("#crystalBall");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r  = 85;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 底座
  ctx.beginPath();
  ctx.ellipse(cx, cy + r + 12, 50, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#2a2040";
  ctx.fill();
  ctx.strokeStyle = "rgba(226,183,20,0.3)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 球體漸層
  const grad = ctx.createRadialGradient(cx - 20, cy - 25, 10, cx, cy, r);
  grad.addColorStop(0, "rgba(200,180,255,0.25)");
  grad.addColorStop(0.5, "rgba(100,80,180,0.15)");
  grad.addColorStop(1, "rgba(30,20,60,0.6)");
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // 邊框
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(226,183,20,0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // 高光
  const hlGrad = ctx.createRadialGradient(cx - 30, cy - 35, 5, cx - 25, cy - 30, 40);
  hlGrad.addColorStop(0, "rgba(255,255,255,0.35)");
  hlGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.arc(cx - 25, cy - 30, 38, 0, Math.PI * 2);
  ctx.fillStyle = hlGrad;
  ctx.fill();

  // 中心符號
  ctx.font = "42px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(226,183,20,0.6)";
  ctx.fillText("🔮", cx, cy + 4);
}

/* =============================================================
   頁面切換
   ============================================================= */
function showSection(target) {
  [homeSection, divinationSection, resultSection].forEach((s) => {
    s.classList.remove("active");
  });
  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =============================================================
   數字按鈕產生
   ============================================================= */
function buildNumberGrid() {
  numberGrid.innerHTML = "";
  // 隨機排列 1~12
  const nums = Array.from({ length: 12 }, (_, i) => i + 1);
  shuffle(nums);

  nums.forEach((n) => {
    const btn = document.createElement("button");
    btn.className = "num-btn";
    btn.textContent = n;
    btn.setAttribute("aria-label", `選擇數字 ${n}`);
    btn.addEventListener("click", () => onNumberPick(n, btn));
    numberGrid.appendChild(btn);
  });
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

/* =============================================================
   選擇數字 → 顯示結果
   ============================================================= */
function onNumberPick(num, btnEl) {
  // 標記選取
  $$(".num-btn").forEach((b) => b.classList.remove("selected"));
  btnEl.classList.add("selected");

  // 揭曉動畫
  const overlay = document.createElement("div");
  overlay.className = "reveal-overlay";
  overlay.innerHTML = '<div class="reveal-text">🔮 占卜中...</div>';
  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.remove();
    displayResult(num);
  }, 1400);
}

/* =============================================================
   顯示結果
   ============================================================= */
function displayResult(seed) {
  // 用 seed + 隨機值組合選取結果，增加不可預測性
  const idx = (seed + Math.floor(Math.random() * FORTUNE_DATA.length)) % FORTUNE_DATA.length;
  const data = FORTUNE_DATA[idx];

  $("#resultEmoji").textContent = data.emoji;
  $("#resultType").textContent  = data.type;
  $("#resultStars").textContent = "⭐".repeat(data.stars) + "☆".repeat(5 - data.stars);
  $("#resultDesc").textContent  = data.desc;
  $("#detailWork").textContent  = data.work;
  $("#detailStudy").textContent = data.study;
  $("#detailLove").textContent  = data.love;
  $("#detailMoney").textContent = data.money;
  $("#luckyItem").textContent   = data.lucky;
  $("#resultQuote").textContent = data.quote;

  showSection(resultSection);
}

/* =============================================================
   按鈕事件
   ============================================================= */
startBtn.addEventListener("click", () => {
  buildNumberGrid();
  showSection(divinationSection);
});

backBtn.addEventListener("click", () => showSection(homeSection));

retryBtn.addEventListener("click", () => {
  buildNumberGrid();
  showSection(divinationSection);
});

homeBtn.addEventListener("click", () => showSection(homeSection));

/* =============================================================
   初始化
   ============================================================= */
createStars();
drawCrystalBall();
