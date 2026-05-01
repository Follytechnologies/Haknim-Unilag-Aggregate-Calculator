/**
 * UNILAG ADMISSION CHECKER — data.js
 * Source: UNILAG Official 2025/2026 UTME Merit Cut-Off Marks
 * https://unilag.edu.ng/unilag-releases-2025-2026-utme-merit-cut-off-marks
 *
 * Structure per department:
 *   merit   — general merit cut-off
 *   ekiti / lagos / ogun / ondo / osun / oyo — catchment cut-offs (null = NIL)
 *   subjects — 5 required O'Level subjects for that course
 *   faculty  — faculty grouping label
 */

const CUTOFFS = {

  /* ==================== FACULTY OF ARTS ==================== */
  "Creative Arts": {
    faculty: "Arts",
    merit: 69.5, ekiti: 59.375, lagos: 61.675, ogun: 66.225, ondo: 57.725, osun: 65.175, oyo: 65.75,
    subjects: ["English Language", "Literature in English", "Fine Art", "Any Art subject", "Any subject"]
  },
  "English": {
    faculty: "Arts",
    merit: 68.175, ekiti: 57.475, lagos: 59.2, ogun: 65.05, ondo: 62.025, osun: 55.675, oyo: 63.3,
    subjects: ["English Language", "Literature in English", "Any Art subject", "Any subject", "Any subject"]
  },
  "French": {
    faculty: "Arts",
    merit: 60.225, ekiti: null, lagos: 59.65, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "French", "Any subject", "Any subject", "Any subject"]
  },
  "Russian": {
    faculty: "Arts",
    merit: 58.775, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "German": {
    faculty: "Arts",
    merit: 60.95, ekiti: null, lagos: null, ogun: 53.625, ondo: null, osun: 51.675, oyo: 52,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "History & Strategic Studies": {
    faculty: "Arts",
    merit: 70.725, ekiti: 58.75, lagos: 60.175, ogun: 67.675, ondo: 65.725, osun: 61.625, oyo: 65.1,
    subjects: ["English Language", "History", "Any subject", "Any subject", "Any subject"]
  },
  "Linguistics": {
    faculty: "Arts",
    merit: 72.55, ekiti: 67.425, lagos: 70.9, ogun: 71.375, ondo: 68.725, osun: 66.75, oyo: 68.325,
    subjects: ["English Language", "Any language subject", "Any subject", "Any subject", "Any subject"]
  },
  "Linguistics/Yoruba": {
    faculty: "Arts",
    merit: 64.1, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Yoruba", "Any subject", "Any subject", "Any subject"]
  },
  "Chinese": {
    faculty: "Arts",
    merit: 68.95, ekiti: 64.9, lagos: null, ogun: 68.775, ondo: null, osun: null, oyo: 65.65,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Philosophy": {
    faculty: "Arts",
    merit: 66.075, ekiti: 58.225, lagos: 54.6, ogun: 60.6, ondo: 57.3, osun: 57.725, oyo: 55.5,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Christian Religious Studies": {
    faculty: "Arts",
    merit: 54.625, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "CRS", "Any subject", "Any subject", "Any subject"]
  },
  "Islamic Religious Studies": {
    faculty: "Arts",
    merit: 54.675, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "IRS/Arabic", "Any subject", "Any subject", "Any subject"]
  },

  /* ==================== COLLEGE OF MEDICINE ==================== */
  "Anatomy": {
    faculty: "College of Medicine",
    merit: 72.4, ekiti: 71.5, lagos: 70.35, ogun: 70.125, ondo: 71.65, osun: 66.475, oyo: 64.75,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Pharmacology": {
    faculty: "College of Medicine",
    merit: 73.125, ekiti: 69.025, lagos: 69.65, ogun: 71.925, ondo: 67.075, osun: 66.3, oyo: 71.6,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Physiology": {
    faculty: "College of Medicine",
    merit: 72.875, ekiti: 66.45, lagos: 63.8, ogun: 70.225, ondo: 57.3, osun: 70.925, oyo: 67.95,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Medical Laboratory Science": {
    faculty: "College of Medicine",
    merit: 74.375, ekiti: 70.925, lagos: 72, ogun: 73, ondo: 70.6, osun: 72.7, oyo: 72.825,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Medicine & Surgery": {
    faculty: "College of Medicine",
    merit: 85.025, ekiti: 79.975, lagos: 79.75, ogun: 83.8, ondo: 81.325, osun: 81.775, oyo: 81.575,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Nursing": {
    faculty: "College of Medicine",
    merit: 79.8, ekiti: 73.2, lagos: 73.7, ogun: 77.5, ondo: 77.1, osun: 77.85, oyo: 77.65,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Physiotherapy": {
    faculty: "College of Medicine",
    merit: 74.725, ekiti: 66.25, lagos: 72.975, ogun: 74.2, ondo: 73.6, osun: 72.25, oyo: 73.175,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Radiography": {
    faculty: "College of Medicine",
    merit: 77.375, ekiti: 74.9, lagos: 73.975, ogun: 76.9, ondo: 70.35, osun: 75.625, oyo: 76.7,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Dental Science": {
    faculty: "College of Medicine",
    merit: 76.65, ekiti: 70.875, lagos: 65.825, ogun: 75.325, ondo: 72.775, osun: 69.175, oyo: 64.975,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },

  /* ==================== FACULTY OF EDUCATION ==================== */
  "Adult Education": {
    faculty: "Education",
    merit: 53.525, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Business Education": {
    faculty: "Education",
    merit: 59.65, ekiti: null, lagos: 55.425, ogun: 56.425, ondo: null, osun: 56.6, oyo: 52.575,
    subjects: ["English Language", "Mathematics", "Commerce", "Any subject", "Any subject"]
  },
  "Early Childhood Education": {
    faculty: "Education",
    merit: 60.25, ekiti: null, lagos: 54.775, ogun: 60, ondo: null, osun: 52.6, oyo: null,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Education Biology": {
    faculty: "Education",
    merit: 53.5, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Biology", "Chemistry", "Any subject", "Any subject"]
  },
  "Education Chemistry": {
    faculty: "Education",
    merit: 53.875, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Chemistry", "Mathematics", "Any subject", "Any subject"]
  },
  "Education Christian Religious Studies": {
    faculty: "Education",
    merit: 56.275, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "CRS", "Any subject", "Any subject", "Any subject"]
  },
  "Education Economics": {
    faculty: "Education",
    merit: 56.175, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Education English": {
    faculty: "Education",
    merit: 68.05, ekiti: 62.625, lagos: 63.025, ogun: 64.2, ondo: 58.825, osun: 63.875, oyo: 65.45,
    subjects: ["English Language", "Literature in English", "Any subject", "Any subject", "Any subject"]
  },
  "Education French": {
    faculty: "Education",
    merit: 59.3, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "French", "Any subject", "Any subject", "Any subject"]
  },
  "Education History": {
    faculty: "Education",
    merit: 53.9, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "History", "Any subject", "Any subject", "Any subject"]
  },
  "Education Home Economics": {
    faculty: "Education",
    merit: 58.125, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Home Economics", "Any subject", "Any subject", "Any subject"]
  },
  "Education Islamic Religious Studies": {
    faculty: "Education",
    merit: 56.125, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "IRS/Arabic", "Any subject", "Any subject", "Any subject"]
  },
  "Education Mathematics": {
    faculty: "Education",
    merit: 51.075, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Any subject", "Any subject"]
  },
  "Education Physics": {
    faculty: "Education",
    merit: 63, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Physics", "Mathematics", "Any subject", "Any subject"]
  },
  "Education Yoruba": {
    faculty: "Education",
    merit: 62.025, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Yoruba", "Any subject", "Any subject", "Any subject"]
  },
  "Educational Administration": {
    faculty: "Education",
    merit: 58, ekiti: null, lagos: 50.8, ogun: 52.55, ondo: null, osun: null, oyo: 53.125,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Educational Foundations": {
    faculty: "Education",
    merit: 60.025, ekiti: 59.65, lagos: 54.05, ogun: 55.625, ondo: null, osun: 52.525, oyo: 57.575,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Health Education": {
    faculty: "Education",
    merit: 52.675, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Biology", "Chemistry", "Any subject", "Any subject"]
  },
  "Human Kinetics Education": {
    faculty: "Education",
    merit: 53.35, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Biology", "Any subject", "Any subject", "Any subject"]
  },
  "Integrated Science Education": {
    faculty: "Education",
    merit: 56.1, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Biology", "Chemistry", "Physics", "Any subject"]
  },
  "Special Education": {
    faculty: "Education",
    merit: 58.2, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Technology Education": {
    faculty: "Education",
    merit: 55.125, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Any subject", "Any subject"]
  },

  /* ==================== FACULTY OF ENGINEERING ==================== */
  "Biomedical Engineering": {
    faculty: "Engineering",
    merit: 73.3, ekiti: null, lagos: 66.125, ogun: 68.45, ondo: 69.55, osun: null, oyo: 68.275,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology"]
  },
  "Chemical Engineering": {
    faculty: "Engineering",
    merit: 72.8, ekiti: 68.25, lagos: 62.35, ogun: 64.9, ondo: null, osun: 57.65, oyo: 59.325,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Civil Engineering": {
    faculty: "Engineering",
    merit: 75.625, ekiti: 65.525, lagos: 74.5, ogun: 72.075, ondo: 65.575, osun: 72.375, oyo: 71.05,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Computer Engineering": {
    faculty: "Engineering",
    merit: 82.875, ekiti: 71.8, lagos: 78.3, ogun: 80.75, ondo: 77, osun: 81.475, oyo: 79,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Electrical/Electronics Engineering": {
    faculty: "Engineering",
    merit: 79.5, ekiti: 63.35, lagos: 69.775, ogun: 77.1, ondo: 68.525, osun: 72.1, oyo: 72.125,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Mechanical Engineering": {
    faculty: "Engineering",
    merit: 78.525, ekiti: 71.6, lagos: 73.825, ogun: 75.85, ondo: 66.3, osun: 72.5, oyo: 72.575,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Metallurgical & Materials Engineering": {
    faculty: "Engineering",
    merit: 59.8, ekiti: 58.975, lagos: null, ogun: 57.95, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Petroleum & Gas Engineering": {
    faculty: "Engineering",
    merit: 70.725, ekiti: 64.125, lagos: 65.2, ogun: 67.75, ondo: null, osun: 65.225, oyo: 65.6,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Surveying & Geoinformatics": {
    faculty: "Engineering",
    merit: 58.125, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Geography", "Any subject"]
  },
  "Systems Engineering": {
    faculty: "Engineering",
    merit: 78.225, ekiti: 65.475, lagos: 73.475, ogun: 75.875, ondo: 58.35, osun: 70.6, oyo: 73.95,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },

  /* ==================== FACULTY OF ENVIRONMENTAL SCIENCES ==================== */
  "Architecture": {
    faculty: "Environmental Sciences",
    merit: 75.575, ekiti: 60.725, lagos: 72.025, ogun: 72.15, ondo: 70.35, osun: 72.175, oyo: 72.825,
    subjects: ["English Language", "Mathematics", "Physics", "Fine Art", "Any subject"]
  },
  "Building": {
    faculty: "Environmental Sciences",
    merit: 57.825, ekiti: 56.225, lagos: 52.375, ogun: 52.95, ondo: 56.6, osun: 57.125, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Estate Management": {
    faculty: "Environmental Sciences",
    merit: 57.325, ekiti: 53.05, lagos: null, ogun: 51.15, ondo: null, osun: 51.2, oyo: null,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Quantity Surveying": {
    faculty: "Environmental Sciences",
    merit: 64.3, ekiti: 56.3, lagos: 56.75, ogun: 54.825, ondo: 59.625, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Urban & Regional Planning": {
    faculty: "Environmental Sciences",
    merit: 53.5, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Geography", "Any subject", "Any subject"]
  },

  /* ==================== FACULTY OF LAW ==================== */
  "Law": {
    faculty: "Law",
    merit: 78.225, ekiti: 73.625, lagos: 75.9, ogun: 76.55, ondo: 75.75, osun: 76.35, oyo: 74.525,
    subjects: ["English Language", "Literature in English", "Any subject", "Any subject", "Any subject"]
  },

  /* ==================== FACULTY OF MANAGEMENT SCIENCES ==================== */
  "Accounting": {
    faculty: "Management Sciences",
    merit: 75.7, ekiti: 69.475, lagos: 71.4, ogun: 73.825, ondo: 68.8, osun: 72.325, oyo: 71,
    subjects: ["English Language", "Mathematics", "Accounting", "Economics", "Any subject"]
  },
  "Actuarial Science": {
    faculty: "Management Sciences",
    merit: 64.925, ekiti: 59.725, lagos: null, ogun: 63.15, ondo: 64.05, osun: 60.375, oyo: 59,
    subjects: ["English Language", "Mathematics", "Statistics/Further Maths", "Economics", "Any subject"]
  },
  "Banking & Finance": {
    faculty: "Management Sciences",
    merit: 70.35, ekiti: 59.225, lagos: 64, ogun: 67.625, ondo: 61.725, osun: 55.875, oyo: 57.375,
    subjects: ["English Language", "Mathematics", "Economics", "Commerce", "Any subject"]
  },
  "Business Administration": {
    faculty: "Management Sciences",
    merit: 69.3, ekiti: 52.725, lagos: 60.2, ogun: 68.15, ondo: 66.075, osun: 64.05, oyo: 67.025,
    subjects: ["English Language", "Mathematics", "Economics", "Commerce", "Any subject"]
  },
  "IRPM": {
    faculty: "Management Sciences",
    merit: 60.775, ekiti: 55.65, lagos: 59.6, ogun: 54.5, ondo: 60.025, osun: 58.15, oyo: 53.925,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Insurance": {
    faculty: "Management Sciences",
    merit: 65.85, ekiti: null, lagos: 57.75, ogun: 64.375, ondo: 53.05, osun: 53.05, oyo: 55.1,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Procurement": {
    faculty: "Management Sciences",
    merit: 67.175, ekiti: 58.7, lagos: 58.625, ogun: 65.675, ondo: 64.75, osun: 60.95, oyo: 64.35,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Taxation": {
    faculty: "Management Sciences",
    merit: 66.4, ekiti: 57.025, lagos: 62.65, ogun: 63.725, ondo: 61.45, osun: 62.25, oyo: 59.025,
    subjects: ["English Language", "Mathematics", "Accounting", "Economics", "Any subject"]
  },

  /* ==================== FACULTY OF PHARMACY ==================== */
  "Pharmacy": {
    faculty: "Pharmacy",
    merit: 76.4, ekiti: 69.175, lagos: 69.5, ogun: 73.3, ondo: 69.55, osun: 73.725, oyo: 71.275,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },

  /* ==================== FACULTY OF SCIENCE ==================== */
  "Biochemistry": {
    faculty: "Science",
    merit: 69.4, ekiti: 64.775, lagos: 66.275, ogun: 66.275, ondo: 65, osun: 64.375, oyo: 67.15,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Biostatistics": {
    faculty: "Science",
    merit: 52.125, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Statistics/Further Maths", "Biology", "Any subject"]
  },
  "Botany": {
    faculty: "Science",
    merit: 51.45, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Any subject"]
  },
  "Cell Biology & Genetics": {
    faculty: "Science",
    merit: 68.975, ekiti: 63.325, lagos: 63.85, ogun: 66.55, ondo: 65.75, osun: 56.125, oyo: 64.225,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Chemistry": {
    faculty: "Science",
    merit: 59.5, ekiti: null, lagos: 59.3, ogun: 54.325, ondo: null, osun: 54.15, oyo: null,
    subjects: ["English Language", "Mathematics", "Chemistry", "Physics", "Any subject"]
  },
  "Computer Science": {
    faculty: "Science",
    merit: 83.425, ekiti: 80.125, lagos: 79.6, ogun: 82.025, ondo: 77.5, osun: 79.2, oyo: 78.1,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Data Science": {
    faculty: "Science",
    merit: 76.925, ekiti: 72.65, lagos: 74.025, ogun: 75.775, ondo: 73.9, osun: 74.3, oyo: 72.675,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Environmental Standards": {
    faculty: "Science",
    merit: 65.775, ekiti: null, lagos: 63.575, ogun: null, ondo: null, osun: null, oyo: 62.625,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Geography"]
  },
  "Fisheries": {
    faculty: "Science",
    merit: 52.475, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Any subject"]
  },
  "Geology": {
    faculty: "Science",
    merit: 63.55, ekiti: 60.125, lagos: 58.375, ogun: 58.45, ondo: 54.575, osun: 61.375, oyo: 60.825,
    subjects: ["English Language", "Mathematics", "Chemistry", "Physics", "Geography"]
  },
  "Geophysics": {
    faculty: "Science",
    merit: 65.225, ekiti: 55.7, lagos: 57.925, ogun: 53.675, ondo: 54.75, osun: 52.675, oyo: 60.55,
    subjects: ["English Language", "Mathematics", "Chemistry", "Physics", "Any subject"]
  },
  "Industrial Mathematics": {
    faculty: "Science",
    merit: 67.875, ekiti: 61.8, lagos: 52.5, ogun: 62.425, ondo: 64.125, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Marine Biology": {
    faculty: "Science",
    merit: 55.45, ekiti: null, lagos: null, ogun: null, ondo: null, osun: 54.725, oyo: null,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Any subject"]
  },
  "Mathematics": {
    faculty: "Science",
    merit: 63.675, ekiti: null, lagos: 58.625, ogun: 52.5, ondo: 60.9, osun: 61.825, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Microbiology": {
    faculty: "Science",
    merit: 68.075, ekiti: 61.2, lagos: 65.95, ogun: 64.9, ondo: 62, osun: 57.175, oyo: 54.95,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"]
  },
  "Physics": {
    faculty: "Science",
    merit: 60.25, ekiti: 52.225, lagos: 54.925, ogun: 55.125, ondo: 55.35, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Statistics": {
    faculty: "Science",
    merit: 65.925, ekiti: null, lagos: 64.1, ogun: 60.9, ondo: 63.775, osun: null, oyo: 60.925,
    subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Any subject"]
  },
  "Zoology": {
    faculty: "Science",
    merit: 57.25, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Chemistry", "Biology", "Any subject"]
  },

  /* ==================== FACULTY OF SOCIAL SCIENCES ==================== */
  "Economics": {
    faculty: "Social Sciences",
    merit: 73.475, ekiti: 54.925, lagos: 66.575, ogun: 71.575, ondo: 63.625, osun: 65.45, oyo: 66.125,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Economics & Development Studies": {
    faculty: "Social Sciences",
    merit: 65.725, ekiti: null, lagos: 59.8, ogun: 62.425, ondo: 58.175, osun: null, oyo: 61.8,
    subjects: ["English Language", "Mathematics", "Economics", "Any subject", "Any subject"]
  },
  "Geography": {
    faculty: "Social Sciences",
    merit: 57.475, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Geography", "Any subject", "Any subject"]
  },
  "Library & Information Science": {
    faculty: "Social Sciences",
    merit: 66.625, ekiti: null, lagos: 62.95, ogun: 63.3, ondo: 61.225, osun: 60.85, oyo: 66.55,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Mass Communication": {
    faculty: "Social Sciences",
    merit: 74.074, ekiti: 69.625, lagos: 71.8, ogun: 72.6, ondo: 70.65, osun: 70.825, oyo: 70.45,
    subjects: ["English Language", "Literature in English", "Any subject", "Any subject", "Any subject"]
  },
  "Meteorology & Climate Science": {
    faculty: "Social Sciences",
    merit: 55.95, ekiti: null, lagos: null, ogun: null, ondo: null, osun: null, oyo: null,
    subjects: ["English Language", "Mathematics", "Physics", "Geography", "Any subject"]
  },
  "Political Science": {
    faculty: "Social Sciences",
    merit: 68.15, ekiti: 58.325, lagos: 62.75, ogun: 64.275, ondo: 58.75, osun: 52.075, oyo: 60.9,
    subjects: ["English Language", "Government", "Any subject", "Any subject", "Any subject"]
  },
  "Psychology": {
    faculty: "Social Sciences",
    merit: 69.7, ekiti: 61.975, lagos: 65.95, ogun: 68.675, ondo: 63.05, osun: 55.75, oyo: 67.825,
    subjects: ["English Language", "Biology", "Chemistry", "Mathematics", "Any subject"]
  },
  "Public Administration": {
    faculty: "Social Sciences",
    merit: 74.2, ekiti: 63.025, lagos: 68.475, ogun: 73.475, ondo: 69.625, osun: 70.25, oyo: 72.05,
    subjects: ["English Language", "Government", "Economics", "Any subject", "Any subject"]
  },
  "Social Work": {
    faculty: "Social Sciences",
    merit: 67.35, ekiti: 59.725, lagos: 55.15, ogun: 66.025, ondo: 60.575, osun: 63, oyo: 52.125,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  },
  "Sociology": {
    faculty: "Social Sciences",
    merit: 68.275, ekiti: null, lagos: 64.175, ogun: 66.875, ondo: 63.8, osun: 57, oyo: 65.95,
    subjects: ["English Language", "Any subject", "Any subject", "Any subject", "Any subject"]
  }
};

/**
 * O'Level grade → points mapping
 * Distributed across 5 subjects = max 20pts (4pts each for A1)
 */
const GRADE_POINTS = {
  "A1": 4.0,
  "B2": 3.6,
  "B3": 3.2,
  "C4": 2.8,
  "C5": 2.4,
  "C6": 2.0,
  "D7": 0,
  "E8": 0,
  "F9": 0
};

/** Catchment state display names */
const STATE_LABELS = {
  ekiti: "Ekiti",
  lagos: "Lagos",
  ogun:  "Ogun",
  ondo:  "Ondo",
  osun:  "Osun",
  oyo:   "Oyo"
};
