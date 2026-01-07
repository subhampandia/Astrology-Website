
/* =========================
   FESTIVAL DATA (CONSTANT)
========================= */
const festivalData = {
  // JANUARY 2026
  "2026-01-01": "New Year",
  "2026-01-13": "Lohri",
  "2026-01-14": "Pongal, Uttarayan, Makar Sankranti",
  "2026-01-23": "Basant Panchmi, Saraswati Puja, Subhas Chandra Bose Jayanti",
  "2026-01-26": "Republic Day",

  // FEBRUARY 2026
  "2026-02-15": "Mahashivratri",

  // MARCH 2026
  "2026-03-03": "Holika Dahan",
  "2026-03-04": "Holi",
  "2026-03-19": "Chaitra Navratri, Ugadi, Gudi Padwa",
  "2026-03-20": "Cheti Chand",
  "2026-03-26": "Ram Navami",
  "2026-03-27": "Chaitra Navratri Parana",

  // APRIL 2026
  "2026-04-01": "Bank's Holiday",
  "2026-04-02": "Hanuman Jayanti",
  "2026-04-14": "Baisakhi, Ambedkar Jayanti",
  "2026-04-19": "Akshaya Tritiya",

  // JULY 2026
  "2026-07-16": "Jagannath Rath Yatra",
  "2026-07-25": "Ashadhi Ekadashi",
  "2026-07-29": "Guru Purnima",

  // AUGUST 2026
  "2026-08-15": "Hariyali Teej, Independence Day",
  "2026-08-17": "Nag Panchami",
  "2026-08-26": "Onam / Thiruvonam",
  "2026-08-28": "Raksha Bandhan",
  "2026-08-31": "Kajari Teej",

  // SEPTEMBER 2026
  "2026-09-04": "Janmashtami",
  "2026-09-14": "Ganesh Chaturthi, Hartalika Teej",
  "2026-09-25": "Anant Chaturdashi",

  // OCTOBER 2026
  "2026-10-02": "Gandhi Jayanti",
  "2026-10-11": "Sharad Navratri",
  "2026-10-19": "Durga Maha Navami Puja, Durga Puja Ashtami",
  "2026-10-20": "Dussehra, Sharad Navratri Parana",
  "2026-10-29": "Karva Chauth",

  // NOVEMBER 2026
  "2026-11-06": "Dhanteras",
  "2026-11-08": "Diwali, Narak Chaturdashi",
  "2026-11-10": "Govardhan Puja",
  "2026-11-11": "Bhai Dooj",
  "2026-11-14": "Children's Day",
  "2026-11-15": "Chhath Puja",

  // DECEMBER 2026
  "2026-12-25": "Merry Christmas"
};


/* =========================
   HOROSCOPE LOGIC
========================= */
const fallbackHoroscopes = {
  aries: "Your energy is high today. Take initiative but avoid rushing.",
  taurus: "Focus on stability and long-term goals. Patience will reward you.",
  gemini: "Today is a great day to communicate your ideas.",
  cancer: "Emotions guide you today. Trust your instincts.",
  leo: "Confidence brings success. Let your leadership shine.",
  virgo: "Pay attention to details. Organization is your strength today.",
  libra: "Seek balance in decisions. Harmony brings clarity.",
  scorpio: "Transformation is near. Embrace change.",
  sagittarius: "Adventure and learning bring joy today.",
  capricorn: "Hard work pays off. Stay disciplined.",
  aquarius: "Innovative ideas flow freely. Trust your vision.",
  pisces: "Creativity and compassion guide your day."
};

function generateHoroscope() {
  const sign = document.getElementById("zodiacSelect").value.toLowerCase();
  if (!sign) return alert("Please select a zodiac sign");

  document.getElementById("horoscopeResult").style.display = "block";
  document.getElementById("resultSign").innerText = sign.toUpperCase() + " Horoscope";
  document.getElementById("resultText").innerText = fallbackHoroscopes[sign];
  document.getElementById("luckyNumber").innerText = Math.floor(Math.random() * 99) + 1;
  document.getElementById("luckyColor").innerText = "Cosmic Blue";
}

