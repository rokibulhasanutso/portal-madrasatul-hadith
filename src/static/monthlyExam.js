// ========================================
// 📅 1️⃣ Common Exam Dates
// ========================================

import { classNamelist } from "./commonData";

export const examDates = {
  common: [
    { date: "১০/১২/২০২৬", week: "বৃহস্পতিবার" },
    { date: "১২/১২/২০২৬", week: "শনিবার" },
    { date: "১৩/১২/২০২৬", week: "রবিবার" },
    { date: "১৪/১২/২০২৬", week: "সোমবার" },
    { date: "১৫/১২/২০২৬", week: "মঙ্গলবার" },
  ],
  upper: [
    { date: "১৯/১১/২০২৬", week: "বৃহস্পতিবার" },
    { date: "২২/১১/২০২৬", week: "রবিবার" },
    { date: "২৩/১১/২০২৬", week: "সোমবার" },
    { date: "২৪/১১/২০২৬", week: "মঙ্গলবার" },
    { date: "২৫/১১/২০২৬", week: "বুধবার" },
    { date: "২৬/১১/২০২৬", week: "বৃহস্পতিবার" },
    { date: "২৯/১১/২০২৬", week: "রবিবার" },
    { date: "৩০/১১/২০২৬", week: "সোমবার" },
    { date: "০১/১২/২০২৬", week: "মঙ্গলবার" },
    { date: "০২/১২/২০২৬", week: "বুধবার" },
  ],
};

// ========================================
// 📚 2️⃣ Subjects By Class
// ========================================

export const secondTermSubjects = {
  1: {
    class_id: 1,
    type: "common",
    fee: 130,
    subjects: ["গণিত", "আরবি লেখা", "বাংলা", "ইংরেজি + বাংলা দিয়ে ইংরেজি শিখি", "কালিমা ও মাসাইল + হাদিস শরীফ"],
  },

  2: {
    class_id: 2,
    type: "common",
    fee: 140,
    subjects: ["ইংরেজি + বাংলা দিয়ে ইংরেজি শিখি", "বাংলা", "আরবি লেখা", "কালিমা ও মাসাইল + হাদিস শরীফ", "গনিত"],
  },

  3: {
    class_id: 3,
    type: "common",
    fee: 150,
    subjects: [
      "আরবি লেখা + হাদিস শরীফ",
      "গণিত + আদ: সালাত ও আদ: মাসনূনাহ্‌",
      "কালিমা-মাসাইল ও সাধারণ জ্ঞান",
      "বাংলা + কুরআন মাজিদ ও তাজবীদ",
      "ইংরেজি + বাংলা দিয়ে ইংরেজি শিখি",
    ],
  },

  4: {
    class_id: 4,
    type: "common",
    fee: 180,
    subjects: [
      "পরিবেশ পরিচিতি ও সাধারণ জ্ঞান + কালিমা-মাসাইল",
      "ইংরেজি + বাংলা দিয়ে ইংরেজি শিখি",
      "গণিত + ‌হাদিস ও আস্‌মাউল হুসনা",
      "আরবি লেখা + কুরআন মাজিদ ও তাজবীদ",
      "বাংলা + আদ: সালাত ও আদ: মাসনূনাহ্",
    ],
  },

  5: {
    class_id: 5,
    type: "common",
    fee: 200,
    subjects: [
      "আরবি লেখা + কুরআন মাজিদ ও তাজবীদ",
      "গণিত + ‌কালিমা-মাসাইল",
      "সমাজ - বিজ্ঞান ও সাধারণ জ্ঞান",
      "বাংলা + আদ: সালাত ও আদ: মাসনূনাহ্",
      "ইংরেজি - বাংলা দিয়ে ইংরেজি শিখি + হাদিস ও আস্‌মাউল হুসনা",
    ],
  },

  6: {
    class_id: 6,
    type: "upper",
    fee: 250,
    subjects: [
      "কুরআন মাজিদ",
      "আকাইদ ও ফিকহ্",
      "আরবি ১ম পত্র",
      "আরবি ২য় পত্র",
      "বিজ্ঞান",
      "বাংলাদেশ ও বিশ্বপরিচয়",
      "বাংলা",
      "ইংরেজি",
      "গণিত",
      "*",
      "*",
    ],
  },

  7: {
    class_id: 7,
    type: "upper",
    fee: 270,
    subjects: [
      "কুরআন মাজিদ",
      "আদ্‌দুরূসুল আরাবিয়্যাহ্",
      "আকাইদ ও ফিকহ্",
      "বাংলা",
      "ইংরেজি",
      "গণিত",
      "বিজ্ঞান",
      "বাংলাদেশ ও বিশ্বপরিচয়",
      "*",
      "*",
    ],
  },

  8: {
    class_id: 8,
    type: "upper",
    fee: 400,
    subjects: [
      "ইংরেজি ১ম পত্র",
      "ইংরেজি ২য় পত্র",
      "বাংলা ১ম পত্র",
      "বাংলা ২য় পত্র",
      "তথ্য ও যোগাযোগ প্রযুক্তি",
      "ইসলাম শিক্ষা",
      "গনিত",
      "বিজ্ঞান",
      "বাংলাদেশ ও বিশ্বপরিচয়",
      "কৃষি শিক্ষা",
    ],
  },
};

// ========================================
// 🧠 3️⃣ Universal Routine Generator
// ========================================

// ========================================
// 🧠 3️⃣ Universal Routine Generator (Updated)
// ========================================

export const getSecondTermRoutines = (classNum = null) => {
  const generateRoutine = (cls) => {
    const classData = secondTermSubjects[cls];
    if (!classData) return null;

    const dates = examDates[classData.type];

    const routine = classData.subjects.map((subject, index) => ({
      ...dates[index],

      subject,
    }));

    return {
      class: classNamelist[classData.class_id],
      type: classData.type,
      fee: classData.fee,
      routine,
    };
  };

  // 👉 যদি নির্দিষ্ট ক্লাস চাওয়া হয়
  if (classNum) {
    return generateRoutine(classNum);
  }

  // 👉 যদি সব ক্লাস চাওয়া হয়
  return Object.keys(secondTermSubjects).map((cls) => generateRoutine(cls));
};
