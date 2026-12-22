import { WEDDING_CONFIG } from "./config.js";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Hand-crafted Odia ceremony line-art illustrations (Velvet Red & Gold palette).
 */
const ODIA_EVENT_SVGS = {
  haldi: `
    <svg viewBox="0 0 360 126" aria-hidden="true">
      <circle class="gold" cx="180" cy="60" r="38" opacity=".18"></circle>
      <path class="line" d="M136 74h88c-4 22-16 32-44 32s-40-10-44-32z"></path>
      <path class="gold" d="M148 73c12-18 52-18 64 0z"></path>
      <path class="accent" opacity=".82" d="M114 48c10-12 24-12 31 0-12 5-22 5-31 0zm132 0c-10-12-24-12-31 0 12 5 22 5 31 0z"></path>
      <g class="gold">
        <circle cx="100" cy="66" r="7"></circle>
        <circle cx="122" cy="34" r="6"></circle>
        <circle cx="260" cy="66" r="7"></circle>
        <circle cx="238" cy="34" r="6"></circle>
      </g>
      <path class="line" d="M104 94c7-24 18-40 34-50m118 50c-7-24-18-40-34-50"></path>
    </svg>
  `,
  wedding: `
    <svg viewBox="0 0 360 126" aria-hidden="true">
      <path class="gold" opacity=".18" d="M84 106h192V44l-96-28-96 28z"></path>
      <path class="line" d="M84 106h192M102 106V46h156v60M88 46h184M118 46l62-28 62 28M132 106V72m96 34V72M132 72h96"></path>
      <path class="accent" opacity=".82" d="M110 47c8 16 22 23 40 20-5-13-18-20-40-20zm140 0c-8 16-22 23-40 20 5-13 18-20 40-20z"></path>
      <path class="gold" d="M164 84c10-9 22-9 32 0-4 17-28 17-32 0z"></path>
      <circle class="gold" cx="180" cy="18" r="5"></circle>
    </svg>
  `,
  reception: `
    <svg viewBox="0 0 360 126" aria-hidden="true">
      <circle class="gold" cx="180" cy="63" r="46" opacity=".14"></circle>
      <path class="line" d="M114 96h48m-24 0v-18m-16 0c0-10 32-10 32 0h-32zm72 18h48m-24 0v-18m-16 0c0-10 32-10 32 0h-32z"></path>
      <path class="gold" d="M138 50c6 8 6 15 0 18-6-3-6-10 0-18zm84 0c6 8 6 15 0 18-6-3-6-10 0-18z"></path>
      <path class="accent" d="M168 38c8 10 16 10 24 0-6-8-18-8-24 0z"></path>
      <path class="line" d="M114 32c22 14 44 14 66 0 22 14 44 14 66 0"></path>
    </svg>
  `,
};

const qs = (sel, root = document) => root.querySelector(sel);
const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el) el.textContent = value ?? "";
};

function forceScrollTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
}

function applyTheme(theme) {
  if (!theme) return;
  const root = document.documentElement.style;
  Object.entries(theme).forEach(([key, val]) => {
    const cssKey = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    if (val) root.setProperty(`--${cssKey}`, val);
  });
}

function applyMeta(meta) {
  if (!meta) return;
  if (meta.pageTitle) document.title = meta.pageTitle;
  const desc = qs('meta[name="description"]');
  if (desc && meta.description) desc.setAttribute("content", meta.description);
  const fav = document.getElementById("site-favicon");
  if (fav && meta.favicon) fav.setAttribute("href", meta.favicon);
}

