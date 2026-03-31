/**
 * Bra Vibe API Integration
 * Fetches live product deals and injects them into all storefront feed containers.
 *
 * Supported feed IDs:
 *   live-store-feed              → shop.html  (up to 40 products)
 *   live-store-feed-home         → index.html Bestsellers (4 products, offset 0)
 *   live-store-feed-home-collections → index.html Signature edits (3 products, offset 4)
 *   live-store-feed-related      → product.html You may also like (4 products, offset 8)
 */

const API_URL = "https://raw.githubusercontent.com/samyak2403/Bra-Vibe-API/main/data/bras_deals.json";

function formatPrice(amount) {
  return "Rs." + amount.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function truncateString(str, num) {
  return str.length <= num ? str : str.slice(0, num) + "...";
}

function buildCard(deal) {
  const tag1 = `<span class="tag">${deal.brand || "FitFlair"}</span>`;
  const tag2 = `<span class="tag" style="background: rgba(141, 31, 74, 0.8); color: white;">${deal.discount_percentage}% OFF</span>`;
  const title = truncateString(deal.name, 45);

  return `
    <article class="shop-card">
      <img src="${deal.image_url}" alt="${title}" loading="lazy" />
      <div class="copy">
        <div class="tag-row">${tag1}${tag2}</div>
        <h3 title="${deal.name}" style="font-size: 1.15rem; min-height: 2.8em;">${title}</h3>
        <div class="collection-meta" style="margin-top: 1rem;">
          <div class="price-row">
            <span>${formatPrice(deal.price_discounted)}</span>
            <s style="font-size: 0.9em;">${formatPrice(deal.price_original)}</s>
          </div>
          <a href="${deal.product_url}" target="_blank" rel="noopener noreferrer">Shop Now</a>
        </div>
      </div>
    </article>
  `;
}

function showError(container) {
  container.innerHTML = `
    <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: rgba(141,31,74,0.05); border-radius: 20px;">
      <h3 style="margin-top: 0;">Looks like our live feed is taking a break.</h3>
      <p style="color: var(--muted); margin-bottom: 0;">Please refresh the page or try again later.</p>
    </div>`;
}

async function fetchAndRenderProducts() {
  // Collect all feed containers present on this page
  const feeds = [
    { id: "live-store-feed",                   start: 0,  count: 40, type: "cards" },
    { id: "live-store-feed-home",              start: 0,  count: 4,  type: "cards" },
    { id: "live-store-feed-home-collections",  start: 4,  count: 3,  type: "cards" },
    { id: "live-store-feed-related",           start: 8,  count: 4,  type: "cards" },
    { id: "live-editorial-stack",              start: 12, count: 2,  type: "stack" },
    { id: "live-hero-visual",                  start: 14, count: 2,  type: "hero"  },
  ]
    .map(f => ({ ...f, el: document.getElementById(f.id) }))
    .filter(f => f.el);

  if (!feeds.length) return;

  // Show loading state in all card-type containers
  feeds.forEach(f => {
    if (f.type === "cards") {
      f.el.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--muted); padding: 40px;">Loading live collections...</p>`;
    }
  });

  try {
    const response = await fetch(`${API_URL}?t=${new Date().getTime()}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    const deals = data.deals || [];

    feeds.forEach(f => {
      const slice = deals.slice(f.start, f.start + f.count);

      if (f.type === "stack") {
        // Render 2 product images as image-stack layers
        if (!slice.length) return;
        f.el.innerHTML = slice.map((deal, i) => `
          <div class="layer">
            <img src="${deal.image_url}" alt="${truncateString(deal.name, 50)}" loading="${i === 0 ? "eager" : "lazy"}" />
          </div>
        `).join("");
        return;
      }

      if (f.type === "hero") {
        // Render 3 hero-visual cards: large image, tall image, small product info card
        if (!slice.length) return;
        const primary   = slice[0];
        const secondary = slice[1] || slice[0];
        const name      = truncateString(primary.name, 40);
        f.el.innerHTML = `
          <div class="hero-card large">
            <img src="${primary.image_url}" alt="${name}" loading="eager" />
          </div>
          <div class="hero-card tall">
            <img src="${secondary.image_url}" alt="${truncateString(secondary.name, 40)}" loading="lazy" />
          </div>
          <div class="hero-card small">
            <strong>${name}</strong>
            <p>${primary.brand || "FitFlair"} &mdash; ${primary.discount_percentage}% off today</p>
            <div style="font-weight:800; color:var(--brand); margin-bottom:0.6rem;">
              ${formatPrice(primary.price_discounted)}
              <s style="font-weight:400; color:var(--muted); font-size:0.88em; margin-left:0.4rem;">${formatPrice(primary.price_original)}</s>
            </div>
            <a class="btn" href="${primary.product_url}" target="_blank" rel="noopener noreferrer">Shop Now</a>
          </div>
        `;
        return;
      }

      // Default: render as shop cards
      if (!slice.length) {
        f.el.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--muted);">No products found right now. Check back later!</p>`;
      } else {
        f.el.innerHTML = slice.map(buildCard).join("");
      }
    });

  } catch (error) {
    console.error("Failed to load products from API:", error);
    feeds.forEach(f => showError(f.el));
  }
}

document.addEventListener("DOMContentLoaded", fetchAndRenderProducts);
