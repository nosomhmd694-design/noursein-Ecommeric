

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productIcons = {
  'Headphones': '🎧',
  'Shoes':      '👟',
  'Watch':      '⌚',
  'Perfume':    '🌸'
};

function initPageTransitions() {
  const overlay = document.getElementById("pageTransition");
  if (!overlay) return;

  const ptLogo = overlay.querySelector(".pt-logo");

  function pageEnter() {
    const tl = gsap.timeline();
    tl.set(overlay, { clipPath: "inset(0 0 0% 0)", pointerEvents: "none" })
      .to(ptLogo, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power2.in" }, 0)
      .to(overlay, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: () => overlay.style.pointerEvents = "none"
      }, 0.1);
  }

  function pageExit(href, cb) {
    overlay.style.pointerEvents = "all";
    gsap.set(overlay, { clipPath: "inset(100% 0 0% 0)" });
    gsap.set(ptLogo,  { opacity: 0, scale: 0.7 });

    const tl = gsap.timeline({ onComplete: cb });
    tl.to(overlay, {
        clipPath: "inset(0% 0 0% 0)",
        duration: 0.7,
        ease: "power4.inOut"
      })
      .to(ptLogo, {
        opacity: 1, scale: 1,
        duration: 0.4,
        ease: "back.out(2)"
      }, "-=0.2");
  }

  pageEnter();

  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    // Only internal .html links (not anchors)
    if (!href || href.startsWith("#") || href.startsWith("http")) return;

    link.addEventListener("click", (e) => {
      e.preventDefault();
      pageExit(href, () => {
        window.location.href = href;
      });
    });
  });
}

function initIntro() {
  const intro = document.getElementById("intro");
  if (!intro) return;

  const percent = document.getElementById("introPercent");

  const startDelay = 1700;
  const duration   = 1800;
  const startTime  = performance.now() + startDelay;

  function updatePercent(now) {
    const elapsed = now - startTime;
    if (elapsed < 0) { requestAnimationFrame(updatePercent); return; }
    const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
    if (percent) percent.textContent = pct + "%";
    if (pct < 100) requestAnimationFrame(updatePercent);
  }
  requestAnimationFrame(updatePercent);

  setTimeout(() => {
    gsap.to(intro, {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut",
      onComplete: () => {
        intro.style.display = "none";
        animateHero();
      }
    });
  }, 3700);
}

function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.fromTo("#navLogo",
      { y: -60, opacity: 0 },
      { y: 0,   opacity: 1, duration: 0.8 }, 0)
    .fromTo("#navLinks",
      { y: -60, opacity: 0 },
      { y: 0,   opacity: 1, duration: 0.8 }, 0.1)
    .fromTo("#heroTag",
      { y: 40, opacity: 0, scale: 0.8 },
      { y: 0,  opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)" }, 0.3)
    .fromTo("#heroTitle",
      { y: 80, opacity: 0, skewX: -6 },
      { y: 0,  opacity: 1, skewX: 0, duration: 1 }, 0.5)
    .fromTo("#heroSub",
      { y: 30, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.7 }, 0.85)
    .fromTo("#heroCta",
      { y: 40, opacity: 0, scale: 0.7 },
      { y: 0,  opacity: 1, scale: 1, duration: 0.8, ease: "back.out(2.5)" }, 1.05)
    .fromTo(["#shape1","#shape2","#shape3"],
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4, stagger: 0.2, ease: "power3.out" }, 0.4)
    .fromTo("#heroScroll",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }, 1.4);

  magneticHover("#heroCta");
}

function animateCartPage() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.fromTo("#navLogo",
      { y: -50, opacity: 0 },
      { y: 0,   opacity: 1, duration: 0.7 }, 0)
    .fromTo("#navLinks",
      { y: -50, opacity: 0 },
      { y: 0,   opacity: 1, duration: 0.7 }, 0.1)

    .fromTo("#cartHeader .section-tag",
      { y: 30, opacity: 0 },
      { y: 0,  opacity: 1, duration: 0.6, ease: "back.out(2)" }, 0.4)
    .fromTo("#cartHeader .section-title",
      { y: 60, opacity: 0, skewX: -5 },
      { y: 0,  opacity: 1, skewX: 0, duration: 0.9 }, 0.55)

    .fromTo("#cartItemsCol",
      { x: -60, opacity: 0 },
      { x: 0,   opacity: 1, duration: 0.8 }, 0.7)

    .fromTo("#cart-summary",
      { x: 60, opacity: 0 },
      { x: 0,  opacity: 1, duration: 0.8 }, 0.7);

  gsap.fromTo("#cartFooter",
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: "#cartFooter", start: "top 90%" }
    }
  );

  magneticHover(".checkout-btn");
  magneticHover(".shop-btn");
}

