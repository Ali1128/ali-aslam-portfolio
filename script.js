const inventoryAssets = [
  {
    "id": "INV-1001",
    "fileName": "demo_s01e02_master_fhd_2398.mov",
    "class": "video",
    "locale": "-",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1002",
    "fileName": "demo_s01e02_master_fhd_2398_proxy.mp4",
    "class": "video",
    "locale": "-",
    "version": "proxy",
    "status": "Ready"
  },
  {
    "id": "INV-1003",
    "fileName": "demo_s01e02_audio_en-us_51.wav",
    "class": "audio",
    "locale": "en-US",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1004",
    "fileName": "demo_s01e02_audio_ja-jp_20.wav",
    "class": "audio",
    "locale": "ja-JP",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1005",
    "fileName": "demo_s01e02_subtitle_en-us_full.vtt",
    "class": "subtitle",
    "locale": "en-US",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1006",
    "fileName": "demo_s01e02_subtitle_en-us_forced.vtt",
    "class": "forced",
    "locale": "en-US",
    "version": "simulcast",
    "status": "Review"
  },
  {
    "id": "INV-1007",
    "fileName": "demo_s01e02_caption_en-us_sdh.vtt",
    "class": "caption",
    "locale": "en-US",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1008",
    "fileName": "demo_s01e02_subtitle_es-es_full.vtt",
    "class": "subtitle",
    "locale": "es-ES",
    "version": "simulcast",
    "status": "Ready"
  },
  {
    "id": "INV-1009",
    "fileName": "demo_s01e02_subtitle_fr-fr_full.vtt",
    "class": "subtitle",
    "locale": "fr-FR",
    "version": "uncut",
    "status": "Ready"
  },
  {
    "id": "INV-1010",
    "fileName": "demo_s01e02_subtitle_pt-br_forced.vtt",
    "class": "forced",
    "locale": "pt-BR",
    "version": "uncut",
    "status": "Review"
  },
  {
    "id": "INV-1011",
    "fileName": "demo_s01e02_keyart_main.jpg",
    "class": "image",
    "locale": "-",
    "version": "global",
    "status": "Ready"
  },
  {
    "id": "INV-1012",
    "fileName": "demo_s01e02_metadata_delivery.xml",
    "class": "metadata",
    "locale": "-",
    "version": "global",
    "status": "Ready"
  }
];

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

function setupInventoryDemo(root) {
  let loadedCount = 6;
  const selected = new Set();
  const rows = root.querySelector("[data-inventory-rows]");
  const queue = root.querySelector("[data-inventory-queue]");
  const search = root.querySelector("[data-inventory-search]");
  const mode = root.querySelector("[data-inventory-mode]");
  const classFilter = root.querySelector("[data-inventory-class]");
  const localeFilter = root.querySelector("[data-inventory-locale]");
  const loaded = root.querySelector("[data-inventory-loaded]");
  const visible = root.querySelector("[data-inventory-visible]");
  const selectedCount = root.querySelector("[data-inventory-selected]");
  const log = root.querySelector("[data-inventory-log]");
  const modal = root.querySelector("[data-inventory-modal]");

  function matches(asset) {
    const query = search.value.trim();
    const classValue = classFilter.value;
    const localeValue = localeFilter.value;

    if (classValue !== "all" && asset.class !== classValue) return false;
    if (localeValue !== "all" && asset.locale !== localeValue) return false;
    if (!query) return true;

    if (mode.value === "exact") return asset.fileName.toLowerCase() === query.toLowerCase();
    if (mode.value === "regex") {
      try {
        return new RegExp(query, "i").test(asset.fileName);
      } catch {
        return false;
      }
    }

    return query.toLowerCase().split(/\s+/).every((part) => asset.fileName.toLowerCase().includes(part));
  }

  function renderQueue() {
    selectedCount.textContent = String(selected.size);
    queue.innerHTML = Array.from(selected).map((id) => {
      const asset = inventoryAssets.find((item) => item.id === id);
      return asset ? '<li><code>' + asset.fileName + '</code></li>' : "";
    }).join("") || "<li>No files queued.</li>";
  }

  function render() {
    const assets = inventoryAssets.slice(0, loadedCount);
    const filtered = assets.filter(matches);
    rows.innerHTML = filtered.map((asset) => {
      const queued = selected.has(asset.id);
      const label = queued ? "In" : "Add";
      return '<tr><td><button class="queue-toggle" type="button" data-queue-id="' + asset.id + '" aria-pressed="' + String(queued) + '">' + label + '</button></td><td><span class="status-badge">' + asset.class + '</span></td><td><code>' + asset.fileName + '</code></td><td>' + asset.locale + '</td></tr>';
    }).join("");
    loaded.textContent = String(loadedCount);
    visible.textContent = String(filtered.length);
    renderQueue();
  }

  rows.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest("[data-queue-id]");
    if (!button) return;
    const id = button.getAttribute("data-queue-id");
    if (!id) return;
    if (selected.has(id)) selected.delete(id);
    else selected.add(id);
    render();
  });

  [search, mode, classFilter, localeFilter].forEach((control) => control.addEventListener("input", render));

  root.querySelector("[data-inventory-hydrate]").addEventListener("click", () => {
    loadedCount = inventoryAssets.length;
    log.textContent = "Hydrated virtualized inventory until row count stabilized. Listed " + loadedCount + " fictional assets.";
    render();
  });

  root.querySelector("[data-inventory-clear]").addEventListener("click", () => {
    search.value = "";
    mode.value = "and";
    classFilter.value = "all";
    localeFilter.value = "all";
    selected.clear();
    log.textContent = "Filters reset.";
    render();
  });

  root.querySelector("[data-inventory-open-modal]").addEventListener("click", () => {
    if (!selected.size) {
      log.textContent = "Select at least one file before reviewing a simulated action.";
      return;
    }
    modal.hidden = false;
  });

  root.querySelector("[data-inventory-cancel]").addEventListener("click", () => {
    modal.hidden = true;
  });

  root.querySelector("[data-inventory-confirm]").addEventListener("click", () => {
    log.textContent = "Simulated review complete for " + selected.size + " queued file(s). No files were deleted.";
    selected.clear();
    modal.hidden = true;
    render();
  });

  render();
}

