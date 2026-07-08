/* ============================================================
   HUMAN APPEAL SHOP — shared UI layer
   Standalone prototype. In the Dawn build, the header, footer,
   announcement bar and cart drawer become theme sections;
   everything marked [SHOPIFY: ...] is wired to Liquid/AJAX API.
   ============================================================ */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= wireframe mode =================
     Grayscale schematic skin for stakeholder reviews.
     Persisted in localStorage; ?wireframe=1 / ?wireframe=0 also sets it. */
  const wfParam = new URLSearchParams(location.search).get("wireframe");
  if (wfParam !== null) localStorage.setItem("ha_wireframe", wfParam === "0" ? "0" : "1");
  const isWireframe = localStorage.getItem("ha_wireframe") === "1";
  if (isWireframe) {
    const sheet = document.querySelector('link[rel="stylesheet"][href$="style.css"]');
    if (sheet) sheet.href = sheet.href.replace("style.css", "wireframe.css");
    document.documentElement.classList.add("is-wireframe");
  }

  /* ---------- svg icon kit (stroke 1.5, no emoji) ---------- */
  const ICONS = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    account: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3.5 7h17M3.5 12h17M3.5 17h17"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l1.7-3.4A8 8 0 1 1 21 12Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9 2.9-6z"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 6h11v10h-11zM13.5 9.5H18l3 3.5v3h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    returns: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',
    hands: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s-7-4.4-9.2-8.6C1.2 9.2 3 6 6.2 6c2 0 3.3 1 4.1 2.2L12 10l1.7-1.8C14.5 7 15.8 6 17.8 6 21 6 22.8 9.2 21.2 12.4 19 16.6 12 21 12 21Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4.5"/></svg>',
    stitch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 17C7 13 9 13 12 15s5 2 9-2"/><path d="M3 11C7 7 9 7 12 9s5 2 9-2" stroke-dasharray="2.5 2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 11h16v10H4zM2.8 7.5h18.4V11H2.8zM12 7.5V21"/><path d="M12 7.5C12 5 10.5 3 8.5 3S6 5.7 8 7c1.2.8 4 .5 4 .5ZM12 7.5C12 5 13.5 3 15.5 3S18 5.7 16 7c-1.2.8-4 .5-4 .5Z"/></svg>',
  };
  window.HA_ICONS = ICONS;

  /* ================= header / footer injection =================
     [SHOPIFY: replaced by header.liquid / footer.liquid sections] */

  const page = document.body.dataset.page || "";

  const NAV = [
    { href: "index.html", label: "Home" },
    { href: "shop.html", label: "Shop" },
    { href: "collection.html", label: "Collection" },
    { href: "about.html", label: "About" },
    { href: "donate.html", label: "Donate", cls: "nav--donate" },
    { href: "contact.html", label: "Contact" },
  ];

  const brandHTML = (tag) => `
    <${tag} class="brand-wrap"><a class="brand" href="index.html" aria-label="Human Appeal Shop — home">
      <span class="brand__arabic" aria-hidden="true">إنسان</span>
      <span class="brand__word">Human Appeal</span>
      <span class="brand__sub">The Shop · Collection 001</span>
    </a></${tag}>`;

  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    const navLinks = (extra) =>
      NAV.map(
        (n) =>
          `<a href="${n.href}" class="${n.cls || ""}" ${page === n.href.replace(".html", "") ? 'aria-current="page"' : ""}>${n.label}</a>`
      ).join("");

    headerMount.innerHTML = `
      <div class="announcement" aria-label="Store announcements">
        <div class="announcement__track" id="announce-track">
          <p class="announcement__item is-active">Free worldwide shipping on orders over $100</p>
          <p class="announcement__item">Collection 001 — Pakistan · Lebanon · Palestine · Sudan</p>
          <p class="announcement__item">Ethically made &nbsp;·&nbsp; 30-day easy exchanges</p>
          <p class="announcement__item"><span class="arabic" lang="ar">صنع بنية</span>&nbsp; Made with intention</p>
        </div>
      </div>
      <header class="site-header" id="header-bar">
        <div class="container site-header__inner">
          <button class="icon-btn menu-toggle" id="menu-open" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
          <nav class="site-header__nav" aria-label="Primary">
            ${NAV.slice(1, 4).map((n) => `<a href="${n.href}" ${page === n.href.replace(".html", "") ? 'aria-current="page"' : ""}>${n.label}</a>`).join("")}
          </nav>
          ${brandHTML("div")}
          <div class="site-header__actions">
            <nav class="site-header__nav" aria-label="Secondary">
              <a href="donate.html" class="nav--donate" ${page === "donate" ? 'aria-current="page"' : ""}>Donate</a>
              <a href="contact.html" ${page === "contact" ? 'aria-current="page"' : ""}>Contact</a>
            </nav>
            <button class="icon-btn" aria-label="Search — [SHOPIFY: predictive search]" title="[SHOPIFY: predictive search]">${ICONS.search}</button>
            <a class="icon-btn" href="#" aria-label="Account — [SHOPIFY: customer account]" title="[SHOPIFY: customer account]">${ICONS.account}</a>
            <button class="icon-btn" id="cart-open" aria-label="Open cart">${ICONS.bag}<span class="cart-count" aria-hidden="true">0</span></button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <div class="mobile-menu__scrim" data-close-menu></div>
        <nav class="mobile-menu__panel" aria-label="Mobile">
          <button class="icon-btn mobile-menu__close" data-close-menu aria-label="Close menu">${ICONS.close}</button>
          ${brandHTML("div")}
          ${navLinks()}
          <div class="mobile-menu__foot">
            <p class="arabic" lang="ar">كن في الدنيا كأنك غريب</p>
            <p class="small">Wear where you're from.</p>
          </div>
        </nav>
      </div>

      <div class="cart-drawer" id="cart-drawer" aria-hidden="true">
        <div class="cart-drawer__scrim" data-close-cart></div>
        <aside class="cart-drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div class="cart-drawer__head">
            <span class="h-coll" style="font-size:.95rem;">Your Cart</span>
            <button class="icon-btn" data-close-cart aria-label="Close cart">${ICONS.close}</button>
          </div>
          <div class="cart-drawer__body">
            <div class="shopify-slot"><strong>[Shopify: cart drawer]</strong>
              Line items, quantity controls, cart notes and free-shipping progress bar render here via Dawn's cart-drawer section + Cart AJAX API.</div>
            <p class="muted small" style="text-align:center; padding-top:1.5rem;">Your cart is empty — for now.<br/>Every piece carries a story worth wearing.</p>
            <a class="btn" href="shop.html" style="align-self:center;">Shop Collection 001</a>
          </div>
          <div class="cart-drawer__foot">
            <div class="shopify-slot"><strong>[Shopify: checkout]</strong> Subtotal, taxes note and secure checkout button.</div>
          </div>
        </aside>
      </div>`;
  }

  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="site-footer__top">
            <div>
              ${brandHTML("div")}
              <p class="site-footer__blurb">Faith-forward streetwear rooted in the heritage of Pakistan, Lebanon, Palestine and Sudan. Worn with pride, made with purpose — and somewhere on every piece, Zubear is quietly stitched in.</p>
              <p class="site-footer__arabic" lang="ar">وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا</p>
              <p class="small" style="opacity:.7">“And whoever saves a life, it is as though he had saved all of mankind.” — 5:32</p>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="shop.html">All Products</a></li>
                <li><a href="shop.html?country=pakistan">Pakistan</a></li>
                <li><a href="shop.html?country=lebanon">Lebanon</a></li>
                <li><a href="shop.html?country=palestine">Palestine</a></li>
                <li><a href="shop.html?country=sudan">Sudan</a></li>
                <li><a href="gift-card.html">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <h4>Brand</h4>
              <ul>
                <li><a href="collection.html">Collection 001</a></li>
                <li><a href="about.html">Our Story</a></li>
                <li><a href="donate.html">Donate</a></li>
                <li><a href="blog.html">Journal</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div class="site-footer__news">
              <h4>Join the Community</h4>
              <p class="small" style="margin-bottom:1rem;">10% off your first order, and stories worth reading.</p>
              <form data-newsletter>
                <label class="visually-hidden" for="footer-email">Email address</label>
                <input type="email" id="footer-email" placeholder="Email address" autocomplete="email" required />
                <button class="btn btn--ghost-light btn--wide" type="submit">Subscribe</button>
              </form>
              <p class="small" style="opacity:.6; margin-top:.75rem;">[SHOPIFY: newsletter form → email marketing app]</p>
            </div>
          </div>
          <div class="site-footer__bottom">
            <div class="site-footer__legal">
              <a href="shipping.html">Shipping Policy</a>
              <a href="privacy.html">Privacy Policy</a>
              <a href="blog.html">Journal</a>
            </div>
            <div class="site-footer__social">
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg></a>
              <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14.5 3v10.8a3.8 3.8 0 1 1-3.2-3.75"/><path d="M14.5 5.5c.8 2 2.4 3.3 4.7 3.5"/></svg></a>
              <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" fill="currentColor" stroke="none"/></svg></a>
            </div>
            <p>© 2026 Human Appeal Shop. A trading arm of Human Appeal — registered charity. <span style="opacity:.6">[CONFIRM: charity reg. number]</span></p>
          </div>
        </div>
      </footer>

      <button class="wf-toggle" id="wf-toggle" type="button" aria-pressed="${isWireframe}">
        ${isWireframe ? "View: Wireframe — switch to Styled" : "View: Styled — switch to Wireframe"}
      </button>

      <button class="chat-fab" id="chat-fab" aria-label="Open support chat" aria-expanded="false">${ICONS.chat}</button>
      <div class="chat-pop" id="chat-pop" role="dialog" aria-label="Support chat">
        <p class="h-coll" style="font-size:.85rem; margin-bottom:.5rem;">Salaam — how can we help?</p>
        <p class="small muted">We usually reply within a few hours, insha'Allah.</p>
        <div class="shopify-slot" style="margin-top:.75rem;"><strong>[Shopify app: live chat]</strong> Shopify Inbox / Gorgias widget mounts here.</div>
      </div>`;
  }

  /* ---------------- announcement rotation ---------------- */
  const track = document.getElementById("announce-track");
  if (track && !prefersReducedMotion) {
    const items = track.querySelectorAll(".announcement__item");
    let i = 0;
    setInterval(() => {
      items[i].classList.remove("is-active");
      i = (i + 1) % items.length;
      items[i].classList.add("is-active");
    }, 4200);
  }

  /* ---------------- header shadow on scroll ---------------- */
  const headerBar = document.getElementById("header-bar");
  if (headerBar) {
    const onScroll = () => headerBar.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- drawers (menu / cart / chat) ---------------- */
  function bindDrawer(openBtnId, drawerId, closeAttr) {
    const openBtn = document.getElementById(openBtnId);
    const drawer = document.getElementById(drawerId);
    if (!openBtn || !drawer) return;
    const set = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    openBtn.addEventListener("click", () => set(true));
    drawer.querySelectorAll(`[${closeAttr}]`).forEach((el) => el.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }
  bindDrawer("menu-open", "mobile-menu", "data-close-menu");
  bindDrawer("cart-open", "cart-drawer", "data-close-cart");

  const wfToggle = document.getElementById("wf-toggle");
  if (wfToggle) {
    wfToggle.addEventListener("click", () => {
      localStorage.setItem("ha_wireframe", isWireframe ? "0" : "1");
      location.reload();
    });
  }

  const chatFab = document.getElementById("chat-fab");
  const chatPop = document.getElementById("chat-pop");
  if (chatFab && chatPop) {
    chatFab.addEventListener("click", () => {
      const open = !chatPop.classList.contains("is-open");
      chatPop.classList.toggle("is-open", open);
      chatFab.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------------- scroll reveals ----------------
     Pages that inject markup after load call HA_REVEAL(container)
     to register the new [data-reveal] elements. */
  let registerReveals;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-revealed"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    registerReveals = (root) => {
      (root || document).querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => {
        const stagger = el.dataset.revealDelay;
        if (stagger) el.style.setProperty("--reveal-delay", stagger + "ms");
        io.observe(el);
      });
    };
  } else {
    registerReveals = (root) =>
      (root || document).querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
  }
  registerReveals(document);
  window.HA_REVEAL = registerReveals;

  /* ---------------- shared renderers ---------------- */
  window.HA_UI = {
    stars(rating, count, extraClass) {
      const full = Math.round(rating);
      let s = "";
      for (let k = 0; k < 5; k++) s += `<span style="${k < full ? "" : "opacity:.25"}">${ICONS.star}</span>`;
      return `<span class="rating ${extraClass || ""}" title="[SHOPIFY APP: product reviews — Judge.me / Loox]">
        <span class="rating__stars" aria-hidden="true">${s}</span>
        <span class="rating__count">${rating.toFixed(1)} (${count})</span>
        <span class="visually-hidden">Rated ${rating} out of 5 from ${count} reviews</span></span>`;
    },

    productCard(p, revealDelay) {
      const c = COUNTRIES[p.country] || { name: "All Countries", accent: "var(--gold)" };
      return `
      <a class="product-card" href="product.html?handle=${p.handle}" data-reveal ${revealDelay ? `data-reveal-delay="${revealDelay}"` : ""} data-country="${p.country}">
        <div class="product-card__media">
          ${p.tag ? `<span class="product-card__tag" style="background:${c.accent}">${p.tag}</span>` : ""}
          <div class="ph r-portrait"><span class="ph__label"><strong>Image</strong>${p.phLabel}</span></div>
        </div>
        <div class="product-card__body">
          <p class="product-card__country" style="color:${c.accent}">${c.name} · <span class="arabic" lang="ar">${c.arabic || "الكل"}</span></p>
          <h3 class="product-card__title">${p.title}</h3>
          <p class="product-card__type">${p.type}</p>
          <div class="product-card__meta">
            <span class="product-card__price">${formatPrice(p.price)}</span>
            ${this.stars(p.rating, p.reviews)}
          </div>
        </div>
      </a>`;
    },
  };

  /* ---------------- newsletter (all forms) ---------------- */
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      /* [SHOPIFY: newsletter submit → customer email capture / marketing app] */
      const wrap = form.closest(".newsletter");
      if (wrap) wrap.classList.add("is-done");
      else {
        form.innerHTML = `<p class="small" style="border:1px solid currentColor; padding: .9rem 1rem;">JazakAllah khair — you're in. Check your inbox for 10% off.</p>`;
      }
    });
  });

  /* ---------------- carousels ---------------- */
  document.querySelectorAll("[data-carousel]").forEach((wrap) => {
    const track = wrap.querySelector(".carousel__track");
    wrap.querySelectorAll("[data-carousel-prev]").forEach((b) =>
      b.addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: prefersReducedMotion ? "auto" : "smooth" })));
    wrap.querySelectorAll("[data-carousel-next]").forEach((b) =>
      b.addEventListener("click", () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: prefersReducedMotion ? "auto" : "smooth" })));
  });
})();
