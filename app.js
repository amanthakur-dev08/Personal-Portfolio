(() => {
  const byId = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Crisp inline SVG icon library (zero external dependencies)
  const ICONS = {
    react: `<svg viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="1.6"><circle cx="12" cy="12" r="2.2" fill="#22d3ee"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>`,
    js: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="#facc15" fill-opacity="0.18" stroke="#facc15" stroke-width="1.6"/><text x="12" y="16.2" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047" font-family="ui-monospace,monospace">JS</text></svg>`,
    html: `<svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.6 15L12 21l6.4-3L20 3H4z"/><path d="M8 8h8l-.4 4H8.5l.3 3 3.2 1 3.2-1 .2-2"/></svg>`,
    css: `<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.6 15L12 21l6.4-3L20 3H4z"/><path d="M8 8h8l-4 4h3.5l-.4 3.2L12 16.4l-3.1-1.2"/></svg>`,
    java: `<svg viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h11v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4z"/><path d="M16 13h2a2 2 0 1 1 0 4h-2"/><path d="M8 8c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5"/></svg>`,
    python: `<svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 0-4 1.2-4 3.5V9h5v1H6.5C4.5 10 3 11.4 3 14s1.5 4 3.5 4H8v-2.5C8 13.6 9.5 12 11.5 12h4c1.7 0 3-1.3 3-3V6.5C18.5 4.2 15.5 3 12 3z"/><circle cx="10.2" cy="6.2" r=".8" fill="#60a5fa"/><path d="M12 21c3 0 4-1.2 4-3.5V15h-5v-1h6.5c2 0 3.5-1.4 3.5-4"/></svg>`,
    figma: `<svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h3v6H9a3 3 0 1 1 0-6z"/><path d="M12 3h3a3 3 0 1 1 0 6h-3V3z"/><path d="M9 9h3v6H9a3 3 0 1 1 0-6z"/><circle cx="15" cy="12" r="3"/><path d="M9 15h3v3a3 3 0 1 1-3-3z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>`,
    leetcode: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>`
  };

  // Populate Header, Hero & About
  document.title = `${portfolio.name} | Web Developer & AI Portfolio`;
  byId("brand-name").textContent = portfolio.name;
  byId("footer-name").textContent = portfolio.name;
  byId("footer-year").textContent = String(new Date().getFullYear());
  byId("nav-github").href = portfolio.githubProfile;
  byId("mobile-github").href = portfolio.githubProfile;
  byId("hero-github").href = portfolio.githubProfile;
  byId("hero-leetcode-chip").href = portfolio.leetcode.url;
  byId("hero-status").textContent = portfolio.status;
  byId("headline-top").textContent = portfolio.headlineTop;
  byId("headline-prefix").textContent = portfolio.headlinePrefix;
  byId("headline-accent").textContent = portfolio.headlineAccent;
  byId("hero-intro").textContent = portfolio.intro;
  byId("about-lead").textContent = portfolio.about;
  byId("edu-school").textContent = portfolio.education.institution;
  byId("edu-degree").textContent = portfolio.education.degree;
  byId("edu-year").textContent = portfolio.education.year;
  byId("leetcode-link").href = portfolio.leetcode.url;
  byId("leetcode-meta").textContent = `${portfolio.leetcode.problemsSolved} / ${portfolio.leetcode.goal} goal`;

  // Custom 3D layered mockups inside each project card
  function buildProjectMock(project) {
    const mock = el("div", "mock-3d");
    const bar = el("div", "mock-bar");
    for (let i = 0; i < 3; i++) bar.append(el("i"));
    const label = project.id + ".vercel.app";
    bar.append(el("span", "", label));
    mock.append(bar);

    if (project.theme === "gallery") {
      const grid = el("div", "mock-gallery-grid");
      for (let i = 0; i < 6; i++) grid.append(el("i"));
      mock.append(grid);
    } else if (project.theme === "agency") {
      const wrap = el("div", "mock-agency");
      const hero = el("div", "mock-agency-hero");
      hero.append(el("b"), el("em"));
      const cols = el("div", "mock-agency-cols");
      for (let i = 0; i < 3; i++) cols.append(el("i"));
      wrap.append(hero, cols);
      mock.append(wrap);
    } else if (project.theme === "cinema") {
      const wrap = el("div", "mock-cinema");
      const banner = el("div", "mock-cinema-banner");
      banner.append(el("b"), el("em"));
      const row = el("div", "mock-cinema-row");
      for (let i = 0; i < 4; i++) row.append(el("i"));
      wrap.append(banner, row);
      mock.append(wrap);
    } else {
      const wrap = el("div", "mock-meta");
      const orb = el("div", "mock-meta-orb");
      const lines = el("div", "mock-meta-lines");
      lines.append(el("b"), el("em"), el("span"));
      wrap.append(orb, lines);
      mock.append(wrap);
    }
    return mock;
  }

  // Render Featured Projects
  const projectGrid = byId("project-grid");
  const dialog = byId("project-dialog");

  function openProjectModal(project) {
    const content = byId("dialog-content");
    const badge = el("span", "bento-label", project.badge);
    const title = el("h2", "", project.title);
    title.id = "dialog-title";
    const desc = el("p", "", project.details || project.description);

    content.replaceChildren(badge, title, desc);

    if (project.features && project.features.length) {
      content.append(el("h3", "", "Key Highlights"));
      const ul = el("ul", "dialog-features");
      project.features.forEach(([heading, text]) => {
        const li = el("li");
        li.append(el("strong", "", heading), document.createTextNode(text));
        ul.append(li);
      });
      content.append(ul);
    }

    content.append(el("h3", "", "Tools Used"));
    const tools = el("div", "tool-tags");
    project.tools.forEach(tool => tools.append(el("span", "tool-tag", tool)));
    content.append(tools);

    const links = el("div", "dialog-links");
    if (project.live) {
      const live = el("a", "btn btn-primary", "Live Demo ↗");
      live.href = project.live;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      links.append(live);
    }
    if (project.github) {
      const gh = el("a", "btn btn-ghost", "GitHub Repo ↗");
      gh.href = project.github;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      links.append(gh);
    }
    content.append(links);
    dialog.showModal();
  }

  portfolio.projects.forEach(project => {
    const card = el("article", "project-card tilt-card spotlight reveal");
    card.dataset.tiltMax = "6";
    card.append(el("div", "card-glare"));

    const stage = el("div", "project-stage");
    stage.append(el("span", "project-badge", project.badge));
    if (project.featured) stage.append(el("span", "project-featured-tag", "★ React App"));
    stage.append(buildProjectMock(project));

    const body = el("div", "project-body");
    const titleRow = el("div", "project-title-row");
    titleRow.append(el("h3", "", project.title));

    const arrowBtn = el("button", "project-arrow-btn", "↗");
    arrowBtn.type = "button";
    arrowBtn.setAttribute("aria-label", `Inspect ${project.title}`);
    arrowBtn.addEventListener("click", () => openProjectModal(project));
    titleRow.append(arrowBtn);

    const desc = el("p", "project-desc", project.description);

    const tools = el("div", "tool-tags");
    project.tools.forEach(t => tools.append(el("span", "tool-tag", t)));

    const actions = el("div", "project-actions");
    const live = el("a", "p-btn p-btn-live", "Live Demo ↗");
    live.href = project.live;
    live.target = "_blank";
    live.rel = "noopener noreferrer";

    const gh = el("a", "p-btn p-btn-gh", "GitHub ↗");
    gh.href = project.github;
    gh.target = "_blank";
    gh.rel = "noopener noreferrer";

    const details = el("button", "p-btn p-btn-details", "Details →");
    details.type = "button";
    details.addEventListener("click", () => openProjectModal(project));

    actions.append(live, gh, details);
    body.append(titleRow, desc, tools, actions);
    card.append(stage, body);
    projectGrid.append(card);
  });

  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  // Render Story Focus Cards
  const storyGrid = byId("story-grid");
  portfolio.story.forEach(item => {
    const card = el("article", "story-card tilt-card spotlight reveal");
    card.dataset.tiltMax = "6";
    card.append(
      el("div", "card-glare"),
      el("span", "story-num", item.index),
      el("h3", "", item.title),
      el("p", "", item.description)
    );
    storyGrid.append(card);
  });

  // Render Skills + Category Filtering
  const skillGrid = byId("skill-grid");
  portfolio.skills.forEach(skill => {
    const card = el("article", "skill-card tilt-card spotlight reveal");
    card.dataset.tiltMax = "9";
    card.dataset.category = skill.category;

    const icon = el("div", "skill-icon");
    icon.innerHTML = ICONS[skill.key] || "";
    const meta = el("div");
    meta.append(el("h3", "", skill.name), el("p", "", skill.type));

    card.append(el("div", "card-glare"), icon, meta);
    skillGrid.append(card);
  });

  const filterButtons = [...document.querySelectorAll(".filter-pill")];
  const skillCards = [...skillGrid.querySelectorAll(".skill-card")];
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillCards.forEach(card => {
        const match = filter === "All" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-visible");
      });
    });
  });

  // Toast helper
  let toastTimer = 0;
  function showToast(message) {
    const toast = byId("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  // Render Contact Cards (with Copy to Clipboard for Email/Phone)
  const contactGrid = byId("contact-grid");
  portfolio.contacts.forEach(contact => {
    const card = el("article", "contact-card tilt-card spotlight reveal");
    card.dataset.tiltMax = "6";

    const head = el("div", "contact-head");
    const meta = el("div", "contact-meta");
    const icon = el("div", "contact-icon");
    icon.innerHTML = ICONS[contact.icon] || "";

    const text = el("div");
    text.append(
      el("div", "contact-label", contact.label),
      el("div", "contact-value", contact.value)
    );
    meta.append(icon, text);
    head.append(meta);

    const actions = el("div", "contact-actions");
    const link = el("a", "c-btn c-btn-primary", contact.external ? "Open ↗" : `Open ${contact.label} ↗`);
    link.href = contact.url;
    if (contact.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    actions.append(link);

    if (contact.copyable) {
      const copyBtn = el("button", "c-btn", "Copy");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(contact.copyValue || contact.value);
          showToast(`${contact.label} copied to clipboard`);
        } catch {
          showToast(`${contact.label}: ${contact.value}`);
        }
      });
      actions.append(copyBtn);
    }

    card.append(el("div", "card-glare"), head, el("p", "contact-hint", contact.hint), actions);
    contactGrid.append(card);
  });

  // Mobile Menu
  const menuWrap = document.querySelector(".menu-wrap");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = byId("mobile-nav");
  function setMenu(open) {
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", () => setMenu(mobileNav.hidden));
  document.addEventListener("click", e => {
    if (!menuWrap.contains(e.target)) setMenu(false);
  });
  mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  // Smooth Hash Scroll & Active Nav Tracking
  const header = byId("site-header");
  const progressBar = byId("scroll-progress-bar");
  const heroParallax = byId("hero-parallax");
  const navLinks = [...document.querySelectorAll(".desktop-nav a[data-nav]")];
  const sections = [...document.querySelectorAll("main section[id]")];

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 16);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;

    if (heroParallax && !reducedMotion.matches && scrollY < 900) {
      heroParallax.style.transform = `translateY(${scrollY * 0.08}px)`;
    }

    const triggerY = header.offsetHeight + 80;
    let activeId = "projects";
    sections.forEach(sec => {
      if (sec.id !== "home" && sec.getBoundingClientRect().top <= triggerY) activeId = sec.id;
    });
    if (scrollY < 260) activeId = "";
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.nav === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll Reveal + Animated LeetCode Counter
  let leetcodeAnimated = false;
  function animateLeetcode() {
    if (leetcodeAnimated) return;
    leetcodeAnimated = true;
    const target = portfolio.leetcode.problemsSolved;
    const pct = Math.min(100, Math.round((target / portfolio.leetcode.goal) * 100));
    byId("leetcode-progress").style.width = `${pct}%`;

    const counter = byId("leetcode-count");
    if (reducedMotion.matches) {
      counter.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 950;
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      counter.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        if (entry.target.id === "bento-leetcode") animateLeetcode();
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
    document.querySelectorAll(".reveal").forEach(node => observer.observe(node));
  } else {
    document.querySelectorAll(".reveal").forEach(node => node.classList.add("is-visible"));
    animateLeetcode();
  }

  // Interactive 3D Tilt + Ambient Cursor Lighting
  const tiltCards = () => document.querySelectorAll(".tilt-card");
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    document.body.style.setProperty("--amb-x", `${e.clientX}px`);
    document.body.style.setProperty("--amb-y", `${e.clientY}px`);

    const card = e.target.closest(".tilt-card");
    if (!card || reducedMotion.matches) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    const max = parseFloat(card.dataset.tiltMax || "7");

    card.style.setProperty("--light-x", `${x}px`);
    card.style.setProperty("--light-y", `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(6px)`;
  }, { passive: true });

  tiltCards().forEach(card => {
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  // Alive Click Effects: Ripple + Electric Spark Particles + Canvas Lightning Burst
  let triggerCanvasBurst = () => {};

  document.addEventListener("click", e => {
    if (reducedMotion.matches) return;

    // Electric ripple on buttons and cards
    const surface = e.target.closest(".btn, .p-btn, .c-btn, .filter-pill, .nav-cta, .project-arrow-btn, .icon-link");
    if (surface) {
      const rect = surface.getBoundingClientRect();
      const ripple = el("span", "click-ripple");
      ripple.style.left = `${e.clientX ? e.clientX - rect.left : rect.width / 2}px`;
      ripple.style.top = `${e.clientY ? e.clientY - rect.top : rect.height / 2}px`;
      surface.append(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    }

    // Crisp spark burst on every click
    if (e.clientX || e.clientY) {
      const count = 8;
      for (let i = 0; i < count; i++) {
        const spark = el("span", "click-spark");
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const dist = 24 + Math.random() * 34;
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        spark.style.background = i % 2 === 0 ? "#22d3ee" : "#818cf8";
        document.body.append(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
      }
      triggerCanvasBurst(e.clientX, e.clientY);
    }
  });

  // Ambient 3D Node Constellation + Electric Lightning Canvas
  const canvas = byId("fx-canvas");
  if (canvas && !reducedMotion.matches) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -999, y: -999 };
    const nodes = [];
    const bolts = [];
    const NODE_COUNT = 46;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", e => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.4 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28
      });
    }

    function spawnBolt(x1, y1, x2, y2, alpha = 0.72) {
      const segments = 6;
      const pts = [{ x: x1, y: y1 }];
      for (let i = 1; i < segments; i++) {
        const t = i / segments;
        const j = 14 * Math.sin(Math.PI * t);
        pts.push({
          x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * j * 2,
          y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * j * 2
        });
      }
      pts.push({ x: x2, y: y2 });
      bolts.push({ pts, life: 1, alpha });
    }

    triggerCanvasBurst = (cx, cy) => {
      // Connect nearby nodes to the click point with brief electric arcs
      const near = nodes
        .map(n => ({ n, d: Math.hypot(n.x - cx, n.y - cy) }))
        .filter(item => item.d < 260)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      near.forEach(item => spawnBolt(cx, cy, item.n.x, item.n.y, 0.85));
    };

    let lastAmbientBolt = 0;
    function frame(time) {
      ctx.clearRect(0, 0, width, height);

      // Move & draw 3D-scaled nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * n.z;
        n.y += n.vy * n.z;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        // Subtle cursor attraction
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          n.x += (dx / dist) * 0.14;
          n.y += (dy / dist) * 0.14;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.45 * n.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${0.18 * n.z})`;
        ctx.fill();

        // Connect close pairs
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - d / 130) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Occasional subtle ambient lightning arc between close nodes
      if (time - lastAmbientBolt > 2600) {
        lastAmbientBolt = time;
        const a = nodes[Math.floor(Math.random() * nodes.length)];
        const neighbor = nodes.find(b => b !== a && Math.hypot(a.x - b.x, a.y - b.y) < 190);
        if (neighbor) spawnBolt(a.x, a.y, neighbor.x, neighbor.y, 0.38);
      }

      // Render active lightning arcs
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life -= 0.045;
        if (b.life <= 0) { bolts.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.moveTo(b.pts[0].x, b.pts[0].y);
        for (let k = 1; k < b.pts.length; k++) ctx.lineTo(b.pts[k].x, b.pts[k].y);
        ctx.strokeStyle = `rgba(34, 211, 238, ${b.life * b.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(34, 211, 238, 0.9)";
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
