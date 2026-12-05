const jobsData = [
  {
    organization: "Liaqat University of Health Sciences Jomshoro",
    title: "Software Developer software developerso software developer",
    requirements: "BSCS / BSSE (16 Years Education) BSCS / BSSE (16 Years Education) BSCS / BSSE (16 Years Education) BSCS / BSSE (16 Years Education) BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: "Software Developer",
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: "Software Developer",
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: "Software Developer",
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: "Software Developer",
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: "Software Developer",
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Ministry of IT & Telecom",
    title: ["Software Developer", "Software Developer", "Software Developer"],
    requirements: "BSCS / BSSE (16 Years Education)",
    deadline: "December 18, 2026",
    location: "Islamabad",
    vacancies: "04",
    experience: "2 Years",
    ageLimit: "30 Years",
    link: "#"
  },
  {
    organization: "Federal Public Service Commission",
    title: "Assistant Director",
    requirements: "Master's / BS (2nd Division)",
    deadline: "December 24, 2026",
    location: "All Pakistan",
    vacancies: "12",
    experience: "Nil",
    ageLimit: "28 Years",
    link: "#"
  },
  {
    organization: "National Engineering Services",
    title: "Civil Engineer",
    requirements: "BSc Civil Engineering (PEC Registered)",
    deadline: "January 05, 2027",
    location: "Lahore, Islamabad",
    vacancies: "06",
    experience: "3 Years",
    ageLimit: "35 Years",
    link: "#"
  }
];

const container = document.getElementById("jobs-container");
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

function openJobsSearch() {
  document.querySelectorAll(".nav-dropdown.open").forEach(d => d.classList.remove("open"));
  setSearchBarVisibility(true);
}

closeSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderJobs("");
  setSearchBarVisibility(false);
});

function renderJobs(query = "") {
  const q = query.trim().toLowerCase();

  const filtered = jobsData.filter(job => {
    if (!q) return true;
    const formattedTitle = Array.isArray(job.title) ? job.title.join(", ") : job.title;
    return (
      formattedTitle.toLowerCase().includes(q) ||
      job.organization.toLowerCase().includes(q) ||
      job.requirements.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) ||
      job.deadline.toLowerCase().includes(q)
    );
  });

  resultCountLabel.textContent = q
    ? `Showing ${filtered.length} of ${jobsData.length} jobs`
    : `Showing all ${jobsData.length} jobs`;

  searchClearBtn.classList.toggle("visible", q.length > 0);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-results">
        <h3>No matching jobs found</h3>
        <p>No job listings matched "${query}". Try a different keyword.</p>
        <button type="button" class="button" onclick="clearSearchText()">Clear Search</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(job => {
    const formattedTitle = Array.isArray(job.title) ? job.title.join(", ") : job.title;
    return `
      <div class="job-card">
        <div>
          <h3 class="job-title" title="${formattedTitle}">${formattedTitle}</h3>
          <div class="org-subtitle" title="${job.organization}">${job.organization}</div>
          <div class="meta-strip">
            <strong>Deadline:</strong>
            <span>${job.deadline}</span>
          </div>
        </div>

        <div class="collapsible-details">
          <div class="modal-header">
            <div>
              <h3 class="modal-title">${formattedTitle}</h3>
              <p class="modal-subtitle">${job.organization}</p>
            </div>
            <button class="close-modal-btn" onclick="closeAllDetails()" aria-label="Close details">&#10005;</button>
          </div>

          <div class="requirements-box">
            <span class="requirements-heading">Requirements:</span>
            ${job.requirements}
          </div>

          <div class="details-grid">
            <div class="detail-item"><strong>Location:</strong><br>${job.location}</div>
            <div class="detail-item"><strong>Vacancies:</strong><br>${job.vacancies || "----"}</div>
            <div class="detail-item"><strong>Experience:</strong><br>${job.experience || "----"}</div>
            <div class="detail-item"><strong>Age Limit:</strong><br>${job.ageLimit || "----"}</div>
          </div>
        </div>

        <div class="card-actions">
          <a href="${job.link}" class="visit-btn" target="_blank" rel="noopener noreferrer">
            View Advertisement <span>&#8599;</span>
          </a>
          <button class="toggle-btn" aria-expanded="false" onclick="toggleDetails(this)">
            <span class="btn-text">Show Details</span>
            <span class="arrow">▼</span>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function clearSearchText() {
  searchInput.value = "";
  renderJobs("");
  searchInput.focus();
}

searchInput.addEventListener("input", (e) => {
  renderJobs(e.target.value);
});

searchClearBtn.addEventListener("click", clearSearchText);

function closeAllDetails() {
  document.querySelectorAll(".job-card.is-open").forEach(openCard => {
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
  const currentCard = button.closest(".job-card");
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

renderJobs();