/**
 * script.js
 * Shared navigation, UI interactions, doctor-details page
 * iNeuBytes Web Development Internship — Task 2 (WBINB10726)
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initMobileMenu();
    initScrollAnimations();
    initDoctorDetailsPage();
    highlightActiveNav();
    initBackToTop();
  });

  /* ─── Navigation ─────────────────────────────────────────── */
  function initNav() {
    const navbar = document.getElementById("main-nav");
    if (!navbar) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        navbar.classList.add("nav-scrolled");
      } else {
        navbar.classList.remove("nav-scrolled");
      }
    });
  }

  function highlightActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
      toggle.innerHTML = isOpen ? "✕" : "☰";
    });

    // Close on nav link click
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.innerHTML = "☰";
      });
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("open");
        toggle.innerHTML = "☰";
      }
    });
  }

  /* ─── Scroll Animations ──────────────────────────────────── */
  function initScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".scroll-reveal").forEach((el) => observer.observe(el));
  }

  /* ─── Back To Top ────────────────────────────────────────── */
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.style.opacity = window.scrollY > 400 ? "1" : "0";
      btn.style.pointerEvents = window.scrollY > 400 ? "all" : "none";
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ─── Doctor Details Page ────────────────────────────────── */
  function initDoctorDetailsPage() {
    const detailsContainer = document.getElementById("doctor-details-container");
    if (!detailsContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get("id");

    if (!doctorId) {
      detailsContainer.innerHTML = `<div class="empty-state"><h3>Doctor not found</h3><a href="doctors.html" class="btn btn-primary">Browse Doctors</a></div>`;
      return;
    }

    // Resolve getDoctorById from doctorsData.js
    const doctor = typeof getDoctorById === "function" ? getDoctorById(Number(doctorId)) : null;
    if (!doctor) {
      detailsContainer.innerHTML = `<div class="empty-state"><h3>Doctor not found</h3><a href="doctors.html" class="btn btn-primary">Browse Doctors</a></div>`;
      return;
    }

    renderDoctorDetails(doctor, detailsContainer);
    updatePageTitle(doctor);
  }

  function renderDoctorDetails(doc, container) {
    const deptInfo = DEPARTMENTS.find((d) => d.id === doc.department) || { icon: "🏥" };
    const colors = [
      ["#667eea", "#764ba2"],
      ["#11998e", "#38ef7d"],
      ["#f093fb", "#f5576c"],
      ["#4facfe", "#00f2fe"],
      ["#43e97b", "#38f9d7"],
      ["#fa709a", "#fee140"],
    ];
    const [c1, c2] = colors[(doc.id - 1) % colors.length];
    const initials = doc.name.replace("Dr. ", "").split(" ").slice(0, 2).map((w) => w[0]).join("");

    const allSlots = [
      { period: "🌅 Morning", slots: doc.availableSlots.morning || [] },
      { period: "☀️ Afternoon", slots: doc.availableSlots.afternoon || [] },
      { period: "🌆 Evening", slots: doc.availableSlots.evening || [] },
    ].filter((p) => p.slots.length > 0);

    const stars = generateStarsHTML(doc.rating);

    container.innerHTML = `
      <div class="detail-hero scroll-reveal">
        <div class="detail-hero-left">
          <div class="detail-avatar" style="background: linear-gradient(135deg,${c1},${c2})">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="40" r="20" fill="rgba(255,255,255,0.9)"/>
              <ellipse cx="50" cy="80" rx="28" ry="22" fill="rgba(255,255,255,0.9)"/>
              <text x="50" y="46" text-anchor="middle" font-size="16" font-weight="bold" fill="${c1}" font-family="Inter,sans-serif">${initials}</text>
            </svg>
          </div>
        </div>
        <div class="detail-hero-right">
          <span class="dept-pill">${deptInfo.icon} ${doc.department}</span>
          <h1 class="detail-name">${doc.name}</h1>
          <p class="detail-spec">${doc.specialization}</p>
          <div class="detail-rating">
            ${stars}
            <span>${doc.rating}</span>
            <span class="muted">(${doc.reviewCount} reviews)</span>
          </div>
          <div class="detail-stats">
            <div class="stat-box">
              <span class="stat-num">${doc.experience}+</span>
              <span class="stat-label">Years Exp.</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">₹${doc.fee.toLocaleString()}</span>
              <span class="stat-label">Consult Fee</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">${doc.reviewCount}+</span>
              <span class="stat-label">Patients</span>
            </div>
          </div>
          <div class="detail-langs">
            <strong>Languages:</strong>
            ${doc.languages.map((l) => `<span class="lang-tag">${l}</span>`).join("")}
          </div>
          <a href="booking.html?id=${doc.id}" class="btn btn-primary btn-lg book-now-btn">
            📅 Book Appointment
          </a>
        </div>
      </div>

      <div class="detail-body">
        <div class="detail-card scroll-reveal">
          <h2>About</h2>
          <p>${doc.about}</p>
        </div>

        <div class="detail-card scroll-reveal">
          <h2>Education & Qualification</h2>
          <p class="edu-text">🎓 ${doc.education}</p>
        </div>

        <div class="detail-card scroll-reveal">
          <h2>Available Time Slots</h2>
          <div class="slots-preview">
            ${allSlots
              .map(
                ({ period, slots }) => `
              <div class="slot-period">
                <p class="slot-period-label">${period}</p>
                <div class="slot-btns">
                  ${slots.map((s) => `<span class="slot-chip">${s}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
          <a href="booking.html?id=${doc.id}" class="btn btn-primary mt-1">Book a Slot</a>
        </div>
      </div>
    `;

    // Trigger scroll animations for newly added elements
    document.querySelectorAll(".scroll-reveal:not(.visible)").forEach((el) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    });
  }

  function generateStarsHTML(rating) {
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

  function updatePageTitle(doc) {
    document.title = `${doc.name} | MediCare+`;
    const metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Book an appointment with ${doc.name}, ${doc.specialization} at MediCare+. ${doc.experience} years of experience. Fee: ₹${doc.fee}.`
      );
    }
  }
})();