function initScrollAnimations() {
  if (typeof ScrollTrigger === "undefined") return;

  document.querySelectorAll(".section-title").forEach(title => {
    ScrollTrigger.create({
      trigger: title,
      start: "top 85%",
      once: true,
      onEnter: () => title.classList.add("line-visible")
    });
  });

  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks  = document.querySelectorAll(".nav-link");
  ScrollTrigger.create({
    trigger: "#products",
    start: "top 60%",
    end: "bottom 60%",
    onEnter:      () => navLinks.forEach(l => l.href?.includes("#products") ? l.classList.add("active") : l.classList.remove("active")),
    onLeave:      () => navLinks.forEach(l => l.classList.remove("active")),
    onEnterBack:  () => navLinks.forEach(l => l.href?.includes("#products") ? l.classList.add("active") : l.classList.remove("active")),
    onLeaveBack:  () => navLinks.forEach(l => l.classList.remove("active")),
  });

  gsap.fromTo("#statsBar .stat-item",
    { y: 50, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out",
      scrollTrigger: { trigger: "#statsBar", start: "top 85%" }
    }
  );

  document.querySelectorAll(".stat-num[data-count]").forEach(el => {
    const target = parseInt(el.dataset.count);
    ScrollTrigger.create({
      trigger: el, start: "top 85%", once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: target }, {
          duration: 1.8, ease: "power2.out",
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + "+";
          }
        });
      }
    });
  });

  const ph = "#productsHeader";
  gsap.fromTo(`${ph} .section-tag`,
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
      scrollTrigger: { trigger: ph, start: "top 80%" } }
  );
  gsap.fromTo(`${ph} .section-title`,
    { y: 50, opacity: 0, skewX: -4 },
    { y: 0, opacity: 1, skewX: 0, duration: 0.9, ease: "power4.out",
      scrollTrigger: { trigger: ph, start: "top 80%" } }
  );
  gsap.fromTo(`${ph} .section-sub`,
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: "power3.out",
      scrollTrigger: { trigger: ph, start: "top 80%" } }
  );

  gsap.fromTo(".card",
    { y: 100, opacity: 0, rotateX: 15, transformPerspective: 900 },
    {
      y: 0, opacity: 1, rotateX: 0,
      duration: 0.9, stagger: 0.15, ease: "power4.out",
      scrollTrigger: { trigger: ".products", start: "top 80%" }
    }
  );

  gsap.fromTo(".promo-content h2",
    { x: -80, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.9, ease: "power4.out",
      scrollTrigger: { trigger: ".promo-banner", start: "top 75%" } }
  );
  gsap.fromTo(".promo-content p",
    { x: -60, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.7, delay: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: ".promo-banner", start: "top 75%" } }
  );
  gsap.fromTo(".promo-btn",
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.7, delay: 0.3, ease: "back.out(2)",
      scrollTrigger: { trigger: ".promo-banner", start: "top 75%" } }
  );

  gsap.fromTo(".footer-content",
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: ".footer", start: "top 90%" } }
  );

  gsap.to("#shape1", {
    yPercent: -30, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.5 }
  });
  gsap.to("#shape2", {
    yPercent: -50, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 2 }
  });
  gsap.to("#shape3", {
    yPercent: -20, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
  });
}

function magneticHover(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const r  = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width  / 2)) * 0.35;
      const dy = (e.clientY - (r.top  + r.height / 2)) * 0.35;
      gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    });
  });
}


function initCardTilt() {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const r    = card.getBoundingClientRect();
      const rotY =  ((e.clientX - r.left  - r.width  / 2) / (r.width  / 2)) * 10;
      const rotX = -((e.clientY - r.top   - r.height / 2) / (r.height / 2)) * 10;
      gsap.to(card, {
        rotateX: rotX, rotateY: rotY,
        transformPerspective: 800,
        duration: 0.3, ease: "power2.out",
        boxShadow: `${-rotY * 2}px ${rotX * 2}px 40px rgba(167,139,250,0.35)`
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0, rotateY: 0,
        duration: 0.7, ease: "elastic.out(1, 0.4)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)"
      });
    });
  });
}

