/**
 * booking.js
 * Appointment booking flow: validate form, save to localStorage
 * iNeuBytes Web Development Internship — Task 2 (WBINB10726)
 */

(function () {
  /* ─── State ─────────────────────────────────────────────── */
  let selectedDoctor = null;
  let selectedSlot = null;

  /* ─── Boot ───────────────────────────────────────────────── */
  document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get("id");

    if (doctorId) {
      selectedDoctor = getDoctorById(Number(doctorId));
    }

    initDoctorSelector();
    initDatePicker();
    bindFormEvents();
    prefillDoctorInfo();
    loadDoctorOptions();
  });

  /* ─── Doctor Selector ────────────────────────────────────── */
  function loadDoctorOptions() {
    const sel = document.getElementById("doctor-select");
    if (!sel) return;

    // Add placeholder
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "— Choose a Doctor —";
    sel.appendChild(placeholder);

    DOCTORS.forEach((doc) => {
      const opt = document.createElement("option");
      opt.value = doc.id;
      opt.textContent = `${doc.name} — ${doc.department}`;
      if (selectedDoctor && doc.id === selectedDoctor.id) opt.selected = true;
      sel.appendChild(opt);
    });

    sel.addEventListener("change", () => {
      const id = Number(sel.value);
      selectedDoctor = getDoctorById(id);
      selectedSlot = null;
      prefillDoctorInfo();
      updateSlots();
      clearError("doctor-select");
    });
  }

  function initDoctorSelector() {
    // handled in loadDoctorOptions
  }

  function prefillDoctorInfo() {
    const infoBox = document.getElementById("selected-doctor-info");
    const dateRow = document.getElementById("date-slot-row");
    if (!infoBox) return;

    if (!selectedDoctor) {
      infoBox.style.display = "none";
      if (dateRow) dateRow.style.display = "none";
      return;
    }

    const deptInfo = DEPARTMENTS.find((d) => d.id === selectedDoctor.department) || { icon: "🏥" };
    infoBox.style.display = "flex";
    infoBox.innerHTML = `
      <div class="selected-doc-avatar">
        ${generateDoctorSVGMini(selectedDoctor.name, selectedDoctor.id)}
      </div>
      <div class="selected-doc-details">
        <h4>${selectedDoctor.name}</h4>
        <p>${selectedDoctor.specialization}</p>
        <span class="small-badge">${deptInfo.icon} ${selectedDoctor.department}</span>
        <span class="fee-highlight">₹${selectedDoctor.fee.toLocaleString()} consultation fee</span>
      </div>
    `;
    if (dateRow) dateRow.style.display = "block";
  }

  /* ─── Date Picker ────────────────────────────────────────── */
  function initDatePicker() {
    const dateInput = document.getElementById("appointment-date");
    if (!dateInput) return;

    // Set min date to today, max to 60 days from now
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 60);

    dateInput.min = formatDateForInput(today);
    dateInput.max = formatDateForInput(maxDate);

    dateInput.addEventListener("change", () => {
      updateSlots();
      clearError("appointment-date");
    });
  }

  function formatDateForInput(date) {
    return date.toISOString().split("T")[0];
  }

  /* ─── Slot Rendering ─────────────────────────────────────── */
  function updateSlots() {
    const container = document.getElementById("time-slots-container");
    const slotRow = document.getElementById("slot-row");
    const dateInput = document.getElementById("appointment-date");

    if (!container || !selectedDoctor || !dateInput || !dateInput.value) {
      if (slotRow) slotRow.style.display = "none";
      return;
    }

    if (slotRow) slotRow.style.display = "block";
    selectedSlot = null;

    const { morning = [], afternoon = [], evening = [] } = selectedDoctor.availableSlots;
    container.innerHTML = "";

    const periods = [
      { label: "🌅 Morning", slots: morning },
      { label: "☀️ Afternoon", slots: afternoon },
      { label: "🌆 Evening", slots: evening },
    ];

    periods.forEach(({ label, slots }) => {
      if (slots.length === 0) return;
      const group = document.createElement("div");
      group.className = "slot-group";
      group.innerHTML = `<p class="slot-period-label">${label}</p>
        <div class="slot-btns">${slots
          .map((s) => `<button type="button" class="slot-btn" data-slot="${s}">${s}</button>`)
          .join("")}</div>`;
      container.appendChild(group);
    });

    // Slot click
    container.querySelectorAll(".slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedSlot = btn.dataset.slot;
        clearError("slot-error");
      });
    });
  }

  /* ─── Form Validation ────────────────────────────────────── */
  function validateForm() {
    let valid = true;

    // Patient name
    const name = document.getElementById("patient-name");
    if (!name.value.trim() || name.value.trim().length < 2) {
      showError("patient-name", "Please enter a valid full name (min 2 characters).");
      valid = false;
    } else clearError("patient-name");

    // Age
    const age = document.getElementById("patient-age");
    const ageVal = parseInt(age.value, 10);
    if (!age.value || ageVal < 1 || ageVal > 120) {
      showError("patient-age", "Please enter a valid age (1–120).");
      valid = false;
    } else clearError("patient-age");

    // Gender
    const gender = document.getElementById("patient-gender");
    if (!gender.value) {
      showError("patient-gender", "Please select a gender.");
      valid = false;
    } else clearError("patient-gender");

    // Phone
    const phone = document.getElementById("patient-phone");
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
      showError("patient-phone", "Enter a valid 10-digit Indian mobile number.");
      valid = false;
    } else clearError("patient-phone");

    // Email
    const email = document.getElementById("patient-email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() && !emailRegex.test(email.value.trim())) {
      showError("patient-email", "Enter a valid email address.");
      valid = false;
    } else clearError("patient-email");

    // Doctor
    if (!selectedDoctor) {
      showError("doctor-select", "Please select a doctor.");
      valid = false;
    } else clearError("doctor-select");

    // Date
    const dateInput = document.getElementById("appointment-date");
    if (!dateInput.value) {
      showError("appointment-date", "Please select an appointment date.");
      valid = false;
    } else clearError("appointment-date");

    // Time slot
    if (!selectedSlot) {
      showError("slot-error", "Please select a time slot.");
      valid = false;
    } else clearError("slot-error");

    // Reason (optional but validated for length if provided)
    const reason = document.getElementById("visit-reason");
    if (reason && reason.value.trim().length > 500) {
      showError("visit-reason", "Reason must be under 500 characters.");
      valid = false;
    } else if (reason) clearError("visit-reason");

    return valid;
  }

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) field.classList.add("input-error");
    const errEl = document.getElementById(`${fieldId}-error`);
    if (errEl) {
      errEl.textContent = message;
      errEl.style.display = "block";
    }
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) field.classList.remove("input-error");
    const errEl = document.getElementById(`${fieldId}-error`);
    if (errEl) {
      errEl.textContent = "";
      errEl.style.display = "none";
    }
  }

  /* ─── Form Submit ────────────────────────────────────────── */
  function bindFormEvents() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    // Real-time clear on input
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => clearError(el.id));
      el.addEventListener("change", () => clearError(el.id));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm()) {
        // Scroll to first error
        const firstErr = form.querySelector(".input-error, .error-msg[style*='block']");
        if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      saveBooking();
      window.location.href = "appointment-summary.html";
    });
  }

  /* ─── Save to localStorage ───────────────────────────────── */
  function saveBooking() {
    const booking = {
      id: generateBookingId(),
      bookingDate: new Date().toISOString(),
      status: "Confirmed",
      patient: {
        name: document.getElementById("patient-name").value.trim(),
        age: document.getElementById("patient-age").value,
        gender: document.getElementById("patient-gender").value,
        phone: document.getElementById("patient-phone").value.trim(),
        email: document.getElementById("patient-email").value.trim(),
      },
      doctor: {
        id: selectedDoctor.id,
        name: selectedDoctor.name,
        department: selectedDoctor.department,
        specialization: selectedDoctor.specialization,
        fee: selectedDoctor.fee,
      },
      appointment: {
        date: document.getElementById("appointment-date").value,
        slot: selectedSlot,
        reason: document.getElementById("visit-reason")?.value.trim() || "",
      },
    };

    // Save latest
    localStorage.setItem("latestBooking", JSON.stringify(booking));

    // Save to history
    const history = JSON.parse(localStorage.getItem("appointmentHistory") || "[]");
    history.unshift(booking);
    localStorage.setItem("appointmentHistory", JSON.stringify(history));
  }

  function generateBookingId() {
    const ts = Date.now().toString(36).toUpperCase();
    const rnd = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `APT-${ts}-${rnd}`;
  }

  /* ─── Mini SVG helper ────────────────────────────────────── */
  function generateDoctorSVGMini(name, id) {
    const initials = name
      .replace("Dr. ", "")
      .split(" ")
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
    return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" width="60" height="60">
      <defs>
        <linearGradient id="mg${id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${c1}"/>
          <stop offset="100%" style="stop-color:${c2}"/>
        </linearGradient>
      </defs>
      <circle cx="30" cy="30" r="30" fill="url(#mg${id})"/>
      <circle cx="30" cy="24" r="10" fill="rgba(255,255,255,0.9)"/>
      <ellipse cx="30" cy="50" rx="16" ry="13" fill="rgba(255,255,255,0.9)"/>
      <text x="30" y="28" text-anchor="middle" font-size="10" font-weight="bold" fill="${c1}" font-family="Inter,sans-serif">${initials}</text>
    </svg>`;
  }
})();
