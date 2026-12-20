// TOHFA.com - Shared Navbar, LocalStorage Helpers, and Date Utilities

const DIARY_STORAGE_KEY = "tohfa_gift_diary";

// Safely escape user input before inserting into HTML
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

// Read Gift Diary entries from localStorage (seed with sample entries on first visit)
function getDiaryEntries() {
  const saved = localStorage.getItem(DIARY_STORAGE_KEY);
  if (saved === null) {
    localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(INITIAL_DIARY_ENTRIES));
    return INITIAL_DIARY_ENTRIES.slice();
  }
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// Save updated Gift Diary entries to localStorage
function saveDiaryEntries(entries) {
  localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(entries));
}

// Parse YYYY-MM-DD safely in local time and calculate days left from today
function getDaysLeft(dateStr) {
  const parts = dateStr.split("-").map(Number);
  const target = new Date(parts[0], parts[1] - 1, parts[2]);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// Format YYYY-MM-DD as "10 Aug 2026"
function formatReadableDate(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${day} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

// Render the shared navbar on every page and highlight the active page
function renderNavbar(activePage) {
  const container = document.getElementById("navbarContainer");
  if (!container) return;

  const navItems = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "gift-ideas", label: "Gift Ideas", href: "gift-ideas.html" },
    { id: "gift-diary", label: "Gift Diary", href: "gift-diary.html" },
    { id: "reminders", label: "Reminders", href: "reminders.html" },
    { id: "about", label: "About", href: "about.html" }
  ];

  const linksHtml = navItems
    .map(item => {
      const cls = item.id === activePage ? "active" : "";
      return `<li><a href="${item.href}" class="${cls}">${item.label}</a></li>`;
    })
    .join("");

  const diaryCount = getDiaryEntries().length;
  const urgentCount = FESTIVALS_DATA.filter(f => {
    const d = getDaysLeft(f.date);
    return d >= 7 && d <= 15;
  }).length;

  container.innerHTML = `
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo">
          <span class="brand-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 12 20 22 4 22 4 12"></polyline>
              <rect x="2" y="7" width="20" height="5"></rect>
              <line x1="12" y1="22" x2="12" y2="7"></line>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
            </svg>
          </span>
          <span>TOHFA.com</span>
        </a>

        <ul class="nav-links" id="navLinks">
          ${linksHtml}
        </ul>

        <div class="nav-actions">
          <button class="hamburger-btn" id="hamburgerBtn" aria-label="Toggle navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <button class="profile-btn" id="profileBtn" aria-label="Open quick summary">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>

          <div class="profile-popover" id="profilePopover">
            <h4>My TOHFA Summary</h4>
            <p><strong>${diaryCount}</strong> gifts recorded in Gift Diary</p>
            <p><strong>${urgentCount}</strong> festivals in 7–15 day window</p>
          </div>
        </div>
      </div>
    </nav>
  `;

  // Mobile menu toggle
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Profile summary popover toggle
  const profileBtn = document.getElementById("profileBtn");
  const profilePopover = document.getElementById("profilePopover");
  if (profileBtn && profilePopover) {
    profileBtn.addEventListener("click", event => {
      event.stopPropagation();
      profilePopover.classList.toggle("open");
    });
    document.addEventListener("click", event => {
      if (!profilePopover.contains(event.target) && event.target !== profileBtn) {
        profilePopover.classList.remove("open");
      }
    });
  }
}

// Render Diwali, Holi, Eid bar on the Home page
function renderHomeFestivals() {
  const listEl = document.getElementById("homeFestivalList");
  if (!listEl) return;

  // Show Diwali, Holi, and Eid in the order matching the PDF
  const order = ["diwali", "holi", "eid"];
  const homeFestivals = order
    .map(id => FESTIVALS_DATA.find(f => f.id === id))
    .filter(Boolean);

  listEl.innerHTML = homeFestivals
    .map(fest => {
      const days = getDaysLeft(fest.date);
      const daysLabel = days === 0 ? "Today!" : days === 1 ? "in 1 day" : `in ${days} days`;
      const shortName = fest.id === "eid" ? "Eid" : fest.name;
      return `
        <a href="reminders.html" class="festival-mini-card">
          <span class="festival-mini-icon">${fest.icon}</span>
          <div>
            <div class="festival-mini-name">${escapeHTML(shortName)}</div>
            <div class="festival-mini-days">${daysLabel}</div>
          </div>
        </a>
      `;
    })
    .join("");
}
