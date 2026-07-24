/**
 * doctorsData.js
 * Central doctor dataset for the Doctor Appointment Booking System
 * iNeuBytes Web Development Internship — Task 2 (WBINB10726)
 */

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    department: "Cardiology",
    specialization: "Interventional Cardiologist",
    experience: 14,
    fee: 1200,
    rating: 4.9,
    reviewCount: 312,
    image: "assets/doc1.svg",
    education: "MBBS, MD (Cardiology) — AIIMS Delhi",
    languages: ["English", "Hindi"],
    about:
      "Dr. Ananya Sharma is a highly experienced interventional cardiologist with 14 years of expertise in treating complex cardiac conditions. She specializes in angioplasty, stent placement, and heart failure management.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM"],
      evening: ["05:00 PM", "05:30 PM", "06:00 PM"],
    },
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    department: "Cardiology",
    specialization: "Electrophysiologist",
    experience: 18,
    fee: 1500,
    rating: 4.8,
    reviewCount: 278,
    image: "assets/doc2.svg",
    education: "MBBS, DM (Cardiology) — PGI Chandigarh",
    languages: ["English", "Hindi", "Punjabi"],
    about:
      "Dr. Rajesh Kumar is a leading electrophysiologist with 18 years of experience in managing arrhythmias, performing ablation procedures, and implanting pacemakers. He is known for his precise diagnostic skills.",
    availableSlots: {
      morning: ["08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM"],
      afternoon: ["02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"],
      evening: ["06:00 PM", "06:30 PM"],
    },
  },
  {
    id: 3,
    name: "Dr. Priya Menon",
    department: "Neurology",
    specialization: "Neurologist & Epileptologist",
    experience: 11,
    fee: 1100,
    rating: 4.7,
    reviewCount: 195,
    image: "assets/doc3.svg",
    education: "MBBS, DM (Neurology) — NIMHANS Bangalore",
    languages: ["English", "Hindi", "Tamil", "Malayalam"],
    about:
      "Dr. Priya Menon specializes in epilepsy management, movement disorders, and dementia care. With 11 years of practice, she is known for her empathetic approach and thorough neurological assessments.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["01:30 PM", "02:00 PM", "02:30 PM"],
      evening: ["05:30 PM", "06:00 PM", "06:30 PM"],
    },
  },
  {
    id: 4,
    name: "Dr. Vikram Nair",
    department: "Neurology",
    specialization: "Stroke & Neuro-interventionist",
    experience: 20,
    fee: 1800,
    rating: 4.9,
    reviewCount: 421,
    image: "assets/doc4.svg",
    education: "MBBS, MD, DM (Neurology) — CMC Vellore",
    languages: ["English", "Hindi", "Malayalam"],
    about:
      "Dr. Vikram Nair is a renowned neuro-interventionist with 20 years of experience in stroke management and endovascular procedures. He has treated over 5,000 stroke patients and is a sought-after speaker at international conferences.",
    availableSlots: {
      morning: ["10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["03:00 PM", "03:30 PM", "04:00 PM"],
      evening: [],
    },
  },
  {
    id: 5,
    name: "Dr. Sunita Patel",
    department: "Orthopedics",
    specialization: "Joint Replacement Surgeon",
    experience: 16,
    fee: 1300,
    rating: 4.8,
    reviewCount: 356,
    image: "assets/doc5.svg",
    education: "MBBS, MS (Orthopedics) — JIPMER Puducherry",
    languages: ["English", "Hindi", "Gujarati"],
    about:
      "Dr. Sunita Patel is an expert joint replacement surgeon specializing in knee and hip arthroplasty, sports injuries, and arthroscopic surgery. She has performed over 3,000 successful joint replacement surgeries.",
    availableSlots: {
      morning: ["08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM"],
      evening: ["05:00 PM", "05:30 PM"],
    },
  },
  {
    id: 6,
    name: "Dr. Arjun Mehta",
    department: "Orthopedics",
    specialization: "Spine Surgeon",
    experience: 12,
    fee: 1400,
    rating: 4.6,
    reviewCount: 189,
    image: "assets/doc6.svg",
    education: "MBBS, MS (Orthopedics), Fellowship in Spine — Apollo",
    languages: ["English", "Hindi", "Marathi"],
    about:
      "Dr. Arjun Mehta is a dedicated spine surgeon with 12 years of experience in minimally invasive spine procedures, disc herniation treatment, and scoliosis correction. He believes in conservative management before surgical intervention.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM"],
      afternoon: ["02:30 PM", "03:00 PM", "03:30 PM"],
      evening: ["06:00 PM", "06:30 PM"],
    },
  },
  {
    id: 7,
    name: "Dr. Kavitha Reddy",
    department: "Pediatrics",
    specialization: "Pediatric Intensivist",
    experience: 13,
    fee: 900,
    rating: 4.9,
    reviewCount: 503,
    image: "assets/doc7.svg",
    education: "MBBS, MD (Pediatrics) — AIIMS Hyderabad",
    languages: ["English", "Hindi", "Telugu"],
    about:
      "Dr. Kavitha Reddy is a compassionate pediatric intensivist with 13 years of experience in critical care for children. She specializes in neonatal care, childhood infections, and developmental pediatrics.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM"],
      evening: ["05:00 PM", "05:30 PM"],
    },
  },
  {
    id: 8,
    name: "Dr. Suresh Babu",
    department: "Pediatrics",
    specialization: "Pediatric Cardiologist",
    experience: 17,
    fee: 1100,
    rating: 4.7,
    reviewCount: 267,
    image: "assets/doc8.svg",
    education: "MBBS, MD, DM (Pediatric Cardiology) — Sri Ramachandra",
    languages: ["English", "Hindi", "Tamil", "Telugu"],
    about:
      "Dr. Suresh Babu is a specialized pediatric cardiologist with 17 years of experience in diagnosing and treating congenital heart diseases in children. He has performed thousands of pediatric cardiac procedures.",
    availableSlots: {
      morning: ["09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["02:00 PM", "02:30 PM", "03:00 PM"],
      evening: ["05:30 PM", "06:00 PM"],
    },
  },
  {
    id: 9,
    name: "Dr. Meera Joshi",
    department: "Dermatology",
    specialization: "Cosmetic Dermatologist",
    experience: 9,
    fee: 800,
    rating: 4.8,
    reviewCount: 441,
    image: "assets/doc9.svg",
    education: "MBBS, MD (Dermatology) — KMC Manipal",
    languages: ["English", "Hindi", "Marathi", "Kannada"],
    about:
      "Dr. Meera Joshi is a skilled cosmetic dermatologist with 9 years of experience in skin rejuvenation, acne management, laser treatments, and hair restoration. She is passionate about helping patients achieve healthy, glowing skin.",
    availableSlots: {
      morning: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM"],
      evening: ["05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM"],
    },
  },
  {
    id: 10,
    name: "Dr. Harish Iyer",
    department: "Dermatology",
    specialization: "Dermato-Oncologist",
    experience: 15,
    fee: 1200,
    rating: 4.7,
    reviewCount: 198,
    image: "assets/doc10.svg",
    education: "MBBS, MD (Dermatology), Fellowship in Dermato-Oncology",
    languages: ["English", "Hindi", "Tamil"],
    about:
      "Dr. Harish Iyer is a leading dermato-oncologist with 15 years of expertise in diagnosing and treating skin cancers, melanoma, and rare dermatological conditions. He uses advanced dermoscopy and Mohs surgery techniques.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM"],
      afternoon: ["01:30 PM", "02:00 PM", "02:30 PM"],
      evening: ["05:00 PM", "05:30 PM"],
    },
  },
  {
    id: 11,
    name: "Dr. Nandita Singh",
    department: "Gynecology",
    specialization: "Obstetrician & Gynecologist",
    experience: 19,
    fee: 1000,
    rating: 4.9,
    reviewCount: 612,
    image: "assets/doc11.svg",
    education: "MBBS, MS (OBG) — AIIMS New Delhi",
    languages: ["English", "Hindi", "Bengali"],
    about:
      "Dr. Nandita Singh is a highly experienced obstetrician and gynecologist with 19 years of practice in maternal care, high-risk pregnancy, laparoscopic surgeries, and reproductive health. She is committed to women's holistic health.",
    availableSlots: {
      morning: ["08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM"],
      evening: ["05:00 PM", "05:30 PM", "06:00 PM"],
    },
  },
  {
    id: 12,
    name: "Dr. Ritu Agarwal",
    department: "Gynecology",
    specialization: "Reproductive Endocrinologist",
    experience: 10,
    fee: 1300,
    rating: 4.8,
    reviewCount: 334,
    image: "assets/doc12.svg",
    education: "MBBS, MD (OBG), Fellowship in Reproductive Medicine",
    languages: ["English", "Hindi"],
    about:
      "Dr. Ritu Agarwal is a compassionate reproductive endocrinologist with 10 years of experience in fertility treatments, IVF, PCOS management, and hormonal disorders. She has helped hundreds of couples achieve their dream of parenthood.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"],
      evening: ["05:30 PM", "06:00 PM"],
    },
  },
  {
    id: 13,
    name: "Dr. Deepak Verma",
    department: "General Medicine",
    specialization: "Internal Medicine Specialist",
    experience: 22,
    fee: 700,
    rating: 4.8,
    reviewCount: 789,
    image: "assets/doc13.svg",
    education: "MBBS, MD (Internal Medicine) — MAMC Delhi",
    languages: ["English", "Hindi"],
    about:
      "Dr. Deepak Verma is a seasoned internal medicine specialist with 22 years of experience in diagnosing and managing complex multi-system diseases, diabetes, hypertension, and chronic conditions. He is widely respected for his diagnostic acumen.",
    availableSlots: {
      morning: ["08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM"],
      evening: ["04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"],
    },
  },
  {
    id: 14,
    name: "Dr. Pooja Bhatt",
    department: "General Medicine",
    specialization: "Diabetologist",
    experience: 8,
    fee: 650,
    rating: 4.6,
    reviewCount: 256,
    image: "assets/doc14.svg",
    education: "MBBS, MD (Internal Medicine), Fellowship in Diabetology",
    languages: ["English", "Hindi", "Gujarati"],
    about:
      "Dr. Pooja Bhatt is a dedicated diabetologist with 8 years of experience in managing type 1 & type 2 diabetes, insulin therapy, and lifestyle modifications. She takes a holistic approach to metabolic disease management.",
    availableSlots: {
      morning: ["09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM"],
      evening: ["05:00 PM", "05:30 PM", "06:00 PM"],
    },
  },
  {
    id: 15,
    name: "Dr. Sanjay Chopra",
    department: "Cardiology",
    specialization: "Cardiac Surgeon",
    experience: 25,
    fee: 2000,
    rating: 5.0,
    reviewCount: 187,
    image: "assets/doc15.svg",
    education: "MBBS, MS, MCh (Cardiac Surgery) — PGIMER",
    languages: ["English", "Hindi", "Punjabi"],
    about:
      "Dr. Sanjay Chopra is one of India's most celebrated cardiac surgeons with 25 years of experience performing bypass surgeries, valve replacements, and heart transplants. He has trained over 100 cardiac surgeons across the country.",
    availableSlots: {
      morning: ["10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["03:00 PM", "03:30 PM"],
      evening: [],
    },
  },
  {
    id: 16,
    name: "Dr. Anjali Gupta",
    department: "Pediatrics",
    specialization: "Neonatologist",
    experience: 14,
    fee: 950,
    rating: 4.9,
    reviewCount: 398,
    image: "assets/doc16.svg",
    education: "MBBS, MD (Pediatrics), Fellowship in Neonatology",
    languages: ["English", "Hindi"],
    about:
      "Dr. Anjali Gupta is an expert neonatologist with 14 years of experience in managing premature and critically ill newborns. She is known for her exceptional care and dedication to neonatal intensive care.",
    availableSlots: {
      morning: ["08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM"],
      afternoon: ["12:00 PM", "12:30 PM", "01:00 PM"],
      evening: ["04:30 PM", "05:00 PM"],
    },
  },
  {
    id: 17,
    name: "Dr. Ramesh Krishnan",
    department: "Orthopedics",
    specialization: "Sports Medicine Specialist",
    experience: 10,
    fee: 1000,
    rating: 4.7,
    reviewCount: 223,
    image: "assets/doc17.svg",
    education: "MBBS, MS (Orthopedics), Fellowship in Sports Medicine",
    languages: ["English", "Hindi", "Tamil", "Kannada"],
    about:
      "Dr. Ramesh Krishnan is a dynamic sports medicine specialist with 10 years of experience treating athletes and active individuals. He specializes in ACL reconstruction, shoulder surgeries, and performance optimization.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"],
      afternoon: ["01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM"],
      evening: ["05:30 PM", "06:00 PM", "06:30 PM"],
    },
  },
  {
    id: 18,
    name: "Dr. Fatima Khan",
    department: "Gynecology",
    specialization: "Laparoscopic Surgeon",
    experience: 12,
    fee: 1100,
    rating: 4.8,
    reviewCount: 289,
    image: "assets/doc18.svg",
    education: "MBBS, MS (OBG), Fellowship in Advanced Laparoscopy",
    languages: ["English", "Hindi", "Urdu"],
    about:
      "Dr. Fatima Khan is a skilled laparoscopic surgeon with 12 years of experience in minimally invasive gynecological procedures, endometriosis treatment, fibroid removal, and reconstructive surgeries.",
    availableSlots: {
      morning: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM"],
      afternoon: ["01:00 PM", "01:30 PM", "02:00 PM"],
      evening: ["05:00 PM", "05:30 PM", "06:00 PM"],
    },
  },
];

