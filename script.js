const root = document.documentElement;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const projectData = {
  dermaaid: {
    type: "Research / Health AI",
    title: "DermaAid - Multi-Agent RAG Dermatology Assistant",
    summary:
      "A thesis-oriented medical AI backend that has moved beyond concept: the local project folder contains hard-testing reports, stress-test runs, guardrail charts, LLM-judge evaluation, TFLite probing, ISIC/Fitzpatrick analysis, and cyber/offline safety checks.",
    metrics: [
      { value: "107/107", label: "hard tests passed" },
      { value: "57/57", label: "stress tests passed" },
      { value: "4.47/5", label: "LLM-judge overall mean" },
      { value: "328ms", label: "TFLite p95 latency" }
    ],
    points: [
      "Implemented a FastAPI + LangGraph backend with diagnostic agent, retrieval agent, critic agent, rule validator, and 5-layer guardrails.",
      "Hard testing covered JWT/auth security, input validation, injection, schema validation, vector store, safety policies, logging, and Firebase degradation; final result: 107/107 passed in 151.87 seconds.",
      "Stress testing covered 57 scenarios across normal chat, off-topic prompts, jailbreaks, safety cases, scan edge cases, integration load, consistency, and full 5-layer cascade; final result: 57/57 passed.",
      "Security checks included 16 attack vectors, drug dosage blocking, confidence capping, low-confidence warnings, disclaimer injection, and a fixed NoneType crash in the validator.",
      "Ablation run over 1000 trials improved overall accuracy from A0 68.3% to A3 80.5%, factuality score from 0.721 to 0.856, and ECE from 0.279 to 0.151.",
      "Real-image technical evaluation used 180 samples across 9 dermatology classes and reached 75.0% accuracy with 0.7499 macro-F1; TFLite probe showed 89.86 MB model size, 294 ms mean latency, 328 ms p95, and 3.39 FPS.",
      "The evaluation honestly records research gaps too: external ISIC label/domain mismatch produced 0% top-1 but 70.5% top-3, while Fitzpatrick analysis measured a 0.1265 light-vs-dark accuracy disparity."
    ],
    stack: ["FastAPI", "LangGraph", "Qdrant", "RAG", "Guardrails", "TFLite", "Firebase", "pytest"],
    links: [
      { label: "SkinScan repo", href: "https://github.com/lasakawatch/SkinScan" },
      { label: "GitHub profile", href: "https://github.com/lasakawatch" }
    ],
    media: [
      { type: "image", src: "assets/dermaaid-coverage-summary.png", caption: "Hard testing coverage summary" },
      { type: "image", src: "assets/dermaaid-attack-matrix.png", caption: "Attack vector matrix" },
      { type: "image", src: "assets/dermaaid-v5-ablation.png", caption: "Ablation and guardrail variant results" },
      { type: "image", src: "assets/dermaaid-llm-judge.png", caption: "LLM-judge evaluation summary" },
      { type: "image", src: "assets/dermaaid-tflite-latency.png", caption: "TFLite latency probe" },
      { type: "image", src: "assets/dermaaid-fitzpatrick-fairness.png", caption: "Fitzpatrick fairness analysis" }
    ]
  },
  plant: {
    type: "Adversarial ML",
    title: "Plant Disease Adversarial ML",
    summary:
      "A reproducible computer vision research project evaluating how plant disease classifiers behave under adversarial perturbations. The work documents clean accuracy, macro-F1, FGSM/PGD attack behavior, plots, scripts, and paper artifacts.",
    points: [
      "Used 54,305 PlantVillage images across 38 classes with stratified train, validation, and test split.",
      "Trained MobileNetV2 in TensorFlow 2.16.1 on WSL2 with RTX 3050 acceleration.",
      "Achieved 96.35% clean accuracy and 95.62% macro-F1 in the documented evaluation setup.",
      "Measured adversarial accuracy drops under FGSM and PGD to understand robustness limits."
    ],
    stack: ["TensorFlow", "MobileNetV2", "FGSM", "PGD", "WSL2", "Python", "LaTeX"],
    links: [{ label: "Open repository", href: "https://github.com/lasakawatch/plant-adversarial-ml" }]
  },
  skinscan: {
    type: "Mobile AI",
    title: "SkinScan - AI Skin Disease Detection App",
    summary:
      "A mobile skin disease detection project that connects practical app screens with an on-device ML pipeline. It is positioned around accessible first-pass analysis, scan history, chatbot flow, and supporting health content.",
    points: [
      "Built around Flutter, Node.js/Express, MongoDB, and TensorFlow Lite deployment.",
      "Uses a CNN/ResNet50-based skin disease classifier for mobile inference.",
      "Includes mobile features such as scan page, chatbot, doctor list, news, and history.",
      "Proposal direction extends the idea with malicious upload defense and privacy-aware edge AI."
    ],
    stack: ["Flutter", "Dart", "Node.js", "MongoDB", "TFLite", "ResNet50"],
    links: [{ label: "Open repository", href: "https://github.com/lasakawatch/SkinScan" }]
  },
  vegrin: {
    type: "Smart Farming",
    title: "VEGRIN / AI Sentinel",
    summary:
      "A smart farming ecosystem for RW 19 Desa Bojong Gede that connects IoT soil/weather monitoring, Gemini-powered plant diagnosis, React Native mobile UX, PostgreSQL backend infrastructure, and field research on rural internet readiness.",
    metrics: [
      { value: "6 mo", label: "contract with Moratelindo" },
      { value: "Rp50M", label: "Oxygrants CSR funding" },
      { value: "61", label: "soil sensor points" },
      { value: "14", label: "mobile app pages" }
    ],
    points: [
      "Built the product around real field problems from Bojong Gede: sudden weather changes, limited early disease detection, and conventional crop management that lacks reliable sensor data.",
      "Mobile app was designed in React Native + Expo TypeScript with login/register, real-time weather, hourly forecast, IoT dashboard, AI Scan, scan history, notifications, profile/settings, and privacy policy screens.",
      "IoT design used three stations: SSW-01 and SSW-02 for weather/soil context, and SS-03 with 9 soil-moisture sensors for 9 chili planting rows; the final write-up reports 61 soil sensor points across the system.",
      "Sensor readings were simplified into farmer-friendly categories: Kering 0-40%, Optimal 41-75%, and Basah 76%, so users do not need to interpret raw percentages.",
      "AI Scan used a FastAPI microservice deployed through Google Cloud/Cloud Run and Google Gemini 2.5 Flash with strict JSON output for plant validation, diagnosis, symptoms, confidence, and organic/chemical handling recommendations.",
      "Power design used solar panel 10Wp and ESP deep sleep intervals of 30 minutes to balance freshness of field data with battery endurance.",
      "Survey results in the final report mapped rural internet context: 70.6% of respondents came from rural areas and IndiHome was the dominant provider at 38.2%."
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Figma",
      "Mobile UX",
      "CSR",
      "FastAPI",
      "Gemini 2.5 Flash",
      "PostgreSQL",
      "ESP",
      "Cloud Run"
    ],
    links: [
      { label: "Open repository", href: "https://github.com/lasakawatch/AI_Sentinel" },
      { label: "Final report PDF", href: "assets/vegrin-final-report.pdf" },
      { label: "Press article", href: "https://tirto.id/program-oxygrants-moratelindo-hadirkan-aplikasi-pertanian-ai-hsgH" },
      { label: "Article", href: "https://medium.com/@yusufnaufal405/vegrin-menjembatani-kecerdasan-buatan-ke-tangan-petani-lokal-7bf42042ef5f" }
    ],
    media: [
      { type: "video", src: "assets/vegrin-real-demo.mp4", caption: "Real VEGRIN implementation video" },
      { type: "image", src: "assets/vegrin-app-mockup.gif", caption: "VEGRIN app mockup" },
      { type: "image", src: "assets/oxygrants-certificate.jpg", caption: "Oxygrants certificate" },
      { type: "image", src: "assets/ai-sentinel-ui.png", caption: "VEGRIN visual identity and app branding" },
      { type: "image", src: "assets/oxygrants-activity-07.jpeg", caption: "Presentation with Moratelindo and Oxygrants team" },
      { type: "image", src: "assets/oxygrants-activity-01.jpeg", caption: "Closing activity and handover moment" },
      { type: "image", src: "assets/oxygrants-activity-05.jpeg", caption: "Field visit at KRIBO Bojonggede" },
      { type: "image", src: "assets/oxygrants-activity-06.jpeg", caption: "Vegetable garden observation" },
      { type: "image", src: "assets/oxygrants-activity-02.jpeg", caption: "Solar-powered IoT station prototype" },
      { type: "image", src: "assets/oxygrants-activity-04.jpeg", caption: "Device assembly and hardware preparation" },
      { type: "image", src: "assets/oxygrants-activity-03.jpeg", caption: "Project meeting and planning session" },
      { type: "video", src: "assets/vegrin-iot-design.mp4", caption: "IoT device design video" }
    ]
  },
  pasti: {
    type: "IoT Social Impact",
    title: "PASTI / SASIPAH Innovillage",
    summary:
      "A BUMN-backed Innovillage Top 165 social impact project in Desa Muara Purba Nauli, Tapanuli Selatan, Sumatra Utara, integrating a solar-powered PASTI device, Flutter mobile app, MQTT connectivity, UV/ultrasonic pest control, and Agree marketplace education.",
    metrics: [
      { value: "BUMN", label: "Innovillage social program" },
      { value: "Rp15M+", label: "project funding support" },
      { value: "Top 165", label: "Innovillage 2024 recognition" },
      { value: "15", label: "farmer families reached" }
    ],
    points: [
      "Problem framing came from farmer interviews: rice farmers in Muara Purba Nauli faced recurring tikus and walang sangit attacks, with reported harvest-loss risk up to around 50% under conventional handling.",
      "PASTI hardware combined ESP32, Arduino Nano, relay, HC-SR04/40kHz ultrasonic module, UV LED trap, indicator LEDs, cooling fan, 4G modem, battery, solar controller, and solar panel.",
      "The device used ultrasonic sound to deter rats and UV light with a trap container to attract and reduce insect pests, while MQTT enabled remote monitoring/control from the mobile app.",
      "Flutter app updates included UI/UX improvements, farm management features, first-run tutorial, rice cultivation information, APK final testing in Android Studio, and Agree onboarding.",
      "The case study now embeds the official YouTube highlight directly and links the Telkom University Jakarta article for external validation.",
      "Implementation involved socialization, Q&A, hands-on training, device handover, maintenance instructions, and installation in the farmer field location.",
      "Final report records direct benefit for 15 farmers, including 10 men and 5 women, plus broader adoption narrative of 15 farmer families or around 60 people using PASTI/Agree workflows.",
      "Measured social impact included roughly 60% reduction of wereng/walang sangit observation around treated rice plants, 15-20+ meter estimated ultrasonic coverage, and a community marketplace step through SASIPAH Muara Purba Nauli."
    ],
    stack: ["ESP32", "Arduino Nano", "MQTT", "Flutter", "UV LED", "Ultrasonic", "Solar panel", "Agree"],
    links: [
      {
        label: "Innovillage page",
        href: "https://innovillage.id/katalog/portfolio/meningkatkan-kesejahteraan-petani-melalui-teknolo"
      },
      {
        label: "Official Tel-U article",
        href: "https://jakarta.telkomuniversity.ac.id/solusi-pembasmi-hama-padi-oleh-tim-techcare-innovator/"
      },
      { label: "YouTube highlight", href: "https://youtu.be/u4J4OY7Vy-4" },
      { label: "Final report PDF", href: "assets/sasipah-final-report.pdf" },
      { label: "Proposal PDF", href: "assets/sasipah-proposal.pdf" }
    ],
    media: [
      { type: "image", src: "assets/innovillage-team-highlight.jpg", caption: "TechCare Innovators team highlight" },
      { type: "image", src: "assets/innovillage-solar-panel-field.jpeg", caption: "Solar-powered IoT field implementation" },
      { type: "image", src: "assets/innovillage-farmer-group.jpeg", caption: "Farmer and village partner documentation" },
      { type: "video", src: "assets/innovillage-field-demo.mp4", caption: "Local field demo video" },
      { type: "image", src: "assets/pasti-mobile-screen.jpeg", caption: "Updated PASTI mobile app screen" },
      { type: "image", src: "assets/pasti-app.jpeg", caption: "PASTI app visual identity" },
      { type: "image", src: "assets/innovillage-top165-certificate.jpg", caption: "Innovillage Top 165 certificate" },
      { type: "image", src: "assets/sasipah-device.jpg", caption: "PASTI device documentation" }
    ]
  },
  pemweb: {
    type: "Web Engineering",
    title: "Tubes PemWeb - Laravel System",
    summary:
      "A web programming project focused on building a practical Laravel application with authentication, database-backed features, Blade views, and a structured team workflow.",
    points: [
      "Used Laravel, PHP, Blade, MySQL, and Tailwind CSS patterns.",
      "Practiced MVC structure, routes, authentication, migrations, and reusable views.",
      "Kept the project visible and reviewable through GitHub.",
      "Good evidence of web fundamentals beyond AI and mobile projects."
    ],
    stack: ["Laravel", "PHP", "Blade", "MySQL", "Tailwind CSS", "Git"],
    links: [{ label: "Open repository", href: "https://github.com/lasakawatch/Tubes-PemWeb" }]
  }
};

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
    return;
  }

  const fallbacks = {
    sun: "*",
    moon: "*",
    menu: "=",
    x: "x",
    github: "GH",
    linkedin: "in",
    mail: "@",
    download: "v",
    sparkles: "+",
    "arrow-right": ">",
    "arrow-up-right": "^",
    "external-link": "^"
  };

  document.querySelectorAll("i[data-lucide]").forEach((icon) => {
    const name = icon.getAttribute("data-lucide");
    icon.textContent = fallbacks[name] ?? "";
    icon.classList.add("icon-fallback");
  });
}

