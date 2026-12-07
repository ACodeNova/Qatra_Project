const STORAGE_KEY = "qatra_readings_v2";
const TARGET_KEY = "qatra_daily_target_v2";

const translations = {
  ar: {
    navLeaks: "كشف التسرب", navConnect: "اتصال الجهاز", navOverview: "نظرة عامة", navRecord: "أضف قراءة", navHistory: "السجل",
    liveLabel: "متابعة الاستهلاك", eyebrow: "مراقبة ذكية لاستهلاك المياه",
    heroTitle: "كل قطرة<br><em>لها حكاية.</em>",
    heroDescription: "تابع استهلاك المياه، افهم أرقامك، واكتشف كيف يمكن لتغييرات صغيرة أن تصنع فرقاً كبيراً.",
    startRecording: "ابدأ تسجيل قراءة", artNoteTop: "كل قطرة مهمة",
    heroBottom: "الماء مورد ثمين، ومراقبته أول خطوة للحفاظ عليه.", scroll: "اكتشف المزيد",
    leakEyebrow: "حماية المنزل من التسربات",
    leakTitle: "اكتشف التسرب<br><em>قبل أن يهدر الماء.</em>",
    leakDescription: "تصور لنظام منزلي يراقب شبكة المياه، ويرسل تنبيهاً عند اكتشاف تسرب غير ظاهر. جرّب التنبيه التوضيحي لترى كيف يستجيب النظام.",
    simulateLeak: "تجربة تنبيه تسرب", resetLeak: "إعادة الحالة الطبيعية",
    leakDisclaimer: "هذه تجربة داخل الموقع فقط. الكشف الحقيقي يحتاج إلى مستشعر تدفق أو تسرب متصل بالنظام.",
    homeSystem: "نظام المياه المنزلي", systemNormal: "الحالة طبيعية",
    pipeStatus: "حالة الشبكة", stable: "مستقرة", alertStatus: "التنبيهات",
    noAlerts: "لا توجد تنبيهات", allClear: "لا توجد مؤشرات تسرب في العرض التجريبي.",
    leakDetected: "تم اكتشاف تسرب محتمل!", checkPipes: "تحقق من شبكة المياه وأغلق مصدر المياه إذا لزم الأمر.",
    alertSent: "تم إطلاق تنبيه تجريبي", detected: "اشتباه تسرب",
    connectEyebrow: "اتصال مباشر بالكاشف", connectTitle: "من الأنبوب إلى الشاشة، <em>معلومة واضحة.</em>",
    connectIntro: "اربط وحدة QATRA عبر Bluetooth لتصل قراءات الحساسات إلى لوحة المتابعة وتحديد منطقة الاشتباه.",
    deviceConnection: "اتصال وحدة الكاشف", notConnected: "غير متصل", connected: "متصل بالكاشف", connecting: "جارٍ البحث عن الجهاز...",
    connectionCopy: "اتصل بوحدة متوافقة مع Bluetooth Low Energy وتستخدم خدمة Nordic UART. عند وصول بيانات الحساسات ستظهر المنطقة المحتمل وجود تلف بها.",
    connectBluetooth: "اتصال بالكاشف عبر Bluetooth", disconnectDevice: "قطع الاتصال", protocolLabel: "البروتوكول",
    httpsNote: "يعمل الاتصال في Chrome على Android أو الكمبيوتر عبر HTTPS. يحتاج iPhone إلى تطبيق وسيط أو طريقة اتصال مختلفة.",
    pipeMapLabel: "خريطة شبكة الأنابيب", whereLeak: "أين موضع التلف؟", waitingData: "في انتظار البيانات",
    zoneEntry: "المدخل", zoneKitchen: "المطبخ", zoneBathroom: "الحمام", zoneHeater: "السخان",
    noLocationYet: "لم يتم تحديد منطقة", locationHint: "عند اتصال الحساسات، سيظهر هنا رقم المنطقة ومكانها.",
    lastSignal: "آخر إشارة", demoLabel: "لا يوجد جهاز الآن؟", demoButton: "جرّب عرض اكتشاف تلف في المطبخ",
    demoCaption: "عرض تجريبي فقط، لا يمثل قراءة حقيقية من حساس.",
    bleUnsupported: "هذا المتصفح لا يدعم Bluetooth Web. جرّب Chrome على Android أو الكمبيوتر.",
    bleCancelled: "لم يتم اختيار جهاز.", bleError: "تعذر الاتصال. تحقق من تشغيل وحدة QATRA وقربها.",
    sensorNormal: "طبيعي", sensorAlert: "اشتباه", leakAt: "منطقة الاشتباه:",
    sensorMessage: "أرسل الكاشف إشارة غير طبيعية من المنطقة المحددة. افحص هذا الجزء ميدانياً.",
    deviceDisconnected: "انقطع اتصال الكاشف", signalReceived: "تم استقبال بيانات الحساس",
    overviewEyebrow: "الصورة بالأرقام", overviewTitle: "استهلاكك، <em>بوضوح.</em>",
    overviewIntro: "ملخص بسيط يساعدك تلاحظ التغيير يوماً بعد يوم.",
    todayUsage: "استهلاك اليوم", dailyAverage: "المتوسط اليومي", monthlyEstimate: "تقدير 30 يوماً",
    possibleSaving: "توفير محتمل 10%", liter: "لتر", noReadings: "لم تُسجل قراءة اليوم بعد",
    averageFoot: "بحسب الأيام المسجلة", monthlyFoot: "إذا استمر نفس المتوسط",
    savingFoot: "من تقدير الاستهلاك الشهري", analysisEyebrow: "راقب الاتجاه",
    analysisTitle: "الماء يتحرك، <em>والأرقام تحكي.</em>",
    analysisIntro: "شاهد تغير الاستهلاك في الأيام التي سجلت فيها قراءات.",
    chartCaption: "الاستهلاك المسجل", lastSeven: "آخر 7 أيام", chartLegend: "إجمالي الاستهلاك اليومي",
    targetEyebrow: "هدفك اليومي", targetTitle: "خطوة صغيرة، <em>أثر أكبر.</em>",
    targetDescription: "حدد حداً يومياً لمتابعة الاستهلاك، ثم قارن القراءات به لمعرفة التغير بمرور الوقت.",
    targetLabel: "الهدف اليومي باللتر", saveTarget: "تحديث الهدف", ofTarget: "من الهدف",
    remainingText: "لتر متبقية من الهدف", recordEyebrow: "أضف إلى الحكاية",
    recordTitle: "سجل قراءة،<br><em>واترك الباقي لقطرة.</em>",
    recordDescription: "أدخل القياس الذي حصلت عليه من النموذج اليدوي أو من متابعة الاستهلاك. ستظهر القراءة في السجل وتدخل في الحسابات تلقائياً.",
    recordTip: "استخدم نفس وحدة القياس في كل مرة حتى تكون المقارنة دقيقة.",
    dateLabel: "التاريخ", amountLabel: "كمية المياه (لتر)", activityLabel: "مصدر القراءة",
    activityHome: "استهلاك المنزل", activityCheck: "فحص منزلي", activityModel: "النموذج اليدوي",
    activityOther: "أخرى", noteLabel: "ملاحظة (اختياري)", addReading: "إضافة القراءة",
    historyEyebrow: "كل قراءة لها مكان", historyTitle: "دفتر <em>القراءات.</em>",
    exportCsv: "تصدير CSV", clearHistory: "مسح السجل",
    emptyHistory: "لا توجد قراءات حتى الآن. أضف أول قراءة لتبدأ المتابعة.",
    tipsEyebrow: "أفكار تستحق التجربة", tipsTitle: "التوفير يبدأ <em>بعادة.</em>",
    tipOne: "أغلق الصنبور أثناء تنظيف الأسنان أو وضع الصابون.",
    tipTwo: "استخدم دلواً عند التنظيف بدلاً من ترك الماء جارياً.",
    tipThree: "راقب أي تسريب وأبلغ عنه حتى لا يستمر هدر المياه.",
    footerText: "كل قطرة تفرق. لنحافظ على الماء معاً.",
    savedMessage: "تم تحديث الهدف اليومي.", addedMessage: "تمت إضافة القراءة بنجاح.",
    invalidAmount: "أدخل كمية صحيحة أكبر من صفر.", invalidTarget: "أدخل هدفاً صحيحاً أكبر من صفر.",
    todayRecorded: "تم تسجيل قراءة اليوم", delete: "حذف القراءة", confirmClear: "هل تريد مسح جميع القراءات؟",
    deleted: "تم حذف القراءة.", cleared: "تم مسح السجل.", exportEmpty: "لا توجد بيانات لتصديرها.",
    date: "التاريخ", amount: "الكمية", activity: "المصدر", note: "ملاحظة",
    activities: {home:"استهلاك المنزل",check:"فحص منزلي",model:"النموذج اليدوي",other:"أخرى"}
  },
  en: {
    navLeaks: "Leak detection", navConnect: "Device link", navOverview: "Overview", navRecord: "Add reading", navHistory: "History",
    liveLabel: "Consumption tracker", eyebrow: "SMART WATER CONSUMPTION MONITOR",
    heroTitle: "Every drop<br><em>has a story.</em>",
    heroDescription: "Track water use, understand your numbers, and discover how small changes can make a meaningful difference.",
    startRecording: "Record a reading", artNoteTop: "Every drop matters",
    heroBottom: "Water is precious. Tracking it is the first step to protecting it.", scroll: "Explore",
    leakEyebrow: "PROTECT YOUR HOME FROM LEAKS",
    leakTitle: "Spot a leak<br><em>before water is wasted.</em>",
    leakDescription: "A concept for a home system that monitors water pipes and sends an alert when a hidden leak is detected. Try the demo alert to see how the system responds.",
    simulateLeak: "Try leak alert", resetLeak: "Reset to normal",
    leakDisclaimer: "This is a website demonstration only. Real automatic detection needs a connected flow or leak sensor.",
    homeSystem: "Home water system", systemNormal: "System normal",
    pipeStatus: "Pipe network", stable: "Stable", alertStatus: "Alerts",
    noAlerts: "No alerts", allClear: "No leak indicators in this demo.",
    leakDetected: "Possible leak detected!", checkPipes: "Check the water network and shut off the supply if needed.",
    alertSent: "Demo alert triggered", detected: "Possible leak",
    connectEyebrow: "LIVE DETECTOR CONNECTION", connectTitle: "From pipe to screen, <em>clear answers.</em>",
    connectIntro: "Connect a QATRA unit over Bluetooth so sensor readings reach the dashboard and identify the suspected pipe zone.",
    deviceConnection: "Detector connection", notConnected: "Not connected", connected: "Detector connected", connecting: "Searching for device...",
    connectionCopy: "Connect a Bluetooth Low Energy unit using the Nordic UART service. Incoming sensor data will identify the suspected damaged section.",
    connectBluetooth: "Connect detector via Bluetooth", disconnectDevice: "Disconnect", protocolLabel: "Protocol",
    httpsNote: "Works in Chrome on Android or desktop over HTTPS. iPhone requires a companion app or a different connection method.",
    pipeMapLabel: "PIPE NETWORK MAP", whereLeak: "Where is the damage?", waitingData: "Waiting for data",
    zoneEntry: "Main inlet", zoneKitchen: "Kitchen", zoneBathroom: "Bathroom", zoneHeater: "Water heater",
    noLocationYet: "No zone identified", locationHint: "When sensors connect, the zone ID and its location will appear here.",
    lastSignal: "Last signal", demoLabel: "No device connected?", demoButton: "Preview a kitchen leak alert",
    demoCaption: "Demo only. This is not a real sensor reading.",
    bleUnsupported: "This browser does not support Web Bluetooth. Try Chrome on Android or desktop.",
    bleCancelled: "No device selected.", bleError: "Could not connect. Check that the QATRA unit is powered and nearby.",
    sensorNormal: "Normal", sensorAlert: "Suspected", leakAt: "Suspected zone:",
    sensorMessage: "The detector sent an abnormal signal from this zone. Inspect this pipe section on site.",
    deviceDisconnected: "Detector disconnected", signalReceived: "Sensor data received",
    overviewEyebrow: "THE NUMBERS", overviewTitle: "Your usage, <em>in focus.</em>",
    overviewIntro: "A simple snapshot to help you notice changes day by day.",
    todayUsage: "Today's usage", dailyAverage: "Daily average", monthlyEstimate: "30-day estimate",
    possibleSaving: "Potential 10% saving", liter: "L", noReadings: "No reading recorded today",
    averageFoot: "Based on recorded days", monthlyFoot: "If the same average continues",
    savingFoot: "Of estimated monthly usage", analysisEyebrow: "FOLLOW THE FLOW",
    analysisTitle: "Water moves, <em>numbers tell.</em>",
    analysisIntro: "See how consumption changes across the days you have recorded.",
    chartCaption: "Recorded consumption", lastSeven: "Last 7 days", chartLegend: "Daily total consumption",
    targetEyebrow: "YOUR DAILY TARGET", targetTitle: "Small steps, <em>bigger impact.</em>",
    targetDescription: "Set a daily usage target, then compare readings against it to understand changes over time.",
    targetLabel: "Daily target in liters", saveTarget: "Update target", ofTarget: "of target",
    remainingText: "liters left in target", recordEyebrow: "ADD TO THE STORY",
    recordTitle: "Log a reading,<br><em>let Qatra do the rest.</em>",
    recordDescription: "Enter a measurement from your handmade model or consumption tracking. It will appear in your history and update the calculations automatically.",
    recordTip: "Use the same unit every time to keep your comparisons accurate.",
    dateLabel: "Date", amountLabel: "Water amount (liters)", activityLabel: "Reading source",
    activityHome: "Home usage", activityCheck: "Home inspection", activityModel: "Handmade model",
    activityOther: "Other", noteLabel: "Note (optional)", addReading: "Add reading",
    historyEyebrow: "EVERY READING HAS A PLACE", historyTitle: "Reading <em>journal.</em>",
    exportCsv: "Export CSV", clearHistory: "Clear history",
    emptyHistory: "No readings yet. Add your first reading to start tracking.",
    tipsEyebrow: "IDEAS TO TRY", tipsTitle: "Saving starts <em>with a habit.</em>",
    tipOne: "Turn off the tap while brushing your teeth or applying soap.",
    tipTwo: "Use a bucket when cleaning instead of letting water run.",
    tipThree: "Look out for leaks and report them so water is not wasted.",
    footerText: "Every drop matters. Let's protect water together.",
    savedMessage: "Daily target updated.", addedMessage: "Reading added successfully.",
    invalidAmount: "Enter a valid amount greater than zero.", invalidTarget: "Enter a valid target greater than zero.",
    todayRecorded: "Today's reading recorded", delete: "Delete reading", confirmClear: "Clear all readings?",
    deleted: "Reading deleted.", cleared: "History cleared.", exportEmpty: "There is no data to export.",
    date: "Date", amount: "Amount", activity: "Source", note: "Note",
    activities: {home:"Home usage",check:"Home inspection",model:"Handmade model",other:"Other"}
  }
};

