// ==================== CONFIG ====================
// ⚠️ لو عايزة تستخدمي Gemini API، غيري المفتاح ده بالمفتاح بتاعك من Google AI Studio
const USE_GEMINI_API = false; // خليه false لو مش عايزة تستخدمي API دلوقتي
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"; // غيري ده لو USE_GEMINI_API = true
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// ==================== DATABASE ====================
const destinationsDB = {
  "باريس": {
    name: "باريس",
    country: "فرنسا",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500",
    desc: "مدينة الحب، النور، الفن والمقاهي الأسطورية",
    hotels: {
      luxury: "🇫🇷 Ritz Paris • فندق 5 نجوم • إطلالة الأبلسك",
      adventure: "Hôtel des Grands Boulevards • 4 نجوم • منطقة حيوية",
      romantic: "Hôtel Ritz or Château Versailles • جناح رومانسي",
      budget: "Generator Paris • Hostel عصري • موقع ممتاز",
      family: "Novotel Paris Centre • مناسب للعائلات"
    },
    activities: {
      luxury: ["جولة هليكوبتر فوق باريس", "عشاء في برج إيفل", "استعراض فاخر في مولان روج"],
      adventure: ["تسلق برج مونبارناس", "ركوب الدراجات في نهر السين", "يوم في ديزني لاند"],
      romantic: ["نهر السين بقارب خاص", "جولة تصوير مع بروفيشينال", "عشاء على ضوء الشموع"],
      budget: ["المشي على الأقدام", "زيارة متاحف مجانية", "بيك نيك في حدائق اللوكسمبورغ"],
      family: ["حديقة الحيوان", "متحف التاريخ الطبيعي", "حديقة ديزني لاند"]
    }
  },
  "دبي": {
    name: "دبي",
    country: "الإمارات",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500",
    desc: "مدينة المستقبل والتسوق الفاخر والصحراء",
    hotels: {
      luxury: "🌆 Burj Al Arab – جناح فاخر مع خدمة管家",
      adventure: "Rove Downtown – موقع مثالي للمغامرات",
      romantic: "Atlantis The Palm – غرفة بإطلالة على المحيط",
      budget: "Al Khoory Inn – اقتصادي ونظيف",
      family: "Lapita Hotel – منتجع عائلي"
    },
    activities: {
      luxury: ["سفاري خاص بالصحراء", "تسوق في دبي مول", "عشاء في أعلى برج خليفة"],
      adventure: ["القفز بالمظلة فوق المارينا", "التزحلق في Ski Dubai", "ركوب الدراجات الصحراوية"],
      romantic: ["عشاء عائم في المارينا", "جولة شمس الغروب على اليخت"],
      budget: ["زيارة الأسواق التقليدية", "شاطئ جميرا العام", "المشي في القرية العالمية"],
      family: ["حديقة IMG Worlds", "أكواريوم دبي", "منتزه ليغولاند"]
    }
  },
  "اسطنبول": {
    name: "اسطنبول",
    country: "تركيا",
    img: "https://images.unsplash.com/photo-1527838832700-5051a87d7e5a?w=500",
    desc: "الشرق والغرب يجتمعان – آيا صوفيا، البازار، البوسفور",
    hotels: {
      luxury: "🏰 Çırağan Palace – فندق قصر تاريخي",
      adventure: "Cheers Hostel – منطقة سلطان أحمد",
      romantic: "Four Seasons Bosphorus – فيلا رومانسية",
      budget: "Hanchi Hostel – موقع ممتاز ورخيص",
      family: "Hilton Istanbul Bosphorus"
    },
    activities: {
      luxury: ["يخت خاص في البوسفور", "جولة تسوق VIP في البازار", "عشاء مع رقصة تنورة"],
      adventure: ["ركوب الدراجات بين أوروبا وآسيا", "رحلات المشي في الأزقة القديمة"],
      romantic: ["عشاء مع أفق المدينة", "حمام تركي خاص"],
      budget: ["مشى في شارع الاستقلال", "فلافل وسندويشات تركية", "زيارة جامع آيا صوفيا"],
      family: ["مدينة الملاهي", "أكواريم إسطنبول", "حديقة حيوانات"]
    }
  },
  "طوكيو": {
    name: "طوكيو",
    country: "اليابان",
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=500",
    desc: "مزيج مثالي من التقاليد والحديث",
    hotels: {
      luxury: "🗼 Aman Tokyo – سماء وإطلالة فريدة",
      adventure: "Capsule Hotel فريد للتجارب",
      romantic: "Palace Hotel Tokyo – إطلالة رومانسية",
      budget: "K's House Tokyo – نزل اقتصادي نظيف",
      family: "Hyatt Regency – مناسب للأطفال"
    },
    activities: {
      luxury: ["جولة سيارة خاصة", "تذوق السوشي بمشاهير الطهاة", "جلسة شاي تقليدي"],
      adventure: ["أكيهابارا – عالم الألعاب", "تسلق جبل تاكاو"],
      romantic: ["مشى في حديقة شينجوكو", "عشاء في أبراج طوكيو"],
      budget: ["أسواق هاراجوكو", "معابد أساكوسا", "مطاعم السوشي الرخيصة"],
      family: ["ديزني لاند طوكيو", "متحف ميازاكي", "مولات ضخمة"]
    }
  }
};

