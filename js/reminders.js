// TOHFA.com - Upcoming Festival Reminders (Highlights 7-15 Days Away)

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("reminders");

  const gridEl = document.getElementById("remindersGrid");
  const summaryTextEl = document.getElementById("remindersSummaryText");
  const filterAllBtn = document.getElementById("filterAllBtn");
  const filterPriorityBtn = document.getElementById("filterPriorityBtn");

  let activeFilter = "all";

  // Build upcoming festivals list sorted by soonest first
  const upcomingFestivals = FESTIVALS_DATA
    .map(fest => ({
      ...fest,
      daysLeft: getDaysLeft(fest.date)
    }))
    .filter(fest => fest.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  const urgentFestivals = upcomingFestivals.filter(f => f.daysLeft >= 7 && f.daysLeft <= 15);

  if (summaryTextEl) {
    if (urgentFestivals.length > 0) {
      const names = urgentFestivals.map(f => f.name).join(" & ");
      summaryTextEl.innerHTML = `<strong>${urgentFestivals.length} priority reminder(s)</strong> coming up in 7–15 days: <strong>${escapeHTML(names)}</strong>.`;
    } else {
      summaryTextEl.textContent = "No festivals fall in the 7–15 day window right now. Browse upcoming dates below!";
    }
  }

  function renderReminders() {
    const list = activeFilter === "priority" ? urgentFestivals : upcomingFestivals;

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="card empty-state" style="grid-column: 1 / -1;">
          <p>No festivals match this filter right now.</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = list
      .map(fest => {
        const isUrgent = fest.daysLeft >= 7 && fest.daysLeft <= 15;
        const daysLabel = fest.daysLeft === 0 ? "Today!" : fest.daysLeft === 1 ? "in 1 day" : `in ${fest.daysLeft} days`;
        const urgentBadge = isUrgent
          ? `<span class="urgent-tag">⏰ Reminder: 7–15 Days Away</span>`
          : "";

        return `
          <article class="reminder-card ${isUrgent ? "urgent" : ""}">
            <div class="reminder-top">
              <div class="reminder-icon-box">${fest.icon}</div>
              <span class="days-badge">${daysLabel}</span>
            </div>
            ${urgentBadge}
            <div>
              <h3>${escapeHTML(fest.name)}</h3>
              <div class="reminder-date">${escapeHTML(formatReadableDate(fest.date))}</div>
            </div>
            <p class="reminder-tip">${escapeHTML(fest.tip)}</p>
            <a href="gift-ideas.html?occasion=${encodeURIComponent(fest.occasionTag)}" class="btn ${isUrgent ? "btn-primary" : "btn-soft"}" style="width:100%;">
              Find Gift Ideas →
            </a>
          </article>
        `;
      })
      .join("");
  }

  filterAllBtn.addEventListener("click", () => {
    activeFilter = "all";
    filterAllBtn.className = "btn btn-primary";
    filterPriorityBtn.className = "btn btn-soft";
    renderReminders();
  });

  filterPriorityBtn.addEventListener("click", () => {
    activeFilter = "priority";
    filterPriorityBtn.className = "btn btn-primary";
    filterAllBtn.className = "btn btn-soft";
    renderReminders();
  });

  renderReminders();
});