document.querySelectorAll("[data-inventory-demo]").forEach(setupInventoryDemo);

document.querySelectorAll("[data-reconciliation-demo]").forEach((root) => {
  const run = root.querySelector("[data-recon-run]");
  const activity = root.querySelector("[data-recon-activity]");
  const log = root.querySelector("[data-recon-log]");
  run.addEventListener("click", () => {
    activity.innerHTML = [
      "Read 3 unchecked tracker requirements.",
      "Opened authenticated ingest interface with Puppeteer.",
      "Searched ALP-204 and collected candidates.",
      "Verified DONE status for en-US subtitle and ja-JP dub.",
      "Stopped pt-BR forced narrative row for manual review."
    ].map((item) => "<li>" + item + "</li>").join("");

    root.querySelectorAll(".check").forEach((check, index) => {
      check.classList.toggle("done", index < 2);
      check.classList.toggle("empty", index >= 2);
    });

    log.textContent = "2 fields updated from unchecked to checked. 1 row routed to manual review because multiple candidates matched.";
  });
});

document.querySelectorAll("[data-video-demo]").forEach((root) => {
  const output = root.querySelector("[data-diff-output]");
  root.querySelectorAll("[data-diff-range]").forEach((button) => {
    button.addEventListener("click", () => {
      root.querySelectorAll("[data-diff-range]").forEach((node) => node.classList.remove("is-active"));
      button.classList.add("is-active");
      output.textContent = button.getAttribute("data-diff-range") + " selected for screenshot and report review.";
    });
  });

  const exportButton = root.querySelector("[data-report-export]");
  exportButton.addEventListener("click", () => {
    output.textContent = "Simulated report export: metadata, detected ranges, screenshots and audio-offset notes prepared for human review.";
  });
});

document.querySelectorAll("[data-oped-demo]").forEach((root) => {
  root.querySelector("[data-oped-approve]").addEventListener("click", () => {
    root.querySelector("[data-oped-status]").textContent = "Approved in demo";
    root.querySelector("[data-oped-table-status]").textContent = "Human approved";
  });
});