function triggerFlowerBlessings(toastMessage) {
  const colors = ["marigold", "jasmine", "gold"];
  const total = 34;

  for (let i = 0; i < total; i++) {
    const p = document.createElement("div");
    const kind = colors[i % colors.length];
    p.className = `blessing-petal ${kind}`;
    p.style.left = `${(Math.random() * 94 + 3).toFixed(2)}%`;
    p.style.borderRadius = "65% 35% 70% 30% / 50% 60% 40% 50%";
    p.style.background =
      kind === "marigold"
        ? "radial-gradient(circle at 30% 30%, #c93b52, #8c182a 70%, #590d19 100%)"
        : kind === "gold"
          ? "radial-gradient(circle at 30% 30%, #f3d58d, #d4af37 100%)"
          : "radial-gradient(circle at 30% 30%, #f7b7c2, #c94b63 75%, #8f2238 100%)";
    p.style.animationDuration = `${(3.2 + Math.random() * 2.2).toFixed(2)}s`;
    p.style.animationDelay = `${(Math.random() * 0.85).toFixed(2)}s`;
    p.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 160)}px`);
    p.style.setProperty("--spin", `${Math.round(360 + Math.random() * 480)}deg`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 6500);
  }

  const toast = document.getElementById("blessing-toast");
  if (toast && toastMessage) {
    toast.textContent = toastMessage;
    toast.classList.add("show");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3600);
  }
}

function setupBackgroundMusic(musicCfg) {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle-btn");
  if (!audio || !toggleBtn || !musicCfg?.enabled || !musicCfg.src) return null;

  audio.src = musicCfg.src;
  audio.volume = typeof musicCfg.volume === "number" ? musicCfg.volume : 0.45;
  toggleBtn.hidden = false;

  let userPaused = false;
  let hasStarted = false;

  const updateButtonUI = () => {
    const isMuted = audio.muted || audio.paused;
    toggleBtn.textContent = isMuted ? "🔇" : "🔊";
    toggleBtn.setAttribute("aria-pressed", String(isMuted));
    toggleBtn.setAttribute(
      "aria-label",
      isMuted ? musicCfg.unmuteLabel || "Play Music" : musicCfg.muteLabel || "Mute Music"
    );
    toggleBtn.classList.toggle("is-muted", isMuted);
  };

  toggleBtn.addEventListener("click", () => {
    if (audio.paused) {
      userPaused = false;
      audio.muted = false;
      audio.play().catch(() => {});
    } else {
      audio.muted = !audio.muted;
      userPaused = audio.muted;
    }
    updateButtonUI();
  });

  // Pause when switching tabs / minimizing browser; resume when returning
  document.addEventListener("visibilitychange", () => {
    if (!hasStarted) return;
    if (document.hidden) {
      audio.pause();
    } else if (!userPaused && !audio.muted) {
      audio.play().catch(() => {});
    }
    updateButtonUI();
  });

  // Also pause if user navigates away or closes the page on mobile
  window.addEventListener("pagehide", () => {
    audio.pause();
  });

  updateButtonUI();

  return {
    start() {
      hasStarted = true;
      userPaused = false;
      audio.muted = false;
      audio
        .play()
        .then(updateButtonUI)
        .catch(() => {
          updateButtonUI();
        });
    },
  };
}

function renderOpening(config, musicController) {
  const opening = document.getElementById("opening");
  if (!opening) return;

  if (!config.effects?.enableOpeningCurtain) {
    opening.remove();
    document.body.classList.remove("locked");
    return;
  }

  setText("opening-odia", config.opening.odiaLabel);
  setText("opening-kicker", config.opening.kicker);
  setText("opening-names", config.opening.coupleNames);
  setText("opening-sub", config.opening.subtitle);
  setText("opening-date", config.opening.dateLine);
  setText("opening-tap", config.opening.tapPrompt);

  const seal = document.getElementById("openInvite");
  seal.textContent = config.opening.monogram;

  const openGate = () => {
    if (opening.classList.contains("open")) return;
    musicController?.start();
    forceScrollTop();
    opening.classList.add("open");
    document.body.classList.remove("locked");
    requestAnimationFrame(forceScrollTop);
    setTimeout(() => {
      opening.setAttribute("aria-hidden", "true");
    }, 1150);
  };

  opening.addEventListener("click", openGate);
  seal.addEventListener("click", (e) => {
    e.stopPropagation();
    openGate();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !opening.classList.contains("open")) {
      openGate();
    }
  });
}

function renderHero(hero, effects, footerToast) {
  const bg = document.getElementById("hero-bg");
  if (bg && hero.backgroundImage) {
    bg.style.backgroundImage = `url("${hero.backgroundImage}")`;
    bg.style.setProperty("--hero-desktop-bg", `url("${hero.backgroundImage}")`);
    if (hero.mobileBackgroundImage) {
      bg.style.setProperty("--hero-mobile-bg", `url("${hero.mobileBackgroundImage}")`);
    }
  }

  setText("hero-odia-blessing", hero.odiaBlessing);
  setText("hero-blessing", hero.blessing);
  setText("hero-odia-title", hero.odiaTitle);
  setText("hero-kicker", hero.kicker);
  setText("hero-partner-one", hero.partnerOne);
  setText("hero-amp", hero.ampersand || "&");
  setText("hero-partner-two", hero.partnerTwo);
  setText("hero-subtitle", hero.subtitle);
  setText("hero-date", hero.dateDisplay);
  setText("hero-scroll-hint", hero.scrollHint);

  const cta = document.getElementById("hero-cta");
  cta.textContent = hero.ctaLabel;
  cta.setAttribute("href", hero.ctaHref || "#invitation");

  const blessHeroBtn = document.getElementById("hero-bless-btn");
  if (effects?.enableFlowerBlessings && hero.blessCtaLabel) {
    blessHeroBtn.textContent = hero.blessCtaLabel;
    blessHeroBtn.addEventListener("click", () => triggerFlowerBlessings(footerToast));
  } else {
    blessHeroBtn.hidden = true;
  }

  if (effects?.enableHeroParallax && bg) {
    const mqDesktop = window.matchMedia("(min-width: 700px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      if (!mqDesktop.matches || mqReduced.matches) {
        bg.style.transform = "";
        return;
      }
      const offset = Math.min(window.scrollY * 0.2, 140);
      bg.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
  }
}

function renderCouple(couple, enableTilt) {
  setText("couple-odia-kicker", couple.odiaKicker);
  setText("couple-kicker", couple.kicker);
  setText("couple-heading", couple.heading);

  const intro = document.getElementById("couple-intro");
  if (couple.intro) {
    intro.textContent = couple.intro;
  } else {
    intro.hidden = true;
  }

  const grid = document.getElementById("couple-grid");
  grid.innerHTML = "";

  couple.partners.forEach((partner) => {
    const card = document.createElement("article");
    card.className = `person-card reveal ${partner.cardClass || ""}`.trim();

    const photoWrap = document.createElement("div");
    photoWrap.className = "portrait-photo";

    const img = document.createElement("img");
    img.src = partner.image;
    img.alt = partner.alt || partner.name;
    img.loading = "lazy";
    if (partner.imagePosition) img.style.objectPosition = partner.imagePosition;
    photoWrap.appendChild(img);

    const odiaRole = document.createElement("div");
    odiaRole.className = "person-odia";
    odiaRole.textContent = partner.odiaRole || "";

    const kicker = document.createElement("div");
    kicker.className = "kicker";
    kicker.textContent = partner.role;

    const name = document.createElement("h3");
    name.textContent = partner.name;

    card.append(photoWrap, odiaRole, kicker, name);

    if (enableTilt && window.matchMedia("(pointer: fine)").matches) {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    }

    grid.appendChild(card);
  });
}

function renderCountdown(countdown) {
  setText("countdown-odia-kicker", countdown.odiaKicker);
  setText("countdown-kicker", countdown.kicker);
  setText("countdown-heading", countdown.heading);

  const container = document.getElementById("countdown-display");
  const targetMs = new Date(countdown.targetDate).getTime();

  const renderPast = () => {
    container.innerHTML = "";
    const married = document.createElement("div");
    married.className = "married";
    married.style.gridColumn = "1 / -1";
    married.textContent = countdown.pastMessage || "Just Married";
    container.appendChild(married);
  };

  if (Number.isNaN(targetMs) || Date.now() >= targetMs) {
    renderPast();
    return;
  }

  const labels = countdown.labels || {
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
  };

  const keys = ["days", "hours", "minutes", "seconds"];
  const numEls = {};

  container.innerHTML = "";
  keys.forEach((key) => {
    const unit = document.createElement("div");
    unit.className = "unit";
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = "00";
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = labels[key];
    unit.append(num, label);
    container.appendChild(unit);
    numEls[key] = num;
  });

  let timerId;
  const tick = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      clearInterval(timerId);
      renderPast();
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    numEls.days.textContent = String(Math.floor(totalSec / 86400)).padStart(2, "0");
    numEls.hours.textContent = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, "0");
    numEls.minutes.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    numEls.seconds.textContent = String(totalSec % 60).padStart(2, "0");
  };

  tick();
  timerId = setInterval(tick, 1000);
}

function renderInvitation(inv) {
  setText("invitation-odia-kicker", inv.odiaKicker);
  setText("invitation-kicker", inv.kicker);
  setText("invitation-heading", inv.heading);

  const crest = document.getElementById("crest-mark");
  if (crest) crest.hidden = !inv.showCrest;

  setText("invite-odia-header", inv.odiaHeader);

  const mantraEl = document.getElementById("invite-mantra");
  const mantraLines = (inv.mantraLines || []).filter(Boolean);
  mantraEl.innerHTML = "";
  mantraEl.hidden = mantraLines.length === 0;
  mantraLines.forEach((line) => {
    const span = document.createElement("span");
    span.textContent = line;
    mantraEl.appendChild(span);
  });

  setText("invite-copy", inv.introCopy);
  setText("invite-first", inv.firstName);

  const firstParents = document.getElementById("invite-first-parents");
  if (inv.firstParents) {
    firstParents.textContent = inv.firstParents;
    firstParents.hidden = false;
  }

  setText("invite-with", inv.withLabel);
  setText("invite-second", inv.secondName);

  const secondParents = document.getElementById("invite-second-parents");
  if (inv.secondParents) {
    secondParents.textContent = inv.secondParents;
    secondParents.hidden = false;
  }

  const gpWrap = document.getElementById("invite-grandparents");
  if (gpWrap) {
    if (inv.grandparentsNames) {
      setText("invite-grandparents-label", inv.grandparentsLabel || "");
      setText("invite-grandparents-names", inv.grandparentsNames);
      gpWrap.hidden = false;
    } else {
      gpWrap.hidden = true;
    }
  }

  setText("invite-date", inv.dateLine);
  setText("invite-venue", inv.venueLine);
  setText("invite-blessing", inv.closingLine);

  const linksEl = document.getElementById("invitation-links");
  linksEl.innerHTML = "";
  if (inv.pdfUrl) {
    const viewBtn = document.createElement("a");
    viewBtn.className = "btn";
    viewBtn.href = inv.pdfUrl;
    viewBtn.target = "_blank";
    viewBtn.rel = "noopener noreferrer";
    viewBtn.textContent = inv.viewPdfLabel;

    const dlBtn = document.createElement("a");
    dlBtn.className = "btn ghost";
    dlBtn.href = inv.pdfUrl;
    dlBtn.download = inv.downloadPdfFilename || "Invitation.pdf";
    dlBtn.textContent = inv.downloadPdfLabel;

    linksEl.append(viewBtn, dlBtn);
  } else if (inv.enablePrintPdf) {
    const printBtn = document.createElement("button");
    printBtn.type = "button";
    printBtn.id = "download-pdf-btn";
    printBtn.className = "btn";
    printBtn.textContent = inv.printPdfLabel || "Download PDF";
    printBtn.addEventListener("click", () => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      requestAnimationFrame(() => window.print());
    });
    linksEl.appendChild(printBtn);
  } else {
    linksEl.hidden = true;
  }
}

function renderCelebrations(celebrations) {
  setText("events-odia-kicker", celebrations.odiaKicker);
  setText("events-kicker", celebrations.kicker);
  setText("events-heading", celebrations.heading);

  const timeline = document.getElementById("events-timeline");
  timeline.innerHTML = "";

  celebrations.events.forEach((ev, idx) => {
    const article = document.createElement("article");
    article.className = "event reveal";

    const art = document.createElement("div");
    art.className = "event-art";
    art.innerHTML = ODIA_EVENT_SVGS[ev.icon] || ODIA_EVENT_SVGS.wedding;

    const marker = document.createElement("div");
    marker.className = "marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = ev.number || String(idx + 1);

    const odiaName = document.createElement("div");
    odiaName.className = "event-odia";
    odiaName.textContent = ev.odiaName || "";

    const title = document.createElement("h3");
    title.textContent = ev.title;

    const meta = document.createElement("div");
    meta.className = "event-meta";

    const dateP = document.createElement("p");
    dateP.textContent = ev.dateTime;

    const venueP = document.createElement("p");
    venueP.textContent = ev.venue;

    meta.append(dateP, venueP);
    article.append(art, marker, odiaName, title, meta);

    if (ev.mapUrl) {
      const link = document.createElement("a");
      link.href = ev.mapUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${ev.directionsLabel || "Get Directions"} →`;
      article.appendChild(link);
    }

    timeline.appendChild(article);
  });
}

