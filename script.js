// ==============================
// DROPSOURCE — SUPPLIERS DATA
// ==============================

const suppliers = [
  {
    id: 1, flag: "🇨🇳", name: "AliExpress", origin: "China",
    rating: "4.9", reviews: "12,400 reviews",
    desc: "The world's largest dropshipping marketplace. Millions of products across every niche with no MOQ requirement — perfect for beginners testing products.",
    tags: [{ label: "No MOQ", type: "" }, { label: "Beginner Friendly", type: "" }, { label: "30M+ Products", type: "gray" }],
    shipping: "7–30 days", integration: "Shopify, WooCommerce",
    category: "general", sort_products: 30000000, sort_ship: 18
  },
  {
    id: 2, flag: "🇺🇸", name: "Spocket", origin: "US & EU",
    rating: "4.8", reviews: "8,200 reviews",
    desc: "Premium supplier network focused on US and EU-based products. Faster shipping times and higher product quality — great for building a brand.",
    tags: [{ label: "Fast Shipping", type: "" }, { label: "US/EU Based", type: "" }, { label: "Brand Ready", type: "gray" }],
    shipping: "2–7 days", integration: "Shopify, WooCommerce",
    category: "fashion", sort_products: 500000, sort_ship: 4
  },
  {
    id: 3, flag: "🌐", name: "CJ Dropshipping", origin: "Global",
    rating: "4.7", reviews: "6,100 reviews",
    desc: "All-in-one dropshipping platform with warehouses in the US, EU, and Asia. Great for volume sellers who want faster fulfillment than AliExpress.",
    tags: [{ label: "Free Sourcing", type: "" }, { label: "Private Label", type: "amber" }, { label: "Multi-Warehouse", type: "gray" }],
    shipping: "5–15 days", integration: "Shopify, eBay, Etsy",
    category: "general", sort_products: 400000, sort_ship: 10
  },
  {
    id: 4, flag: "🇺🇸", name: "SaleHoo", origin: "USA / NZ",
    rating: "4.7", reviews: "4,900 reviews",
    desc: "A directory of 8,000+ pre-vetted suppliers. Ideal for finding reliable wholesale suppliers and doing thorough market research before committing.",
    tags: [{ label: "8K+ Suppliers", type: "" }, { label: "Research Tool", type: "amber" }, { label: "Vetted", type: "gray" }],
    shipping: "Varies", integration: "Shopify, Amazon",
    category: "general", sort_products: 1500000, sort_ship: 14
  },
  {
    id: 5, flag: "🌐", name: "Zendrop", origin: "Global",
    rating: "4.6", reviews: "3,700 reviews",
    desc: "Built specifically for Shopify dropshippers. Offers branded packaging, auto-fulfillment, and a curated product catalog with fast US shipping.",
    tags: [{ label: "Auto Fulfill", type: "" }, { label: "Branded Pack", type: "amber" }, { label: "US Shipping", type: "gray" }],
    shipping: "3–8 days", integration: "Shopify",
    category: "general", sort_products: 100000, sort_ship: 5
  },
  {
    id: 6, flag: "🇬🇧", name: "Modalyst", origin: "UK / USA",
    rating: "4.5", reviews: "2,800 reviews",
    desc: "Curated fashion and lifestyle products from independent brands. Connects you to real brands willing to dropship — no generic catalog products.",
    tags: [{ label: "Fashion Focus", type: "" }, { label: "Real Brands", type: "amber" }, { label: "Premium", type: "gray" }],
    shipping: "3–10 days", integration: "Shopify, Wix",
    category: "fashion", sort_products: 80000, sort_ship: 6
  },
  {
    id: 7, flag: "🇨🇳", name: "Banggood", origin: "China",
    rating: "4.5", reviews: "5,500 reviews",
    desc: "Specializes in electronics, gadgets, and tech accessories. Competitive pricing with global warehouses. Great alternative to AliExpress for tech niches.",
    tags: [{ label: "Tech Focus", type: "" }, { label: "Global Warehouses", type: "" }, { label: "Low Prices", type: "gray" }],
    shipping: "7–20 days", integration: "Shopify, WooCommerce",
    category: "electronics", sort_products: 200000, sort_ship: 13
  },
  {
    id: 8, flag: "🇺🇸", name: "Wholesale2B", origin: "USA",
    rating: "4.4", reviews: "2,100 reviews",
    desc: "Access to 1M+ products from US-based wholesalers with direct integration to major platforms. Reliable for home, garden, and lifestyle categories.",
    tags: [{ label: "1M+ Products", type: "" }, { label: "US-Based", type: "" }, { label: "Home & Garden", type: "gray" }],
    shipping: "3–7 days", integration: "Shopify, Amazon, eBay",
    category: "home", sort_products: 1000000, sort_ship: 5
  },
  {
    id: 9, flag: "🌐", name: "Printful", origin: "Global",
    rating: "4.8", reviews: "9,300 reviews",
    desc: "The top print-on-demand dropshipper. Perfect for custom t-shirts, mugs, posters, and accessories. No inventory, just upload your designs.",
    tags: [{ label: "Print on Demand", type: "" }, { label: "Custom Branding", type: "amber" }, { label: "No Inventory", type: "gray" }],
    shipping: "2–5 days", integration: "Shopify, Etsy, WooCommerce",
    category: "fashion", sort_products: 300, sort_ship: 3
  },
];