// ==================== BOOKINGS SYSTEM ====================
let bookings = JSON.parse(localStorage.getItem("ai_travel_bookings") || "[]");

function saveBookings() {
  localStorage.setItem("ai_travel_bookings", JSON.stringify(bookings));
}

function renderBookings() {
  const section = document.getElementById("bookingsSection");
  const container = document.getElementById("bookingsList");
  if (!section || !container) return;

  if (bookings.length === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "block";
  container.innerHTML = bookings.map(b => `
    <div class="booking-card">
      <strong>✈️ ${b.destination}</strong><br>
      💰 $${b.cost}<br>
      📅 ${b.date}
    </div>
  `).join('');
}

function bookTrip(destinationName, cost) {
  const newBooking = {
    id: Date.now(),
    destination: destinationName,
    cost: cost,
    date: new Date().toLocaleDateString('ar-EG')
  };
  bookings.push(newBooking);
  saveBookings();
  renderBookings();
  alert(`✅ تم حجز رحلتك إلى ${destinationName} بنجاح! 🎉\n💰 التكلفة: $${cost}\n✈️ سيصلك بريد إلكتروني خلال ساعة.\n📋 تم حفظ الحجز في My Bookings`);
}

// ==================== AI SCORING ENGINE ====================
function calculateScore(destKey, budget, tripType, userInput) {
  const dest = destinationsDB[destKey];
  if (!dest) return 0;
  let score = 0;

  // Budget matching
  if (budget > 2500 && tripType === "luxury") score += 40;
  if (budget < 1200 && tripType === "budget") score += 40;
  if (budget > 1800 && tripType === "romantic") score += 25;
  if (budget > 1500 && tripType === "adventure") score += 20;

  // Type matching (has activities array for this type?)
  if (dest.activities[tripType]) score += 30;

  // User input preference
  if (userInput && (dest.name.includes(userInput) || userInput.includes(dest.name))) score += 25;

  // Luxury bias
  if (tripType === "luxury" && (destKey === "دبي" || destKey === "باريس")) score += 15;
  if (tripType === "romantic" && destKey === "باريس") score += 20;
  if (tripType === "budget" && destKey === "اسطنبول") score += 20;
  if (tripType === "adventure" && destKey === "طوكيو") score += 15;

  // Randomness to avoid repetition
  score += Math.random() * 12;

  return score;
}

function getBestDestination(budget, tripType, userInput) {
  const keys = Object.keys(destinationsDB);
  let best = keys[0];
  let highest = -Infinity;

  for (let k of keys) {
    let s = calculateScore(k, budget, tripType, userInput);
    if (s > highest) {
      highest = s;
      best = k;
    }
  }
  return best;
}

// ==================== ITINERARY GENERATOR ====================
function generateDailyItinerary(destinationData, tripType, days) {
  const activitiesList = destinationData.activities[tripType] || destinationData.activities.luxury;
  const itinerary = [];
  for (let i = 0; i < Math.min(days, 10); i++) {
    const act = activitiesList[i % activitiesList.length];
    const meal = (i % 2 === 0) ? "🍳 فطور في الفندق" : "🍲 عشاء في مطعم محلي";
    itinerary.push(`📅 اليوم ${i+1}: ${act} + ${meal}`);
  }
  return itinerary;
}

// ==================== THINKING EFFECT ====================
function showThinkingEffect(container) {
  container.style.display = "block";
  container.innerHTML = `
    <div class="loading-plan">
      <div class="loading-spinner"></div>
      <p>🧠 AI is analyzing your preferences...</p>
      <p style="font-size:0.8rem; opacity:0.7;">✨ Calculating best destination and itinerary</p>
    </div>
  `;
}

// ==================== GEMINI API (Optional) ====================
async function generatePlanWithGemini(budget, tripType, days, userDestination) {
  const tripTypeArabic = {
    luxury: "فاخرة (خمس نجوم، خصوصية، رفاهية)",
    adventure: "مغامرات (تسلق، رياضات، استكشاف)",
    romantic: "رومانسية (عشاء رومانسي، أماكن هادئة)",
    budget: "اقتصادية (موفرة، أسعار منخفضة)",
    family: "عائلية (مناسبة للأطفال، أنشطة عائلية)"
  };

  const prompt = `
    أنت خبير سفر عالمي. خطط رحلة متكاملة باللغة العربية.

    الميزانية: ${budget} دولار
    نوع الرحلة: ${tripTypeArabic[tripType] || tripType}
    عدد الأيام: ${days} أيام
    الوجهة المفضلة: ${userDestination || "أي وجهة مناسبة"}

    أعد JSON فقط بهذا الشكل بالضبط:
    {
      "destination": "اسم المدينة، البلد",
      "description": "وصف قصير وجذاب للوجهة",
      "hotel": "اسم فندق مقترح مناسب للميزانية ونوع الرحلة",
      "itinerary": ["اليوم 1: النشاط الأول", "اليوم 2: النشاط الثاني", ...],
      "activities": ["نشاط مميز 1", "نشاط مميز 2"],
      "estimatedCost": رقم (التكلفة التقديرية)
    }

    تأكد أن الـ itinerary يحتوي على ${days} يوم بالضبط.
    أخرج JSON فقط بدون أي نص إضافي.
  `;

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleanText);
}

