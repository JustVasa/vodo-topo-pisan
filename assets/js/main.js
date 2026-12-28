/* VODO–TOPO Milan Pišan – interakce bez závislostí */
(() => {
  "use strict";

  const doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = reduceMotion ? "auto" : "smooth";

  /* Hlavička při scrollu -------------------------------------------------- */
  const header = document.querySelector("[data-header]");
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* Mobilní menu (nativní dialog) ---------------------------------------- */
  const mobileMenu = document.getElementById("mobile-menu");
  const menuOpenBtn = document.querySelector("[data-menu-open]");
  if (mobileMenu && menuOpenBtn && typeof mobileMenu.showModal === "function") {
    const menuCloseBtn = mobileMenu.querySelector("[data-menu-close]");

    const closeMenu = () => {
      if (mobileMenu.open) mobileMenu.close();
    };

    menuOpenBtn.addEventListener("click", () => {
      mobileMenu.showModal();
      doc.classList.add("menu-open");
      menuOpenBtn.setAttribute("aria-expanded", "true");
      if (menuCloseBtn) menuCloseBtn.focus();
    });

    if (menuCloseBtn) menuCloseBtn.addEventListener("click", closeMenu);

    mobileMenu.addEventListener("close", () => {
      doc.classList.remove("menu-open");
      menuOpenBtn.setAttribute("aria-expanded", "false");
      menuOpenBtn.focus();
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target === mobileMenu) closeMenu();
      const link = event.target.closest ? event.target.closest("a[href]") : null;
      if (link) {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1120 && mobileMenu.open) closeMenu();
    });
  }

  /* Živý stav telefonu + dnešní řádek v přehledu dostupnosti -------------- */
  const PHONE_OPEN = 8 * 60;
  const PHONE_CLOSE = 18 * 60;
  const WEEKDAY_NUMBERS = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

  const pragueFormatter = (() => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Prague",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      });
    } catch (error) {
      return null;
    }
  })();

  const getPragueNow = (date) => {
    if (!pragueFormatter) return null;
    const parts = {};
    pragueFormatter.formatToParts(date).forEach((part) => {
      parts[part.type] = part.value;
    });
    const day = WEEKDAY_NUMBERS[parts.weekday] || ((date.getDay() + 6) % 7) + 1;
    const minutes = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
    return { day, minutes };
  };

  const getPhoneStatus = (date = new Date()) => {
    const now = getPragueNow(date);
    if (!now) {
      return { state: "note", day: 0, text: "Telefonní hovory Po–Pá 8:00–18:00" };
    }

    if (now.day <= 5) {
      if (now.minutes >= PHONE_OPEN && now.minutes < PHONE_CLOSE) {
        return { state: "open", day: now.day, text: "Teď se dovoláte · do 18:00" };
      }
      if (now.minutes < PHONE_OPEN) {
        return { state: "soon", day: now.day, text: "Dnes volám od 8:00" };
      }
      return { state: "note", day: now.day, text: "Mimo hovory · napište e-mail" };
    }

    return { state: "note", day: now.day, text: "Víkend · napište e-mail" };
  };

  const updatePhoneStatus = () => {
    let status;
    try {
      status = getPhoneStatus(new Date());
    } catch (error) {
      return;
    }

    document.querySelectorAll("[data-phone-status]").forEach((element) => {
      element.setAttribute("data-state", status.state);
      const text = element.querySelector("[data-phone-status-text]");
      if (text) text.textContent = status.text;
    });

    document.querySelectorAll("[data-hours] tr[data-day]").forEach((row) => {
      row.classList.toggle("is-today", status.day > 0 && Number(row.getAttribute("data-day")) === status.day);
    });
  };

  updatePhoneStatus();
  window.setInterval(updatePhoneStatus, 60000);

  /* Rok v patičce --------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /* Reveal prvků při scrollování ----------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((element) => element.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
      );
      revealItems.forEach((element) => {
        /* Prvky viditelné hned po načtení zobrazíme bez animace (rychlejší LCP, žádné blikání). */
        const rect = element.getBoundingClientRect();
        const initiallyVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (initiallyVisible) {
          element.classList.add("reveal--instant", "is-visible");
        } else {
          revealObserver.observe(element);
        }
      });
    }
  }

  /* Kotvová navigace na stránce Služby ----------------------------------- */
  const spyLinks = Array.from(document.querySelectorAll("[data-spy-link]"));
  if (spyLinks.length) {
    const spySections = spyLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const setActiveSpy = (id) => {
      spyLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });

      const activeLink = spyLinks.find((link) => link.getAttribute("href") === "#" + id);
      const scroller = activeLink ? activeLink.closest(".subnav__inner") : null;
      if (activeLink && scroller && scroller.scrollWidth > scroller.clientWidth + 4) {
        const left = activeLink.offsetLeft - (scroller.clientWidth - activeLink.offsetWidth) / 2;
        scroller.scrollTo({ left: Math.max(0, left), behavior: scrollBehavior });
      }
    };

    if (spySections.length) {
      let spyTicking = false;
      let spyCurrent = "";
      let pendingClick = "";
      let pendingTimer = 0;

      const updateSpy = () => {
        spyTicking = false;
        const probe = (header ? header.offsetHeight : 76) + 220;
        const tops = spySections.map((section) => section.getBoundingClientRect().top);
        let maxTop = -Infinity;
        tops.forEach((top) => {
          if (top <= probe && top > maxTop) maxTop = top;
        });
        const tied = spySections.filter((section, index) => tops[index] <= probe && Math.abs(tops[index] - maxTop) <= 2);
        const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
        let current;

        if (atBottom) {
          pendingClick = "";
          current = spySections[spySections.length - 1].id;
        } else if (pendingClick && !tied.some((section) => section.id === pendingClick)) {
          /* Uživatel klikl na odkaz v kotvové navigaci a stránka se ještě plynule posouvá –
             zvýrazněný odkaz necháme, dokud cílová sekce nedorazí. */
          return;
        } else {
          if (pendingClick) pendingClick = "";
          if (tied.length) {
            /* Dvě karty v jedné řadě (Stavební práce / Elektrické instalace) mají stejný začátek –
               pokud na jednu z nich uživatel klikl, necháme zvýrazněný jeho výběr. */
            current = tied.some((section) => section.id === spyCurrent) ? spyCurrent : tied[0].id;
          } else {
            current = spySections[0].id;
          }
        }

        if (current !== spyCurrent) {
          spyCurrent = current;
          setActiveSpy(current);
        }
      };

      const requestSpyUpdate = () => {
        if (!spyTicking) {
          spyTicking = true;
          window.requestAnimationFrame(updateSpy);
        }
      };

      spyLinks.forEach((link) => {
        link.addEventListener("click", () => {
          pendingClick = link.getAttribute("href").slice(1);
          spyCurrent = pendingClick;
          setActiveSpy(spyCurrent);
          window.clearTimeout(pendingTimer);
          pendingTimer = window.setTimeout(() => {
            pendingClick = "";
            requestSpyUpdate();
          }, 1200);
        });
      });

      updateSpy();
      window.addEventListener("scroll", requestSpyUpdate, { passive: true });
      window.addEventListener("resize", requestSpyUpdate);
      window.addEventListener("hashchange", requestSpyUpdate);
    }
  }

  /* Filtr galerie --------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const galleryItems = Array.from(document.querySelectorAll("[data-gallery-item]"));
  if (filterButtons.length && galleryItems.length) {
    const visibleEl = document.querySelector("[data-gallery-visible]");
    const labelEl = document.querySelector("[data-gallery-filter-label]");
    const emptyEl = document.querySelector("[data-gallery-empty]");

    const applyFilter = (button) => {
      const filter = button.getAttribute("data-filter") || "all";
      const label = button.getAttribute("data-label") || "";
      let visible = 0;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      galleryItems.forEach((item) => {
        const show = filter === "all" || item.getAttribute("data-category") === filter;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (visibleEl) visibleEl.textContent = String(visible);
      if (labelEl) labelEl.textContent = filter === "all" ? "" : "· " + label;
      if (emptyEl) emptyEl.hidden = visible !== 0;
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button));
    });
  }

  /* Lightbox (nativní dialog) --------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    const lbImg = lightbox.querySelector("[data-lightbox-img]");
    const lbCaption = lightbox.querySelector("[data-lightbox-caption]");
    const lbTag = lightbox.querySelector("[data-lightbox-tag]");
    const lbCount = lightbox.querySelector("[data-lightbox-count]");
    const lbClose = lightbox.querySelector("[data-lightbox-close]");
    const lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    const lbNext = lightbox.querySelector("[data-lightbox-next]");
    const lbStage = lightbox.querySelector(".lightbox__stage");

    let items = [];
    let current = 0;
    let lastTrigger = null;

    const preload = (index) => {
      if (index < 0 || index >= items.length) return;
      const src = items[index].getAttribute("data-full");
      if (!src) return;
      const preloadImg = new Image();
      preloadImg.src = src;
    };

    const renderSlide = (index) => {
      if (!items.length) return;
      current = (index + items.length) % items.length;
      const item = items[current];
      const full = item.getAttribute("data-full");
      const caption = item.getAttribute("data-caption") || "";
      const tag = item.getAttribute("data-tag") || "";
      const fullW = item.getAttribute("data-full-w");
      const fullH = item.getAttribute("data-full-h");

      if (full) lbImg.src = full;
      lbImg.alt = caption;
      if (fullW && fullH) {
        lbImg.setAttribute("width", fullW);
        lbImg.setAttribute("height", fullH);
      } else {
        lbImg.removeAttribute("width");
        lbImg.removeAttribute("height");
      }

      if (lbCaption) lbCaption.textContent = caption;
      if (lbTag) {
        lbTag.textContent = tag;
        lbTag.hidden = !tag;
      }
      if (lbCount) lbCount.textContent = current + 1 + " / " + items.length;

      const multiple = items.length > 1;
      if (lbPrev) lbPrev.hidden = !multiple;
      if (lbNext) lbNext.hidden = !multiple;

      preload(current + 1);
      preload(current - 1);
    };

    const step = (direction) => renderSlide(current + direction);

    const closeLightbox = () => {
      if (lightbox.open) lightbox.close();
    };

    const openLightbox = (trigger) => {
      const scope = trigger.closest("[data-gallery-scope]") || document;
      items = Array.from(scope.querySelectorAll("[data-lightbox]")).filter((element) => !element.hidden && element.offsetParent !== null);
      const index = items.indexOf(trigger);
      if (index === -1) return;
      lastTrigger = trigger;
      renderSlide(index);
      lightbox.showModal();
      doc.classList.add("lightbox-open");
      if (lbClose) lbClose.focus();
    };

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest ? event.target.closest("[data-lightbox]") : null;
      if (trigger) openLightbox(trigger);
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => step(-1));
    if (lbNext) lbNext.addEventListener("click", () => step(1));

    lightbox.addEventListener("close", () => {
      doc.classList.remove("lightbox-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || (lbStage && event.target === lbStage)) closeLightbox();
    });

    /* Přejetí prstem na mobilu */
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    lightbox.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        touchTracking = true;
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (!touchTracking || event.changedTouches.length !== 1) return;
        touchTracking = false;
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        const deltaY = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
          step(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* Kontaktní formulář ---------------------------------------------------- */
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const fields = {
      "f-name": form.querySelector("#f-name"),
      "f-phone": form.querySelector("#f-phone"),
      "f-email": form.querySelector("#f-email"),
      "f-service": form.querySelector("#f-service"),
      "f-message": form.querySelector("#f-message"),
      "f-gdpr": form.querySelector("#f-gdpr"),
    };

    const result = form.querySelector("[data-form-result]");
    const resultMessage = form.querySelector("[data-result-message]");
    const resultMailto = form.querySelector("[data-result-mailto]");
    const copyBtn = form.querySelector("[data-copy-message]");
    const copyStatus = form.querySelector("[data-copy-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitLabel = submitBtn ? submitBtn.querySelector("[data-submit-label]") : null;
    const endpoint = (form.getAttribute("data-endpoint") || "").trim();

    const SERVICE_VALUES = ["instalaterske", "udrzba", "stavba", "elektro", "pujcovna", "jine"];
    const SERVICE_ALIASES = {
      instalaterske: "instalaterske",
      instalater: "instalaterske",
      instalaterske_prace: "instalaterske",
      instalacni: "instalaterske",
      voda: "instalaterske",
      vodovod: "instalaterske",
      odpady: "instalaterske",
      topeni: "instalaterske",
      koupelna: "instalaterske",
      bojler: "instalaterske",
      radiator: "instalaterske",
      podlahove: "instalaterske",
      udrzba: "udrzba",
      oprava: "udrzba",
      opravy: "udrzba",
      servis: "udrzba",
      baterie: "udrzba",
      wc: "udrzba",
      stavba: "stavba",
      stavby: "stavba",
      stavebni: "stavba",
      stavebni_prace: "stavba",
      elektro: "elektro",
      elektrika: "elektro",
      elektroinstalace: "elektro",
      pujcovna: "pujcovna",
      naradi: "pujcovna",
      stroj: "pujcovna",
      jine: "jine",
      jiny: "jine",
      ostatni: "jine",
    };

    /* Předvyplnění služby z odkazu (?sluzba=instalaterske#formular) */
    try {
      const params = new URLSearchParams(window.location.search);
      const requested = (params.get("sluzba") || params.get("tema") || "").toLowerCase().trim();
      if (requested) {
        const value = SERVICE_VALUES.includes(requested) ? requested : SERVICE_ALIASES[requested];
        if (value && fields["f-service"]) fields["f-service"].value = value;
      }
    } catch (error) {
      /* URLSearchParams není dostupné – formulář funguje i bez předvyplnění. */
    }

    const validators = {
      "f-name": (field) => (field.value.trim().length >= 2 ? "" : "Zadejte prosím své jméno a příjmení."),
      "f-phone": (field) => {
        const raw = field.value.trim();
        const digits = raw.replace(/\D/g, "");
        if (!raw) return "Zadejte prosím telefonní číslo, na které se vám můžu ozvat.";
        if (!/^[+\d\s()./-]+$/.test(raw) || digits.length < 9 || digits.length > 15) {
          return "Zadejte platné telefonní číslo (alespoň 9 číslic), např. 702 539 986.";
        }
        return "";
      },
      "f-email": (field) => {
        const value = field.value.trim();
        if (!value) return "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          return "Zadejte e-mail ve správném tvaru, např. jan@email.cz.";
        }
        return "";
      },
      "f-service": (field) => (field.value ? "" : "Vyberte prosím službu, o kterou máte zájem."),
      "f-message": (field) => (field.value.trim().length >= 10 ? "" : "Napište prosím alespoň pár slov (minimálně 10 znaků)."),
      "f-gdpr": (field) => (field.checked ? "" : "Potvrďte prosím souhlas se zpracováním osobních údajů."),
    };

    const setFieldError = (field, message) => {
      const errorElement = document.getElementById(field.id + "-error");
      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (errorElement) errorElement.textContent = message;
      } else {
        field.removeAttribute("aria-invalid");
        if (errorElement) errorElement.textContent = "";
      }
    };

    const validateField = (field) => {
      const validator = validators[field.id];
      if (!validator) return true;
      const message = validator(field);
      setFieldError(field, message);
      return !message;
    };

    Object.keys(fields).forEach((id) => {
      const field = fields[id];
      if (!field) return;
      const eventName = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
      field.addEventListener(eventName, () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (error) {
          /* pokračujeme záložní metodou */
        }
      }
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.setAttribute("aria-hidden", "true");
      helper.className = "copy-helper";
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      helper.remove();
      return copied;
    };

    let prepared = { mailto: "", copyText: "" };

    const showResult = (message, options = {}) => {
      if (!result) return;
      if (resultMessage) resultMessage.textContent = message;
      if (resultMailto) {
        if (options.mailto) {
          prepared.mailto = options.mailto;
          resultMailto.href = options.mailto;
          resultMailto.hidden = false;
        } else {
          resultMailto.hidden = true;
          resultMailto.removeAttribute("href");
        }
      }
      if (copyBtn) copyBtn.hidden = !options.copyText;
      if (copyStatus) copyStatus.textContent = "";
      result.hidden = false;
      result.scrollIntoView({ behavior: scrollBehavior, block: "nearest" });
    };

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const copied = await copyText(prepared.copyText || "");
        if (copyStatus) {
          copyStatus.textContent = copied ? "Zpráva byla zkopírována do schránky." : "Kopírování se nepovedlo. Text prosím zkopírujte ručně.";
        }
      });
    }

    const buildMessage = () => {
      const name = fields["f-name"].value.trim();
      const phone = fields["f-phone"].value.trim();
      const email = fields["f-email"].value.trim();
      const serviceField = fields["f-service"];
      const serviceLabel =
        serviceField.options[serviceField.selectedIndex] && serviceField.value
          ? serviceField.options[serviceField.selectedIndex].textContent.trim()
          : "Neuvedeno";
      const message = fields["f-message"].value.trim();

      const lines = ["Dobrý den,", "", "ozývám se přes váš web s poptávkou.", "", "Jméno: " + name, "Telefon: " + phone];
      if (email) lines.push("E-mail: " + email);
      lines.push("Služba: " + serviceLabel, "", "Zpráva:", message, "", "Děkuji.");

      const body = lines.join("\r\n");
      const subject = "Poptávka z webu: " + serviceLabel + " – " + name;
      const mailto = "mailto:vodo-topo-pisan@seznam.cz?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      const copyBody = ["Komu: vodo-topo-pisan@seznam.cz", "Předmět: " + subject, "", body].join("\r\n");
      return { name, phone, email, service: serviceField.value, message, subject, body, mailto, copyBody };
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let firstInvalid = null;
      Object.keys(fields).forEach((id) => {
        const field = fields[id];
        if (!field) return;
        const valid = validateField(field);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const payload = buildMessage();
      prepared = { mailto: payload.mailto, copyText: payload.copyBody };

      if (endpoint) {
        const originalLabel = submitLabel ? submitLabel.textContent : "";
        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = "Odesílám…";
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: payload.name,
              phone: payload.phone,
              email: payload.email,
              service: payload.service,
              message: payload.message,
              subject: payload.subject,
            }),
          });
          if (!response.ok) throw new Error("HTTP " + response.status);
          showResult("Děkuji, poptávka byla odeslána. Ozvu se vám co nejdříve.", { copyText: payload.copyBody });
        } catch (error) {
          window.location.href = payload.mailto;
          showResult(
            "Poptávku se nepodařilo odeslat přímo. Otevřel se váš e-mailový klient s připravenou zprávou – zkontrolujte ji a odešlete.",
            { mailto: payload.mailto, copyText: payload.copyBody }
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = originalLabel;
        }
        return;
      }

      window.location.href = payload.mailto;
      showResult(
        "Otevřel se váš e-mailový klient s připravenou zprávou. Zkontrolujte ji prosím a odešlete. Pokud se e-mailový klient neotevřel, zkopírujte si zprávu tlačítkem níže a pošlete ji na vodo-topo-pisan@seznam.cz.",
        { mailto: payload.mailto, copyText: payload.copyBody }
      );
    });
  }
})();
