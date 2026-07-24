# iNeuBytes Virtual Internship Program (VIIP) — Web Development

**Course ID:** WBINB10726  
**Intern Name:** Ediga Harish Goud  
**Registration No.:** INBT019871  
**Track:** Full-Stack Web Development  
**Mentor:** Mayank Kumar (IIT Dhanbad) — Full-Stack Web Developer  

---

## 📁 Repository Architecture

```text
Harish_Goud_ineubytess/
├── Task1/                            # Task 1: Healthcare/Clinic Landing Page
│   ├── index.html                    # Responsive Home Page & Enquiry Form
│   ├── css/
│   │   └── style.css                 # Custom CSS & Responsive Layouts
│   ├── js/
│   │   ├── formValidation.js         # Enquiry Form Validation Logic
│   │   └── script.js                 # Smooth Scrolling & UI Interactions
│   ├── assets/                       # Image assets & clinic visual representations
│   └── README.md                     # Task 1 Documentation
│
├── Task2/                            # Task 2: Doctor Appointment Booking System
│   ├── index.html                    # Home Page (hero, dept grid, featured doctors)
│   ├── doctors.html                  # Doctor Listing Page (search + department filter + sort)
│   ├── doctor-details.html           # Doctor Profile Page (qualifications, slots, booking CTA)
│   ├── booking.html                  # Appointment Booking Form (full validation & slot picker)
│   ├── appointment-summary.html      # Appointment Confirmation & History (localStorage persistence)
│   ├── css/
│   │   └── style.css                 # Complete responsive design & theme
│   ├── js/
│   │   ├── doctorsData.js            # Doctor dataset (18 doctors, 7 departments)
│   │   ├── doctorSearch.js           # Real-time search & department filtering
│   │   ├── booking.js                # Slot selection, form validation & localStorage save
│   │   ├── appointmentSummary.js     # Dynamic summary renderer & appointment history
│   │   └── script.js                 # Shared navigation & doctor details handler
│   └── README.md                     # Task 2 Documentation
│
├── Project_Development_Report.docx   # Official Project Development Report (Word Doc)
├── Project_Development_Report.md     # Official Project Development Report (Markdown)
└── README.md                         # Main Repository Overview
```

---

## 📌 Summary of Tasks

### 🏥 Task 1: Healthcare / Clinic Landing Page
- **Objective:** Build a responsive Healthcare & Clinic Landing Page featuring clinic details, services, doctor highlights, and an appointment enquiry form.
- **Key Features:**
  - Responsive layout (Mobile, Tablet, Desktop) using Flexbox and CSS Grid.
  - Sticky navigation bar with smooth-scroll linking.
  - Interactive services grid and patient testimonials.
  - Client-side validated Appointment Enquiry Form with real-time feedback.
- **Technologies:** HTML5, CSS3, Vanilla JavaScript.

---

### 🩺 Task 2: Doctor Appointment Booking System
- **Objective:** Develop a multi-page, client-side Doctor Appointment Booking System with data handling, filtering, profile views, and persistent booking management.
- **Key Features:**
  - **Doctor Dataset:** 18 doctors across 7 medical departments (Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, Gynecology, General Medicine).
  - **Real-Time Search & Filter:** Filter by department, search by doctor name/speciality, and sort by rating/experience/fee.
  - **Doctor Profiles:** View detailed qualifications, experience, fees, and available time slots.
  - **Booking Workflow:** Select doctor → pick date & time slot → fill patient details → client-side validation → save booking to `localStorage`.
  - **Appointment Summary & History:** Confirmation page rendering the latest booking, print options, and history tracking with cancellation support.
- **Technologies:** HTML5, CSS3, Vanilla JavaScript, LocalStorage API.

---

## 📑 Reports & Documentation

- 📄 **Project Development Report (DOCX):** [`Project_Development_Report.docx`](./Project_Development_Report.docx)
- 📝 **Project Development Report (Markdown):** [`Project_Development_Report.md`](./Project_Development_Report.md)
- 🔗 **Google Docs Link:** [View Google Doc Report](https://docs.google.com/document/d/1NAky20NKw1L3yOpln1IlsbE40_QQ6_Tr/edit?usp=sharing)

---

## 🛠️ How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/harish-085/Harish_Goud_ineubytess.git
   ```
2. Open Task 1:
   - Navigate to `Task1/index.html` and open it in any modern browser.
3. Open Task 2:
   - Navigate to `Task2/index.html` and open it in any modern browser.

---

© 2026 Ediga Harish Goud (INBT019871) | iNeuBytes Web Development Internship (Course ID: WBINB10726)
