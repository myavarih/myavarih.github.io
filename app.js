(() => {
  const THEME_KEY = "my-portfolio-theme-v2";
  const root = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const xrayToggle = document.getElementById("xray-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-section]"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const projectCount = document.getElementById("project-count");
  const copyEmailBtn = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");
  const tehranClock = document.getElementById("tehran-clock");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Paper / Midnight Blueprint Theme
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === "paper" || saved === "blueprint") {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }
    return "paper";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "blueprint" ? "#101318" : "#f3efe6");
    }
    if (themeToggle) {
      const isDark = theme === "blueprint";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to warm archival paper theme" : "Switch to dark blueprint theme"
      );
    }
  }

  applyTheme(getPreferredTheme());

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "blueprint" ? "paper" : "blueprint";
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  /* ------------------------------------------------------------------------
     2. Architectural Blueprint X-Ray Overlay (Shortcut: X)
     ------------------------------------------------------------------------ */
  function toggleXray() {
    const enabled = body.classList.toggle("xray-mode");
    if (xrayToggle) {
      xrayToggle.setAttribute("aria-pressed", String(enabled));
    }
  }

  if (xrayToggle) {
    xrayToggle.addEventListener("click", toggleXray);
  }

  /* ------------------------------------------------------------------------
     3. Live Tehran Local Clock
     ------------------------------------------------------------------------ */
  function updateClock() {
    if (!tehranClock) {
      return;
    }
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tehran",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      tehranClock.textContent = `Tehran ${formatted} IRST`;
      tehranClock.setAttribute("datetime", now.toISOString());
    } catch {
      tehranClock.textContent = "Tehran, Iran";
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     4. Mobile Navigation & Scrollspy
     ------------------------------------------------------------------------ */
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute("data-section") || ""))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            for (const link of navLinks) {
              link.classList.toggle("is-current", link.getAttribute("data-section") === activeId);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    for (const section of sections) {
      navObserver.observe(section);
    }
  }

  /* ------------------------------------------------------------------------
     5. Project Category Filter
     ------------------------------------------------------------------------ */
  function applyFilter(category) {
    let visibleCount = 0;
    for (const card of projectCards) {
      const categories = (card.getAttribute("data-categories") || "").split(/\s+/).filter(Boolean);
      const matches = category === "all" || categories.includes(category);
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        visibleCount += 1;
      }
    }

    for (const btn of filterButtons) {
      const active = btn.getAttribute("data-filter") === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    }

    if (projectCount) {
      projectCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive SmartFinance L0-L4 Cascade Explainer
     ------------------------------------------------------------------------ */
  const cascadeList = document.getElementById("cascade-steps");
  const cascadeDetail = document.getElementById("cascade-detail");
  const TIER_COPY = [
    "<strong>L0 User Rules:</strong> Explicit merchant & category overrides defined by the user resolve immediately on-device with zero network calls.",
    "<strong>L1 Deterministic Rules:</strong> Regex and structured bank-SMS patterns classify standard Iranian bank transfers and bills locally.",
    "<strong>L2 Local Dictionary:</strong> Fast on-device Persian/English merchant dictionary resolves frequent recurring payees offline.",
    "<strong>L3 pgvector kNN:</strong> Semantic nearest-neighbor lookup in the Python AI service matches unseen merchant descriptions via embeddings.",
    "<strong>L4 Cloud LLM Fallback:</strong> Only PII-scrubbed, anonymized snippets reach the cloud LLM when local and vector tiers stay below confidence.",
  ];

  if (cascadeList && cascadeDetail) {
    const tierItems = Array.from(cascadeList.querySelectorAll("li"));
    cascadeList.addEventListener("click", (event) => {
      const btn = event.target instanceof Element ? event.target.closest(".cascade-btn") : null;
      if (!btn) {
        return;
      }
      const li = btn.closest("li");
      const tier = Number(li ? li.getAttribute("data-tier") : 0);
      for (const item of tierItems) {
        const isCurrent = item === li;
        item.classList.toggle("is-active", isCurrent);
        const itemBtn = item.querySelector(".cascade-btn");
        if (itemBtn) {
          itemBtn.setAttribute("aria-pressed", String(isCurrent));
        }
      }
      cascadeDetail.innerHTML = TIER_COPY[tier] || TIER_COPY[0];
    });
  }

  /* ------------------------------------------------------------------------
     7. Interactive Engineering System Map (Hero)
     ------------------------------------------------------------------------ */
  const mapEl = document.getElementById("system-map");
  const mapReset = document.getElementById("map-reset");
  const mapReadout = document.getElementById("map-readout");
  const DOMAIN_INFO = {
    backend: {
      label: "Go & SRE",
      summary: "SmartFinance API, SRE-Hands-On (K8s/ArgoCD), Agha Ansari & PetYar.",
    },
    ai: {
      label: "AI & ML",
      summary: "CLIP-LoRA (ViT-B/16), SmartFinance pgvector/ONNX, ASVspoof & NNGraphDSL.",
    },
    apps: {
      label: "Native Apps",
      summary: "RadioComp (Kotlin Compose + 9-crate Rust) & SmartFinance Flutter/SQLCipher.",
    },
    games: {
      label: "Godot Games",
      summary: "BlinkShot — 2D pixel-art action-platformer in active development in Godot 4.8.",
    },
  };

  if (mapEl && mapReadout) {
    const nodes = Array.from(mapEl.querySelectorAll(".map-node"));
    const wires = Array.from(mapEl.querySelectorAll(".wire"));

    function highlightDomain(domain) {
      for (const node of nodes) {
        node.classList.toggle("is-active", node.getAttribute("data-domain") === domain);
      }
      for (const wire of wires) {
        wire.classList.toggle("is-hot", wire.getAttribute("data-wire") === domain);
      }
      const info = DOMAIN_INFO[domain];
      if (info) {
        mapReadout.innerHTML = `<span><strong>${info.label}:</strong> ${info.summary}</span><a href="#projects" class="map-jump">Jump &darr;</a>`;
      } else {
        mapReadout.innerHTML = `<span><strong>All Domains:</strong> 6 featured systems across Go, PyTorch, Rust/Kotlin, Flutter &amp; Godot.</span><a href="#projects" class="map-jump">View &darr;</a>`;
      }
    }

    for (const node of nodes) {
      const domain = node.getAttribute("data-domain") || "";
      const filter = node.getAttribute("data-filter") || "all";

      node.addEventListener("mouseenter", () => {
        for (const wire of wires) {
          if (wire.getAttribute("data-wire") === domain) {
            wire.classList.add("is-hot");
          }
        }
      });

      node.addEventListener("mouseleave", () => {
        const activeNode = nodes.find((n) => n.classList.contains("is-active"));
        const activeDomain = activeNode ? activeNode.getAttribute("data-domain") : "";
        for (const wire of wires) {
          wire.classList.toggle("is-hot", wire.getAttribute("data-wire") === activeDomain);
        }
      });

      node.addEventListener("click", () => {
        highlightDomain(domain);
        applyFilter(filter);
        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });
    }

    if (mapReset) {
      mapReset.addEventListener("click", () => {
        highlightDomain("");
        applyFilter("all");
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Quick Command Palette (Shortcut: / or Cmd/Ctrl+K)
     ------------------------------------------------------------------------ */
  const cmdOpen = document.getElementById("cmd-open");
  const cmdClose = document.getElementById("cmd-close");
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  async function copyEmail() {
    const email = "myavarih@gmail.com";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        if (copyEmailBtn) {
          const prev = copyEmailBtn.textContent;
          copyEmailBtn.textContent = "Copied!";
          window.setTimeout(() => {
            copyEmailBtn.textContent = prev;
          }, 2000);
        }
        if (copyStatus) {
          copyStatus.textContent = `Copied ${email} to clipboard.`;
        }
        return;
      }
    } catch {
      // Fallback to mailto.
    }
    window.location.href = `mailto:${email}`;
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", copyEmail);
  }

  const COMMANDS = [
    { label: "Jump to Selected Work", hint: "#projects", run: () => { window.location.hash = "projects"; } },
    { label: "Jump to Research & Compilers", hint: "#research", run: () => { window.location.hash = "research"; } },
    { label: "Jump to Technical Stack", hint: "#skills", run: () => { window.location.hash = "skills"; } },
    { label: "Jump to Background", hint: "#background", run: () => { window.location.hash = "background"; } },
    { label: "Toggle Paper / Midnight Blueprint Theme", hint: "theme", run: toggleTheme },
    { label: "Toggle Architectural Grid Overlay", hint: "X", run: toggleXray },
    { label: "Copy Email (myavarih@gmail.com)", hint: "clipboard", run: copyEmail },
    { label: "Open GitHub (@myavarih)", hint: "external", run: () => window.open("https://github.com/myavarih", "_blank", "noopener,noreferrer") },
    { label: "Open Resume / CV (PDF)", hint: "pdf", run: () => window.open("resume.pdf", "_blank", "noopener,noreferrer") },
  ];

  function closePalette() {
    if (cmdBackdrop) {
      cmdBackdrop.hidden = true;
    }
  }

  function renderCommands(query) {
    if (!cmdList) {
      return;
    }
    const q = query.trim().toLowerCase();
    const matches = COMMANDS.filter(
      (cmd) => !q || cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)
    );
    cmdList.innerHTML = "";
    for (const cmd of matches) {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cmd-item";
      button.innerHTML = `<span>${cmd.label}</span><span>${cmd.hint}</span>`;
      button.addEventListener("click", () => {
        closePalette();
        cmd.run();
      });
      li.appendChild(button);
      cmdList.appendChild(li);
    }
  }

  function openPalette() {
    if (!cmdBackdrop || !cmdInput) {
      return;
    }
    cmdBackdrop.hidden = false;
    cmdInput.value = "";
    renderCommands("");
    cmdInput.focus();
  }

  if (cmdOpen) {
    cmdOpen.addEventListener("click", openPalette);
  }
  if (cmdClose) {
    cmdClose.addEventListener("click", closePalette);
  }
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", (event) => {
      if (event.target === cmdBackdrop) {
        closePalette();
      }
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      renderCommands(cmdInput.value);
    });
  }

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      (target instanceof HTMLElement && target.isContentEditable);

    if (event.key === "Escape" && cmdBackdrop && !cmdBackdrop.hidden) {
      closePalette();
      return;
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdBackdrop && !cmdBackdrop.hidden) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (isTyping) {
      return;
    }

    if (event.key === "/") {
      event.preventDefault();
      openPalette();
    } else if (event.key.toLowerCase() === "x") {
      toggleXray();
    }
  });
})();