let language = "ar";
let readings = loadReadings();
let dailyTarget = Number(localStorage.getItem(TARGET_KEY)) || 250;

const $ = (selector) => document.querySelector(selector);
const today = new Date().toISOString().slice(0, 10);

$("#readingDate").value = today;
$("#dailyTarget").value = dailyTarget;

function loadReadings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveReadings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
}

function t(key) {
  return translations[language][key] || key;
}

function formatNumber(value) {
  return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US", {
    maximumFractionDigits: 1
  }).format(value);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.body.classList.toggle("english", language === "en");
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $("#languageToggle").textContent = language === "ar" ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });

  $("#readingNote").placeholder = language === "ar" ? "أضف ملاحظة قصيرة" : "Add a short note";
  $("#readingAmount").placeholder = language === "ar" ? "مثلاً 35" : "e.g. 35";
  renderAll();
}

function getDailyTotals() {
  const totals = new Map();
  readings.forEach((reading) => {
    totals.set(reading.date, (totals.get(reading.date) || 0) + Number(reading.amount));
  });
  return totals;
}

function getSummary() {
  const totals = getDailyTotals();
  const todayTotal = totals.get(today) || 0;
  const sortedDays = [...totals.keys()].sort();
  const recentDays = sortedDays.slice(-7);
  const average = recentDays.length
    ? recentDays.reduce((sum, date) => sum + totals.get(date), 0) / recentDays.length
    : 0;

  return {
    todayTotal,
    average,
    monthly: average * 30,
    saving: average * 30 * 0.10,
    recentDays,
    recentTotal: recentDays.reduce((sum, date) => sum + totals.get(date), 0)
  };
}

