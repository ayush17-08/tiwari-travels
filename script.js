// ==========================================
// 1. AGENCY SETTINGS
// ==========================================
const CONFIG = {
  ownerName: "Rishab Tiwari",
  whatsappNumber: "919026159032",
  telegramBotToken: "",
  telegramChatId: ""
};

// ==========================================
// 2. GAADIYON KI LIST, RATES AUR REAL CAR PHOTOS
// ==========================================
const CARS = [
  // CHHOTI CAR (5-Seater) -> <= 150 km: Rs 2500 Fixed
  {
    id: "aura",
    name: "Hyundai Aura",
    category: "chhoti",
    seats: "5 Seater",
    rate: 11,
    rating: "4.9",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Hyundai_Grand_i10_1.2_Value_Sedan_(cropped).jpg?width=600"
  },
  {
    id: "dzire",
    name: "Swift Dzire",
    category: "chhoti",
    seats: "5 Seater",
    rate: 11,
    rating: "4.9",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/2020_Suzuki_Dzire.jpg?width=600"
  },
  {
    id: "wagonr",
    name: "Maruti Wagon R",
    category: "chhoti",
    seats: "5 Seater",
    rate: 11,
    rating: "4.8",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Maruti_Suzuki_Wagon_R_CBG.jpg?width=600"
  },
  {
    id: "city",
    name: "Honda City",
    category: "chhoti",
    seats: "5 Seater",
    rate: 16,
    rating: "4.9",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/0_Honda_City_(7th_generation)_sedan.jpg?width=600"
  },
  {
    id: "verna",
    name: "Hyundai Verna",
    category: "chhoti",
    seats: "5 Seater",
    rate: 16,
    rating: "5.0",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Verna_2019.jpg?width=600"
  },

  // BADI CAR (7-Seater) -> <= 150 km: Rs 3000 Fixed
  {
    id: "ertiga",
    name: "Maruti Ertiga",
    category: "badi",
    seats: "7 Seater",
    rate: 13,
    rating: "4.9",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Suzuki_Ertiga,_MPV_front_view.jpg?width=600"
  },
  {
    id: "rumion",
    name: "Toyota Rumion",
    category: "badi",
    seats: "7 Seater",
    rate: 14,
    rating: "4.9",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Right_Front_Three_Quarter_image_of_the_Toyota_Rumion.jpg?width=600"
  },
  {
    id: "kia",
    name: "Kia Carens",
    category: "badi",
    seats: "7 Seater",
    rate: 14,
    rating: "4.8",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Kia_Carens_2024_Model.jpg?width=600"
  },
  {
    id: "innova",
    name: "Innova Crysta",
    category: "badi",
    seats: "7 Seater",
    rate: 18,
    rating: "5.0",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Innova_Crysta_2.4_Z_front_right.jpg?width=600"
  },

  // LUXURY / WEDDING CARS -> Rate on Call
  {
    id: "audi",
    name: "Audi Car",
    category: "luxury",
    seats: "Luxury / Wedding",
    rate: 0,
    rating: "5.0",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/2017_Audi_A6_2.0.jpg?width=600"
  },
  {
    id: "jaguar",
    name: "Jaguar Car",
    category: "luxury",
    seats: "Luxury / Wedding",
    rate: 0,
    rating: "5.0",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/2011_Jaguar_XF_(X250_MY11)_sedan_(2012-06-04).jpg?width=600"
  }
];

let latestBooking = null;

// ==========================================
// 3. PAGE LOAD PAR CARS & DROPDOWN BHARNA
// ==========================================
window.onload = () => {
  const select = document.getElementById("carSelect");
  CARS.forEach(car => {
    const rateLabel = car.rate > 0 ? `₹${car.rate}/km` : "Rate on Call";
    select.innerHTML += `<option value="${car.id}">${car.name} (${car.seats} - ${rateLabel})</option>`;
  });
  renderCars("all");
  renderReviews();
};

