/**
 * appointmentSummary.js
 * Dynamically renders the appointment confirmation & history
 * iNeuBytes Web Development Internship — Task 2 (WBINB10726)
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    renderConfirmation();
    renderHistory();
    bindPrintButton();
    bindCancelButtons();
  });

  /* ─── Confirmation ───────────────────────────────────────── */
  function renderConfirmation() {
    const container = document.getElementById("confirmation-card");
    if (!container) return;

    const data = JSON.parse(localStorage.getItem("latestBooking") || "null");
    if (!data) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📋</div>
          <h3>No Booking Found</h3>
          <p>It looks like you haven't booked an appointment yet.</p>
          <a href="booking.html" class="btn btn-primary">Book Now</a>
        </div>`;
      return;
    }

    const formattedDate = formatDate(data.appointment.date);
    const bookedAt = formatDateTime(data.bookingDate);
    const deptInfo = DEPARTMENTS.find((d) => d.id === data.doctor.department) || { icon: "🏥" };

    container.innerHTML = `
      <div class="confirmation-header">
        <div class="confirm-icon-wrap">
          <div class="confirm-check">✓</div>
        </div>
        <h2>Appointment Confirmed!</h2>
        <p class="booking-id">Booking ID: <strong>${data.id}</strong></p>
        <p class="booked-at">Booked on ${bookedAt}</p>
      </div>

      <div class="summary-grid">
        <div class="summary-section">
          <h3 class="section-label"><span>👤</span> Patient Details</h3>
          <div class="detail-rows">
            ${detailRow("Name", data.patient.name)}
            ${detailRow("Age", `${data.patient.age} years`)}
            ${detailRow("Gender", capitalize(data.patient.gender))}
            ${detailRow("Phone", data.patient.phone)}
            ${data.patient.email ? detailRow("Email", data.patient.email) : ""}
          </div>
        </div>

        <div class="summary-section">
          <h3 class="section-label"><span>${deptInfo.icon}</span> Doctor Details</h3>
          <div class="detail-rows">
            ${detailRow("Doctor", data.doctor.name)}
            ${detailRow("Department", data.doctor.department)}
            ${detailRow("Specialization", data.doctor.specialization)}
            ${detailRow("Consultation Fee", `₹${data.doctor.fee.toLocaleString()}`)}
          </div>
        </div>

        <div class="summary-section">
          <h3 class="section-label"><span>📅</span> Appointment Details</h3>
          <div class="detail-rows">
            ${detailRow("Date", formattedDate)}
            ${detailRow("Time Slot", data.appointment.slot)}
            ${detailRow("Status", `<span class="status-badge status-confirmed">✓ ${data.status}</span>`)}
            ${data.appointment.reason ? detailRow("Reason", data.appointment.reason) : ""}
          </div>
        </div>
      </div>

      <div class="summary-actions">
        <button class="btn btn-outline" onclick="window.print()">🖨️ Print</button>
        <a href="doctors.html" class="btn btn-secondary">Browse Doctors</a>
        <a href="booking.html" class="btn btn-primary">Book Another</a>
      </div>

      <div class="note-box">
        <strong>📌 Please Note:</strong> Carry this booking ID and a valid photo ID to your appointment.
        Arrive 10 minutes before your scheduled time.
      </div>
    `;
  }

  /* ─── History ────────────────────────────────────────────── */
  function renderHistory() {
    const container = document.getElementById("history-list");
    if (!container) return;

    const history = JSON.parse(localStorage.getItem("appointmentHistory") || "[]");
    const badge = document.getElementById("history-count");
    if (badge) badge.textContent = history.length;

    if (history.length === 0) {
      container.innerHTML = `
        <div class="empty-state small">
          <div class="empty-icon">🗓️</div>
          <p>No appointment history yet.</p>
        </div>`;
      return;
    }

    container.innerHTML = history
      .map((appt) => {
        const deptInfo = DEPARTMENTS.find((d) => d.id === appt.doctor.department) || { icon: "🏥" };
        const statusClass = `status-${appt.status.toLowerCase()}`;
        const isCurrent = appt.id === JSON.parse(localStorage.getItem("latestBooking") || "{}")?.id;
        return `
        <div class="history-card${isCurrent ? " current-appt" : ""}" data-appt-id="${appt.id}">
          <div class="history-icon">${deptInfo.icon}</div>
          <div class="history-details">
            <h4>${appt.doctor.name}</h4>
            <p>${appt.doctor.specialization}</p>
            <div class="history-meta">
              <span>📅 ${formatDate(appt.appointment.date)}</span>
              <span>⏰ ${appt.appointment.slot}</span>
              <span>👤 ${appt.patient.name}</span>
            </div>
            <div class="history-footer-row">
              <span class="booking-id-small">ID: ${appt.id}</span>
              <span class="status-badge ${statusClass}">${appt.status}</span>
              <button class="btn-cancel-small" data-id="${appt.id}">Cancel</button>
            </div>
          </div>
          <div class="history-fee">₹${appt.doctor.fee.toLocaleString()}</div>
        </div>`;
      })
      .join("");

    // Bind cancel buttons
    bindCancelButtons();
  }

  /* ─── Cancel Appointment ─────────────────────────────────── */
  function bindCancelButtons() {
    document.querySelectorAll(".btn-cancel-small").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (!confirm("Are you sure you want to cancel this appointment?")) return;

        let history = JSON.parse(localStorage.getItem("appointmentHistory") || "[]");
        history = history.map((appt) => {
          if (appt.id === id) appt.status = "Cancelled";
          return appt;
        });
        localStorage.setItem("appointmentHistory", JSON.stringify(history));

        // Update latest if same
        const latest = JSON.parse(localStorage.getItem("latestBooking") || "null");
        if (latest && latest.id === id) {
          latest.status = "Cancelled";
          localStorage.setItem("latestBooking", JSON.stringify(latest));
        }

        renderHistory();
        renderConfirmation();
      });
    });
  }

  /* ─── Print ──────────────────────────────────────────────── */
  function bindPrintButton() {
    const btn = document.getElementById("print-btn");
    if (btn) btn.addEventListener("click", () => window.print());
  }

  /* ─── Utilities ──────────────────────────────────────────── */
  function detailRow(label, value) {
    return `<div class="detail-row"><span class="detail-label">${label}</span><span class="detail-value">${value}</span></div>`;
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return "—";
    const d = new Date(isoStr);
    return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  }

  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  }
})();
