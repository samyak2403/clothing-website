const siteData = window.FITFLAIR_DATA || {};
const brand = siteData.brand || {};
const navItems = siteData.nav || [];
const footerColumns = siteData.footer || [];
const announcements = siteData.announcements || {};

// Dynamically resolve paths for local file:// viewing or any subdirectory
const isSubpage = window.location.pathname.includes('/pages/') || window.location.pathname.includes('\\pages\\');
const basePath = isSubpage ? '../' : './';

function resolvePath(path) {
  if (!path) return '';
  if (path.startsWith('/')) return basePath + path.substring(1);
  return path;
}

function renderLinks(items) {
  return items
    .map((item) => `<a href="${resolvePath(item.href)}" data-link>${item.label}</a>`)
    .join("");
}

function renderFooterColumns(columns) {
  return columns
    .map(
      (column) => `
          <div>
            <h4>${column.title}</h4>
            <div class="footer-links">
              ${column.links.map((item) => `<a href="${resolvePath(item.href)}">${item.label}</a>`).join("")}
            </div>
          </div>`
    )
    .join("");
}

function mountSiteLayout() {
  const body = document.body;
  const pageKey = body.dataset.pageKey || "";
  const fallbackAnnouncement = body.dataset.announcement || "Premium comfort essentials are now live.";
  const announcement = announcements[pageKey] || fallbackAnnouncement;
  const brandBadge = brand.logoPath
    ? `<img class="brand-logo" src="${resolvePath(brand.logoPath)}" alt="${brand.logoAlt || `${brand.name || "FitFlair"} logo`}" />`
    : `<span>${brand.mark || "F"}</span>`;
  const headerTarget = document.getElementById("site-header");
  const footerTarget = document.getElementById("site-footer");

  if (headerTarget) {
    headerTarget.innerHTML = `
      <header class="site-header">
        <div class="announcement">${announcement}</div>
        <div class="container nav-wrap">
          <a class="brand-mark" href="${resolvePath('/index.html')}">${brandBadge}</a>
          <nav class="nav" data-nav>
            ${renderLinks(navItems)}
          </nav>
          <div class="nav-actions">
            <a class="btn-ghost" href="${resolvePath('/pages/cart.html')}">Bag</a>
            <a class="icon-pill" href="${resolvePath('/pages/cart.html')}" aria-label="Open cart">Bag</a>
            <button class="icon-pill menu-toggle" type="button" data-menu-toggle aria-label="Open menu" aria-expanded="false">Menu</button>
          </div>
        </div>
      </header>`;
  }

  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-shell">
            <div>
              <h3>${brand.name || "FitFlair"}</h3>
              <p>
                ${brand.tagline || ""}
              </p>
            </div>
            ${renderFooterColumns(footerColumns)}
          </div>
          <div class="footer-note">
            <span>Copyright <span data-year></span> ${brand.name || "FitFlair"}. ${brand.copyrightSuffix || ""}</span>
            <span>${brand.techLine || ""}</span>
          </div>
        </div>
      </footer>`;
  }
}

mountSiteLayout();
