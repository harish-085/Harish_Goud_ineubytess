/**
 * doctorSearch.js
 * Search by name + department filter logic
 * iNeuBytes Web Development Internship — Task 2 (WBINB10726)
 */

(function () {
  /* ─── State ─────────────────────────────────────────────── */
  let currentDept = "all";
  let currentQuery = "";
  let currentSort = "name";

  /* ─── DOM refs (set after DOMContentLoaded) ─────────────── */
  let doctorGrid, noResults, searchInput, sortSelect, resultCount;

  /* ─── Boot ───────────────────────────────────────────────── */
  document.addEventListener("DOMContentLoaded", () => {
    doctorGrid = document.getElementById("doctor-grid");
    noResults = document.getElementById("no-results");
    searchInput = document.getElementById("search-input");
    sortSelect = document.getElementById("sort-select");
    resultCount = document.getElementById("result-count");

    buildDepartmentFilter();
    bindEvents();

    // Check URL params for pre-selected department (from home page links)
    const urlParams = new URLSearchParams(window.location.search);
    const deptParam = urlParams.get("dept");
    if (deptParam) {
      currentDept = deptParam;
      document.querySelectorAll(".dept-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.dept === deptParam);
      });
    }

    renderDoctors();
  });

  /* ─── Build filter buttons ───────────────────────────────── */
  function buildDepartmentFilter() {
    const container = document.getElementById("dept-filters");
    if (!container) return;
    DEPARTMENTS.forEach((dept) => {
      const btn = document.createElement("button");
      btn.className = "dept-btn" + (dept.id === "all" ? " active" : "");
      btn.dataset.dept = dept.id;
      btn.innerHTML = `<span class="dept-icon">${dept.icon}</span> ${dept.label}`;
      btn.addEventListener("click", () => {
        currentDept = dept.id;
        document.querySelectorAll(".dept-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderDoctors();
      });
      container.appendChild(btn);
    });
  }

  /* ─── Bind events ────────────────────────────────────────── */
  function bindEvents() {
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentQuery = searchInput.value.trim().toLowerCase();
        renderDoctors();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        currentSort = sortSelect.value;
        renderDoctors();
      });
    }
  }

  /* ─── Filter + sort ─────────────────────────────────────── */
  function getFilteredDoctors() {
    let list = [...DOCTORS];

    if (currentDept !== "all") {
      list = list.filter((d) => d.department === currentDept);
    }

    if (currentQuery) {
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(currentQuery) ||
          d.specialization.toLowerCase().includes(currentQuery) ||
          d.department.toLowerCase().includes(currentQuery)
      );
    }

    switch (currentSort) {
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "experience":
        list.sort((a, b) => b.experience - a.experience);
        break;
      case "fee-low":
        list.sort((a, b) => a.fee - b.fee);
        break;
      case "fee-high":
        list.sort((a, b) => b.fee - a.fee);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }

  /* ─── Render doctor cards ───────────────────────────────── */
  function renderDoctors() {
    if (!doctorGrid) return;
    const doctors = getFilteredDoctors();

    if (resultCount) {
      resultCount.textContent = `${doctors.length} doctor${doctors.length !== 1 ? "s" : ""} found`;
    }

    if (doctors.length === 0) {
      doctorGrid.innerHTML = "";
      if (noResults) noResults.style.display = "flex";
      return;
    }
    if (noResults) noResults.style.display = "none";

    doctorGrid.innerHTML = doctors.map(createDoctorCard).join("");

    // Stagger animation
    doctorGrid.querySelectorAll(".doctor-card").forEach((card, i) => {
      card.style.animationDelay = `${i * 60}ms`;
    });
  }

  /* ─── Card template ─────────────────────────────────────── */
  function createDoctorCard(doc) {
    const stars = generateStars(doc.rating);
    const slotCount =
      (doc.availableSlots.morning?.length || 0) +
      (doc.availableSlots.afternoon?.length || 0) +
      (doc.availableSlots.evening?.length || 0);
    const deptInfo = DEPARTMENTS.find((d) => d.id === doc.department) || { icon: "🏥" };

    return `
      <article class="doctor-card fade-in" data-id="${doc.id}">
        <div class="card-header-band"></div>
        <div class="card-avatar-wrap">
          <div class="card-avatar" style="background: var(--avatar-bg-${(doc.id % 6) + 1})">
            ${generateDoctorSVG(doc.name, doc.id)}
          </div>
          <span class="dept-badge">${deptInfo.icon} ${doc.department}</span>
        </div>
        <div class="card-body">
          <h3 class="doc-name">${doc.name}</h3>
          <p class="doc-spec">${doc.specialization}</p>
          <div class="doc-meta">
            <span class="meta-item"><i class="icon-exp"></i>${doc.experience} yrs exp.</span>
            <span class="meta-divider">•</span>
            <span class="meta-item"><i class="icon-slots"></i>${slotCount} slots</span>
          </div>
          <div class="doc-rating">
            ${stars}
            <span class="rating-num">${doc.rating}</span>
            <span class="review-count">(${doc.reviewCount})</span>
          </div>
          <div class="card-footer-actions">
            <span class="fee-tag">₹${doc.fee.toLocaleString()} / visit</span>
            <div class="card-btns">
              <a href="doctor-details.html?id=${doc.id}" class="btn btn-outline btn-sm">Profile</a>
              <a href="booking.html?id=${doc.id}" class="btn btn-primary btn-sm">Book</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ─── Helpers ────────────────────────────────────────────── */
  function generateStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= full) html += `<span class="star filled">★</span>`;
      else if (i === full + 1 && half) html += `<span class="star half">★</span>`;
      else html += `<span class="star empty">☆</span>`;
    }
    return html;
  }

  function generateDoctorSVG(name, id) {
    const initials = name
      .split(" ")
      .filter((w) => w.startsWith("Dr.") === false)
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    const colors = [
      ["#667eea", "#764ba2"],
      ["#11998e", "#38ef7d"],
      ["#f093fb", "#f5576c"],
      ["#4facfe", "#00f2fe"],
      ["#43e97b", "#38f9d7"],
      ["#fa709a", "#fee140"],
    ];
    const [c1, c2] = colors[(id - 1) % colors.length];
    return `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad${id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${c1}"/>
            <stop offset="100%" style="stop-color:${c2}"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="40" fill="url(#grad${id})"/>
        <circle cx="40" cy="32" r="14" fill="rgba(255,255,255,0.9)"/>
        <ellipse cx="40" cy="68" rx="22" ry="18" fill="rgba(255,255,255,0.9)"/>
        <text x="40" y="38" text-anchor="middle" font-size="13" font-weight="bold" fill="${c1}" font-family="Inter,sans-serif">${initials}</text>
      </svg>
    `;
  }

  /* expose for other scripts */
  window.generateStars = generateStars;
  window.generateDoctorSVG = generateDoctorSVG;
})();
