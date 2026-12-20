// TOHFA.com - Gift Ideas Filtering, "Why this?", and Smart Gift Suggestion

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("gift-ideas");

  const genderSelect = document.getElementById("genderSelect");
  const occasionSelect = document.getElementById("occasionSelect");
  const relationshipSelect = document.getElementById("relationshipSelect");
  const budgetSelect = document.getElementById("budgetSelect");
  const filterForm = document.getElementById("giftFilterForm");

  // Populate budget dropdown from BUDGET_RANGES in data.js
  BUDGET_RANGES.forEach(range => {
    const option = document.createElement("option");
    option.value = range.id;
    option.textContent = range.label;
    budgetSelect.appendChild(option);
  });

  // Default selections matching the design reference
  genderSelect.value = "Male";
  occasionSelect.value = "Birthday";
  relationshipSelect.value = "Friend";
  budgetSelect.value = "200-500";

  // Check if URL passes an occasion (for example from Reminders page)
  const params = new URLSearchParams(window.location.search);
  const occasionParam = params.get("occasion");
  if (occasionParam) {
    const hasOption = Array.from(occasionSelect.options).some(opt => opt.value === occasionParam);
    if (hasOption) {
      occasionSelect.value = occasionParam;
    }
  }

  // Score and sort gifts inside the selected budget range
  function getRankedGifts(gender, occasion, relationship, budgetId) {
    const budget = BUDGET_RANGES.find(b => b.id === budgetId) || BUDGET_RANGES[1];
    const inBudget = GIFTS_DATA.filter(g => g.price >= budget.min && g.price <= budget.max);

    const scored = inBudget.map(gift => {
      let score = 0;
      if (gift.genders.includes(gender)) score += 3;
      else if (gift.genders.includes("Unisex")) score += 2;

      if (gift.occasions.includes(occasion)) score += 3;
      if (gift.relationships.includes(relationship)) score += 3;

      return { gift, score };
    });

    // Sort by highest match score first, then lowest price
    scored.sort((a, b) => b.score - a.score || a.gift.price - b.gift.price);
    return scored.map(item => item.gift);
  }

  // Build HTML for one gift card
  function createGiftCardHTML(gift, context, showWhyButton) {
    const searchUrl = `https://www.amazon.in/s?k=${encodeURIComponent(gift.name + " gift")}`;
    const whyText = `${gift.reason} Great fit for a ${context.relationship.toLowerCase()} on ${context.occasion} (${context.budgetLabel}).`;

    const whyButtonHTML = showWhyButton
      ? `<button type="button" class="btn btn-soft why-btn">Why this?</button>`
      : "";

    // Show real product photo, or fall back to a simple placeholder if image is missing/broken
    const hasImage = Boolean(gift.image && gift.image.trim());
    const imageMediaHTML = hasImage
      ? `<img src="${escapeHTML(gift.image)}" alt="${escapeHTML(gift.name)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
         <div class="gift-img-placeholder" style="display:none;"><span>🎁</span><div>${escapeHTML(gift.name)}</div></div>`
      : `<div class="gift-img-placeholder"><span>🎁</span><div>${escapeHTML(gift.name)}</div></div>`;

    return `
      <article class="gift-card">
        <div class="gift-img-wrap">
          <span class="price-badge">₹${gift.price}</span>
          ${imageMediaHTML}
        </div>
        <h3 class="gift-name">${escapeHTML(gift.name)}</h3>
        <p class="gift-desc">${escapeHTML(gift.description)}</p>
        <div class="gift-why-box">${escapeHTML(whyText)}</div>
        <div class="gift-actions">
          ${whyButtonHTML}
          <a href="${searchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Buy Now ↗</a>
        </div>
      </article>
    `;
  }

  // Attach toggle behavior to "Why this?" buttons
  function bindWhyButtons(container) {
    container.querySelectorAll(".why-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".gift-card");
        const whyBox = card ? card.querySelector(".gift-why-box") : null;
        if (!whyBox) return;
        const isOpen = whyBox.classList.toggle("open");
        btn.textContent = isOpen ? "Hide reason" : "Why this?";
      });
    });
  }

  // Render both Gift Suggestions and Smart Gift Suggestion sections
  function updateSuggestions() {
    const gender = genderSelect.value;
    const occasion = occasionSelect.value;
    const relationship = relationshipSelect.value;
    const budgetId = budgetSelect.value;
    const budgetObj = BUDGET_RANGES.find(b => b.id === budgetId) || BUDGET_RANGES[1];

    const context = {
      gender,
      occasion,
      relationship,
      budgetLabel: budgetObj.label
    };

    const ranked = getRankedGifts(gender, occasion, relationship, budgetId);
    const topThree = ranked.slice(0, 3);

    // 1. Regular Gift Suggestions
    const headingEl = document.getElementById("suggestionsHeading");
    const gridEl = document.getElementById("suggestionsGrid");
    headingEl.textContent = `Gift Suggestions for Your ${relationship} 🎁`;
    gridEl.innerHTML = topThree.map(gift => createGiftCardHTML(gift, context, true)).join("");
    bindWhyButtons(gridEl);

    // 2. Smart Gift Suggestion (checks Gift Diary to avoid repeats)
    const diaryEntries = getDiaryEntries();
    const givenToPerson = diaryEntries.filter(entry =>
      entry.status === "Given" &&
      entry.person.trim().toLowerCase() === relationship.toLowerCase()
    );
    const givenNamesLower = givenToPerson.map(entry => entry.gift.trim().toLowerCase());

    // Find which gifts in this budget were already given to the selected person
    const skippedGifts = ranked.filter(gift => givenNamesLower.includes(gift.name.toLowerCase()));
    const freshInBudget = ranked.filter(gift => !givenNamesLower.includes(gift.name.toLowerCase()));

    // Ensure 3 fresh suggestions (fall back to other non-given gifts if budget pool is exhausted)
    let smartGifts = freshInBudget.slice(0, 3);
    if (smartGifts.length < 3) {
      const usedIds = new Set(smartGifts.map(g => g.id));
      const extras = GIFTS_DATA.filter(g => !usedIds.has(g.id) && !givenNamesLower.includes(g.name.toLowerCase()));
      smartGifts = smartGifts.concat(extras.slice(0, 3 - smartGifts.length));
    }

    const smartGridEl = document.getElementById("smartGrid");
    let smartHTML = "";

    // Show "Good News!" ONLY when at least one gift was actually skipped
    if (skippedGifts.length > 0) {
      smartGridEl.classList.add("with-good-news");
      const skippedNamesText = skippedGifts.map(g => g.name).join(", ");
      smartHTML += `
        <div class="good-news-card">
          <div class="good-news-head">
            <span class="good-news-icon">✓</span>
            <span>Good News!</span>
          </div>
          <p>You gave <strong>${escapeHTML(skippedNamesText)}</strong> to your ${escapeHTML(relationship.toLowerCase())} before, so we are showing different gift ideas this time.</p>
        </div>
      `;
    } else {
      smartGridEl.classList.remove("with-good-news");
    }

    smartHTML += smartGifts.map(gift => createGiftCardHTML(gift, context, false)).join("");
    smartGridEl.innerHTML = smartHTML;
  }

  filterForm.addEventListener("submit", event => {
    event.preventDefault();
    updateSuggestions();
  });

  // Render initial suggestions on page load
  updateSuggestions();
});