function renderMetrics() {
  const summary = getSummary();
  $("#todayTotal").textContent = formatNumber(summary.todayTotal);
  $("#averageTotal").textContent = formatNumber(summary.average);
  $("#monthlyTotal").textContent = formatNumber(summary.monthly);
  $("#savingTotal").textContent = formatNumber(summary.saving);
  $("#chartTotal").textContent = formatNumber(summary.recentTotal);
  $("#todayStatus").textContent = summary.todayTotal > 0 ? t("todayRecorded") : t("noReadings");

  const percentage = dailyTarget > 0 ? Math.min(100, (summary.todayTotal / dailyTarget) * 100) : 0;
  const remaining = Math.max(0, dailyTarget - summary.todayTotal);
  $("#targetPercent").textContent = `${Math.round(percentage)}%`;
  $("#targetRemaining").textContent = formatNumber(remaining);
  $("#targetRing").style.background =
    `conic-gradient(var(--teal) ${percentage * 3.6}deg, rgba(23,63,67,.12) ${percentage * 3.6}deg 360deg)`;
}

function renderHistory() {
  const list = $("#historyList");
  if (!readings.length) {
    list.innerHTML = `<div class="empty-state"><span class="empty-drop">◇</span><p>${t("emptyHistory")}</p></div>`;
    return;
  }

  const sorted = [...readings].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  list.innerHTML = sorted.map((reading) => {
    const activity = translations[language].activities[reading.activity] || reading.activity;
    const note = reading.note ? `<span class="history-note">${escapeHtml(reading.note)}</span>` : "";
    return `
      <article class="history-entry">
        <span class="history-date">${escapeHtml(reading.date)}</span>
        <span class="history-activity">${escapeHtml(activity)}</span>
        ${note}
        <strong class="history-amount">${formatNumber(Number(reading.amount))} <small>${t("liter")}</small></strong>
        <button class="delete-reading" type="button" data-delete="${reading.id}" aria-label="${t("delete")}">×</button>
      </article>
    `;
  }).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function drawChart() {
  const canvas = $("#usageChart");
  const context = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = window.devicePixelRatio || 1;

  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);
  context.clearRect(0, 0, width, height);

  const totals = getDailyTotals();
  const days = [...totals.keys()].sort().slice(-7);
  const values = days.map((day) => totals.get(day));
  const padding = { top: 24, right: 22, bottom: 36, left: 22 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const maxValue = Math.max(...values, 10) * 1.2;

  context.strokeStyle = "rgba(23,63,67,.12)";
  context.lineWidth = 1;
  for (let line = 0; line < 4; line += 1) {
    const y = padding.top + (chartHeight / 3) * line;
    context.beginPath();
    context.moveTo(padding.left, y);
    context.lineTo(width - padding.right, y);
    context.stroke();
  }

  if (!days.length) {
    context.fillStyle = "#78928b";
    context.font = `600 14px ${language === "ar" ? "Cairo" : "Manrope"}`;
    context.textAlign = "center";
    context.fillText(language === "ar" ? "أضف قراءات لعرض الرسم البياني" : "Add readings to see your chart", width / 2, height / 2);
    return;
  }

  const points = values.map((value, index) => ({
    x: days.length === 1 ? width / 2 : padding.left + (chartWidth / (days.length - 1)) * index,
    y: padding.top + chartHeight - (value / maxValue) * chartHeight
  }));

  if (points.length > 1) {
    const gradient = context.createLinearGradient(0, padding.top, 0, height);
    gradient.addColorStop(0, "rgba(40,123,120,.25)");
    gradient.addColorStop(1, "rgba(40,123,120,0)");
    context.beginPath();
    context.moveTo(points[0].x, height - padding.bottom);
    points.forEach((point) => context.lineTo(point.x, point.y));
    context.lineTo(points[points.length - 1].x, height - padding.bottom);
    context.closePath();
    context.fillStyle = gradient;
    context.fill();

    context.beginPath();
    points.forEach((point, index) => {
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    });
    context.strokeStyle = "#287b78";
    context.lineWidth = 3;
    context.lineJoin = "round";
    context.stroke();
  }

  points.forEach((point, index) => {
    context.beginPath();
    context.arc(point.x, point.y, 5, 0, Math.PI * 2);
    context.fillStyle = "#d98c72";
    context.fill();
    context.strokeStyle = "#f7f5ed";
    context.lineWidth = 2;
    context.stroke();

    context.fillStyle = "#45696a";
    context.font = `700 11px ${language === "ar" ? "Cairo" : "Manrope"}`;
    context.textAlign = "center";
    context.fillText(days[index].slice(5), point.x, height - 10);
  });
}

function renderAll() {
  renderMetrics();
  renderHistory();
  drawChart();
}

$("#languageToggle").addEventListener("click", () => {
  setLanguage(language === "ar" ? "en" : "ar");
});

$("#readingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number($("#readingAmount").value);
  const date = $("#readingDate").value;

  if (!Number.isFinite(amount) || amount <= 0 || !date) {
    $("#formFeedback").textContent = t("invalidAmount");
    return;
  }

  readings.push({
    id: Date.now(),
    date,
    amount,
    activity: $("#readingActivity").value,
    note: $("#readingNote").value.trim()
  });

  saveReadings();
  $("#readingAmount").value = "";
  $("#readingNote").value = "";
  $("#formFeedback").textContent = t("addedMessage");
  renderAll();
});