function initRipple() {
  document.querySelectorAll("button, .hero-cta, .shop-btn, .promo-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
      const r      = this.getBoundingClientRect();
      const size   = Math.max(r.width, r.height) * 2;
      const ripple = document.createElement("span");
      ripple.style.cssText = `
        position:absolute; pointer-events:none; border-radius:50%;
        width:${size}px; height:${size}px;
        left:${e.clientX - r.left - size/2}px;
        top:${e.clientY - r.top  - size/2}px;
        background:rgba(255,255,255,0.22);
        transform:scale(0);
      `;
      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);
      gsap.to(ripple, {
        scale: 1, opacity: 0, duration: 0.65, ease: "power2.out",
        onComplete: () => ripple.remove()
      });
    });
  });
}

function initCursorGlow() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const glow = document.createElement("div");
  glow.id = "cursorGlow";
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:9998;
    width:300px; height:300px; border-radius:50%;
    background:radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%);
    transform:translate(-50%,-50%); top:0; left:0;
  `;
  document.body.appendChild(glow);

  const dot = document.createElement("div");
  dot.id = "cursorDot";
  dot.style.cssText = `
    position:fixed; pointer-events:none; z-index:9999;
    width:8px; height:8px; border-radius:50%;
    background:linear-gradient(135deg,#a78bfa,#60a5fa);
    transform:translate(-50%,-50%); top:0; left:0;
    mix-blend-mode:screen;
  `;
  document.body.appendChild(dot);

  window.addEventListener("mousemove", (e) => {
    gsap.to(dot,  { x: e.clientX, y: e.clientY, duration: 0.1, ease: "none" });
    gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.6, ease: "power2.out" });
  });

  document.querySelectorAll("button, a, .card").forEach(el => {
    el.addEventListener("mouseenter", () => gsap.to(dot, { scale: 3.5, duration: 0.3, ease: "power2.out" }));
    el.addEventListener("mouseleave", () => gsap.to(dot, { scale: 1,   duration: 0.3, ease: "power2.out" }));
  });
}

function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const colors = ["#a78bfa","#60a5fa","#f472b6","#34d399"];
  for (let i = 0; i < 28; i++) {
    const span = document.createElement("span");
    const size = Math.random() * 4 + 2;
    span.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration:${Math.random() * 14 + 8}s;
      animation-delay:${Math.random() * -20}s;
      opacity:0;
    `;
    container.appendChild(span);
  }
}

function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  const msg = toast.querySelector(".toast-msg");
  if (msg) msg.textContent = message;
  if (toastTimer) { clearTimeout(toastTimer); gsap.killTweensOf(toast); }
  gsap.fromTo(toast,
    { x: 120, opacity: 0 },
    { x: 0,   opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
  );
  toastTimer = setTimeout(() => {
    gsap.to(toast, { x: 120, opacity: 0, duration: 0.4, ease: "power2.in" });
    toastTimer = null;
  }, 2800);
}

function updateCounter() {
  const badge = document.getElementById("count");
  if (!badge) return;
  badge.textContent = cart.length;
  gsap.fromTo(badge,
    { scale: 0, rotation: -30 },
    { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(3)" }
  );
}


function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounter();
  showToast(`${name} added to cart!`);
  updateCartChips();

  const badge = document.getElementById("count");
  if (badge) {
    badge.classList.remove("added");
    void badge.offsetWidth;
    badge.classList.add("added");
  }

  document.querySelectorAll(".add-btn, .quick-add").forEach(btn => {
    if (btn.getAttribute("onclick")?.includes(`'${name}'`)) {
      gsap.timeline()
        .to(btn, { scale: 0.85, duration: 0.1, ease: "power2.in" })
        .to(btn, { scale: 1.1,  duration: 0.2, ease: "back.out(3)" })
        .to(btn, { scale: 1,    duration: 0.15 });
    }
  });
}

