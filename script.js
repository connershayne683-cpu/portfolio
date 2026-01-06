/* eslint-disable no-console */

const STORAGE = {
  theme: "portfolio.theme",
  filter: "portfolio.filter",
};

function qs(sel, root = document) {
  return root.querySelector(sel);
}

function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function setTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE.theme, next);
  } catch {
    // ignore
  }
}

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE.theme);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function tagChip(label) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = label;
  return chip;
}

function coloredChip(label) {
  const map = {
    AutoCAD: "accent",
    Inventor: "cyan",
    FreeCAD: "green",
    Automation: "accent",
    Drawings: "cyan",
    Assembly: "green",
    BOM: "accent",
  };
  const chip = tagChip(label);
  const style = map[label];
  if (style) chip.classList.add(style);
  return chip;
}

const PROJECTS = [
  {
    id: "acad-detailing",
    title: "AutoCAD Mechanical — dimensioned part + manufacturing notes",
    focus: ["autocad"],
    tools: ["AutoCAD", "Drawings"],
    summary:
      "A clean, readable print optimized for fast review: consistent layers, callouts, tolerances, and a title block with revision discipline.",
    bullets: [
      "Set up layer/linetype standards and kept lineweights consistent.",
      "Added critical dimensions and tolerance notes for prototype review.",
      "Prepared a sheet layout with title block and revision tracking.",
    ],
    evidence: "Replace with your exported sheet screenshot + PDF link later.",
  },
  {
    id: "inventor-assembly",
    title: "Inventor — assembly refinement with interference checks",
    focus: ["inventor"],
    tools: ["Inventor", "Assembly", "BOM"],
    summary:
      "Multi-part assembly workflow: mate strategy, fit validation, and export-ready deliverables for prototype build.",
    bullets: [
      "Built a stable assembly constraint strategy to reduce rebuild issues.",
      "Ran interference checks and iterated clearances where needed.",
      "Produced an assembly view with callouts and BOM-ready metadata.",
    ],
    evidence: "Replace with assembly screenshot(s) and a BOM capture.",
  },
  {
    id: "freecad-parametric",
    title: "FreeCAD — parametric model driven by constraints",
    focus: ["freecad"],
    tools: ["FreeCAD", "Automation"],
    summary:
      "Parametric part modeling designed for iteration: constraints first, named parameters, and rebuild-safe edits for quick changes.",
    bullets: [
      "Organized parameters so design changes propagate predictably.",
      "Used constraints to keep geometry robust during iterations.",
      "Prepared views suitable for downstream drawings/exports.",
    ],
    evidence: "Replace with a screenshot showing constraints/parameters panel.",
  },
  {
    id: "automation-exports",
    title: "CAD automation — batch exports + naming/revision hygiene",
    focus: ["automation", "autocad", "freecad", "inventor"],
    tools: ["Automation"],
    summary:
      "A repeatable workflow mindset: reduce manual steps, standardize naming, and keep revisions traceable across exports.",
    bullets: [
      "Designed conventions: part numbers, file naming, and revision tags.",
      "Automated repetitive tasks (exports, conversions, drawing generation).",
      "Focused on faster iteration while keeping deliverables consistent.",
    ],
    evidence: "Optional: add a small script snippet later (Python/JS).",
  },
];

const SKILLS = [
  "AutoCAD Mechanical",
  "Autodesk Inventor",
  "FreeCAD",
  "SolidWorks",
  "Parametric Modeling",
  "Assemblies",
  "Technical Drawings",
  "BOM / Documentation",
  "Python (Automation)",
  "C/C++",
  "Java",
  "SQL (MySQL/Oracle/SQL Server)",
  "Git / Linux",
  "Algorithms",
  "AI/ML Foundations",
];

function renderSkills() {
  const el = qs("#skillsTags");
  if (!el) return;
  el.innerHTML = "";
  for (const s of SKILLS) {
    const li = document.createElement("li");
    li.textContent = s;
    el.appendChild(li);
  }
}

function renderProjects(list) {
  const grid = qs("#projectCards");
  if (!grid) return;
  grid.innerHTML = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.innerHTML =
      "<h3>No matches</h3><p class=\"muted\">Try clearing the filter or using fewer search terms.</p>";
    grid.appendChild(empty);
    return;
  }

  for (const p of list) {
    const card = document.createElement("article");
    card.className = "card project-card reveal";
    card.setAttribute("data-focus", p.focus.join(" "));

    const inner = document.createElement("div");
    inner.className = "project-inner";

    const top = document.createElement("div");
    top.className = "project-top";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = p.title;

    const meta = document.createElement("div");
    meta.className = "project-meta";
    for (const t of p.tools) meta.appendChild(coloredChip(t));

    top.appendChild(title);
    top.appendChild(meta);

    const summary = document.createElement("p");
    summary.className = "project-desc";
    summary.textContent = p.summary;

    const ul = document.createElement("ul");
    ul.className = "project-points";
    for (const b of p.bullets) {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    }

    inner.appendChild(top);
    inner.appendChild(summary);
    inner.appendChild(ul);

    const footer = document.createElement("div");
    footer.className = "project-footer";

    const evidence = document.createElement("span");
    evidence.className = "muted";
    evidence.textContent = p.evidence;

    const badge = document.createElement("span");
    badge.className = "chip";
    badge.textContent = "Case study";

    footer.appendChild(evidence);
    footer.appendChild(badge);

    card.appendChild(inner);
    card.appendChild(footer);
    grid.appendChild(card);
  }

  // Re-run reveal on newly created cards
  setupReveal();
}