function setupTheme() {
  const button = document.querySelector("[data-theme-toggle]");
  const saved = localStorage.getItem("portfolio-theme");
  if (saved) root.dataset.theme = saved;
  const initialIcon = button?.querySelector("i");
  if (initialIcon) initialIcon.setAttribute("data-lucide", root.dataset.theme === "light" ? "moon" : "sun");

  button?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
    const icon = button.querySelector("i");
    if (icon) icon.setAttribute("data-lucide", nextTheme === "light" ? "moon" : "sun");
    refreshIcons();
  });
}

function setupMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  const links = nav?.querySelectorAll("a") ?? [];

  toggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", Boolean(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle?.setAttribute("aria-label", "Open menu");
    });
  });
}

function setupRotator() {
  const target = document.querySelector("[data-rotator]");
  if (!target || prefersReducedMotion) return;

  const roles = [
    "multi-agent medical AI",
    "adversarial ML research",
    "Flutter and Android apps",
    "smart farming systems",
    "security-aware product engineering"
  ];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % roles.length;
    target.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(8px)" }
      ],
      { duration: 160, easing: "ease-out" }
    ).onfinish = () => {
      target.textContent = roles[index];
      target.animate(
        [
          { opacity: 0, transform: "translateY(-8px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 200, easing: "ease-out" }
      );
    };
  }, 2300);
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const formatter = new Intl.NumberFormat("en-US");

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.count);
    const isDecimal = !Number.isInteger(target);
    const duration = prefersReducedMotion ? 1 : 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      counter.textContent = isDecimal ? value.toFixed(2) : formatter.format(Math.round(value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupProjectFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-tags]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));

      cards.forEach((card) => {
        const tags = card.dataset.tags?.split(" ") ?? [];
        const visible = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setupProjectDialog() {
  const dialog = document.querySelector("[data-dialog]");
  const closeButton = document.querySelector("[data-dialog-close]");
  const title = document.querySelector("[data-dialog-title]");
  const type = document.querySelector("[data-dialog-type]");
  const summary = document.querySelector("[data-dialog-summary]");
  const points = document.querySelector("[data-dialog-points]");
  const stack = document.querySelector("[data-dialog-stack]");
  const links = document.querySelector("[data-dialog-links]");
  const metrics = document.querySelector("[data-dialog-metrics]");
  const media = document.querySelector("[data-dialog-media]");
  const mediaWrap = document.querySelector("[data-dialog-media-wrap]");

  const openProject = (key) => {
    const data = projectData[key];
    if (!data || !dialog) return;

    if (type) type.textContent = data.type;
    if (title) title.textContent = data.title;
    if (summary) summary.textContent = data.summary;
    if (metrics) {
      metrics.innerHTML = (data.metrics ?? [])
        .map(
          (metric) =>
            `<div class="dialog-metric"><strong>${escapeHtml(metric.value)}</strong><span>${escapeHtml(metric.label)}</span></div>`
        )
        .join("");
    }
    if (points) {
      points.innerHTML = data.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("");
    }
    if (stack) {
      stack.innerHTML = data.stack.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    }
    if (links) {
      links.innerHTML = data.links
        .map(
          (link) =>
            `<a href="${escapeHtml(link.href)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)}<i data-lucide="arrow-up-right"></i></a>`
        )
        .join("");
    }
    if (media && mediaWrap) {
      const mediaItems = data.media ?? [];
      mediaWrap.classList.toggle("is-hidden", mediaItems.length === 0);
      media.innerHTML = mediaItems
        .map((item) => {
          const caption = escapeHtml(item.caption ?? "Project evidence");
          const src = escapeHtml(item.src);
          if (item.type === "video") {
            return `<figure><video src="${src}" controls preload="metadata" playsinline></video><figcaption>${caption}</figcaption></figure>`;
          }
          return `<figure><img src="${src}" alt="${caption}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`;
        })
        .join("");
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    refreshIcons();
  };

  document.querySelectorAll("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.projectOpen));
  });

  closeButton?.addEventListener("click", () => dialog?.close());

  dialog?.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const isBackdrop =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (isBackdrop) dialog.close();
  });
}

