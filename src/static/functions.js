
function getDayName(dateString, language = "bn") {
  const [day, month, year] = dateString.split("/");

  const date = new Date(year, month - 1, day);

  const days = {
    bn: [
      "রবিবার", "সোমবার", "মঙ্গলবার",
      "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"
    ],
    en: [
      "Sunday", "Monday", "Tuesday",
      "Wednesday", "Thursday", "Friday", "Saturday"
    ]
  };

  return days[language]?.[date.getDay()] ?? days.bn[date.getDay()];
}

export { getDayName };

// example usage:
// বাংলা
// console.log(getDayName("05/10/2026", "bn"));

// English
// console.log(getDayName("05/10/2026", "en"));