$("#saveTarget").addEventListener("click", () => {
  const nextTarget = Number($("#dailyTarget").value);
  if (!Number.isFinite(nextTarget) || nextTarget <= 0) {
    $("#targetFeedback").textContent = t("invalidTarget");
    return;
  }

  dailyTarget = nextTarget;
  localStorage.setItem(TARGET_KEY, String(dailyTarget));
  $("#targetFeedback").textContent = t("savedMessage");
  renderMetrics();
});

$("#historyList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;

  const id = Number(button.dataset.delete);
  readings = readings.filter((reading) => reading.id !== id);
  saveReadings();
  renderAll();
  $("#formFeedback").textContent = t("deleted");
});

$("#clearHistory").addEventListener("click", () => {
  if (!readings.length) return;
  if (!window.confirm(t("confirmClear"))) return;

  readings = [];
  saveReadings();
  renderAll();
  $("#formFeedback").textContent = t("cleared");
});

$("#exportCsv").addEventListener("click", () => {
  if (!readings.length) {
    $("#formFeedback").textContent = t("exportEmpty");
    return;
  }

  const headers = [t("date"), t("amount"), t("activity"), t("note")];
  const rows = readings.map((reading) => [
    reading.date,
    reading.amount,
    translations[language].activities[reading.activity] || reading.activity,
    reading.note
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "qatra-readings.csv";
  link.click();
  URL.revokeObjectURL(url);
});

window.addEventListener("resize", drawChart);

setLanguage("ar");


// Leak alert demonstration. This simulates the interface response only;
// a real installation needs a compatible physical sensor and controller.
const leakPanel = document.querySelector("#leakPanel");
const leakStatus = document.querySelector("#leakStatus");
const pipeValue = document.querySelector("#pipeValue");
const alertValue = document.querySelector("#alertValue");
const leakMessage = document.querySelector("#leakMessage");

$("#simulateLeak").addEventListener("click", () => {
  leakPanel.dataset.state = "alert";
  leakStatus.textContent = t("leakDetected");
  pipeValue.textContent = t("detected");
  alertValue.textContent = t("alertSent");
  leakMessage.innerHTML = `<span class="alert-symbol">!</span><span>${t("checkPipes")}</span>`;
});

$("#resetLeak").addEventListener("click", () => {
  leakPanel.dataset.state = "normal";
  leakStatus.textContent = t("systemNormal");
  pipeValue.textContent = t("stable");
  alertValue.textContent = t("noAlerts");
  leakMessage.innerHTML = `<span class="alert-symbol">✓</span><span>${t("allClear")}</span>`;
});


// QATRA Bluetooth Low Energy connection.
// Expected Nordic UART RX notifications: one JSON object per line.
// Example: {"sensor":"B","zone":"kitchen","leak":true,"flow":1.8}
const BLE_SERVICE_UUID = "6e400001-b5a3-f393-e0a9-e50e24dcca9e";
const BLE_TX_UUID = "6e400003-b5a3-f393-e0a9-e50e24dcca9e";
let qatraDevice = null;
let qatraCharacteristic = null;
let bleTextBuffer = "";
const zoneNames = { A: "entry", B: "kitchen", C: "bathroom", D: "heater" };
const zoneElements = {
  A: document.querySelector("#zoneAState"),
  B: document.querySelector("#zoneBState"),
  C: document.querySelector("#zoneCState"),
  D: document.querySelector("#zoneDState")
};

function zoneLabel(zone) {
  const key = zoneNames[zone];
  return key ? t(key === "entry" ? "zoneEntry" : key === "kitchen" ? "zoneKitchen" : key === "bathroom" ? "zoneBathroom" : "zoneHeater") : zone;
}

function updateConnection(connected, message) {
  $("#connectionState").textContent = message || (connected ? t("connected") : t("notConnected"));
  $("#connectionIndicator").classList.toggle("is-connected", connected);
  $("#connectDevice").disabled = connected;
  $("#disconnectDevice").disabled = !connected;
}

function showZoneReading(data, demo = false) {
  const rawZone = String(data.zone || data.sensor || "?").toUpperCase();
  const zone = ({ KITCHEN: "B", BATHROOM: "C", HEATER: "D", INLET: "A", ENTRY: "A" })[rawZone] || rawZone;
  const isLeak = data.leak === true || data.status === "leak" || data.alert === true;
  Object.entries(zoneElements).forEach(([key, element]) => {
    element.textContent = key === zone ? (isLeak ? t("sensorAlert") : t("sensorNormal")) : "—";
    element.closest(".pipe-zone").classList.toggle("zone-alert", key === zone && isLeak);
    element.closest(".pipe-zone").classList.toggle("zone-ok", key === zone && !isLeak);
  });

  const locationTitle = isLeak ? `${t("leakAt")} ${zoneLabel(zone)}` : `${zoneLabel(zone)} · ${t("sensorNormal")}`;
  const detail = isLeak ? t("sensorMessage") : t("signalReceived");
  $("#locationResult").classList.toggle("has-alert", isLeak);
  $("#locationResult").innerHTML = `<span class="result-mark">${isLeak ? "!" : "✓"}</span><div><strong>${escapeHtml(locationTitle)}</strong><p>${escapeHtml(detail)}</p></div>`;
  $("#mapLiveLabel").textContent = demo ? t("demoCaption") : t("signalReceived");
  $("#lastSignal").textContent = new Date().toLocaleTimeString(language === "ar" ? "ar-EG" : "en-US", {hour:"2-digit", minute:"2-digit"});

  leakPanel.dataset.state = isLeak ? "alert" : "normal";
  leakStatus.textContent = isLeak ? t("leakDetected") : t("systemNormal");
  pipeValue.textContent = isLeak ? t("detected") : t("stable");
  alertValue.textContent = isLeak ? zoneLabel(zone) : t("noAlerts");
  leakMessage.innerHTML = `<span class="alert-symbol">${isLeak ? "!" : "✓"}</span><span>${escapeHtml(isLeak ? locationTitle : t("allClear"))}</span>`;
}

function handleBleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const data = JSON.parse(trimmed);
    if (data && typeof data === "object") showZoneReading(data);
  } catch (error) {
    console.warn("QATRA received a non-JSON sensor line:", trimmed);
  }
}

