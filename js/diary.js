// TOHFA.com - Gift Diary Table, Add Gift Form, Delete, and localStorage Persistence

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("gift-diary");

  const toggleFormBtn = document.getElementById("toggleAddFormBtn");
  const cancelFormBtn = document.getElementById("cancelAddFormBtn");
  const diaryFormCard = document.getElementById("diaryFormCard");
  const diaryForm = document.getElementById("diaryForm");
  const tableBody = document.getElementById("diaryTableBody");
  const mobileList = document.getElementById("diaryMobileList");
  const emptyState = document.getElementById("diaryEmptyState");
  const giftSuggestionsList = document.getElementById("giftNameOptions");

  // Populate gift name suggestions from catalog for convenience
  if (giftSuggestionsList) {
    giftSuggestionsList.innerHTML = GIFTS_DATA
      .map(g => `<option value="${escapeHTML(g.name)}"></option>`)
      .join("");
  }

  // Default date input to today's date
  const dateInput = document.getElementById("entryDate");
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  // Toggle Add Gift form
  toggleFormBtn.addEventListener("click", () => {
    const isOpen = diaryFormCard.classList.toggle("open");
    toggleFormBtn.textContent = isOpen ? "✕ Close Form" : "+ Add Gift";
  });

  cancelFormBtn.addEventListener("click", () => {
    diaryFormCard.classList.remove("open");
    toggleFormBtn.textContent = "+ Add Gift";
    diaryForm.reset();
  });

  // Delete one entry by ID
  function deleteEntry(entryId) {
    const updated = getDiaryEntries().filter(item => item.id !== entryId);
    saveDiaryEntries(updated);
    renderDiary();
  }

  // Render both desktop table and mobile card list
  function renderDiary() {
    const entries = getDiaryEntries();

    if (entries.length === 0) {
      tableBody.innerHTML = "";
      mobileList.innerHTML = "";
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";

    // Desktop table rows
    tableBody.innerHTML = entries
      .map(entry => {
        const statusClass = entry.status === "Planned" ? "status-planned" : "status-given";
        const statusIcon = entry.status === "Planned" ? "⏳" : "✓";
        return `
          <tr>
            <td>${escapeHTML(formatReadableDate(entry.date))}</td>
            <td>${escapeHTML(entry.person)}</td>
            <td>${escapeHTML(entry.occasion)}</td>
            <td><strong>${escapeHTML(entry.gift)}</strong></td>
            <td>₹${escapeHTML(entry.price)}</td>
            <td><span class="status-pill ${statusClass}">${statusIcon} ${escapeHTML(entry.status)}</span></td>
            <td>
              <button type="button" class="btn btn-danger-soft delete-btn" data-id="${escapeHTML(entry.id)}">Delete</button>
            </td>
          </tr>
        `;
      })
      .join("");

    // Mobile cards (matching PDF mobile layout)
    mobileList.innerHTML = entries
      .map(entry => {
        const statusClass = entry.status === "Planned" ? "status-planned" : "status-given";
        const statusIcon = entry.status === "Planned" ? "⏳" : "✓";
        return `
          <div class="diary-mobile-card">
            <div class="diary-mobile-top">
              <span>${escapeHTML(entry.gift)}</span>
              <span>₹${escapeHTML(entry.price)}</span>
            </div>
            <div class="diary-mobile-meta">
              ${escapeHTML(entry.person)} &bull; ${escapeHTML(entry.occasion)}
            </div>
            <div class="diary-mobile-bottom">
              <span class="diary-mobile-meta" style="margin-bottom:0;">${escapeHTML(formatReadableDate(entry.date))}</span>
              <span class="status-pill ${statusClass}">${statusIcon} ${escapeHTML(entry.status)}</span>
              <button type="button" class="btn btn-danger-soft delete-btn" data-id="${escapeHTML(entry.id)}">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");

    // Attach delete click handlers
    document.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        deleteEntry(btn.dataset.id);
      });
    });
  }

  // Handle Add Gift form submission
  diaryForm.addEventListener("submit", event => {
    event.preventDefault();

    const dateVal = document.getElementById("entryDate").value;
    const personVal = document.getElementById("entryPerson").value.trim();
    const occasionVal = document.getElementById("entryOccasion").value.trim();
    const giftVal = document.getElementById("entryGift").value.trim();
    const priceVal = Number(document.getElementById("entryPrice").value);
    const statusVal = document.getElementById("entryStatus").value;

    if (!dateVal || !personVal || !occasionVal || !giftVal || isNaN(priceVal) || priceVal < 0) {
      return;
    }

    const newEntry = {
      id: "gift-" + Date.now(),
      date: dateVal,
      person: personVal,
      occasion: occasionVal,
      gift: giftVal,
      price: Math.round(priceVal),
      status: statusVal
    };

    const entries = getDiaryEntries();
    entries.unshift(newEntry);
    saveDiaryEntries(entries);

    diaryForm.reset();
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    diaryFormCard.classList.remove("open");
    toggleFormBtn.textContent = "+ Add Gift";
    renderDiary();
  });

  renderDiary();
});