// ==================== MAIN GENERATE FUNCTION ====================
async function generatePlan() {
  const budget = parseFloat(document.getElementById("budget").value);
  const tripType = document.getElementById("type").value;
  const days = parseInt(document.getElementById("days").value);
  const userDestination = document.getElementById("destination").value.trim();

  if (isNaN(budget) || budget <= 0) {
    alert("⚠️ الرجاء إدخال ميزانية صحيحة ($)");
    return;
  }
  if (isNaN(days) || days < 1) {
    alert("⚠️ أدخل عدد أيام صحيح");
    return;
  }

  const resultDiv = document.getElementById("result");
  showThinkingEffect(resultDiv);

  let plan;
  let usedGemini = false;
  let usedDestination = "";

  try {
    if (USE_GEMINI_API && GEMINI_API_KEY !== "YOUR_GEMINI_API_KEY") {
      plan = await generatePlanWithGemini(budget, tripType, days, userDestination);
      usedGemini = true;
      usedDestination = plan.destination;
    } else {
      throw new Error("Gemini not enabled");
    }
  } catch (error) {
    console.warn("Using Local AI:", error);
    const bestKey = getBestDestination(budget, tripType, userDestination);
    const dest = destinationsDB[bestKey];
    usedDestination = `${dest.name}, ${dest.country}`;
    
    const estimatedCost = Math.floor(budget * (days / 5) * 0.9);
    const hotelSuggestion = dest.hotels[tripType] || dest.hotels.luxury;
    const itinerary = generateDailyItinerary(dest, tripType, days);
    const activityTips = dest.activities[tripType]?.slice(0, 2).join(" • ") || "جولات سياحية ممتعة";

    plan = {
      destination: `${dest.name}, ${dest.country}`,
      description: dest.desc,
      hotel: hotelSuggestion,
      itinerary: itinerary,
      activities: dest.activities[tripType] || dest.activities.luxury,
      estimatedCost: estimatedCost
    };
  }

  // Ensure itinerary has correct number of days
  while (plan.itinerary.length < days) {
    plan.itinerary.push(`📅 اليوم ${plan.itinerary.length + 1}: يوم حر للاستكشاف والتسوق`);
  }

  resultDiv.innerHTML = `
    <div class="ai-badge">
      <i class="fas fa-brain"></i> ${usedGemini ? "🤖 تم التخطيط بواسطة Gemini AI" : "🧠 تم التخطيط بواسطة AI المحلي (Scoring Engine)"}
    </div>
    <div class="destination-header">
      <div class="destination-title">
        <h2>✨ ${plan.destination}</h2>
        <p>${plan.description || "وجهة مميزة تناسب رحلتك"}</p>
        <div class="highlight-badge">
          <i class="fas fa-chart-line"></i> التكلفة التقديرية: $${plan.estimatedCost}
        </div>
      </div>
    </div>
    <div class="hotel-suggest">
      <i class="fas fa-hotel"></i> <strong>🏨 إقامة مقترحة:</strong> ${plan.hotel}
    </div>
    <div class="itinerary-list">
      ${plan.itinerary.map(item => `<div class="itinerary-item"><strong>📌</strong> ${item}</div>`).join('')}
    </div>
    <div class="tips-card">
      <i class="fas fa-lightbulb"></i> <strong>💡 نشاطات مميزة:</strong> ${plan.activities.slice(0, 2).join(" • ")}<br>
      <i class="fas fa-calendar-week"></i> <strong>🗓️ مدة الرحلة:</strong> ${days} أيام
    </div>
    <div class="book-action">
      <button class="book-now-btn" onclick="bookTrip('${plan.destination.replace(/'/g, "\\'")}', ${plan.estimatedCost})">
        📅 احجز هذه الرحلة الآن
      </button>
    </div>
  `;

  resultDiv.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  if (generateBtn) {
    generateBtn.addEventListener("click", generatePlan);
  }
  renderBookings();
});

// Export for global access (for onclick in book button)
window.bookTrip = bookTrip;