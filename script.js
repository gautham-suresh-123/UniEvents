document.addEventListener("DOMContentLoaded", function () {


  // 1. ACTIVE NAV LINK

  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(link => {
    const href = link.getAttribute("href").split("?")[0];
    if (href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });


  // 2. EVENT FILTERING + SEARCH (events.html)

  const filterBtns  = document.querySelectorAll(".filter-btn");
  const cards       = document.querySelectorAll(".card");
  const searchInput = document.getElementById("searchInput");
  const grid        = document.getElementById("eventGrid");

  let activeFilter = "all";

  function applyFiltersAndSearch() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let anyVisible = false;

    cards.forEach(card => {
      const category = card.dataset.category || "";
      const status   = card.dataset.status   || "";
      const title    = (card.dataset.title   || "").toLowerCase();
      const desc     = (card.querySelector("p") ? card.querySelector("p").textContent : "").toLowerCase();

      const matchesFilter =
        activeFilter === "all" ||
        activeFilter === category ||
        activeFilter === status;

      const matchesSearch =
        query === "" || title.includes(query) || desc.includes(query);

      if (matchesFilter && matchesSearch) {
        card.style.display = "block";
        anyVisible = true;
      } else {
        card.style.display = "none";
      }
    });

    // "No results" message
    const existing = document.querySelector(".no-results");
    if (!anyVisible && grid) {
      if (!existing) {
        const msg = document.createElement("div");
        msg.className = "no-results";
        msg.textContent = "No events found. Try a different search or filter.";
        grid.appendChild(msg);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", function () {
        filterBtns.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        activeFilter = this.dataset.filter;
        applyFiltersAndSearch();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFiltersAndSearch);
  }


  // 3. AUTO-FILL EVENT FROM URL (register.html)

  const eventSelect     = document.getElementById("event");
  const autofillNotice  = document.getElementById("autofillNotice");

  if (eventSelect) {
    const params       = new URLSearchParams(window.location.search);
    const preselected  = params.get("event");

    if (preselected) {
      // Find the matching option (case-insensitive)
      const options = Array.from(eventSelect.options);
      const match   = options.find(
        opt => opt.value.toLowerCase() === preselected.toLowerCase()
      );

      if (match) {
        eventSelect.value = match.value;
        eventSelect.classList.add("autofilled");

        // Show the notice banner
        if (autofillNotice) {
          autofillNotice.textContent =
            `✅ Event pre-selected: "${match.value}". Fill in your details below.`;
          autofillNotice.classList.add("visible");
        }

        // Scroll to form smoothly
        eventSelect.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }


  // 5. REGISTRATION FORM (register.html)

  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name  = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const roll  = document.getElementById("roll").value.trim();
      const dept  = document.getElementById("department").value;
      const year  = document.getElementById("year").value;
      const event = document.getElementById("event").value;

      if (!name || !email || !roll || !dept || !year || !event) {
        alert("Please fill in all fields before submitting.");
        return;
      }

      const confirmed = confirm(`Confirm registration for "${event}"?`);
      if (!confirmed) return;

      const popup     = document.getElementById("popup");
      const popupText = document.getElementById("popupText");

      popupText.innerHTML =
        `<strong>Name:</strong> ${name}<br>` +
        `<strong>Roll No:</strong> ${roll}<br>` +
        `<strong>Event:</strong> ${event}<br>` +
        `<strong>Department:</strong> ${dept}<br>` +
        `<strong>Year:</strong> ${year}`;

      popup.classList.add("open");
      registerForm.reset();

      // Remove autofill styling after reset
      if (eventSelect) eventSelect.classList.remove("autofilled");
      if (autofillNotice) autofillNotice.classList.remove("visible");
    });
  }


  // 6. CONTACT FORM (contact.html)

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name    = document.getElementById("cName").value.trim();
      const email   = document.getElementById("cEmail").value.trim();
      const subject = document.getElementById("cSubject").value;
      const message = document.getElementById("cMessage").value.trim();

      if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
      }

      const popup = document.getElementById("contactPopup");
      if (popup) popup.classList.add("open");

      contactForm.reset();
    });
  }

}); // end DOMContentLoaded


// POPUP CLOSE HELPERS (global scope for onclick)

function closePopup() {
  const popup = document.getElementById("popup");
  if (popup) popup.classList.remove("open");
}

function closeContactPopup() {
  const popup = document.getElementById("contactPopup");
  if (popup) popup.classList.remove("open");
}