function handleBleNotification(event) {
  const value = event.target.value;
  const bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  bleTextBuffer += new TextDecoder().decode(bytes);
  const lines = bleTextBuffer.split(/\r?\n/);
  bleTextBuffer = lines.pop() || "";
  lines.forEach(handleBleLine);
}

$("#connectDevice").addEventListener("click", async () => {
  if (!navigator.bluetooth) {
    $("#connectionState").textContent = t("bleUnsupported");
    return;
  }
  try {
    updateConnection(false, t("connecting"));
    qatraDevice = await navigator.bluetooth.requestDevice({
      filters: [{ services: [BLE_SERVICE_UUID] }],
      optionalServices: [BLE_SERVICE_UUID]
    });
    qatraDevice.addEventListener("gattserverdisconnected", () => {
      qatraCharacteristic = null;
      updateConnection(false, t("deviceDisconnected"));
    });
    const server = await qatraDevice.gatt.connect();
    const service = await server.getPrimaryService(BLE_SERVICE_UUID);
    qatraCharacteristic = await service.getCharacteristic(BLE_TX_UUID);
    await qatraCharacteristic.startNotifications();
    qatraCharacteristic.addEventListener("characteristicvaluechanged", handleBleNotification);
    updateConnection(true, `${t("connected")}: ${qatraDevice.name || "QATRA"}`);
    $("#mapLiveLabel").textContent = t("waitingData");
  } catch (error) {
    console.error(error);
    updateConnection(false, error.name === "NotFoundError" ? t("bleCancelled") : t("bleError"));
  }
});

$("#disconnectDevice").addEventListener("click", () => {
  if (qatraDevice?.gatt?.connected) qatraDevice.gatt.disconnect();
  qatraCharacteristic = null;
  updateConnection(false, t("notConnected"));
});

$("#demoLocation").addEventListener("click", () => {
  showZoneReading({ zone: "B", leak: true, flow: 1.8 }, true);
});