function setupKtkdDemo(root) {
  var copy = {
    en: { title: "Front desk", language: "Language", studio: "Studio", checkedInToday: "Checked in today", uniqueStudents: "unique students", classesToday: "Classes today", capacity: "20 per class, trials included", idsToPrint: "IDs to print", afterPromotion: "after rank changes", nextTest: "Next belt test", fictional: "fictional date", staffView: "Staff view", today: "Today", tabCheckin: "Check in", tabId: "ID card", tabTesting: "Belt test", searchHint: "Search or scan", idExplain: "The QR identifies the student, not the card. Rank, photo, design and dates can change and be reprinted without replacing it.", qrToken: "QR credential", reprints: "Reprints", promote: "Promote and reprint", testDay: "Saturday test · color belts", passAll: "Pass all", approve: "Approve and print certificates + IDs", kioskKicker: "Kiosk view", kioskTitle: "What the front desk shows", minimal: "Minimal data", rescan: "Scan the same card again", kioskNote: "The kiosk never receives contact details, fees or admin data.", auditLog: "Audit log", step1: "Request ID created", step2: "Studio permission checked", step3: "Saved once, with Undo", checkIn: "Check in", undo: "Undo", checkedIn: "Checked in", notYet: "Not yet", trial: "Trial", welcome: "Welcome! You're checked in.", already: "Already checked in. Nothing duplicated.", pass: "Pass", approved: "Approved", ready: "Ready", belts: ["White belt", "Yellow belt", "Orange belt", "Purple belt", "Green belt", "Blue belt", "Brown belt", "Red belt", "Black belt"] },
    ko: { title: "프런트 데스크", language: "언어", studio: "도장", checkedInToday: "오늘 출석", uniqueStudents: "명", classesToday: "오늘 수업", capacity: "수업당 20명, 체험 포함", idsToPrint: "인쇄할 회원증", afterPromotion: "승급 후", nextTest: "다음 승급 심사", fictional: "가상 날짜", staffView: "직원 화면", today: "오늘", tabCheckin: "출석", tabId: "회원증", tabTesting: "승급 심사", searchHint: "검색 또는 스캔", idExplain: "QR 코드는 카드가 아니라 학생을 나타냅니다. 띠, 사진, 디자인, 날짜가 바뀌어도 같은 QR로 다시 인쇄합니다.", qrToken: "QR 인증", reprints: "재인쇄", promote: "승급 후 재인쇄", testDay: "토요일 심사 · 컬러 띠", passAll: "전체 합격", approve: "승인 후 상장 + 회원증 인쇄", kioskKicker: "키오스크 화면", kioskTitle: "프런트에 보이는 내용", minimal: "최소 정보", rescan: "같은 카드 다시 스캔", kioskNote: "키오스크는 연락처, 수강료, 관리자 정보를 받지 않습니다.", auditLog: "기록", step1: "요청 ID 생성", step2: "도장 권한 확인", step3: "한 번만 저장, 취소 가능", checkIn: "출석 체크", undo: "취소", checkedIn: "출석 완료", notYet: "미출석", trial: "체험", welcome: "환영합니다! 출석되었습니다.", already: "이미 출석했습니다. 중복 저장 없음.", pass: "합격", approved: "승인됨", ready: "준비됨", belts: ["흰띠", "노란띠", "주황띠", "보라띠", "초록띠", "파란띠", "밤띠", "빨간띠", "검은띠"] },
    es: { title: "Recepción", language: "Idioma", studio: "Escuela", checkedInToday: "Asistencia hoy", uniqueStudents: "estudiantes", classesToday: "Clases hoy", capacity: "20 por clase, pruebas incluidas", idsToPrint: "Credenciales por imprimir", afterPromotion: "tras cambio de cinturón", nextTest: "Próximo examen", fictional: "fecha ficticia", staffView: "Vista del personal", today: "Hoy", tabCheckin: "Asistencia", tabId: "Credencial", tabTesting: "Examen de cinturón", searchHint: "Buscar o escanear", idExplain: "El QR identifica al estudiante, no a la tarjeta. El cinturón, la foto, el diseño y las fechas pueden cambiar y reimprimirse sin reemplazarlo.", qrToken: "Credencial QR", reprints: "Reimpresiones", promote: "Promover y reimprimir", testDay: "Examen del sábado · cinturones de color", passAll: "Aprobar todos", approve: "Aprobar e imprimir certificados + credenciales", kioskKicker: "Vista del quiosco", kioskTitle: "Lo que muestra la recepción", minimal: "Datos mínimos", rescan: "Escanear la misma tarjeta", kioskNote: "El quiosco nunca recibe contactos, cuotas ni datos administrativos.", auditLog: "Registro", step1: "ID de solicitud creado", step2: "Permiso de escuela verificado", step3: "Guardado una vez, con Deshacer", checkIn: "Registrar", undo: "Deshacer", checkedIn: "Registrado", notYet: "Pendiente", trial: "Prueba", welcome: "¡Bienvenido! Ya estás registrado.", already: "Ya registrado. Nada duplicado.", pass: "Aprobado", approved: "Aprobado", ready: "Listo", belts: ["Cinturón blanco", "Cinturón amarillo", "Cinturón naranja", "Cinturón morado", "Cinturón verde", "Cinturón azul", "Cinturón café", "Cinturón rojo", "Cinturón negro"] }
  };
  var beltColors = ["#f4f4f4", "#f4c542", "#f08a24", "#7b4bb7", "#2e9d55", "#1f5fbf", "#7a4a26", "#c8102e", "#111111"];
  var rosters = {
    Pasadena: [{ name: "Alex Kim", number: "P-0142", belt: 1, checked: true }, { name: "Mina Lee", number: "P-0208", belt: 3 }, { name: "Chris Ortiz", number: "P-0311", belt: 5 }, { name: "Sam Park", number: "Trial", belt: 0, trial: true }],
    Glendale: [{ name: "Jordan Reyes", number: "G-0087", belt: 5, checked: true }, { name: "Hana Cho", number: "G-0115", belt: 2 }, { name: "Leo Grant", number: "Trial", belt: 0, trial: true }],
    Chatsworth: [{ name: "Ava Moreno", number: "C-0019", belt: 4, checked: true }, { name: "Daniel Han", number: "C-0042", belt: 6 }, { name: "Noah Singh", number: "C-0057", belt: 1 }]
  };
  var testers = [{ name: "Mina Lee", from: 3 }, { name: "Hana Cho", from: 2 }, { name: "Noah Singh", from: 1 }, { name: "Chris Ortiz", from: 5 }];
  var lang = "en";
  var studio = "Pasadena";
  var cardBelt = 1;
  var reprints = 0;
  var toPrint = 0;
  var lastChecked = rosters.Pasadena[0];

  var q = function (selector) { return root.querySelector(selector); };
  var t = function (key) { return copy[lang][key]; };
  var status = q("[data-ktkd-status]");
  var log = q("[data-ktkd-log]");

  function setStatus(message) { if (status) status.textContent = message; }
  function setLog(message) { if (log) log.textContent = message; }
  function initials(name) { return name.split(" ").map(function (part) { return part.charAt(0); }).join("").slice(0, 2); }
  function shortName(name) { var parts = name.split(" "); return parts[0] + (parts[1] ? " " + parts[1].charAt(0) + "." : ""); }

  function showKiosk(student, message) {
    q("[data-ktkd-kiosk-initials]").textContent = initials(student.name);
    q("[data-ktkd-kiosk-name]").textContent = shortName(student.name);
    q("[data-ktkd-kiosk-message]").textContent = message;
  }

  function renderRoster() {
    var list = q("[data-ktkd-roster]");
    list.textContent = "";
    rosters[studio].forEach(function (student) {
      var row = document.createElement("article");
      row.className = "calendar-event-row" + (student.trial ? " is-trial-row" : "");
      var number = document.createElement("time");
      number.textContent = student.number;
      var info = document.createElement("div");
      var name = document.createElement("strong");
      name.textContent = student.name;
      var belt = document.createElement("span");
      belt.textContent = student.trial ? t("trial") : t("belts")[student.belt];
      info.append(name, belt);
      var chip = document.createElement("b");
      chip.className = "calendar-chip " + (student.checked ? "is-published" : "is-review");
      chip.textContent = student.checked ? t("checkedIn") : t("notYet");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-edit";
      button.textContent = student.checked ? t("undo") : t("checkIn");
      button.addEventListener("click", function () {
        student.checked = !student.checked;
        if (student.checked) {
          lastChecked = student;
          showKiosk(student, t("welcome"));
          setLog(student.name + " · " + t("checkedIn") + " · req-" + Math.random().toString(16).slice(2, 8));
        } else {
          setLog(student.name + " · " + t("undo") + " · audit entry kept");
        }
        setStatus(student.checked ? t("checkedIn") : t("undo"));
        renderRoster();
      });
      row.append(number, info, chip, button);
      list.append(row);
    });
    q("[data-ktkd-count]").textContent = String(rosters[studio].filter(function (student) { return student.checked; }).length);
    q("[data-ktkd-class]").textContent = "6:00 PM · " + studio;
  }

  function renderCard() {
    q("[data-ktkd-belt-bar]").style.background = beltColors[cardBelt];
    q("[data-ktkd-belt-name]").textContent = t("belts")[cardBelt];
    q("[data-ktkd-reprints]").textContent = String(reprints);
    q("[data-ktkd-print]").textContent = String(toPrint);
  }

  function renderQr() {
    var qr = q("[data-ktkd-qr]");
    var seed = 0x7f3a91c2;
    for (var i = 0; i < 81; i += 1) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      var cell = document.createElement("i");
      var row = Math.floor(i / 9);
      var col = i % 9;
      var finder = (row < 3 && col < 3) || (row < 3 && col > 5) || (row > 5 && col < 3);
      if (finder ? !(row % 3 === 1 && col % 3 === 1) : (seed >>> 16) % 2 === 0) cell.className = "is-on";
      qr.append(cell);
    }
  }

  function renderTesters() {
    var list = q("[data-ktkd-testers]");
    list.textContent = "";
    testers.forEach(function (tester) {
      var row = document.createElement("article");
      row.className = "calendar-event-row";
      var mark = document.createElement("time");
      mark.textContent = tester.approved ? "✓" : "";
      var info = document.createElement("div");
      var name = document.createElement("strong");
      name.textContent = tester.name;
      var belt = document.createElement("span");
      belt.textContent = t("belts")[tester.from] + " → " + t("belts")[tester.from + 1];
      info.append(name, belt);
      var chip = document.createElement("b");
      chip.className = "calendar-chip " + (tester.approved || tester.pass ? "is-published" : "is-review");
      chip.textContent = tester.approved ? t("approved") : tester.pass ? t("pass") : t("notYet");
      var label = document.createElement("label");
      label.className = "ktkd-pass";
      var box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(tester.pass);
      box.disabled = Boolean(tester.approved);
      box.setAttribute("aria-label", t("pass") + ": " + tester.name);
      box.addEventListener("change", function () { tester.pass = box.checked; renderTesters(); });
      label.append(box);
      row.append(mark, info, chip, label);
      list.append(row);
    });
    q("[data-ktkd-approve]").disabled = !testers.some(function (tester) { return tester.pass && !tester.approved; });
  }

  function applyLanguage() {
    root.querySelectorAll("[data-ktkd-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-ktkd-i18n"));
      if (typeof value === "string") node.textContent = value;
    });
    q("[data-ktkd-kiosk-message]").textContent = t("welcome");
    setStatus(t("ready"));
    renderRoster();
    renderCard();
    renderTesters();
  }

  root.querySelectorAll("[data-ktkd-view]").forEach(function (button, index, all) {
    button.addEventListener("click", function () {
      var view = button.getAttribute("data-ktkd-view");
      all.forEach(function (node) {
        var active = node === button;
        node.classList.toggle("is-active", active);
        node.setAttribute("aria-selected", String(active));
      });
      root.querySelectorAll("[data-ktkd-panel]").forEach(function (panel) {
        var active = panel.getAttribute("data-ktkd-panel") === view;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    });
  });

  q("[data-ktkd-lang]").addEventListener("change", function (event) { lang = event.target.value; applyLanguage(); });
  q("[data-ktkd-studio]").addEventListener("change", function (event) {
    studio = event.target.value;
    renderRoster();
    setStatus(studio);
    setLog(studio + " · studio scope applied on the server");
  });

  q("[data-ktkd-rescan]").addEventListener("click", function () {
    if (!lastChecked || !lastChecked.checked) {
      setLog(t("notYet"));
      return;
    }
    showKiosk(lastChecked, t("already"));
    setLog(lastChecked.name + " · " + t("already"));
  });

  q("[data-ktkd-promote]").addEventListener("click", function () {
    if (cardBelt < beltColors.length - 1) cardBelt += 1;
    reprints += 1;
    toPrint += 1;
    renderCard();
    setStatus(t("belts")[cardBelt]);
    setLog("Alex Kim · " + t("belts")[cardBelt] + " · card reprinted · QR KQ-7F3A-91C2 unchanged");
  });

  q("[data-ktkd-pass-all]").addEventListener("click", function () {
    testers.forEach(function (tester) { if (!tester.approved) tester.pass = true; });
    renderTesters();
  });

  q("[data-ktkd-approve]").addEventListener("click", function () {
    var count = 0;
    testers.forEach(function (tester) {
      if (tester.pass && !tester.approved) { tester.approved = true; count += 1; }
    });
    toPrint += count;
    renderTesters();
    renderCard();
    setStatus(t("approved"));
    setLog(t("approved") + ": " + count + " · ranks, certificates and ID print list updated together");
  });

  renderQr();
  applyLanguage();
}

document.querySelectorAll("[data-ktkd-demo]").forEach(setupKtkdDemo);
