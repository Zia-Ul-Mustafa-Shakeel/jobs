const programsData = [
  {
    title: "University of Engineering & Technology (UET)",
    subtitle: "Bs Computer Science, Bs Electrical Engineering, Bs Mechanical Engineering",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 20, 2026",
    affiliatedHeading: "Affiliated Colleges:",
    affiliatedColleges: ["UET Kala Shah Kakoo", "Gujranwala Campus", "UET Faisalabad Campus", "UET Taxila Campus", "UET Lahore Campus", "UET Sahiwal Campus"],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Software Engineering", "BS Artificial Intelligence", "BS Data Science"],
    campuses: "Islamabad, Rawalpindi",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Fall Admissions 2026",
    subtitle: "National University of Sciences & Technology",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 20, 2026",
    affiliatedHeading: "Affiliated Colleges:",
    affiliatedColleges: ["College of E&ME", "Military College of Signals"],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Computer Science", "BS Software Engineering", "BS Artificial Intelligence", "BS Data Science"],
    campuses: "Islamabad, Rawalpindi",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Undergraduate Intake",
    subtitle: "COMSATS University",
    metaLeft: "Last Date to Apply:",
    metaRight: "December 28, 2026",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Computer Science", "BS Electrical Engineering", "BBA"],
    campuses: "Islamabad, Lahore, Wah",
    buttonText: "View Advertisement",
    buttonLink: "#"
  },
  {
    title: "Spring Admissions 2027",
    subtitle: "FAST NUCES",
    metaLeft: "Last Date to Apply:",
    metaRight: "January 10, 2027",
    affiliatedHeading: "",
    affiliatedColleges: [],
    programHeading: "Offered Programs:",
    programs: ["BS Cyber Security", "BS Computer Science", "BS FinTech"],
    campuses: "Islamabad, Lahore, Karachi, Peshawar",
    buttonText: "View Advertisement",
    buttonLink: "#"
  }
];

const container = document.getElementById("cards-container");
const backdrop = document.getElementById("modal-backdrop");
const searchContainer = document.getElementById("search-container");
const searchInput = document.getElementById("nav-search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const closeSearchBtn = document.getElementById("close-search-btn");
const resultCountLabel = document.getElementById("search-result-count");

function setSearchBarVisibility(show) {
  searchContainer.classList.toggle("open", show);
  document.body.classList.toggle("search-open", show);

  if (show) {
    searchInput.focus();
  } else {
    searchInput.blur();
  }
}

function openAdmissionsSearch() {
  document.querySelectorAll(".nav-dropdown.open").forEach(d => d.classList.remove("open"));
  setSearchBarVisibility(true);
}

closeSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderProgramCards("");
  setSearchBarVisibility(false);
});