const DEPARTMENTS = [
  { id: "all", label: "All Departments", icon: "🏥" },
  { id: "Cardiology", label: "Cardiology", icon: "❤️" },
  { id: "Neurology", label: "Neurology", icon: "🧠" },
  { id: "Orthopedics", label: "Orthopedics", icon: "🦴" },
  { id: "Pediatrics", label: "Pediatrics", icon: "👶" },
  { id: "Dermatology", label: "Dermatology", icon: "🩺" },
  { id: "Gynecology", label: "Gynecology", icon: "🌸" },
  { id: "General Medicine", label: "General Medicine", icon: "💊" },
];

/**
 * Returns a doctor object by its ID
 * @param {number} id
 * @returns {Object|undefined}
 */
function getDoctorById(id) {
  return DOCTORS.find((doc) => doc.id === Number(id));
}

/**
 * Returns all unique departments
 * @returns {string[]}
 */
function getAllDepartments() {
  return [...new Set(DOCTORS.map((doc) => doc.department))];
}

/**
 * Returns a flat list of all available time slots for a doctor across all periods
 * @param {Object} doctor
 * @returns {string[]}
 */
function getAllSlotsFlat(doctor) {
  const { morning = [], afternoon = [], evening = [] } = doctor.availableSlots;
  return [...morning, ...afternoon, ...evening];
}