function setupScrollSpy() {
  const links = [...document.querySelectorAll(".site-nav a")].filter((link) => {
    const href = link.getAttribute("href") ?? "";
    return href.startsWith("#") && href.length > 1;
  });
  if (!links.length) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;

      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${active.target.id}`;
        link.classList.toggle("is-active", isActive);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.12, 0.28, 0.5] }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupCardTilt() {
  if (prefersReducedMotion) return;

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${(-y * 2.6).toFixed(2)}deg) rotateY(${(x * 2.6).toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupCanvasField() {
  const canvas = document.getElementById("field");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const pointer = { x: 0, y: 0, active: false };
  const points = [];
  let width = 0;
  let height = 0;
  let raf = 0;

  const createPoints = () => {
    points.length = 0;
    const count = Math.min(86, Math.max(32, Math.floor((width * height) / 24000)));
    for (let i = 0; i < count; i += 1) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.8 + 0.6
      });
    }
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    createPoints();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;

    const isLight = root.dataset.theme === "light";
    const dotColor = isLight ? "rgba(0, 143, 90, 0.52)" : "rgba(100, 240, 173, 0.58)";
    const lineColor = isLight ? "rgba(16, 20, 17, 0.14)" : "rgba(244, 247, 242, 0.14)";
    const accentColor = isLight ? "rgba(196, 60, 46, 0.24)" : "rgba(255, 122, 102, 0.24)";

    for (const point of points) {
      if (!prefersReducedMotion) {
        point.x += point.vx;
        point.y += point.vy;
      }

      if (point.x < -20) point.x = width + 20;
      if (point.x > width + 20) point.x = -20;
      if (point.y < -20) point.y = height + 20;
      if (point.y > height + 20) point.y = -20;

      if (pointer.active) {
        const dx = pointer.x - point.x;
        const dy = pointer.y - point.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 180 && distance > 1 && !prefersReducedMotion) {
          point.x -= dx * 0.0009;
          point.y -= dy * 0.0009;
        }
      }
    }

    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 135) {
          ctx.strokeStyle = lineColor;
          ctx.globalAlpha = 1 - distance / 135;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    points.forEach((point, index) => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = index % 7 === 0 ? accentColor : dotColor;
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
      ctx.fill();
    });

    raf = requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  resize();
  draw();

  if (prefersReducedMotion) {
    cancelAnimationFrame(raf);
    draw();
  }
}

setupTheme();
setupMenu();
setupRotator();
setupCounters();
setupProjectFilters();
setupProjectDialog();
setupScrollSpy();
setupCardTilt();
setupCanvasField();
refreshIcons();
window.addEventListener("load", refreshIcons);
