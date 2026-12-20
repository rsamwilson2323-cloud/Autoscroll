(async () => {
  const DELAY = 2000;            // base wait between scrolls (ms)
  const END_TIMEOUT = 60000;     // stop only after this long with NO change and NO network activity
  const NEVER_STOP = false;      // set true to keep going until you type stopScroll = true
  window.stopScroll = false;

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---- Track in-flight network requests (fetch + XHR) ----
  let pending = 0;
  if (!window.__scrollPatched) {
    window.__scrollPatched = true;
    const origFetch = window.fetch;
    window.fetch = function (...args) {
      pending++;
      return origFetch.apply(this, args).finally(() => pending--);
    };
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function (...args) {
      pending++;
      this.addEventListener("loadend", () => pending--, { once: true });
      return origSend.apply(this, args);
    };
  }

  // ---- Find the element that really scrolls ----
  const getScroller = () => {
    let best = null, bestArea = 0;
    for (const el of document.querySelectorAll("*")) {
      if (el.scrollHeight <= el.clientHeight + 50) continue;
      const oy = getComputedStyle(el).overflowY;
      if (oy !== "auto" && oy !== "scroll") continue;
      const area = el.clientWidth * el.clientHeight;
      if (area > bestArea) { best = el; bestArea = area; }
    }
    const root = document.scrollingElement || document.documentElement;
    if (best && bestArea > innerWidth * innerHeight * 0.5 &&
        root.scrollHeight <= root.clientHeight + 50) return best;
    return root;
  };

  // ---- Click "Load more" / "Retry" buttons ----
  const clickButtons = () => {
    const re = /^(load|show|see|view)\s*more|more results|next page|try again|retry|reload/i;
    for (const b of document.querySelectorAll("button, a, [role=button]")) {
      if (b.offsetParent !== null && re.test((b.innerText || "").trim())) {
        b.click();
        return;
      }
    }
  };

  // ---- Pause while offline, resume automatically ----
  const waitOnline = async () => {
    if (navigator.onLine) return;
    console.log("Offline. Waiting for connection...");
    while (!navigator.onLine && !window.stopScroll) await sleep(1000);
    console.log("Back online. Resuming.");
    await sleep(2000);
  };

  // ---- Wait until requests finish (max 30s so it never hangs) ----
  const waitForNetwork = async () => {
    const t0 = Date.now();
    while (pending > 0 && Date.now() - t0 < 30000 && !window.stopScroll) await sleep(300);
  };

  const signature = s => `${s.scrollHeight}|${document.getElementsByTagName("*").length}`;

  let last = "", idleSince = null, wait = DELAY;
  console.log("Auto-scroll started. Type stopScroll = true to stop.");

  while (!window.stopScroll) {
    await waitOnline();

    const s = getScroller();
    // small nudge up, then down: re-triggers lazy-load observers that missed an event
    s.scrollTop = Math.max(0, s.scrollHeight - s.clientHeight - 400);
    await sleep(150);
    s.scrollTop = s.scrollHeight;
    if (s === document.documentElement || s === document.scrollingElement)
      scrollTo(0, document.body.scrollHeight);
    s.dispatchEvent(new Event("scroll"));
    clickButtons();

    await sleep(wait);
    await waitForNetwork();

    const sig = signature(s);
    if (sig !== last) {
      last = sig;
      idleSince = null;
      wait = DELAY;                          // new content: back to normal speed
    } else {
      if (idleSince === null) idleSince = Date.now();
      wait = Math.min(wait * 1.5, 15000);    // slow/no response: wait longer each round
      const idleFor = Date.now() - idleSince;
      console.log(`No new content for ${Math.round(idleFor / 1000)}s...`);
      if (!NEVER_STOP && idleFor >= END_TIMEOUT && pending === 0 && navigator.onLine) break;
    }
  }

  console.log(window.stopScroll ? "Stopped manually." : "Reached the end of the page.");
})();