function renderAlbumAndLightbox(album) {
  setText("album-odia-kicker", album.odiaKicker);
  setText("album-kicker", album.kicker);
  setText("album-heading", album.heading);
  setText("album-subtitle", album.subtitle);

  const grid = document.getElementById("album-grid");
  grid.innerHTML = "";

  const photos = album.photos || [];
  photos.forEach((photo, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "photo reveal";
    btn.dataset.i = String(idx);
    btn.setAttribute("aria-label", `Open photo ${idx + 1}`);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt || `Wedding album photo ${idx + 1}`;
    img.loading = idx === 0 ? "eager" : "lazy";
    if (photo.objectPosition) img.style.objectPosition = photo.objectPosition;

    btn.appendChild(img);
    grid.appendChild(btn);
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCounter = document.getElementById("lb-counter");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  let currentIndex = 0;
  let lastFocused = null;

  const updateLightbox = () => {
    const photo = photos[currentIndex];
    if (!photo) return;
    lbImg.src = photo.src;
    lbImg.alt = photo.alt || `Photo ${currentIndex + 1}`;
    lbCounter.textContent = `${currentIndex + 1} / ${photos.length}`;
  };

  const openLightbox = (index) => {
    if (!photos.length) return;
    currentIndex = (index + photos.length) % photos.length;
    lastFocused = document.activeElement;
    updateLightbox();
    lightbox.classList.add("open");
    document.body.classList.add("viewer-open");
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    document.body.classList.remove("viewer-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  const stepLightbox = (delta) => {
    if (!photos.length) return;
    currentIndex = (currentIndex + delta + photos.length) % photos.length;
    updateLightbox();
  };

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".photo");
    if (!btn) return;
    openLightbox(Number(btn.dataset.i || 0));
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(-1);
    else if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function createMiniMapSvg(venue) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 620 320");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `Illustrated map to ${venue.fullAddress || venue.name}`);

  svg.innerHTML = `
    <rect width="620" height="320" fill="#f3ead8"></rect>
    <path d="M-20 62C115 26 192 148 333 94S491 67 650 125M-12 273C104 202 207 249 298 187S481 153 644 222" fill="none" stroke="#fffcf5" stroke-width="35"></path>
    <path d="M-20 62C115 26 192 148 333 94S491 67 650 125M-12 273C104 202 207 249 298 187S481 153 644 222" fill="none" stroke="#d4af37" stroke-width="2" stroke-dasharray="9 11"></path>
    <g fill="none" stroke="#7d3640" opacity=".24"><circle cx="108" cy="245" r="38"></circle></g>
    <g class="pin" transform="translate(315 104)">
      <path d="M0-40c-20 0-34 14-34 34 0 27 34 58 34 58S34 21 34-6C34-26 20-40 0-40z" fill="#7d3640"></path>
      <circle cy="-7" r="11" fill="#f3d58d"></circle>
    </g>
  `;

  const titleText = document.createElementNS(SVG_NS, "text");
  titleText.setAttribute("x", "310");
  titleText.setAttribute("y", "249");
  titleText.setAttribute("text-anchor", "middle");
  titleText.setAttribute("fill", "#22201c");
  titleText.setAttribute("font-family", "Cormorant Garamond");
  titleText.setAttribute("font-size", "26");
  titleText.textContent = venue.mapTitle || venue.name;

  const subText = document.createElementNS(SVG_NS, "text");
  subText.setAttribute("x", "310");
  subText.setAttribute("y", "276");
  subText.setAttribute("text-anchor", "middle");
  subText.setAttribute("fill", "#7d3640");
  subText.setAttribute("font-family", "Plus Jakarta Sans");
  subText.setAttribute("font-size", "10");
  subText.setAttribute("letter-spacing", "2");
  subText.textContent = (venue.mapSubtitle || venue.address || "").toUpperCase();

  svg.append(titleText, subText);
  return svg;
}

function formatIcsUtc(dateStr) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function buildIcsContent(events) {
  const stamp = formatIcsUtc(new Date().toISOString());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Odia Heritage Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  events.forEach((ev, index) => {
    const dtStart = formatIcsUtc(ev.start);
    const dtEnd = formatIcsUtc(ev.end || ev.start);
    if (!dtStart) return;
    lines.push(
      "BEGIN:VEVENT",
      `UID:odia-wedding-${index + 1}-${dtStart}@einvite`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeIcsText(ev.title)}`,
      `LOCATION:${escapeIcsText(ev.location)}`,
      `DESCRIPTION:${escapeIcsText(ev.description)}`,
      "END:VEVENT"
    );
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

function renderVenueSection(venueCfg) {
  setText("venue-odia-kicker", venueCfg.odiaKicker);
  setText("venue-kicker", venueCfg.kicker);
  setText("venue-heading", venueCfg.heading);
  setText("venue-intro-script", venueCfg.introScript);

  const tabsEl = document.getElementById("venue-tabs");
  const gridEl = document.getElementById("venue-grid");
  tabsEl.innerHTML = "";
  gridEl.innerHTML = "";

  const venues = venueCfg.venues || [];
  const hasMultiple = venues.length > 1;
  tabsEl.hidden = !hasMultiple;

  venues.forEach((venue, index) => {
    if (hasMultiple) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "venue-tab";
      tab.role = "tab";
      tab.id = `tab-${venue.id || index}`;
      tab.setAttribute("aria-selected", index === 0 ? "true" : "false");
      tab.setAttribute("aria-controls", `panel-${venue.id || index}`);
      tab.textContent = venue.tabLabel || venue.badge || venue.name;
      tabsEl.appendChild(tab);
    }

    const card = document.createElement("article");
    card.className = "venue-card";
    card.id = `panel-${venue.id || index}`;
    if (hasMultiple) {
      card.setAttribute("role", "tabpanel");
      card.setAttribute("aria-labelledby", `tab-${venue.id || index}`);
      card.hidden = index !== 0;
    }

    const badge = document.createElement("span");
    badge.className = "venue-type";
    badge.textContent = venue.badge || "Venue";

    const title = document.createElement("h3");
    title.textContent = venue.name;

    const addr = document.createElement("p");
    addr.className = "venue-address";
    addr.textContent = venue.address || venue.fullAddress;

    const dateP = document.createElement("p");
    dateP.className = "venue-date";
    dateP.textContent = venue.dateTime;

    const miniMap = document.createElement("div");
    miniMap.className = "mini-map";
    miniMap.appendChild(createMiniMapSvg(venue));

    const actions = document.createElement("div");
    actions.className = "venue-actions";

    if (venue.mapUrl) {
      const dirLink = document.createElement("a");
      dirLink.className = "btn";
      dirLink.href = venue.mapUrl;
      dirLink.target = "_blank";
      dirLink.rel = "noopener noreferrer";
      dirLink.textContent = venueCfg.directionsLabel || "Get Directions";
      actions.appendChild(dirLink);
    }

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn ghost copy-address";
    copyBtn.dataset.address = venue.fullAddress || `${venue.name}, ${venue.address}`;
    copyBtn.textContent = venueCfg.copyAddressLabel || "Copy Address";

    copyBtn.addEventListener("click", async () => {
      const textToCopy = copyBtn.dataset.address || "";
      try {
        await navigator.clipboard.writeText(textToCopy);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = textToCopy;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      copyBtn.textContent = venueCfg.copiedAddressLabel || "Address Copied";
      setTimeout(() => {
        copyBtn.textContent = venueCfg.copyAddressLabel || "Copy Address";
      }, 2600);
    });

    actions.appendChild(copyBtn);
    card.append(badge, title, addr, dateP, miniMap, actions);
    gridEl.appendChild(card);
  });

  if (hasMultiple) {
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".venue-tab");
      if (!btn) return;
      const targetPanelId = btn.getAttribute("aria-controls");
      tabsEl.querySelectorAll(".venue-tab").forEach((t) => {
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
      gridEl.querySelectorAll(".venue-card").forEach((panel) => {
        panel.hidden = panel.id !== targetPanelId;
      });
    });
  }

  const calBtn = document.getElementById("calendar");
  const calWrap = document.getElementById("calendar-action");
  if (!venueCfg.calendarEvents?.length) {
    calWrap.hidden = true;
    return;
  }

  calBtn.textContent = venueCfg.calendarButtonLabel || "Add All Events to Calendar";
  calBtn.addEventListener("click", () => {
    const ics = buildIcsContent(venueCfg.calendarEvents);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = venueCfg.calendarFilename || "Wedding-Events.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  });
}

function renderFooter(footer, effects) {
  const img = document.getElementById("footer-photo");
  img.src = footer.photo;
  img.alt = footer.photoAlt || footer.coupleFullNames;
  if (footer.photoPosition) img.style.objectPosition = footer.photoPosition;

  setText("footer-odia-kicker", footer.odiaKicker);
  setText("footer-kicker", footer.kicker);
  setText("footer-names", footer.coupleFullNames);
  setText("footer-date", footer.dateDisplay);
  setText("footer-venue", footer.venueDisplay);
  setText("footer-compliments", footer.compliments);

  const contactsEl = document.getElementById("footer-rsvp-contacts");
  contactsEl.innerHTML = "";
  if (footer.rsvpContacts?.length) {
    contactsEl.append(`${footer.rsvpLabel || "RSVP"}: `);
    footer.rsvpContacts.forEach((contact, i) => {
      if (i > 0) contactsEl.append(" · ");
      const link = document.createElement("a");
      link.href = `tel:${contact.tel || contact.phone}`;
      link.textContent = `${contact.name} (${contact.phone})`;
      contactsEl.appendChild(link);
    });
  } else {
    contactsEl.hidden = true;
  }

  const waBtn = document.getElementById("footer-whatsapp");
  if (footer.whatsapp?.phone) {
    const msg = encodeURIComponent(footer.whatsapp.message || "");
    waBtn.href = `https://wa.me/${footer.whatsapp.phone}?text=${msg}`;
    waBtn.textContent = footer.whatsapp.label || "RSVP on WhatsApp";
  } else {
    waBtn.hidden = true;
  }

  const blessBtn = document.getElementById("bless-btn");
  if (effects?.enableFlowerBlessings) {
    blessBtn.textContent = footer.blessButtonLabel || "Shower Flower Blessings";
    blessBtn.addEventListener("click", () => triggerFlowerBlessings(footer.blessToastText));
  } else {
    blessBtn.hidden = true;
  }

  const lanternBtn = document.getElementById("lantern");
  if (effects?.enableDiyaLanterns) {
    lanternBtn.textContent = footer.lanternButtonLabel || "Light a Wish Diya";
    lanternBtn.addEventListener("click", () => {
      ["26%", "50%", "74%"].forEach((left, i) => {
        const wish = document.createElement("div");
        wish.className = "wish";
        wish.style.left = left;
        wish.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 90)}px`);
        wish.style.animationDelay = `${i * 0.35}s`;
        document.body.appendChild(wish);
        setTimeout(() => wish.remove(), 7000);
      });
    });
  } else {
    lanternBtn.hidden = true;
  }
}

function initAmbientEffects(effects) {
  // Floating velvet red & blush rose petals
  const petalsEl = qs(".petals");
  if (petalsEl && effects.enablePetals) {
    const count = effects.petalCount ?? 14;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      p.className = `petal ${i % 2 === 0 ? "marigold" : "jasmine"}`;
      const duration = 14 + Math.random() * 8;
      const scale = (0.75 + Math.random() * 0.55).toFixed(2);
      p.style.left = `${(Math.random() * 96 + 2).toFixed(2)}%`;
      p.style.animationDuration = `${duration.toFixed(2)}s`;
      p.style.animationDelay = `${(-Math.random() * duration).toFixed(2)}s`;
      p.style.transform = `scale(${scale}) rotate(${Math.round(Math.random() * 360)}deg)`;
      p.style.setProperty("--sway", `${Math.round((Math.random() - 0.5) * 160)}px`);
      petalsEl.appendChild(p);
    }
  }

  // Warm glowing temple diya embers
  const embersEl = qs(".embers");
  if (embersEl && effects.enableEmbers) {
    const count = effects.emberCount ?? 22;
    for (let i = 0; i < count; i++) {
      const ember = document.createElement("i");
      ember.className = "ember";
      ember.style.left = `${(Math.random() * 96 + 2).toFixed(2)}%`;
      ember.style.top = `${(Math.random() * 96 + 2).toFixed(2)}%`;
      ember.style.animationDelay = `${(-Math.random() * 4.2).toFixed(2)}s`;
      embersEl.appendChild(ember);
    }
  }

  // Gold-dust pointer trail + warm aura on canvas
  const canvas = document.getElementById("sparkCanvas");
  if (canvas && effects.enableSparkCursor) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = -999;
    let pointerY = -999;
    const sparks = [];
    let rafId = null;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointerX > 0 && pointerY > 0) {
        const glow = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 95);
        glow.addColorStop(0, "rgba(243, 213, 141, 0.2)");
        glow.addColorStop(1, "rgba(243, 213, 141, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 95, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.025;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(243, 213, 141, ${s.life.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (sparks.length > 0 || pointerX > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      (e) => {
        pointerX = e.clientX;
        pointerY = e.clientY;
        if (sparks.length < 36) {
          sparks.push({
            x: pointerX + (Math.random() - 0.5) * 14,
            y: pointerY + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.8,
            vy: -0.4 - Math.random() * 0.8,
            size: 1.5 + Math.random() * 2.2,
            life: 0.75,
          });
        }
        if (!rafId) rafId = requestAnimationFrame(draw);
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      pointerX = -999;
      pointerY = -999;
    });

    resize();
  }
}

function initFloatingNavAndReveals() {
  const nav = document.getElementById("floating-nav");
  const hero = document.getElementById("top");

  if (nav && hero) {
    const checkNav = () => {
      const show = window.scrollY > hero.offsetHeight * 0.72;
      nav.classList.toggle("visible", show);
    };
    window.addEventListener("scroll", checkNav, { passive: true });
    checkNav();
  }

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!reveals.length) return;

  document.querySelectorAll("section, footer").forEach((container) => {
    container.querySelectorAll(".reveal").forEach((el, index) => {
      el.style.transitionDelay = `${(index % 4) * 70}ms`;
    });
  });

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    reveals.forEach((el) => el.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function init() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  forceScrollTop();
  applyTheme(WEDDING_CONFIG.theme);
  applyMeta(WEDDING_CONFIG.meta);
  const musicController = setupBackgroundMusic(WEDDING_CONFIG.music);
  renderOpening(WEDDING_CONFIG, musicController);
  renderHero(
    WEDDING_CONFIG.hero,
    WEDDING_CONFIG.effects,
    WEDDING_CONFIG.footer.blessToastText
  );
  renderCouple(WEDDING_CONFIG.couple, WEDDING_CONFIG.effects?.enableTiltCards);
  renderCountdown(WEDDING_CONFIG.countdown);
  renderInvitation(WEDDING_CONFIG.invitation);
  renderCelebrations(WEDDING_CONFIG.celebrations);
  renderAlbumAndLightbox(WEDDING_CONFIG.album);
  renderVenueSection(WEDDING_CONFIG.venue);
  renderFooter(WEDDING_CONFIG.footer, WEDDING_CONFIG.effects);
  initAmbientEffects(WEDDING_CONFIG.effects || {});
  initFloatingNavAndReveals();
}

init();