# Task 2 — Doctor Appointment Booking System

## Internship Details

| Field | Value |
|-------|-------|
| **Name** | E Harish Goud |
| **Registration No.** | *(Add your registration number here)* |
| **Course ID** | WBINB10726 |
| **Internship** | iNeuBytes Web Development Internship |
| **Task** | Task 2 — Doctor Appointment Booking System |

---

## Project Overview

A fully client-side Doctor Appointment Booking System built with **HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no backend. All data is handled in-memory (JavaScript arrays) and persisted via **localStorage**.

---

## File Structure

```
Task2/
├── index.html                 # Home Page — hero, department grid, featured doctors
├── doctors.html               # Doctor Listing — search + department filter + sort
├── doctor-details.html        # Doctor Profile — qualifications, slots, booking CTA
├── booking.html               # Appointment Booking Form — full validation
├── appointment-summary.html   # Confirmation + History (from localStorage)
├── css/
│   └── style.css              # All styles — responsive, healthcare-themed
├── js/
│   ├── doctorsData.js         # Doctor dataset (18 doctors, 7 departments)
│   ├── doctorSearch.js        # Search by name + department filter + sort
│   ├── booking.js             # Slot selection, form validation, localStorage save
│   ├── appointmentSummary.js  # Render confirmation + history + cancel
│   └── script.js              # Shared nav, scroll animations, doctor-details render
└── README.md                  # This file
```

---

## Features Implemented

### User Module
| Feature | Status | Notes |
|---------|--------|-------|
| Home Page | ✅ | Hero, stats, department grid, featured doctors, testimonials |
| Doctor Listings | ✅ | Grid of all 18 doctors with cards |
| Doctor Search | ✅ | Real-time search by name, speciality, or department |
| Department Filter | ✅ | 7 department filter buttons (sticky bar) |
| Sort Controls | ✅ | Sort by name, rating, experience, fee |
| Doctor Profile | ✅ | Full profile: about, education, stats, slots, booking CTA |
| Appointment Booking Form | ✅ | All fields with inline validation |
| Appointment Confirmation | ✅ | Unique booking ID, full summary card |
| Appointment History | ✅ | All past bookings from localStorage |
| Cancel Appointment | ✅ | Updates status in localStorage |

### Form Validation (booking.js)
- Full name — required, min 2 chars
- Age — required, 1–120 range
- Gender — required dropdown
- Phone — required, Indian mobile format (6–9 × 10 digits)
- Email — optional, valid format when provided
- Doctor — must select one
- Date — required, min today, max 60 days ahead
- Time Slot — must select one
- Reason — optional, max 500 chars
- Inline error messages, input-level error highlighting, scroll-to-first-error

---

## Doctor Dataset

18 doctors across 7 departments:

| Department | Doctors |
|------------|---------|
| Cardiology | Dr. Ananya Sharma, Dr. Rajesh Kumar, Dr. Sanjay Chopra |
| Neurology | Dr. Priya Menon, Dr. Vikram Nair |
| Orthopedics | Dr. Sunita Patel, Dr. Arjun Mehta, Dr. Ramesh Krishnan |
| Pediatrics | Dr. Kavitha Reddy, Dr. Suresh Babu, Dr. Anjali Gupta |
| Dermatology | Dr. Meera Joshi, Dr. Harish Iyer |
| Gynecology | Dr. Nandita Singh, Dr. Ritu Agarwal, Dr. Fatima Khan |
| General Medicine | Dr. Deepak Verma, Dr. Pooja Bhatt |

Each doctor has: name, department, specialization, experience (years), consultation fee, rating, review count, education, languages spoken, about text, and time slots (morning / afternoon / evening).

---

## Assumptions & Placeholder Notes

> **Review before submission:**

1. **Doctor avatars** — Generated as inline SVG with gradient backgrounds and name initials (no external images required).
2. **Time slots** — Sample slots per doctor across morning (8 AM – 11:30 AM), afternoon (12 PM – 3:30 PM), and evening (4 PM – 6:30 PM). These are placeholder values.
3. **Consultation fees** — Range from ₹650 to ₹2000, based on speciality and seniority. Placeholder values for demonstration.
4. **Registration numbers / Booking IDs** — Auto-generated using timestamp + random string (format: `APT-XXXXXX-YYYY`).
5. **Date range** — Booking allowed for today through 60 days ahead. Weekends are not blocked (no real availability calendar).
6. **No real-time availability** — All slots shown as available regardless of date selected (frontend simulation only).
7. **Patient name in README** — Replace `E Harish Goud` and the Registration No. with your actual details.

---

## How to Run

1. Open `Task2/` folder
2. Double-click `index.html` (or open with any modern browser)
3. No build tools, no npm, no server required — pure static HTML/CSS/JS

### Recommended Browsers
- Google Chrome 100+
- Mozilla Firefox 100+
- Microsoft Edge 100+
- Safari 15+

---

## Design System

- **Font**: Inter (body) + Outfit (headings) — Google Fonts
- **Primary color**: `#2563eb` (blue)
- **Accent**: `#06b6d4` (cyan)
- **Success**: `#10b981` (emerald)
- **Responsive breakpoints**: 640px (mobile), 900px (tablet), 1240px (desktop)
- **Animations**: Fade-up entrance animations, scroll-reveal, float animation on hero card

---

© 2026 MediCare+ | iNeuBytes Web Development Internship | Course ID: WBINB10726