function removeFromCart(index) {
  const items  = document.querySelectorAll(".cart-item");
  const target = items[index];
  if (target) {
    gsap.to(target, {
      x: 80, opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, marginBottom: 0,
      duration: 0.4, ease: "power3.in",
      onComplete: () => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      }
    });
  } else {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

function clearCart() {
  const items = document.querySelectorAll(".cart-item");
  if (items.length > 0) {
    gsap.to(items, {
      x: 80, opacity: 0, stagger: 0.06, duration: 0.35, ease: "power2.in",
      onComplete: () => {
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      }
    });
  } else {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

function checkout() {
  if (cart.length === 0) return;

  const btn = document.querySelector(".checkout-btn");
  if (btn) {
    gsap.timeline()
      .to(btn, { scale: 0.95, duration: 0.1 })
      .to(btn, { scale: 1, duration: 0.2, ease: "back.out(2)" });
  }

  showToast("Order placed! Thank you 🎉");
  setTimeout(clearCart, 900);
}

function renderCart() {
  const list       = document.getElementById("cart-items");
  const totalEl    = document.getElementById("total");
  const subtotalEl = document.getElementById("subtotal");
  const summaryEl  = document.getElementById("cart-summary");
  const emptyEl    = document.getElementById("cart-empty");
  if (!list) return;

  list.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    if (emptyEl)   { emptyEl.style.display = "flex"; gsap.fromTo(emptyEl, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }); }
    if (summaryEl) summaryEl.style.display = "none";
    return;
  }

  if (emptyEl)   emptyEl.style.display   = "none";
  if (summaryEl) summaryEl.style.display = "flex";

  cart.forEach((product, index) => {
    const icon = productIcons[product.name] || "📦";
    const li   = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-icon">${icon}</div>
        <div>
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">Item #${index + 1}</div>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="item-price">$${product.price}</span>
        <button class="remove-btn" onclick="removeFromCart(${index})" title="Remove">✕</button>
      </div>`;
    list.appendChild(li);
    total += product.price;

    gsap.fromTo(li,
      { x: -50, opacity: 0 },
      { x: 0,   opacity: 1, duration: 0.5, delay: index * 0.08, ease: "power3.out" }
    );
  });

  if (subtotalEl) {
    gsap.fromTo(subtotalEl, { scale: 1.3, color: "#a78bfa" }, { scale: 1, color: "#f0f0ff", duration: 0.4, ease: "power2.out" });
    subtotalEl.textContent = "$" + total;
  }
  if (totalEl) {
    gsap.fromTo(totalEl, { scale: 1.3 }, { scale: 1, duration: 0.4, ease: "power2.out" });
    totalEl.textContent = "$" + total;
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const total   = document.documentElement.scrollHeight - window.innerHeight;
    const current = window.scrollY;
    bar.style.width = (total > 0 ? (current / total) * 100 : 0) + "%";
  }, { passive: true });
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof gsap !== "undefined") {
      gsap.fromTo(btn,
        { rotation: 0 },
        { rotation: -360, duration: 0.6, ease: "power2.out" }
      );
    }
  });
}

function updateCartChips() {
  document.querySelectorAll(".card").forEach(card => {
    const btn  = card.querySelector(".add-btn");
    if (!btn) return;
    const name = btn.getAttribute("onclick")?.match(/'([^']+)'/)?.[1];
    if (!name) return;

    const count = cart.filter(i => i.name === name).length;
    let chip    = card.querySelector(".in-cart-chip");

    if (count > 0) {
      if (!chip) {
        chip = document.createElement("span");
        chip.className = "in-cart-chip";
        card.querySelector(".card-img-wrapper").appendChild(chip);
      }
      chip.textContent = count === 1 ? "✓ In cart" : `✓ ${count} in cart`;
      requestAnimationFrame(() => chip.classList.add("show"));
    } else if (chip) {
      chip.classList.remove("show");
      setTimeout(() => chip.remove(), 300);
    }
  });
}

function initImageFade() {
  document.querySelectorAll(".card-img-wrapper img").forEach(img => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"));
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Register GSAP plugins
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
    if (typeof CustomEase   !== "undefined") gsap.registerPlugin(CustomEase);
  }

  const isCartPage  = !!document.getElementById("cart-items");
  const isIndexPage = !!document.getElementById("intro");

  initParticles();
  initNavbarScroll();
  initSmoothScroll();
  initRipple();
  initCursorGlow();
  initScrollProgress();
  initBackToTop();
  initImageFade();
  updateCounter();
  renderCart();
  updateCartChips();

  initPageTransitions();

  if (isIndexPage) {
    initIntro();
    setTimeout(() => {
      initScrollAnimations();
      initCardTilt();
    }, 500);

  } else if (isCartPage) {
    animateCartPage();
    initCardTilt();
  }
});
