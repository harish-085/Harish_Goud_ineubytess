/* 
   Task 1: Healthcare / Clinic Landing Page
   Course ID: WBINB10726 - iNeuBytes Web Development Internship
   JavaScript: formValidation.js (Appointment Enquiry Form Validation)
*/

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('appointmentForm');

  if (!form) return;

  // Form Fields
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const department = document.getElementById('department');
  const message = document.getElementById('message');
  const formAlert = document.getElementById('formAlert');

  // Error Containers
  const errorFullName = document.getElementById('errorFullName');
  const errorEmail = document.getElementById('errorEmail');
  const errorPhone = document.getElementById('errorPhone');
  const errorDepartment = document.getElementById('errorDepartment');
  const errorMessage = document.getElementById('errorMessage');

  /* ==========================================================================
     Validation Helper Functions
     ========================================================================== */
  const setError = (input, errorContainer, messageText) => {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    if (errorContainer) {
      errorContainer.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${messageText}`;
    }
  };

  const setSuccess = (input, errorContainer) => {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (errorContainer) {
      errorContainer.innerHTML = '';
    }
  };

  // Regex Patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?[0-9\s\-\(\)]{10,15}$/;
  const nameRegex = /^[a-zA-Z\s'.]{2,50}$/;

  /* ==========================================================================
     Field Validator Functions
     ========================================================================== */
  const validateFullName = () => {
    const val = fullName.value.trim();
    if (val === '') {
      setError(fullName, errorFullName, 'Patient Name is required.');
      return false;
    } else if (!nameRegex.test(val)) {
      setError(fullName, errorFullName, 'Please enter a valid name (at least 2 letters).');
      return false;
    }
    setSuccess(fullName, errorFullName);
    return true;
  };

  const validateEmail = () => {
    const val = email.value.trim();
    if (val === '') {
      setError(email, errorEmail, 'Email Address is required.');
      return false;
    } else if (!emailRegex.test(val)) {
      setError(email, errorEmail, 'Please enter a valid email (e.g. patient@example.com).');
      return false;
    }
    setSuccess(email, errorEmail);
    return true;
  };

  const validatePhone = () => {
    const val = phone.value.trim();
    if (val === '') {
      setError(phone, errorPhone, 'Phone Number is required.');
      return false;
    } else if (!phoneRegex.test(val)) {
      setError(phone, errorPhone, 'Please enter a valid phone number (10-15 digits).');
      return false;
    }
    setSuccess(phone, errorPhone);
    return true;
  };

  const validateDepartment = () => {
    const val = department.value;
    if (val === '' || val === null) {
      setError(department, errorDepartment, 'Please select a preferred department.');
      return false;
    }
    setSuccess(department, errorDepartment);
    return true;
  };

  const validateMessage = () => {
    const val = message.value.trim();
    if (val === '') {
      setError(message, errorMessage, 'Message box cannot be empty.');
      return false;
    } else if (val.length < 10) {
      setError(message, errorMessage, 'Please enter at least 10 characters detailing your request.');
      return false;
    }
    setSuccess(message, errorMessage);
    return true;
  };

  /* ==========================================================================
     Event Listeners for Real-time Inline Feedback
     ========================================================================== */
  fullName.addEventListener('input', validateFullName);
  fullName.addEventListener('blur', validateFullName);

  email.addEventListener('input', validateEmail);
  email.addEventListener('blur', validateEmail);

  phone.addEventListener('input', validatePhone);
  phone.addEventListener('blur', validatePhone);

  department.addEventListener('change', validateDepartment);
  department.addEventListener('blur', validateDepartment);

  message.addEventListener('input', validateMessage);
  message.addEventListener('blur', validateMessage);

  /* ==========================================================================
     Form Submission Handler
     ========================================================================== */
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Block default form submission

    // Execute all validators
    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isDeptValid = validateDepartment();
    const isMsgValid = validateMessage();

    // Check if form is completely valid
    if (isNameValid && isEmailValid && isPhoneValid && isDeptValid && isMsgValid) {
      // Show Success Alert
      formAlert.className = 'form-alert alert-success show';
      formAlert.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 1.5rem;"></i>
        <div>
          <strong>Appointment Request Submitted!</strong><br>
          Thank you, ${fullName.value.trim()}. Our medical representative will contact you shortly to confirm your booking.
        </div>
      `;

      // Reset form fields & success classes
      form.reset();
      [fullName, email, phone, department, message].forEach(input => {
        input.classList.remove('is-valid');
      });

      // Hide success alert after 6 seconds
      setTimeout(() => {
        formAlert.classList.remove('show');
      }, 6000);

      // Scroll alert into view
      formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      // Show Error Alert Banner
      formAlert.className = 'form-alert alert-error show';
      formAlert.innerHTML = `
        <i class="fas fa-exclamation-triangle" style="font-size: 1.5rem;"></i>
        <div>
          <strong>Submission Blocked!</strong> Please correct the highlighted errors in the form before submitting.
        </div>
      `;

      // Hide error banner after 5 seconds
      setTimeout(() => {
        formAlert.classList.remove('show');
      }, 5000);
    }
  });
});
