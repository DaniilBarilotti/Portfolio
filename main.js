(function () {
  "use strict";

  /* ---------- texts ---------- */
  var I18N = {
    "en": {
      "meta.title": "Daniil Barilotti — Portfolio",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contacts": "Contact",
      "hero.tagline": "IT & software development, with a foundation in cybersecurity.",
      "about.title": "Who I am & where I study.",
      "about.text": "I study cybersecurity at V. N. Karazin National University and build software with React, TypeScript and Python, alongside networking and Linux fundamentals. My projects cover web interfaces, API integration and usable security dashboards.",
      "edu.role": "Cybersecurity, 4th year",
      "skills.title": "What I work with.",
      "skills.front": "Frontend",
      "skills.sec": "Security",
      "skills.tools": "Tools",
      "projects.title": "Selected work.",
      "projects.all": "View all on GitHub",
      "proj.view": "Source code",
      "proj.live": "Open demo",
      "proj.details": "Project details",
      "course.title": "Academic & professional training.",
      "course.c1.t": "Cryptography",
      "course.c1.d": "Complexity analysis of DSA, RSA and elliptic-curve algorithms; discrete logarithm on elliptic curves.",
      "course.c2.t": "Computer networks",
      "course.c2.d": "OSI model, IP subnetting, TCP/UDP, NAT and routing.",
      "course.c3.t": "Information transmission theory",
      "course.c3.d": "Signal distance metrics, multichannel systems and error analysis.",
      "course.c4.t": "Mate Academy, Frontend",
      "course.c4.d": "Completed the Front-end developer profession: 334+ hands-on tasks covering HTML, CSS, JavaScript, TypeScript, React and Redux. Issued Jan 10, 2026.",
      "lang.title": "Languages I speak.",
      "lang.native": "Native",
      "lang.uk": "Ukrainian",
      "lang.ru": "Russian",
      "lang.en": "English",
      "lang.de": "German",
      "lang.de.lvl": "B2 (course in progress)",
      "motiv.quote": "I want to build products people can trust — secure by design and crafted down to the smallest detail.",
      "game.title": "Access code",
      "game.sub": "Repeat the sequence of flashes. Each level the code grows. Can you reach 10?",
      "game.idle": "Press “Start” to break into the system.",
      "game.start": "Start",
      "game.restart": "Restart",
      "game.again": "Play again",
      "game.watch": "Watch closely…",
      "game.your": "Your turn, level",
      "game.right": "Correct",
      "game.win": "System cracked! All 10 levels cleared.",
      "game.lose": "Access denied at level",
      "game.code": "Code:",
      "game.repeat": "repeat it on the tiles, level",
      "contacts.title": "Let’s connect",
      "contacts.lead": "Based in Hannover, Germany. Open to junior software and IT roles, internships and IT-support opportunities.",
      "footer.tag": "Cybersecurity, software & IT",
      "skip": "Skip to projects",
      "nav.menu": "Menu",
      "nav.education": "Education",
      "theme.label": "Colours",
      "theme.mode": "Mode",
      "theme.accent": "Accent colour",
      "theme.dark": "Dark",
      "theme.light": "Light",
      "hero.projects": "Explore projects",
      "proj.intro": "Source code, scope and demos in one place.",
      "proj.filter": "Filter projects",
      "proj.shown": "projects shown",
      "f.all": "All projects",
      "f.featured": "Featured",
      "f.security": "Security",
      "f.react": "React",
      "f.games": "Games",
      "f.telegram": "Telegram",
      "f.design": "Layout & design",
      "skill.responsive": "Responsive design",
      "skill.motion": "UI & animation",
      "skill.crypto": "Cryptography (RSA / ECC)",
      "skill.net": "Networking (OSI / TCP-IP)",
      "skill.nat": "NAT & routing",
      "skill.pki": "Hashing & PKI",
      "skill.llm": "Prompt injection / LLM security",
      "edu.name": "V. N. Karazin National University",
      "edu.when": "2023–2027",
      "mate.when": "January 2026",
      "intern.when": "29 June–19 July 2026",
      "intern.t": "University internship at DevBrother",
      "intern.d": "Frontend contribution to the team project PromptGuard: chat, guardrail statuses, incident UI and API integration.",
      "intern.link": "See PromptGuard UI",
      "contacts.copy": "Copy email",
      "contacts.copied": "Email copied",
      "contacts.manual": "Select the address to copy",
      "docs.cv": "CV",
      "docs.portfolio": "Project portfolio",
      "docs.pdf": "PDF, German",
      "docs.pdfEn": "PDF, English",
      "docs.web": "Web version, German"
    },
    "de": {
      "meta.title": "Daniil Barilotti — Portfolio",
      "nav.about": "Über mich",
      "nav.skills": "Skills",
      "nav.projects": "Projekte",
      "nav.contacts": "Kontakt",
      "hero.tagline": "IT- und Softwareentwicklung mit einem Fundament in Cybersicherheit.",
      "about.title": "Wer ich bin & wo ich studiere.",
      "about.text": "Ich studiere Cybersicherheit an der Nationalen W.-N.-Karasin-Universität und entwickle Software mit React, TypeScript und Python, dazu Grundlagen in Netzwerken und Linux. Meine Projekte behandeln Weboberflächen, API-Anbindung und verständliche Sicherheits-Dashboards.",
      "edu.role": "Cybersicherheit, 4. Jahr",
      "skills.title": "Womit ich arbeite.",
      "skills.front": "Frontend",
      "skills.sec": "Sicherheit",
      "skills.tools": "Tools",
      "projects.title": "Ausgewählte Projekte.",
      "projects.all": "Alle auf GitHub ansehen",
      "proj.view": "Quellcode",
      "proj.live": "Demo öffnen",
      "proj.details": "Projektdetails",
      "course.title": "Akademische & berufliche Ausbildung.",
      "course.c1.t": "Kryptografie",
      "course.c1.d": "Komplexitätsanalyse von DSA, RSA und Elliptische-Kurven-Algorithmen; diskreter Logarithmus auf elliptischen Kurven.",
      "course.c2.t": "Rechnernetze",
      "course.c2.d": "OSI-Modell, IP-Subnetting, TCP/UDP, NAT und Routing.",
      "course.c3.t": "Theorie der Informationsübertragung",
      "course.c3.d": "Signalabstandsmetriken, Mehrkanalsysteme und Fehleranalyse.",
      "course.c4.t": "Mate Academy, Frontend",
      "course.c4.d": "Frontend-Entwickler-Profession abgeschlossen: 334+ praktische Aufgaben zu HTML, CSS, JavaScript, TypeScript, React und Redux. Ausgestellt am 10. Januar 2026.",
      "lang.title": "Sprachen, die ich spreche.",
      "lang.native": "Muttersprache",
      "lang.uk": "Ukrainisch",
      "lang.ru": "Russisch",
      "lang.en": "Englisch",
      "lang.de": "Deutsch",
      "lang.de.lvl": "B2 (Kurs läuft)",
      "motiv.quote": "Ich will Produkte bauen, denen Menschen vertrauen — sicher von Grund auf und bis ins kleinste Detail durchdacht.",
      "game.title": "Zugangscode",
      "game.sub": "Wiederhole die Abfolge der Blitze. Mit jedem Level wird der Code länger. Schaffst du 10?",
      "game.idle": "Drücke „Start“, um ins System einzudringen.",
      "game.start": "Start",
      "game.restart": "Neu starten",
      "game.again": "Nochmal spielen",
      "game.watch": "Gut aufpassen…",
      "game.your": "Du bist dran, Level",
      "game.right": "Richtig",
      "game.win": "System geknackt! Alle 10 Level geschafft.",
      "game.lose": "Zugriff verweigert auf Level",
      "game.code": "Code:",
      "game.repeat": "wiederhole ihn auf den Kacheln, Level",
      "contacts.title": "Lass uns vernetzen",
      "contacts.lead": "In Hannover, Deutschland. Offen für Junior-Stellen in Softwareentwicklung und IT, Praktika und IT-Support.",
      "footer.tag": "Cybersicherheit, Software & IT",
      "skip": "Zu den Projekten",
      "nav.menu": "Menü",
      "nav.education": "Ausbildung",
      "theme.label": "Farben",
      "theme.mode": "Modus",
      "theme.accent": "Akzentfarbe",
      "theme.dark": "Dunkel",
      "theme.light": "Hell",
      "hero.projects": "Projekte ansehen",
      "proj.intro": "Quellcode, Projektumfang und Demos an einem Ort.",
      "proj.filter": "Projekte filtern",
      "proj.shown": "Projekte angezeigt",
      "f.all": "Alle Projekte",
      "f.featured": "Hervorgehoben",
      "f.security": "Sicherheit",
      "f.react": "React",
      "f.games": "Spiele",
      "f.telegram": "Telegram",
      "f.design": "Layout & Design",
      "skill.responsive": "Responsives Design",
      "skill.motion": "UI & Animation",
      "skill.crypto": "Kryptografie (RSA / ECC)",
      "skill.net": "Netzwerke (OSI / TCP-IP)",
      "skill.nat": "NAT & Routing",
      "skill.pki": "Hashing & PKI",
      "skill.llm": "Prompt Injection / LLM-Sicherheit",
      "edu.name": "Nationale W.-N.-Karasin-Universität",
      "edu.when": "2023–2027",
      "mate.when": "Januar 2026",
      "intern.when": "29. Juni–19. Juli 2026",
      "intern.t": "Hochschulpraktikum bei DevBrother",
      "intern.d": "Frontend-Beitrag zum Teamprojekt PromptGuard: Chat, Guardrail-Status, Vorfallübersicht und API-Anbindung.",
      "intern.link": "PromptGuard UI ansehen",
      "contacts.copy": "E-Mail kopieren",
      "contacts.copied": "E-Mail kopiert",
      "contacts.manual": "Adresse zum Kopieren markieren",
      "docs.cv": "Lebenslauf",
      "docs.portfolio": "Projektportfolio",
      "docs.pdf": "PDF, Deutsch",
      "docs.pdfEn": "PDF, Englisch",
      "docs.web": "Webversion, Deutsch"
    }
  };

  /* ---------- projects ---------- */
  // groups: keys of the filters in FILTERS; image: file in projects/img, or one per language.
  var PROJECTS = [
    {
      "id": "scanner",
      "name": "Security Headers Scanner",
      "color": "#5b7dff",
      "image": "scanner.jpg",
      "groups": [
        "security",
        "react"
      ],
      "tags": [
        "React",
        "TypeScript",
        "Security"
      ],
      "live": "https://security-headers-scanner.vercel.app",
      "url": "https://github.com/DaniilBarilotti/security-headers-scanner",
      "details": "projects/security-headers-scanner.html",
      "labels": {
        "en": "Personal project, web security",
        "de": "Eigenes Projekt, Websicherheit"
      },
      "desc": {
        "en": "Grades the HTTP security headers a site sends and shows the header that closes each gap. The scan runs in a serverless function hardened against SSRF: private ranges, DNS rebinding and redirect hops are all checked.",
        "de": "Bewertet die HTTP-Sicherheitsheader einer Website und zeigt zu jeder Lücke den passenden Header. Der Scan läuft in einer Serverless-Funktion mit SSRF-Schutz: private Adressbereiche, DNS-Rebinding und Weiterleitungen werden geprüft."
      }
    },
    {
      "id": "lancheck",
      "name": "lancheck",
      "color": "#d9534f",
      "image": "lancheck.jpg",
      "groups": [
        "security"
      ],
      "tags": [
        "Python",
        "Networking",
        "Security"
      ],
      "url": "https://github.com/DaniilBarilotti/lancheck",
      "details": "projects/lancheck.html",
      "labels": {
        "en": "Personal project, network security",
        "de": "Eigenes Projekt, Netzwerksicherheit"
      },
      "desc": {
        "en": "Checks a home or small office network and explains the result in plain words: which devices are there, what they expose and which ports the router forwards. Python standard library only, reports in English and German, 49 tests.",
        "de": "Prüft ein Heim- oder kleines Büronetz und erklärt das Ergebnis in einfachen Worten: welche Geräte da sind, was sie anbieten und welche Ports der Router weiterleitet. Nur Python-Standardbibliothek, Berichte auf Deutsch und Englisch, 49 Tests."
      }
    },
    {
      "id": "dacha",
      "name": "Cozy Dacha",
      "color": "#f0a53a",
      "image": {
        "en": "dacha-banner-en.jpg",
        "de": "dacha-banner-de.jpg"
      },
      "groups": [
        "games",
        "telegram"
      ],
      "featured": true,
      "tags": [
        "JavaScript",
        "Canvas",
        "Capacitor"
      ],
      "live": "https://cozy-dacha.vercel.app",
      "details": "projects/cozy-dacha.html",
      "labels": {
        "en": "Personal project, playable in the browser",
        "de": "Eigenes Projekt, im Browser spielbar"
      },
      "desc": {
        "en": "A cozy idle game for Android, the web and Telegram: 50 levels in 10 languages. Python scripts draw all the pixel art and the music is synthesized with Web Audio; a Telegram bot on Vercel handles reminders and server-checked Stars payments; 65 automated tests and an economy simulator keep it in shape. Source code stays private.",
        "de": "Gemütliches Idle-Spiel für Android, Browser und Telegram: 50 Level in 10 Sprachen. Python-Skripte zeichnen die gesamte Pixel-Art, die Musik entsteht mit Web Audio; ein Telegram-Bot auf Vercel übernimmt Erinnerungen und serverseitig geprüfte Stars-Zahlungen; 65 automatisierte Tests und eine Ökonomie-Simulation sichern es ab. Quellcode privat."
      }
    },
    {
      "id": "atlas",
      "name": "My Atlas",
      "color": "#35c39a",
      "image": "atlas-globe.jpg",
      "groups": [
        "telegram"
      ],
      "featured": true,
      "tags": [
        "JavaScript",
        "three.js",
        "Supabase"
      ],
      "live": "https://myatlas-map.vercel.app",
      "details": "projects/my-atlas.html",
      "labels": {
        "en": "Personal project, public demo",
        "de": "Eigenes Projekt, öffentliche Demo"
      },
      "desc": {
        "en": "An interactive 3D globe for marking visited countries and regions, with travel stats, Wikipedia facts and geography mini-games. Accounts sync through Supabase with row-level security; in Telegram it runs as a Mini App. Public demo; source code stays private.",
        "de": "Interaktiver 3D-Globus zum Markieren besuchter Länder und Regionen, mit Reisestatistik, Wikipedia-Fakten und Geografie-Minispielen. Konten synchronisieren über Supabase mit Row Level Security; in Telegram läuft er als Mini App. Öffentliche Demo; Quellcode privat."
      }
    },
    {
      "id": "mood",
      "name": "Mood Calendar",
      "color": "#f07043",
      "image": "mood.jpg",
      "groups": [
        "telegram"
      ],
      "tags": [
        "JavaScript",
        "Supabase",
        "Telegram"
      ],
      "live": "https://moodcal.vercel.app",
      "url": "https://github.com/DaniilBarilotti/moodcal",
      "labels": {
        "en": "Personal project, source on GitHub",
        "de": "Eigenes Projekt, Quellcode auf GitHub"
      },
      "desc": {
        "en": "A private mood diary: log each day with your own marks, sleep and energy, then see what lifts your mood: tag effects, weekday trends and a year in pixels. Data stays per user, in Supabase with row-level security or in Telegram cloud storage when opened as a Mini App. Russian and English.",
        "de": "Privates Stimmungstagebuch: jeden Tag mit eigenen Markierungen, Schlaf und Energie festhalten und sehen, was die Stimmung hebt: Wirkung der Markierungen, Wochentage und ein Jahr in Pixeln. Die Daten bleiben pro Nutzer getrennt, in Supabase mit Row Level Security oder als Telegram Mini App im Telegram-Cloudspeicher. Russisch und Englisch."
      }
    },
    {
      "id": "catalog",
      "name": "Phone Catalog",
      "color": "#9b5cff",
      "image": "catalog.jpg",
      "groups": [
        "react"
      ],
      "tags": [
        "React",
        "TypeScript",
        "Redux"
      ],
      "live": "https://daniilbarilotti.github.io/phone-catalog/",
      "url": "https://github.com/DaniilBarilotti/phone-catalog",
      "labels": {
        "en": "Learning project",
        "de": "Lernprojekt"
      },
      "desc": {
        "en": "A storefront frontend with product variants, URL-based sorting, pagination, persistent cart and favourites. Learning project with static product data; no payment backend.",
        "de": "Shop-Frontend mit Produktvarianten, Sortierung in der URL, Pagination, persistentem Warenkorb und Favoriten. Lernprojekt mit statischen Produktdaten; ohne Zahlungsbackend."
      }
    },
    {
      "id": "cinedrop",
      "name": "CineDrop",
      "color": "#f2b84b",
      "image": "cinedrop-home.jpg",
      "groups": [
        "react"
      ],
      "featured": true,
      "tags": [
        "Next.js",
        "React",
        "TypeScript"
      ],
      "live": "https://cinedrop-beta.vercel.app",
      "details": "projects/cinedrop.html",
      "labels": {
        "en": "Personal project, public demo",
        "de": "Eigenes Projekt, öffentliche Demo"
      },
      "desc": {
        "en": "Pick a themed case and a reel chooses your next film, series or anime. 43 cases, 12,800+ films with new releases added daily, 13,000 series with IMDb ratings. Public demo; source code stays private.",
        "de": "Eine Themenbox wählen, und eine Filmrolle bestimmt den nächsten Film, die nächste Serie oder den nächsten Anime. 43 Themenboxen, über 12.800 Filme mit täglich ergänzten Neuerscheinungen, 13.000 Serien mit IMDb-Bewertungen. Öffentliche Demo; Quellcode privat."
      }
    },
    {
      "id": "promptguard",
      "name": "PromptGuard UI",
      "color": "#ef5b6b",
      "image": "promptguard.jpg",
      "groups": [
        "security",
        "react"
      ],
      "tags": [
        "React",
        "Vite",
        "API"
      ],
      "live": "https://promptguard-ui.vercel.app",
      "url": "https://github.com/DaniilBarilotti/promptguard-ui",
      "details": "projects/promptguard.html",
      "labels": {
        "en": "University internship, frontend contribution",
        "de": "Hochschulpraktikum, Frontend-Beitrag"
      },
      "desc": {
        "en": "Frontend contribution to PromptGuard during university internship at DevBrother, 29 June–19 July 2026: chat, guardrail statuses, incident UI and API integration. The standalone demo shows simulated results.",
        "de": "Frontend-Beitrag zu PromptGuard im Hochschulpraktikum bei DevBrother, 29. Juni–19. Juli 2026: Chat, Guardrail-Status, Vorfallübersicht und API-Anbindung. Die Demo zeigt simulierte Ergebnisse."
      }
    },
    {
      "id": "forno",
      "name": "FORNO Pizzeria",
      "color": "#e8452e",
      "image": "forno.jpg",
      "groups": [
        "design"
      ],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "live": "https://daniilbarilotti.github.io/forno-pizzeria/",
      "url": "https://github.com/DaniilBarilotti/forno-pizzeria",
      "labels": {
        "en": "Design concept",
        "de": "Designkonzept"
      },
      "desc": {
        "en": "A German / English restaurant concept with an editorial layout, responsive menu and accessible ingredient accordions. Fictional venue, created as a portfolio design.",
        "de": "Restaurantkonzept auf Deutsch und Englisch mit redaktionellem Layout, responsiver Speisekarte und zugänglichen Zutaten-Akkordeons. Fiktives Restaurant als Portfolioentwurf."
      }
    },
    {
      "id": "2048",
      "name": "2048",
      "color": "#edc22e",
      "image": "2048.jpg",
      "groups": [
        "games"
      ],
      "tags": [
        "JavaScript",
        "SCSS"
      ],
      "live": "https://daniilbarilotti.github.io/2048_game/",
      "url": "https://github.com/DaniilBarilotti/2048_game",
      "labels": {
        "en": "Learning project",
        "de": "Lernprojekt"
      },
      "desc": {
        "en": "The 2048 puzzle for keyboard and touch, with animated tiles, undo and a saved game. The rules are a separate module with its own tests. A learning project about array transformations and game state.",
        "de": "Das Puzzle 2048 für Tastatur und Touch, mit animierten Kacheln, Zug-zurück und gespeichertem Spielstand. Die Regeln sind ein eigenes Modul mit eigenen Tests. Lernprojekt zu Array-Transformationen und Spielzustand."
      }
    },
    {
      "id": "bose",
      "name": "Bose Landing Page",
      "color": "#7fb0dd",
      "image": "bose.jpg",
      "groups": [
        "design"
      ],
      "tags": [
        "HTML",
        "SCSS",
        "BEM"
      ],
      "live": "https://daniilbarilotti.github.io/miami-landing/",
      "url": "https://github.com/DaniilBarilotti/miami-landing",
      "labels": {
        "en": "Design implementation",
        "de": "Layoutübung"
      },
      "desc": {
        "en": "Responsive product landing page based on a training design brief. Product sections, mobile navigation and a contact-form layout; no affiliation with Bose.",
        "de": "Responsive Produkt-Landingpage auf Basis einer Übungsaufgabe. Produktbereiche, mobile Navigation und Kontaktformular-Layout; keine Verbindung zu Bose."
      }
    }
  ];

  var FILTERS = ["all", "featured", "react", "security", "telegram", "games", "design"];
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var store = function (key, value) { try { localStorage.setItem(key, value); } catch (e) {} };

  /* ---------- language ---------- */
  var lang = "en";
  try {
    var saved = localStorage.getItem("site_lang");
    if (I18N[saved]) lang = saved;
  } catch (e) {}
  function t(key) { return I18N[lang][key] || I18N.en[key] || key; }

  function applyLang() {
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    document.querySelectorAll("[data-de-src]").forEach(function (img) {
      var src = img.dataset[lang + "Src"];
      if (img.getAttribute("src") !== src) img.src = src;
    });
    document.querySelectorAll("[data-de-href]").forEach(function (a) { a.href = a.dataset[lang + "Href"]; });
    document.querySelectorAll("#langToggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    renderFilters();
    renderProjects();
    renderQuote();
    startBtn.textContent = t(startKey);
    if (!playing) setStatus(t("game.idle"));
    moveLine(currentLink);
  }

  $("langToggle").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store("site_lang", lang);
    // The running round is reset: its status text would stay in the old language.
    stopGame();
    applyLang();
  });

  /* ---------- project catalogue ---------- */
  var grid = $("grid"), filters = $("filters"), active = "all";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function link(href, text, external) {
    var a = el("a", "", text);
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  function matches(p, f) {
    return f === "all" || (f === "featured" ? !!p.featured : p.groups.indexOf(f) !== -1);
  }

  function renderFilters() {
    filters.textContent = "";
    FILTERS.forEach(function (f) {
      var b = el("button", "", t("f." + f));
      b.type = "button";
      b.dataset.filter = f;
      b.setAttribute("aria-pressed", String(f === active));
      b.append(el("b", "", PROJECTS.filter(function (p) { return matches(p, f); }).length));
      filters.append(b);
    });
  }

  var STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7.500 4.500 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12C7.500 11 11 7.500 12 0z"/></svg>';

  function renderProjects() {
    grid.textContent = "";
    PROJECTS.forEach(function (p) {
      var card = el("article", "card");
      card.id = "p-" + p.id;
      card.style.setProperty("--c", p.color);
      card.hidden = !matches(p, active);
      if (p.featured) card.insertAdjacentHTML("beforeend", STAR);

      var details = p.details && p.details + "?lang=" + lang;
      var shot = link(details || p.live, null, !details);
      shot.className = "shot";
      // The same target follows as a text link, so the picture is skipped by keyboard and screen readers.
      shot.tabIndex = -1;
      shot.setAttribute("aria-hidden", "true");
      var img = el("img");
      img.loading = "lazy";
      img.width = 1200; img.height = 750;
      img.alt = "";
      img.src = "projects/img/" + (p.image[lang] || p.image);
      shot.append(img);

      var body = el("div", "card-body");
      body.append(el("h3", "", p.name), el("p", "kind", (p.featured ? t("f.featured") + ". " : "") + p.labels[lang]));
      var tags = el("ul", "tags");
      p.tags.forEach(function (x) { tags.append(el("li", "", x)); });
      body.append(tags, el("p", "desc", p.desc[lang]));
      var links = el("div", "card-links");
      if (p.live) links.append(link(p.live, t("proj.live"), true));
      if (details) links.append(link(details, t("proj.details")));
      if (p.url) links.append(link(p.url, t("proj.view"), true));
      links.querySelectorAll("a").forEach(function (a) { a.setAttribute("aria-label", a.textContent + ": " + p.name); });
      body.append(links);
      card.append(shot, body);
      grid.append(card);
    });
  }

  function setFilter(f, done) {
    active = f;
    var update = function () {
      var shown = 0;
      PROJECTS.forEach(function (p) {
        var on = matches(p, f);
        $("p-" + p.id).hidden = !on;
        if (on) shown++;
      });
      filters.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.filter === f));
      });
      $("filterStatus").textContent = shown + " " + t("proj.shown");
    };
    if (reduce || !document.startViewTransition) { update(); if (done) done(); return; }
    // Named only while filtering, so cards glide to their new place.
    var cards = [].slice.call(grid.children);
    cards.forEach(function (c) { c.style.viewTransitionName = "card-" + c.id; });
    document.startViewTransition(update).finished.finally(function () {
      cards.forEach(function (c) { c.style.viewTransitionName = ""; });
      if (done) done();
    });
  }

  filters.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b && b.dataset.filter !== active) setFilter(b.dataset.filter);
  });

  // Links to a single project (#p-...) also work while a filter hides that card.
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#p-"]');
    if (!a) return;
    e.preventDefault();
    var go = function () {
      var card = $(a.getAttribute("href").slice(1));
      card.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      card.querySelector(".card-links a").focus({ preventScroll: true });
      card.classList.remove("arrived");
      void card.offsetWidth;
      card.classList.add("arrived");
    };
    if (active === "all") go(); else setFilter("all", go);
  });

  if (window.matchMedia("(hover: hover)").matches) {
    var pointer = null;
    grid.addEventListener("pointermove", function (e) {
      if (!pointer) requestAnimationFrame(function () {
        var boxes = [].map.call(grid.children, function (c) { return c.getBoundingClientRect(); });
        [].forEach.call(grid.children, function (c, i) {
          c.style.setProperty("--mx", pointer.x - boxes[i].left + "px");
          c.style.setProperty("--my", pointer.y - boxes[i].top + "px");
        });
        pointer = null;
        grid.classList.add("lit");
      });
      pointer = { x: e.clientX, y: e.clientY };
    });
    grid.addEventListener("pointerleave", function () { grid.classList.remove("lit"); });

    var hero = $("top"), deck = $("deck");
    if (!reduce) hero.addEventListener("pointermove", function (e) {
      deck.style.setProperty("--px", (e.clientX / innerWidth * 2 - 1).toFixed(3));
      deck.style.setProperty("--py", (e.clientY / innerHeight * 2 - 1).toFixed(3));
    });
  }

  /* ---------- navigation ---------- */
  var nav = $("nav"), menuBtn = $("menuBtn"), currentLink = null;
  var navLinks = [].slice.call(nav.querySelectorAll("a"));
  var spied = navLinks.map(function (a) { return $(a.hash.slice(1)); });

  function moveLine(a) {
    nav.style.setProperty("--x", (a ? a.offsetLeft : 0) + "px");
    nav.style.setProperty("--w", a ? a.offsetWidth : 0);
  }
  function spy() {
    var index = -1;
    spied.forEach(function (s, i) { if (s.getBoundingClientRect().top < innerHeight * 0.4) index = i; });
    if (scrollY + innerHeight >= root.scrollHeight - 4) index = navLinks.length - 1;
    var next = navLinks[index] || null;
    if (next === currentLink) return;
    currentLink = next;
    navLinks.forEach(function (a) {
      a.classList.toggle("current", a === next);
      if (a === next) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    moveLine(next);
  }
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  nav.addEventListener("pointerover", function (e) { var a = e.target.closest("a"); if (a) moveLine(a); });
  nav.addEventListener("pointerleave", function () { moveLine(currentLink); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  addEventListener("resize", function () { moveLine(currentLink); });

  /* ---------- colours ---------- */
  var themeBtn = $("themeBtn"), panel = $("themePanel");

  function markTheme() {
    panel.querySelectorAll("button").forEach(function (b) {
      var on = b.dataset.setMode ? b.dataset.setMode === root.dataset.mode : b.dataset.setAccent === root.dataset.accent;
      b.setAttribute("aria-pressed", String(on));
    });
  }
  function setPanel(open) {
    panel.hidden = !open;
    themeBtn.setAttribute("aria-expanded", String(open));
  }
  // Swatches show their own colour in the current mode.
  panel.querySelectorAll("[data-set-accent]").forEach(function (b) {
    b.dataset.accent = b.dataset.setAccent;
  });
  themeBtn.addEventListener("click", function () { setPanel(panel.hidden); });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || b.getAttribute("aria-pressed") === "true") return;
    var update = function () {
      if (b.dataset.setMode) { root.dataset.mode = b.dataset.setMode; store("site_mode", b.dataset.setMode); }
      else { root.dataset.accent = b.dataset.setAccent; store("site_accent", b.dataset.setAccent); }
      markTheme();
    };
    if (reduce || !document.startViewTransition) return update();
    var box = themeBtn.getBoundingClientRect();
    var x = box.left + box.width / 2, y = box.top + box.height / 2;
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("vt-theme");
    var vt = document.startViewTransition(update);
    vt.ready.then(function () {
      root.animate(
        { clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
        { duration: 550, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () {});
    vt.finished.finally(function () { root.classList.remove("vt-theme"); });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".theme")) setPanel(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!panel.hidden) { setPanel(false); themeBtn.focus(); }
    if (nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- motivation: words light up while scrolling ---------- */
  var quote = $("quote");
  function renderQuote() {
    quote.textContent = "";
    t("motiv.quote").split(" ").forEach(function (w) { quote.append(el("span", reduce ? "on" : "", w), " "); });
    lightQuote();
  }
  function lightQuote() {
    if (reduce) return;
    var box = quote.getBoundingClientRect();
    var done = (innerHeight * 0.92 - box.top) / (innerHeight * 0.45);
    var words = quote.children;
    for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i / words.length < done);
  }
  var ticking = false;
  addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; spy(); lightQuote(); });
  }, { passive: true });

  /* ---------- contact ---------- */
  var copyBtn = $("copyMail"), copyTimer;
  copyBtn.addEventListener("click", function () {
    var show = function (key) {
      copyBtn.textContent = t(key);
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { copyBtn.textContent = t("contacts.copy"); }, 2200);
    };
    if (!navigator.clipboard) return show("contacts.manual");
    navigator.clipboard.writeText("daniilbarilotti@gmail.com").then(
      function () { show("contacts.copied"); },
      function () { show("contacts.manual"); }
    );
  });
  $("year").textContent = new Date().getFullYear();

  /* ---------- mini-game ---------- */
  var tiles = [].slice.call(document.querySelectorAll(".tile"));
  var statusEl = $("status"), startBtn = $("start"), startKey = "game.start";
  var seq = [], input = 0, playing = false, accepting = false, timers = [];
  var AudioCtx = window.AudioContext || window.webkitAudioContext, actx = null;
  var FREQS = [261.6, 329.6, 392.0, 523.3];

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function setStatus(text, value, after) {
    statusEl.textContent = text;
    if (value != null) statusEl.append(" ", el("b", "", value), after || "");
  }
  function beep(freq) {
    if (!AudioCtx) return;
    try {
      actx = actx || new AudioCtx();
      var o = actx.createOscillator(), g = actx.createGain(), now = actx.currentTime;
      o.frequency.value = freq;
      o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      o.start(); o.stop(now + 0.34);
    } catch (e) {}
  }
  function light(i, freq) {
    tiles[i].classList.add("lit");
    beep(freq || FREQS[i]);
    setTimeout(function () { tiles[i].classList.remove("lit"); }, 320);
  }
  function stopGame() {
    timers.forEach(clearTimeout);
    timers = [];
    playing = accepting = false;
    startKey = "game.start";
  }
  function end(key) {
    playing = accepting = false;
    startKey = key;
    startBtn.textContent = t(key);
  }
  function nextLevel() {
    input = 0;
    seq.push(Math.floor(Math.random() * 4));
    if (reduce) {
      setStatus(t("game.code"), seq.map(function (k) { return k + 1; }).join(" "), " (" + t("game.repeat") + " " + seq.length + ")");
      accepting = true;
      return;
    }
    accepting = false;
    setStatus(t("game.watch"));
    seq.forEach(function (k, i) { later(function () { light(k); }, 600 + i * 620); });
    later(function () { accepting = true; setStatus(t("game.your"), seq.length); }, 800 + seq.length * 620);
  }
  tiles.forEach(function (tile, i) {
    tile.addEventListener("click", function () {
      if (!playing || !accepting) return;
      if (seq[input] !== i) {
        light(i, 110);
        setStatus(t("game.lose"), seq.length, ".");
        return end("game.restart");
      }
      light(i);
      if (++input < seq.length) return;
      accepting = false;
      if (seq.length >= 10) {
        setStatus(t("game.win"));
        end("game.again");
        tiles.forEach(function (x, k) { later(function () { light(k); }, 400 + k * 120); });
        return;
      }
      setStatus(t("game.right"));
      later(nextLevel, 700);
    });
  });
  startBtn.addEventListener("click", function () {
    stopGame();
    seq = [];
    playing = true;
    startKey = "game.restart";
    startBtn.textContent = t(startKey);
    nextLevel();
  });

  /* ---------- Konami code: matrix rain ---------- */
  var CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "KeyB", "KeyA"];
  var pos = 0, raining = false;
  function rain() {
    if (raining || reduce) return;
    raining = true;
    var canvas = $("matrix"), ctx = canvas.getContext("2d"), size = 16, frame;
    canvas.width = innerWidth; canvas.height = innerHeight;
    canvas.classList.add("on");
    var drops = new Array(Math.ceil(canvas.width / size)).fill(1);
    var chars = "01\u30A2\u30A4\u30A6\u30A8\u30AA\u30ABabcdef{}<>$#";
    var color = getComputedStyle(root).getPropertyValue("--accent");
    (function draw() {
      ctx.fillStyle = "rgba(10,10,12,.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      ctx.font = size + "px monospace";
      drops.forEach(function (y, i) {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
        drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 1 : y + 1;
      });
      frame = requestAnimationFrame(draw);
    })();
    setTimeout(function () {
      canvas.classList.remove("on");
      setTimeout(function () { cancelAnimationFrame(frame); ctx.clearRect(0, 0, canvas.width, canvas.height); raining = false; }, 600);
    }, 6000);
  }
  document.addEventListener("keydown", function (e) {
    pos = e.code === CODE[pos] ? pos + 1 : e.code === CODE[0] ? 1 : 0;
    if (pos === CODE.length) { pos = 0; rain(); }
  });

  markTheme();
  applyLang();
  spy();
  // Underline width depends on the web font.
  if (document.fonts) document.fonts.ready.then(function () { moveLine(currentLink); });
  if (/^#p-/.test(location.hash) && $(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
})();