function renderCars(filter) {
  const grid = document.getElementById("carsGrid");
  grid.innerHTML = "";
  const list = filter === "all" ? CARS : CARS.filter(c => c.category === filter);

  list.forEach(car => {
    const badgeText = car.category === "chhoti" ? "Chhoti Car • 5 Seater" : car.category === "badi" ? "Badi Car • 7 Seater" : "Luxury Car";
    const priceText = car.rate > 0
      ? `₹${car.rate}/km <small>(≤150km: ₹${car.category === "chhoti" ? "2,500" : "3,000"} Fix)</small>`
      : "Luxury / Wedding — Rate on Call";

    const fallbackSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='340'><rect width='100%' height='100%' fill='%230a122a'/><text x='50%' y='50%' fill='%23e5b84b' font-family='sans-serif' font-size='26' font-weight='bold' text-anchor='middle' dominant-baseline='middle'>${encodeURIComponent(car.name)}</text></svg>`;

    grid.innerHTML += `
      <div class="car-card">
        <img src="${car.img}" alt="${car.name}" class="car-img" onerror="this.onerror=null;this.src='${fallbackSvg}'" />
        <div class="car-body">
          <span class="badge badge-${car.category}">${badgeText}</span>
          <h3>${car.name}</h3>
          <div class="car-meta">⭐ ${car.rating} Rating • AC • Clean & Sanitized</div>
          <div class="car-rate">${priceText}</div>
          <button class="btn btn-gold" onclick="selectCar('${car.id}')">Select & Check Fare</button>
        </div>
      </div>
    `;
  });
}

function filterCars(category, btn) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  renderCars(category);
}

function selectCar(carId) {
  document.getElementById("carSelect").value = carId;
  document.getElementById("booking-box").scrollIntoView({ behavior: "smooth" });
}

// ==========================================
// 4. DISTANCE & PRICE CALCULATOR
// ==========================================
async function getCoords(place) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place + ", India")}&limit=1`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.length) throw new Error("Location nahi mili");
  return { lat: data[0].lat, lon: data[0].lon };
}

document.getElementById("calcBtn").onclick = async () => {
  const from = document.getElementById("fromLocation").value.trim();
  const to = document.getElementById("toLocation").value.trim();
  const manualKm = parseFloat(document.getElementById("manualKm").value);
  const car = CARS.find(c => c.id === document.getElementById("carSelect").value);
  const btn = document.getElementById("calcBtn");

  if (!from || !to) return alert("Kripya From aur To location dono likhein.");

  btn.innerText = "Calculating Distance...";
  btn.disabled = true;

  try {
    let km = manualKm;
    if (!km || km <= 0) {
      const p1 = await getCoords(from);
      const p2 = await getCoords(to);
      const routeRes = await fetch(`https://router.project-osrm.org/route/v1/driving/${p1.lon},${p1.lat};${p2.lon},${p2.lat}?overview=false`);
      const routeData = await routeRes.json();
      km = Math.round(routeData.routes[0].distance / 1000);
    }

    let totalFare = "";
    let ruleApplied = "";

    if (car.category === "luxury") {
      totalFare = "Rate on Call";
      ruleApplied = "Wedding / Luxury Package";
    } else if (km <= 150) {
      const fixed = car.category === "chhoti" ? 2500 : 3000;
      totalFare = `₹${fixed.toLocaleString("en-IN")}`;
      ruleApplied = `150 km ke andar Fixed Rate (${car.seats})`;
    } else {
      const amount = Math.round(km * car.rate);
      totalFare = `₹${amount.toLocaleString("en-IN")}`;
      ruleApplied = `${km} km × ₹${car.rate}/km`;
    }

    latestBooking = { from, to, km, carName: car.name, totalFare, ruleApplied };

    document.getElementById("resRoute").innerText = `${from} → ${to}`;
    document.getElementById("resDistance").innerText = `${km} km`;
    document.getElementById("resRule").innerText = ruleApplied;
    document.getElementById("resAmount").innerText = totalFare;
    document.getElementById("fareResult").classList.remove("hidden");
  } catch (err) {
    alert("Location auto-detect nahi ho payi. Kripya 'Manual KM' box mein approximate km daal kar check karein.");
  } finally {
    btn.innerText = "Calculate Price";
    btn.disabled = false;
  }
};

// ==========================================
// 5. WHATSAPP & TELEGRAM BOOKING
// ==========================================
function getBookingMessage() {
  const name = document.getElementById("customerName").value.trim() || "Customer";
  const phone = document.getElementById("customerPhone").value.trim() || "Not provided";
  const b = latestBooking;
  return `Jai Shree Ram Rishab ji! 🙏\n*New Cab Booking - Tiwari Travel's*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🚗 Car: ${b.carName}\n📍 From: ${b.from}\n🏁 To: ${b.to}\n📏 Distance: ${b.km} km\n💰 Estimated Fare: ${b.totalFare} (${b.ruleApplied})`;
}

function bookWhatsApp() {
  if (!latestBooking) return;
  const text = encodeURIComponent(getBookingMessage());
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, "_blank");
}

async function bookTelegram() {
  if (!latestBooking) return;
  const msg = getBookingMessage().replace(/\*/g, "");
  const statusEl = document.getElementById("tgStatus");

  if (CONFIG.telegramBotToken && CONFIG.telegramChatId) {
    statusEl.innerText = "Sending booking alert to Rishab Tiwari...";
    await fetch(`https://api.telegram.org/bot${CONFIG.telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CONFIG.telegramChatId, text: msg })
    });
    statusEl.innerText = "✅ Booking alert Telegram par bhej diya gaya hai!";
  } else {
    window.open(`https://t.me/+${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  }
}

// ==========================================
// 6. RATINGS & REVIEWS
// ==========================================
const defaultReviews = [
  { name: "Amit Verma", stars: 5, text: "Lucknow se Ayodhya ke liye Ertiga book ki thi, gaadi bilkul clean aur time par aayi." },
  { name: "Saurabh Singh", stars: 5, text: "Rishab bhai ka behaviour bahut accha hai, rate bhi ekdam genuine hai." }
];

function renderReviews() {
  const saved = JSON.parse(localStorage.getItem("tiwari_reviews")) || defaultReviews;
  const box = document.getElementById("reviewsList");
  box.innerHTML = saved.map(r => `
    <div class="review-item">
      <strong>${r.name}</strong> — <span>${"⭐".repeat(r.stars)}</span>
      <p style="margin-top:6px;color:#475569;">${r.text}</p>
    </div>
  `).join("");
}

function addReview() {
  const name = document.getElementById("revName").value.trim();
  const stars = parseInt(document.getElementById("revStars").value);
  const text = document.getElementById("revText").value.trim();
  if (!name || !text) return alert("Naam aur review dono likhein.");

  const saved = JSON.parse(localStorage.getItem("tiwari_reviews")) || defaultReviews;
  saved.unshift({ name, stars, text });
  localStorage.setItem("tiwari_reviews", JSON.stringify(saved));

  document.getElementById("revName").value = "";
  document.getElementById("revText").value = "";
  renderReviews();
}