/* =========================
   PANCHANG LOGIC
========================= */
async function getPanchang() {

  const dateInput = document.getElementById("panchangDate").value;
  const date = dateInput ? new Date(dateInput) : new Date();

  const [lat, lng] = document.getElementById("panchangCity").value.split(",");

  const api = `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0`;
  const res = await fetch(api);
  const data = await res.json();

  document.getElementById("pSunrise").innerText =
    new Date(data.results.sunrise).toLocaleTimeString();
  document.getElementById("pSunset").innerText =
    new Date(data.results.sunset).toLocaleTimeString();
  document.getElementById("pDay").innerText =
    date.toLocaleDateString("en-IN", { weekday: "long" });

  document.getElementById("pTithi").innerText = calculateTithi(date);
  document.getElementById("pNakshatra").innerText = calculateNakshatra(date);
  document.getElementById("pRahu").innerText = calculateRahuKaal(date);

  document.getElementById("panchangResult").style.display = "block";
}

function calculateTithi(date) {
  const tithis = [
    "Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami",
    "Shashthi","Saptami","Ashtami","Navami","Dashami",
    "Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima"
  ];
  return tithis[date.getDate() % 15];
}

function calculateNakshatra(date) {
  const nakshatras = [
    "Ashwini","Bharani","Krittika","Rohini","Mrigashira",
    "Ardra","Punarvasu","Pushya","Ashlesha","Magha"
  ];
  return nakshatras[date.getDate() % nakshatras.length];
}

function calculateRahuKaal(date) {
  const timings = [
    "4:30 PM – 6:00 PM","3:00 PM – 4:30 PM","1:30 PM – 3:00 PM",
    "12:00 PM – 1:30 PM","10:30 AM – 12:00 PM",
    "9:00 AM – 10:30 AM","7:30 AM – 9:00 AM"
  ];
  return timings[date.getDay()];
}

/* =========================
   MONTHLY CALENDAR
========================= */
function generateCalendar() {
  const month = parseInt(document.getElementById("monthSelect").value);
  const year = parseInt(document.getElementById("yearSelect").value);
  const calendar = document.getElementById("calendar");

  calendar.innerHTML = "";

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // 👉 ADD DAY HEADERS
  daysOfWeek.forEach(day => {
    const header = document.createElement("div");
    header.className = "calendar-header";
    header.textContent = day;
    calendar.appendChild(header);
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 👉 EMPTY CELLS BEFORE 1st DAY
  for (let i = 0; i < firstDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-day empty";
    calendar.appendChild(emptyCell);
  }

  // 👉 DATE CELLS
  const today = new Date();
const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

for (let day = 1; day <= daysInMonth; day++) {
  const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const cell = document.createElement("div");
  cell.className = "calendar-day";
  cell.innerHTML = `<strong>${day}</strong>`;

  // ✅ HIGHLIGHT TODAY
  if (dateStr === todayStr) {
    cell.classList.add("today");
  }

  // ✅ FESTIVAL HIGHLIGHT
  if (festivalData[dateStr]) {
    cell.classList.add("festival");
    cell.innerHTML += `<span>${festivalData[dateStr]}</span>`;
  }

  calendar.appendChild(cell);
}
}

// Auto-load current selection
generateCalendar();

/* =========================
   CONSTANT FESTIVAL LIST
========================= */
function loadAllFestivals() {
  const list = document.getElementById("festivalList");
  list.innerHTML = "";

  Object.keys(festivalData).sort().forEach(date => {
    const d = new Date(date);
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `<strong>${festivalData[date]}</strong><br><small>${d.toDateString()}</small>`;
    list.appendChild(li);
  });
}

/* =========================
   INIT ON PAGE LOAD
========================= */
document.addEventListener("DOMContentLoaded", () => {
  loadAllFestivals();
  generateCalendar();
});
function showZodiacInfo(sign, icon, dates, desc) {
  document.getElementById("modalTitle").innerText = sign;
  document.getElementById("modalIcon").innerText = icon;
  document.getElementById("modalDate").innerText = dates;
  document.getElementById("modalDescription").innerText = desc;

  const modalElement = document.getElementById("zodiacModal");
  const zodiacModal = new bootstrap.Modal(modalElement);
  zodiacModal.show();
}
