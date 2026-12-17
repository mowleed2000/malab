let cleanup = () => {};

function londonNow(): { weekday: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  let hour = Number(read("hour"));
  if (hour === 24) hour = 0;
  return { weekday: read("weekday"), minutes: hour * 60 + Number(read("minute")) };
}

function initMenu(root: HTMLElement, signal: AbortSignal) {
  const form = root.querySelector<HTMLFormElement>("[data-menu-form]");
  const input = root.querySelector<HTMLInputElement>("[data-q]");
  const chips = [...root.querySelectorAll<HTMLButtonElement>("[data-chip]")];
  const sections = [...root.querySelectorAll<HTMLElement>("[data-section]")];
  const empty = root.querySelector<HTMLElement>("[data-empty]");
  const count = root.querySelector<HTMLElement>("[data-count]");
  if (!input || !count || !empty) return;

  let active = "all";

  const apply = () => {
    const query = input.value.trim().toLowerCase();
    let shown = 0;
    for (const section of sections) {
      let sectionShown = 0;
      for (const item of section.querySelectorAll<HTMLElement>("[data-item]")) {
        const hay = item.dataset.hay ?? "";
        const popular = item.dataset.popular === "true";
        const drink = item.dataset.drink === "true";
        const category = section.dataset.section;
        const categoryOk =
          active === "all" ||
          active === category ||
          (active === "popular" && popular) ||
          (active === "drinks" && drink);
        const visible = categoryOk && (!query || hay.includes(query));
        item.hidden = !visible;
        if (visible) {
          shown += 1;
          sectionShown += 1;
        }
      }
      section.hidden = sectionShown === 0;
    }
    empty.hidden = shown !== 0;
    count.textContent = `${shown} ${shown === 1 ? "dish" : "dishes"}`;
  };

  form?.addEventListener("submit", (event) => event.preventDefault(), { signal });
  input.addEventListener(
    "input",
    () => {
      if (input.value.trim()) {
        active = "all";
        for (const other of chips) {
          const on = other.dataset.chip === "all";
          other.classList.toggle("is-on", on);
          other.setAttribute("aria-pressed", on ? "true" : "false");
        }
      }
      apply();
    },
    { signal },
  );
  for (const chip of chips) {
    chip.addEventListener(
      "click",
      () => {
        active = chip.dataset.chip ?? "all";
        for (const other of chips) {
          const on = other === chip;
          other.classList.toggle("is-on", on);
          other.setAttribute("aria-pressed", on ? "true" : "false");
        }
        apply();
      },
      { signal },
    );
  }
  apply();
}

export function init() {
  cleanup();
  const controller = new AbortController();
  const observers: IntersectionObserver[] = [];
  cleanup = () => {
    controller.abort();
    for (const observer of observers) observer.disconnect();
  };
  const { signal } = controller;

  const header = document.querySelector<HTMLElement>("[data-header]");
  const progress = document.querySelector<HTMLElement>("[data-progress]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ticking = false;
  const paintScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-solid", y > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    if (!reduce) {
      for (const frame of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
        const img = frame.querySelector("img");
        if (!img) continue;
        const rect = frame.getBoundingClientRect();
        const shift = (rect.top / window.innerHeight - 0.4) * -18;
        img.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.06)`;
      }
    }
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      paintScroll();
    });
  };
  paintScroll();
  window.addEventListener("scroll", onScroll, { passive: true, signal });

  if (!reduce) {
    document.documentElement.classList.add("enhance");
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    observers.push(reveal);
    for (const element of document.querySelectorAll("[data-reveal]")) reveal.observe(element);
  } else {
    document.documentElement.classList.remove("enhance");
  }

  const { weekday, minutes } = londonNow();
  const open = minutes >= 8 * 60 && minutes < 23 * 60;
  for (const row of document.querySelectorAll<HTMLElement>("[data-day]")) {
    row.classList.toggle("is-today", row.dataset.day === weekday);
  }
  for (const pill of document.querySelectorAll<HTMLElement>("[data-open-pill]")) {
    const dot = pill.querySelector(".dot");
    const label = pill.querySelector("[data-open-label]");
    dot?.classList.toggle("is-open", open);
    dot?.classList.toggle("is-closed", !open);
    if (label) label.textContent = open ? "Open now · until 11pm" : "Closed now · opens 8am";
  }

  if (!reduce) {
    const counter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.countup);
          const decimals = Number(el.dataset.decimals ?? "0");
          const started = performance.now();
          const duration = 1200;
          const step = (now: number) => {
            const t = Math.min(1, (now - started) / duration);
            const eased = 1 - (1 - t) ** 3;
            const value = target * eased;
            el.textContent = decimals ? value.toFixed(decimals) : String(Math.round(value));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          counter.unobserve(el);
        }
      },
      { threshold: 0.6 },
    );
    observers.push(counter);
    for (const el of document.querySelectorAll<HTMLElement>("[data-countup]")) counter.observe(el);
  }

  const menuRoot = document.querySelector<HTMLElement>("[data-menu]");
  if (menuRoot) initMenu(menuRoot, signal);

  const dock = document.querySelector<HTMLElement>("[data-dock]");
  const order = document.querySelector("#order");
  if (dock && order) {
    const dockObserver = new IntersectionObserver(([entry]) => {
      dock.classList.toggle("is-hidden", entry?.isIntersecting ?? false);
    });
    observers.push(dockObserver);
    dockObserver.observe(order);
  }

  document.querySelector(".nav")?.removeAttribute("open");

  const headerHeight = () => document.querySelector<HTMLElement>("[data-header]")?.offsetHeight ?? 74;
  const alignTo = (el: HTMLElement, smooth: boolean) => {
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight() - 10;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
  };

  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const url = new URL((link as HTMLAnchorElement).href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      event.preventDefault();
      alignTo(el, !reduce);
      history.pushState(null, "", `${url.pathname}${url.hash}`);
    },
    { signal },
  );

  if (location.hash) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) alignTo(el, false);
  }
}