function renderProgramCards(query = "") {
  const q = query.trim().toLowerCase();

  const filtered = programsData.filter(card => {
    if (!q) return true;
    return (
      card.title.toLowerCase().includes(q) ||
      card.subtitle.toLowerCase().includes(q) ||
      card.metaRight.toLowerCase().includes(q) ||
      (card.campuses && card.campuses.toLowerCase().includes(q)) ||
      card.programs.some(p => p.toLowerCase().includes(q)) ||
      (card.affiliatedColleges && card.affiliatedColleges.some(c => c.toLowerCase().includes(q)))
    );
  });

  resultCountLabel.textContent = q
    ? `Showing ${filtered.length} of ${programsData.length} admissions`
    : `Showing all ${programsData.length} admissions`;

  searchClearBtn.classList.toggle("visible", q.length > 0);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-results">
        <h3>No matching admissions found</h3>
        <p>No admission listings matched "${query}". Try a different keyword.</p>
        <button type="button" class="button" onclick="clearSearchText()">Clear Search</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((card) => {
    const collegesHeadingText = card.affiliatedHeading !== undefined
      ? card.affiliatedHeading
      : "Affiliated Colleges:";

    const collegesHTML = card.affiliatedColleges && card.affiliatedColleges.length > 0
      ? `
        <div class="meta-strip">
          ${collegesHeadingText ? `<span><strong>${collegesHeadingText}</strong></span>` : ""}
          <span style="width: 100%;">
            <ul>
              ${card.affiliatedColleges.map(college => `<li>${college}</li>`).join("")}
            </ul>
          </span>
        </div>
      `
      : "";

    const headingHTML = card.programHeading
      ? `<li class="program-list-heading">${card.programHeading}</li>`
      : "";

    const campusesHTML = card.campuses
      ? `<p class="campuses"><strong>Campuses:</strong> ${card.campuses}</p>`
      : "";

    return `
      <article class="program-card">
        <div class="card-header">
          <div class="track-row">
            <h2 class="track-title" title="${card.title}">${card.title}</h2>
          </div>
          <div class="uni-subtitle" title="${card.subtitle}">${card.subtitle}</div>
          <div class="meta-strip">
            <span><strong>${card.metaLeft}</strong></span>
            <span>${card.metaRight}</span>
          </div>
        </div>

        <div class="collapsible-details">
          <div class="modal-header">
            <div>
              <h3 class="modal-title">${card.subtitle}</h3>
              <p class="modal-subtitle">${card.title}</p>
            </div>
            <button class="close-modal-btn" onclick="closeAllDetails()" aria-label="Close details">&#10005;</button>
          </div>
          ${collegesHTML}
          <div class="program-list-box">
            <ul class="program-list">
              ${headingHTML}
              ${card.programs.map(prog => `<li>${prog}</li>`).join("")}
            </ul>
          </div>
          ${campusesHTML}
        </div>

        <div class="card-footer card-actions">
          <a href="${card.buttonLink}" target="_blank" rel="noopener noreferrer" class="apply-btn">
            ${card.buttonText} <span>&#8599;</span>
          </a>
          <button class="toggle-btn" aria-expanded="false" onclick="toggleDetails(this)">
            <span class="btn-text">Show Details</span>
            <span class="arrow">▼</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function clearSearchText() {
  searchInput.value = "";
  renderProgramCards("");
  searchInput.focus();
}

searchInput.addEventListener("input", (e) => {
  renderProgramCards(e.target.value);
});

searchClearBtn.addEventListener("click", clearSearchText);

function closeAllDetails() {
  document.querySelectorAll(".program-card.is-open").forEach(openCard => {
    openCard.classList.remove("is-open");
    openCard.querySelector(".collapsible-details").classList.remove("open");
    const otherBtn = openCard.querySelector(".toggle-btn");
    otherBtn.setAttribute("aria-expanded", "false");
    otherBtn.querySelector(".btn-text").textContent = "Show Details";
  });
  backdrop.classList.remove("active");
}

function toggleDetails(button) {
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  const currentCard = button.closest(".program-card");
  const details = currentCard.querySelector(".collapsible-details");
  const btnText = button.querySelector(".btn-text");

  closeAllDetails();

  if (!isExpanded) {
    button.setAttribute("aria-expanded", "true");
    currentCard.classList.add("is-open");
    details.classList.add("open");
    btnText.textContent = "Hide Details";
    backdrop.classList.add("active");
  }
}

// Mobile/click support for navbar dropdown
document.querySelectorAll(".dropdown-toggle").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const parent = btn.closest(".nav-dropdown");
    parent.classList.toggle("open");
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".nav-dropdown.open").forEach(d => d.classList.remove("open"));
});

// Keyboard shortcuts: "/" opens search, "Escape" closes modal or search bar
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput && document.activeElement.tagName !== "INPUT") {
    e.preventDefault();
    setSearchBarVisibility(true);
  } else if (e.key === "Escape") {
    closeAllDetails();
    document.querySelectorAll(".nav-dropdown.open").forEach(d => d.classList.remove("open"));
    if (searchContainer.classList.contains("open")) {
      setSearchBarVisibility(false);
    }
  }
});

renderProgramCards();