let activeFilter = "all";
let activeSort = "rating";

// ==============================
// RENDER SUPPLIERS
// ==============================
function renderSuppliers() {
  const grid = document.getElementById("suppliersGrid");

  let list = activeFilter === "all"
    ? [...suppliers]
    : suppliers.filter(s => s.category === activeFilter);

  if (activeSort === "shipping") list.sort((a, b) => a.sort_ship - b.sort_ship);
  else if (activeSort === "products") list.sort((a, b) => b.sort_products - a.sort_products);
  else list.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#7A776F;">No suppliers found in this category yet.</div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <div class="sup-card">
      <div class="sup-card-head">
        <div class="sup-flag-name">
          <span class="sup-flag">${s.flag}</span>
          <div>
            <div class="sup-name">${s.name}</div>
            <div class="sup-origin">${s.origin}</div>
          </div>
        </div>
        <div class="sup-rating">
          <div class="stars">★ ${s.rating}</div>
          <div class="review-count">${s.reviews}</div>
        </div>
      </div>
      <div class="sup-card-body">
        <p class="sup-desc">${s.desc}</p>
        <div class="sup-tags">
          ${s.tags.map(t => `<span class="tag ${t.type}">${t.label}</span>`).join("")}
        </div>
        <div class="sup-meta">
          <div class="meta-item">
            <div class="meta-label">Shipping Time</div>
            <div class="meta-val">${s.shipping}</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Platforms</div>
            <div class="meta-val" style="font-size:0.75rem">${s.integration}</div>
          </div>
        </div>
      </div>
      <div class="sup-card-foot">
        <button class="sup-btn" onclick="handleVisit('${s.name}')">Visit ${s.name} →</button>
      </div>
    </div>
  `).join("");

  // Scroll reveal
  const cards = document.querySelectorAll(".sup-card");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach(c => {
    c.style.opacity = "0";
    c.style.transform = "translateY(18px)";
    c.style.transition = "opacity 0.35s ease, transform 0.35s ease, box-shadow 0.22s ease";
    io.observe(c);
  });
}

// ==============================
// VISIT CLICK
// ==============================
function handleVisit(name) {
  alert(`🔗 Visiting ${name}\n\nIn a real blog, this button would open the supplier's website.\n\n💡 Subscribe below to get direct affiliate links + promo codes!`);
}

// ==============================
// FILTER PILLS
// ==============================
function initFilters() {
  document.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter;
      renderSuppliers();
      document.getElementById("suppliers").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ==============================
// SORT
// ==============================
function initSort() {
  document.getElementById("sortSel").addEventListener("change", e => {
    activeSort = e.target.value;
    renderSuppliers();
  });
}

// ==============================
// MOBILE MENU
// ==============================
function initMobileMenu() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// ==============================
// NEWSLETTER
// ==============================
function initNewsletter() {
  document.getElementById("nlBtn").addEventListener("click", () => {
    const name = document.getElementById("nlName").value.trim();
    const email = document.getElementById("nlEmail").value.trim();
    if (!name) { alert("Please enter your first name."); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Please enter a valid email."); return; }
    const btn = document.getElementById("nlBtn");
    btn.textContent = "Sending...";
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById("nlSuccess").style.display = "block";
      btn.style.display = "none";
      document.getElementById("nlName").value = "";
      document.getElementById("nlEmail").value = "";
    }, 1200);
  });
}

// ==============================
// NAVBAR SHADOW ON SCROLL
// ==============================
function initNavScroll() {
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar").style.boxShadow =
      window.scrollY > 8 ? "0 2px 20px rgba(20,18,16,0.09)" : "none";
  });
}

// ==============================
// INIT
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  renderSuppliers();
  initFilters();
  initSort();
  initMobileMenu();
  initNewsletter();
  initNavScroll();
});