function normalized(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function applyFilterState(filter, query) {
  const f = filter || "all";
  const q = normalized(query);

  let list = PROJECTS;
  if (f !== "all") list = list.filter((p) => p.focus.includes(f));

  if (q) {
    list = list.filter((p) => {
      const hay = normalized([p.title, p.summary, ...(p.tools || []), ...(p.bullets || [])].join(" "));
      return hay.includes(q);
    });
  }

  renderProjects(list);

  // Save state
  try {
    localStorage.setItem(STORAGE.filter, JSON.stringify({ filter: f, query: q }));
  } catch {
    // ignore
  }
}

function restoreFilterState() {
  try {
    const raw = localStorage.getItem(STORAGE.filter);
    if (!raw) return { filter: "all", query: "" };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { filter: "all", query: "" };
    const filter = typeof parsed.filter === "string" ? parsed.filter : "all";
    const query = typeof parsed.query === "string" ? parsed.query : "";
    return { filter, query };
  } catch {
    return { filter: "all", query: "" };
  }
}

function setupFilters() {
  const segs = qsa(".segmented .seg");
  const search = qs("#projectSearch");
  const { filter, query } = restoreFilterState();

  if (search) search.value = query || "";

  function setSelected(next) {
    for (const b of segs) {
      const is = b.dataset.filter === next;
      b.setAttribute("aria-selected", String(is));
    }
  }

  setSelected(filter);
  applyFilterState(filter, query);

  for (const b of segs) {
    b.addEventListener("click", () => {
      const next = b.dataset.filter || "all";
      setSelected(next);
      applyFilterState(next, search ? search.value : "");
    });
  }

  if (search) {
    search.addEventListener("input", () => {
      const current = segs.find((b) => b.getAttribute("aria-selected") === "true")?.dataset.filter || "all";
      applyFilterState(current, search.value);
    });
  }
}

function setupCopyTemplate() {
  const btn = qs("#copyTemplate");
  const area = qs("textarea.template");
  const status = qs("#copyStatus");
  if (!btn || !area) return;

  btn.addEventListener("click", async () => {
    const text = area.value || "";
    try {
      await navigator.clipboard.writeText(text);
      if (status) status.textContent = "Copied.";
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = "Copy template";
        if (status) status.textContent = "";
      }, 1200);
    } catch {
      // Fallback
      area.focus();
      area.select();
      const ok = document.execCommand("copy");
      if (status) status.textContent = ok ? "Copied." : "Copy failed—select text and copy manually.";
    }
  });
}

function setupToTop() {
  const btn = qs("#toTop");
  if (!btn) return;

  function update() {
    const show = window.scrollY > 600;
    btn.classList.toggle("show", show);
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupNav() {
  const toggle = qs("#navToggle");
  const nav = qs("#primaryNav");
  if (!toggle || !nav) return;

  function close() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  function open() {
    nav.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  }

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    if (expanded) close();
    else open();
  });

  // Close on link click (mobile)
  qsa("a", nav).forEach((a) => {
    a.addEventListener("click", () => close());
  });

  // Close on Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function setupThemeToggle() {
  const btn = qs("#themeToggle");
  setTheme(getPreferredTheme());
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(current === "dark" ? "light" : "dark");
  });
}

let revealObserver = null;
function setupReveal() {
  // mark all sections/cards as revealable
  qsa(".section, .hero, .project-card, .card, .shot").forEach((el) => el.classList.add("reveal"));

  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  qsa(".reveal").forEach((el) => revealObserver.observe(el));
}

function setupLightbox() {
  const lb = qs("#lightbox");
  const img = qs("#lightboxImg");
  const caption = qs("#lightboxCaption");
  if (!lb || !img || !caption) return;

  const openables = qsa("img[data-lightbox]");
  let lastFocus = null;

  function open(src, cap) {
    lastFocus = document.activeElement;
    img.src = src;
    img.alt = cap || "Image preview";
    caption.textContent = cap || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = qs("[data-close='true']", lb);
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    img.src = "";
    caption.textContent = "";
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  openables.forEach((el) => {
    el.addEventListener("click", () => {
      const src = el.getAttribute("src");
      const cap = el.getAttribute("data-lightbox") || el.getAttribute("alt") || "";
      if (src) open(src, cap);
    });
  });

  lb.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target instanceof HTMLElement && target.dataset.close === "true") close();
  });

  window.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
  });
}

function setYear() {
  const y = qs("#year");
  if (y) y.textContent = String(new Date().getFullYear());
}

function boot() {
  setYear();
  setupThemeToggle();
  renderSkills();
  setupNav();
  setupFilters();
  setupCopyTemplate();
  setupToTop();
  setupLightbox();
  setupReveal();
}

document.addEventListener("DOMContentLoaded", boot);
