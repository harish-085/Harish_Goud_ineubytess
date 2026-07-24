# Task 1: Healthcare / Clinic Landing Page

**iNeuBytes Web Development Internship**  
**Course ID**: WBINB10726  

---

## 👤 Student Information
- **Name**: `[Your Name]` *(Please update with your full name)*
- **Registration No.**: `[Your Registration No.]` *(Please update with your registration ID)*
- **Course ID**: WBINB10726

---

## 📁 Exact File Structure

```text
Task1/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── script.js          (nav toggle, smooth scrolling, general UI interactions)
│   └── formValidation.js  (appointment enquiry form validation)
├── assets/
│   └── images/            (hero_clinic.jpg, about_clinic.jpg, doctor_1.jpg, doctor_2.jpg, doctor_3.jpg)
└── README.md              (project documentation)
```

---

## 📑 Required Sections in `index.html` (In Order)

1. **Navigation Bar**: Sticky navigation header with clinic logo, navigation links, call-to-action button, and responsive mobile hamburger menu.
2. **Hero Section**: Modern healthcare headline, value proposition sub-headline, dual CTAs ("Book Consultation" & "Explore Services"), and floating stats badge.
3. **About the Clinic Section**: Clinic story, core medical values, high-precision diagnostics summary, and feature checklist.
4. **Medical Services Section**: Responsive card grid showcasing Cardiology, Neurology, Pediatrics, Orthopedics, Dental Care, and General Medicine.
5. **Why Choose Us Section**: Highlights State-of-the-Art Tech, Expert Specialists, 24/7 Emergency Support, and Compassionate Care.
6. **Doctor Highlights Section**: Doctor profile cards featuring specialty tags, experience years, patient star ratings, and quick consultation booking CTAs.
7. **Patient Testimonials Section**: Card grid displaying real patient reviews, star ratings, and treatment categories.
8. **Appointment Enquiry Form**: Form containing Patient Name, Email Address, Phone Number, Preferred Department (dropdown), and Message Box with client-side inline validation.
9. **Contact Information Section**: Cards detailing clinic address, hotline numbers, emergency numbers, email addresses, and working hours.
10. **Google Maps Integration**: Responsive embedded location map iframe.
11. **Footer**: Quick navigation links, department shortcuts, emergency contact info, and copyright statement.

---

## 💡 Key Technical Features

- **Semantic HTML5**: Built using standard semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **Responsive CSS3 Layout**: Designed using CSS Flexbox, Grid, CSS custom variables, glassmorphism effects, and custom breakpoints for Mobile, Tablet, and Desktop.
- **Vanilla JavaScript**:
  - **`script.js`**: Controls sticky header shadow on scroll, active link auto-highlighting (`IntersectionObserver`), smooth scroll navigation, and quick doctor booking pre-selection.
  - **`formValidation.js`**: Enforces strict client-side validation (regex for Email and Phone, required field checks, line-by-line inline error display, submission blocking until valid, and success feedback).
- **No External Frameworks**: Built using pure HTML5, CSS3, and Vanilla JS as mandated by the task guidelines.

---

## 🚀 How to Run the Project

1. Clone or download the repository containing the `Task1/` folder.
2. Open `Task1/index.html` directly in any standard modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
3. Alternatively, serve using any local web server (e.g. VS Code Live Server, Python HTTP server, or `npx serve`).

```bash
# Example using Python 3
cd Task1
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.
