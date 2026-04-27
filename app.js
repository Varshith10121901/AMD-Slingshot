// ─── PRODUCTS DATA (Feature 5,8,9) ───────────────────────────────────────────
const products = [
  { id:1, name:"Roasted Makhana (Fox Nuts)", cat:"diabetic", price:149, origPrice:199, img:"https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400&h=300&fit=crop", badge:"Diabetic Safe", tags:["Low GI","High Protein"] },
  { id:2, name:"Jowar Millet Biscuits", cat:"diabetic", price:89, origPrice:120, img:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop", badge:"Sugar Free", tags:["Millet","Gluten Free"] },
  { id:3, name:"Moong Dal Sprouts Pack", cat:"budget", price:45, origPrice:60, img:"https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&h=300&fit=crop", badge:"₹45 Budget", tags:["High Fiber","Protein"] },
  { id:4, name:"Aam Panna (Sugar Free)", cat:"cooling", price:79, origPrice:99, img:"https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&h=300&fit=crop", badge:"Beat Heat 42°C", tags:["Cooling","Vitamin C"] },
  { id:5, name:"Bajra Khichdi Mix", cat:"diabetic", price:120, origPrice:160, img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop", badge:"Heart Healthy", tags:["Diabetic","Iron Rich"] },
  { id:6, name:"Cucumber Mint Water", cat:"cooling", price:39, origPrice:50, img:"https://images.unsplash.com/photo-1625937286074-9b7d7c2a0b91?w=400&h=300&fit=crop", badge:"Hydrating", tags:["Cooling","Zero Sugar"] },
  { id:7, name:"Ragi Ladoo (Stevia)", cat:"budget", price:99, origPrice:130, img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop", badge:"Budget Pick", tags:["Calcium","Energy"] },
  { id:8, name:"Fresh Bitter Gourd (Karela)", cat:"diabetic", price:30, origPrice:40, img:"https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=400&h=300&fit=crop", badge:"Controls Sugar", tags:["Diabetes","Kirana"] },
  { id:9, name:"Organic Quinoa Poha", cat:"diabetic", price:250, origPrice:320, img:"https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400&h=300&fit=crop", badge:"Superfood", tags:["High Protein","Low GI"] },
  { id:10, name:"Sattu Drink Powder", cat:"cooling", price:85, origPrice:110, img:"https://images.unsplash.com/photo-1599813134372-97216f9f91a9?w=400&h=300&fit=crop", badge:"Summer Special", tags:["Cooling","High Fiber"] },
  { id:11, name:"Flax Seed Chutney Podi", cat:"diabetic", price:135, origPrice:180, img:"https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=400&h=300&fit=crop", badge:"Heart Healthy", tags:["Omega 3","Diabetic"] },
  { id:12, name:"Buttermilk (Chaas) Pack", cat:"cooling", price:25, origPrice:35, img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop", badge:"Probiotic", tags:["Cooling","Digestion"] },
  { id:13, name:"Brown Rice & Dal Kit", cat:"budget", price:199, origPrice:250, img:"https://images.unsplash.com/photo-1596644485542-a8274a2ec3b6?w=400&h=300&fit=crop", badge:"Family Meal", tags:["Complete Protein","Whole Grain"] },
  { id:14, name:"Oats Idli Batter", cat:"diabetic", price:75, origPrice:95, img:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop", badge:"Diabetic Safe", tags:["Fiber Rich","Breakfast"] },
  { id:15, name:"Fresh Methi Leaves", cat:"budget", price:20, origPrice:30, img:"https://images.unsplash.com/photo-1622244243179-8800539f37c3?w=400&h=300&fit=crop", badge:"Kirana Deal", tags:["Iron","Sugar Control"] },
  { id:16, name:"Stevia Sweetened Kheer Kit", cat:"diabetic", price:140, origPrice:190, img:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&h=300&fit=crop", badge:"Guilt Free", tags:["Dessert","Diabetic"] }
];

// ─── CART STATE ───────────────────────────────────────────────────────────────
const cart = {};

// ─── FAMILY MODE ──────────────────────────────────────────────────────────────
let familyMode = false;

// ─── CONTEXT ─────────────────────────────────────────────────────────────────
const ctx = { temp: 42, medicine: "Metformin", condition: "Type 2 Diabetes", sugar: 142 };

// ─── DOM READY ───────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  renderWeekDots();
  setupFilterBtns();
  animateProgress();
  setupNavbar();
});

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Handle active state for nav links
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        let currentId = entry.target.getAttribute('id') || '';
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (currentId === '') {
            // Home
            if (link.getAttribute('href') === '#') link.classList.add('active');
          } else {
            if (link.getAttribute('href') === '#' + currentId) link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" });

  sections.forEach(section => {
    observer.observe(section);
  });

  // Handle manual clicks to ensure smooth scroll and immediate active state
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      navLinks.forEach(n => n.classList.remove('active'));
      this.classList.add('active');
      // If href is #, scroll to top
      if (this.getAttribute('href') === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

// ─── FAMILY MODE ──────────────────────────────────────────────────────────────
function toggleFamily() {
  familyMode = !familyMode;
  const toggle = document.getElementById('familyToggle');
  const status = document.getElementById('familyStatus');
  toggle.classList.toggle('on', familyMode);
  status.textContent = familyMode ? 'On — Adapting for Aarav, Priya & Rahul' : 'Off — Analyzing for Aarav only';

  // Update family panel if results are showing
  const panel = document.getElementById('familyPanel');
  if (panel && !document.getElementById('resultState').classList.contains('hidden')) {
    panel.classList.toggle('hidden', !familyMode);
  }
}

// ─── PHOTO UPLOAD ─────────────────────────────────────────────────────────────
function handlePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const prev = document.getElementById('previewImg');
    const content = document.getElementById('uploadContent');
    prev.src = ev.target.result;
    prev.classList.remove('hidden');
    content.classList.add('hidden');
    document.getElementById('foodInput').value = '';
    // Auto-trigger scan after upload
    setTimeout(() => startAnalysis(), 300);
  };
  reader.readAsDataURL(file);
}

function fillAndAnalyze(foodName) {
  document.getElementById('foodInput').value = foodName;
  startAnalysis();
}

// ─── ANALYSIS (Features 1,3,4,9) ──────────────────────────────────────────────
function startAnalysis() {
  const input = document.getElementById('foodInput').value.trim();
  const hasPhoto = !document.getElementById('previewImg').classList.contains('hidden');
  if (!input && !hasPhoto) {
    document.getElementById('foodInput').focus();
    return;
  }

  const query = input.toLowerCase() || 'thali';

  // Show loading
  document.getElementById('idleState').classList.add('hidden');
  document.getElementById('resultState').classList.add('hidden');
  document.getElementById('loadingState').classList.remove('hidden');

  // Activate scanner animation
  const overlay = document.getElementById('scanOverlay');
  if (hasPhoto) overlay.classList.remove('hidden');

  const msgs = ['Analyzing ingredients...', 'Checking blood sugar impact...', 'Consulting Metformin guidelines...', 'Finding Indian alternatives...'];
  let i = 0;
  const ticker = setInterval(() => { document.getElementById('loadingMsg').textContent = msgs[++i % msgs.length]; }, 700);

  let base64Image = null;
  let mimeType = 'image/jpeg';
  if (hasPhoto) {
    const src = document.getElementById('previewImg').src;
    if (src.startsWith('data:image')) {
      const match = src.match(/data:(image\/[a-zA-Z+]+);base64,/);
      if (match) {
        mimeType = match[1];
      }
      base64Image = src.split(',')[1];
    }
  }

  // Call the FastAPI Backend
  fetch('http://localhost:8000/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: query,
      image_base64: base64Image,
      mime_type: mimeType,
      context: {
        age: 45,
        conditions: ["Type 2 Diabetes"],
        medications: ["Metformin 500mg"],
        weather_temp: ctx.temp,
        vitals_sugar: ctx.sugar
      }
    })
  })
  .then(response => response.json())
  .then(data => {
    clearInterval(ticker);
    overlay.classList.add('hidden');
    document.getElementById('loadingState').classList.add('hidden');
    
    if (data.status === 'success') {
      // Map the backend data to our frontend render functions
      const backendData = data.data;
      
      // Override detectFood with the backend's result
      // For this demo, we'll construct the food object expected by renderResults
      const food = {
        name: backendData.food_name,
        risk: backendData.risk_level,
        warning: backendData.warning_message,
        detail: backendData.risk_level === 'High' ? 'Contains high refined carbs. Avoid with Metformin.' : 'Good choice for your profile.',
        nutrition: backendData.nutrition,
        price: backendData.suggested_alternatives[0].price + 20,
        swap: backendData.suggested_alternatives[0].name + ' (₹' + backendData.suggested_alternatives[0].price + ')',
        family: [
          backendData.family_adaptation.diabetic,
          backendData.family_adaptation.normal,
          backendData.family_adaptation.child
        ],
        alts: backendData.suggested_alternatives.map(alt => ({
          name: alt.name, price: alt.price, badge: '✅ Backend Pick', img: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=80&h=80&fit=crop'
        }))
      };
      renderResultsFromBackend(food);
    } else {
      alert("Error analyzing food. Check if backend is running.");
      document.getElementById('idleState').classList.remove('hidden');
    }
  })
  .catch(error => {
    console.error("Error calling backend:", error);
    clearInterval(ticker);
    overlay.classList.add('hidden');
    document.getElementById('loadingState').classList.add('hidden');
    alert("Could not connect to the backend. Is FastAPI running on port 8000?");
    document.getElementById('idleState').classList.remove('hidden');
  });
}

function renderResultsFromBackend(food) {
  const state = document.getElementById('resultState');
  state.classList.remove('hidden');
  state.classList.add('flex');

  // Food name
  document.getElementById('analyzedFoodName').textContent = food.name;

  // Risk badge
  const rb = document.getElementById('riskBadge');
  rb.className = 'risk-badge ' + (food.risk === 'High' ? 'risk-high' : food.risk === 'Medium' ? 'risk-medium' : 'risk-low');
  rb.innerHTML = (food.risk === 'High' ? '⚠️' : food.risk === 'Medium' ? '⚡' : '✅') + ' ' + food.risk + ' Risk';

  // Warning box
  const wb = document.getElementById('warningMsgBox');
  wb.className = 'warning-box ' + (food.risk === 'High' ? 'warning-high' : food.risk === 'Medium' ? 'warning-medium' : 'warning-safe');
  document.getElementById('warningTitle').textContent = food.warning;

  let detail = food.detail;
  if (ctx.temp > 40) detail += \` Also: 42°C extreme heat raises dehydration risk — prefer water-rich foods now.\`;
  document.getElementById('warningDetail').textContent = detail;

  // Family panel
  const fp = document.getElementById('familyPanel');
  fp.classList.toggle('hidden', !familyMode);
  document.getElementById('f1').textContent = food.family[0];
  document.getElementById('f2').textContent = food.family[1];
  document.getElementById('f3').textContent = food.family[2];

  // Nutrition cards
  renderNutrition(food.nutrition);

  // Budget
  renderBudget(food);

  // Alternatives
  renderAlts(food.alts);
}

// ─── RENDER RESULTS ───────────────────────────────────────────────────────────
function renderResults(query) {
  let food = detectFood(query);
  const state = document.getElementById('resultState');
  state.classList.remove('hidden');
  state.classList.add('flex');

  // Food name
  document.getElementById('analyzedFoodName').textContent = food.name;

  // Risk badge
  const rb = document.getElementById('riskBadge');
  rb.className = 'risk-badge ' + (food.risk === 'High' ? 'risk-high' : food.risk === 'Medium' ? 'risk-medium' : 'risk-low');
  rb.innerHTML = (food.risk === 'High' ? '⚠️' : food.risk === 'Medium' ? '⚡' : '✅') + ' ' + food.risk + ' Risk';

  // Warning box
  const wb = document.getElementById('warningMsgBox');
  wb.className = 'warning-box ' + (food.risk === 'High' ? 'warning-high' : food.risk === 'Medium' ? 'warning-medium' : 'warning-safe');
  document.getElementById('warningTitle').textContent = food.warning;

  let detail = food.detail;
  if (ctx.temp > 40) detail += ` Also: 42°C extreme heat raises dehydration risk — prefer water-rich foods now.`;
  document.getElementById('warningDetail').textContent = detail;

  // Family panel
  const fp = document.getElementById('familyPanel');
  fp.classList.toggle('hidden', !familyMode);
  document.getElementById('f1').textContent = food.family[0];
  document.getElementById('f2').textContent = food.family[1];
  document.getElementById('f3').textContent = food.family[2];

  // Nutrition cards
  renderNutrition(food.nutrition);

  // Budget
  renderBudget(food);

  // Alternatives
  renderAlts(food.alts);
}

function detectFood(q) {
  if (q.includes('samosa') || q.includes('chaat') || q.includes('pakoda') || q.includes('bhajia')) return highRiskFood(q);
  if (q.includes('gulab') || q.includes('jalebi') || q.includes('mithai') || q.includes('sweet') || q.includes('ladoo')) return sweetsFood(q);
  if (q.includes('salad') || q.includes('sprout') || q.includes('makhana') || q.includes('khichdi')) return safeFood(q);
  if (q.includes('rice') || q.includes('roti') || q.includes('dal') || q.includes('thali')) return mediumFood(q);
  return mediumFood(q);
}

function highRiskFood(q) {
  return {
    name: capitalizeFirst(q) || 'Samosa / Fried Snack',
    risk: 'High',
    warning: '🚨 High Risk: Diabetes + Metformin Alert',
    detail: 'Contains ~45g refined carbs & high trans fats. Will cause a sharp blood sugar spike (predicted +60 mg/dL). Avoid with Metformin taken within 4 hours.',
    nutrition: { sugar: 28, carbs: 45, fiber: 1, cals: 480 },
    price: 80, swap: 'Roasted Makhana (₹40)',
    family: ['AVOID — Order Makhana instead', '1 piece max, with chutney', '2 pieces fine with milk'],
    alts: [
      { name: 'Moong Dal Sprouts Chaat', price: 60, badge: '✅ Safe', img: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=80&h=80&fit=crop' },
      { name: 'Air-Fried Corn Bhel', price: 50, badge: '⚡ Moderate', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=80&h=80&fit=crop' },
      { name: 'Roasted Makhana Bowl', price: 40, badge: '✅ Best Pick', img: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=80&h=80&fit=crop' },
    ]
  };
}

function sweetsFood(q) {
  return {
    name: capitalizeFirst(q) || 'Indian Sweets',
    risk: 'High',
    warning: '🚨 Extreme Sugar Alert for Diabetics',
    detail: 'Contains 60–90g sugar per serving. As a Type 2 Diabetic on Metformin, this will dangerously spike blood sugar. Medical guidance: Avoid completely.',
    nutrition: { sugar: 65, carbs: 78, fiber: 0, cals: 350 },
    price: 120, swap: 'Sugar-free Ragi Ladoo (₹30)',
    family: ['STRICTLY AVOID', 'Very small piece (1/4)', '1 small piece with meal'],
    alts: [
      { name: 'Sugar-Free Ragi Ladoo', price: 30, badge: '✅ Diabetic Safe', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=80&h=80&fit=crop' },
      { name: 'Date & Nut Barfi', price: 45, badge: '✅ Natural Sugar', img: 'https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=80&h=80&fit=crop' },
      { name: 'Stevia Kheer', price: 60, badge: '✅ Keto Safe', img: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=80&h=80&fit=crop' },
    ]
  };
}

function safeFood(q) {
  return {
    name: capitalizeFirst(q) || 'Healthy Indian Meal',
    risk: 'Low',
    warning: '✅ Excellent Choice for Your Health Profile!',
    detail: 'Low glycemic index, high fiber. Compliant with Metformin dietary guidelines. Helps maintain stable blood sugar throughout the day.',
    nutrition: { sugar: 3, carbs: 18, fiber: 9, cals: 160 },
    price: 60, swap: 'Already optimal!',
    family: ['Perfect — full portion', 'Full portion', 'Full portion + extra protein'],
    alts: [
      { name: 'Cucumber Raita', price: 40, badge: '✅ Cooling', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop' },
      { name: 'Mint Chaas', price: 25, badge: '✅ Probiotic', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=80&h=80&fit=crop' },
      { name: 'Amla Juice', price: 35, badge: '✅ Immunity', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=80&h=80&fit=crop' },
    ]
  };
}

function mediumFood(q) {
  return {
    name: capitalizeFirst(q) || 'Indian Thali / Meal',
    risk: 'Medium',
    warning: '⚡ Moderate Risk — Monitor Portions',
    detail: 'Contains moderate carbs. With Type 2 Diabetes, reduce portion size by 30% and pair with fiber-rich sabzi to slow glucose absorption. Avoid maida-based items.',
    nutrition: { sugar: 8, carbs: 52, fiber: 6, cals: 320 },
    price: 150, swap: 'Swap white rice with brown rice (₹+20)',
    family: ['Half portion + extra salad', 'Full portion is fine', 'Full portion + dal'],
    alts: [
      { name: 'Bajra Roti + Dal', price: 80, badge: '✅ Low GI', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=80&h=80&fit=crop' },
      { name: 'Vegetable Raita', price: 45, badge: '✅ Probiotic', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop' },
      { name: 'Moong Dal Khichdi', price: 100, badge: '⚡ Light & Safe', img: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=80&h=80&fit=crop' },
    ]
  };
}

function renderNutrition(n) {
  const g = document.getElementById('nutritionGrid');
  const sugarColor = n.sugar > 20 ? '#dc2626' : n.sugar > 10 ? '#ea580c' : '#16a34a';
  const carbsColor = n.carbs > 50 ? '#ea580c' : '#eab308';
  g.innerHTML = `
    <div class="nut-card sugar" style="animation-delay:0s"><div style="font-size:1.5rem;font-weight:900;color:${sugarColor}">${n.sugar}g</div><div class="text-xs text-gray-500 mt-1">Sugar</div>${n.sugar > 15 ? '<div class="text-xs text-red-500 mt-1">⚠️ High</div>' : ''}</div>
    <div class="nut-card carbs" style="animation-delay:0.1s"><div style="font-size:1.5rem;font-weight:900;color:${carbsColor}">${n.carbs}g</div><div class="text-xs text-gray-500 mt-1">Carbs</div></div>
    <div class="nut-card fiber" style="animation-delay:0.2s"><div style="font-size:1.5rem;font-weight:900;color:#16a34a">${n.fiber}g</div><div class="text-xs text-gray-500 mt-1">Fiber</div>${n.fiber > 5 ? '<div class="text-xs text-green-600 mt-1">✅ Good</div>' : ''}</div>
    <div class="nut-card cals" style="animation-delay:0.3s"><div style="font-size:1.5rem;font-weight:900;color:#2563eb">${n.cals}</div><div class="text-xs text-gray-500 mt-1">Calories</div></div>
  `;
}

function renderBudget(food) {
  document.getElementById('budgetContent').innerHTML = `
    <div class="flex items-center justify-between text-sm mb-3">
      <span class="text-gray-600">Estimated Cost</span>
      <span class="font-bold text-gray-900">₹${food.price}</span>
    </div>
    <div class="bg-green-50 border border-green-200 rounded-xl p-3 text-sm flex items-start gap-2">
      <svg class="w-5 h-5 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <div><span class="font-semibold text-green-800">Budget Swap:</span> <span class="text-green-700">${food.swap}</span></div>
    </div>
    <p class="text-xs text-gray-400 mt-2">💡 Local kirana option available. Saves ₹${Math.max(0, food.price - 50)}.</p>
  `;
}

function renderAlts(alts) {
  document.getElementById('altsList').innerHTML = alts.map(a => `
    <div class="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl p-3 hover:border-green-300 transition-colors cursor-pointer">
      <img src="${a.img}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0" alt="${a.name}" onerror="this.src='https://placehold.co/48x48/dcfce7/166534?text=🥗'">
      <div class="flex-1">
        <p class="font-semibold text-sm text-gray-800">${a.name}</p>
        <p class="text-xs text-gray-400">₹${a.price} · <span class="font-medium">${a.badge}</span></p>
      </div>
      <button onclick="addToCartById(${Math.random()*100|0}, '${a.name}', ${a.price})" class="flex-shrink-0 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-green-600 transition-colors">+ Add</button>
    </div>
  `).join('');
}

// ─── PRODUCTS (E-commerce) ───────────────────────────────────────────────────
function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="overflow-hidden relative">
        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/400x300/dcfce7/166534?text=🥗'">
        <span class="absolute top-3 left-3 bg-white border border-gray-200 text-xs font-bold text-gray-700 px-2 py-1 rounded-full shadow-sm">${p.badge}</span>
      </div>
      <div class="p-4">
        <h3 class="font-bold text-gray-900 mb-1">${p.name}</h3>
        <div class="flex flex-wrap gap-1 mb-3">${p.tags.map(t => `<span class="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">${t}</span>`).join('')}</div>
        <div class="flex items-center justify-between mb-3">
          <div><span class="font-black text-gray-900 text-lg">₹${p.price}</span> <span class="text-xs text-gray-400 line-through ml-1">₹${p.origPrice}</span></div>
          <span class="text-xs text-orange-600 font-semibold bg-orange-50 px-2 py-0.5 rounded-full">${Math.round((1 - p.price/p.origPrice)*100)}% off</span>
        </div>
        <button class="add-to-cart-btn" onclick="addToCartById(${p.id}, '${p.name}', ${p.price})">
          <svg class="w-5 h-5 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function setupFilterBtns() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-green-500', 'text-white');
        b.classList.add('bg-white', 'text-gray-600');
      });
      btn.classList.add('bg-green-500', 'text-white');
      btn.classList.remove('bg-white', 'text-gray-600');
      renderProducts(btn.dataset.filter);
    });
  });
}

// ─── CART ─────────────────────────────────────────────────────────────────────
function addToCartById(id, name, price) {
  const key = id + '_' + name;
  cart[key] = cart[key] || { name, price, qty: 0 };
  cart[key].qty++;
  updateCartUI();
  openCart();
  animateBadge();
}

function updateCartUI() {
  const items = Object.values(cart);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartItemCount').textContent = count;
  document.getElementById('cartSubtotal').textContent = total;
  document.getElementById('cartTotal').textContent = total;

  const container = document.getElementById('cartItems');
  const emptyEl = document.getElementById('emptyCart');

  if (items.length === 0) {
    emptyEl.classList.remove('hidden');
    // Remove all item rows
    container.querySelectorAll('.cart-item-row').forEach(el => el.remove());
    return;
  }
  emptyEl.classList.add('hidden');

  // Re-render
  container.querySelectorAll('.cart-item-row').forEach(el => el.remove());
  items.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item-row flex items-center gap-3 bg-gray-50 rounded-xl p-3';
    div.innerHTML = `
      <div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm flex-shrink-0">${item.name.charAt(0)}</div>
      <div class="flex-1"><p class="text-sm font-semibold text-gray-800">${item.name}</p><p class="text-xs text-gray-400">₹${item.price} × ${item.qty}</p></div>
      <div class="flex items-center gap-2">
        <button onclick="changeQty('${Object.keys(cart)[idx]}', -1)" class="w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-sm flex items-center justify-center hover:bg-red-100 hover:text-red-600">-</button>
        <span class="text-sm font-bold w-4 text-center">${item.qty}</span>
        <button onclick="changeQty('${Object.keys(cart)[idx]}', 1)" class="w-6 h-6 rounded-full bg-green-100 text-green-600 text-sm flex items-center justify-center hover:bg-green-200">+</button>
      </div>
      <span class="text-sm font-bold text-gray-900 w-14 text-right">₹${item.price * item.qty}</span>
    `;
    container.appendChild(div);
  });
}

function changeQty(key, delta) {
  cart[key].qty += delta;
  if (cart[key].qty <= 0) delete cart[key];
  updateCartUI();
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
}

function animateBadge() {
  const badge = document.getElementById('cartCount');
  badge.classList.add('pop');
  setTimeout(() => badge.classList.remove('pop'), 300);
}

// ─── CHECKOUT ─────────────────────────────────────────────────────────────────
function checkout() {
  closeCart();
  document.getElementById('checkoutModal').classList.add('open');
  // Clear cart after order
  Object.keys(cart).forEach(k => delete cart[k]);
  updateCartUI();
}
function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeCheckout(); } });

// ─── HABIT TRACKER (Feature 7) ────────────────────────────────────────────────
function renderWeekDots() {
  const days = ['M','T','W','T','F','S','S'];
  const done = [true, true, true, false, false, false, false];
  const container = document.getElementById('weekDots');
  container.innerHTML = days.map((d, i) => `
    <div class="day-dot ${done[i] ? 'done' : i === 3 ? 'today' : ''}" title="${done[i] ? 'Healthy day ✅' : 'Not yet'}">${d}</div>
  `).join('');
}

function animateProgress() {
  // Animate after page load
  setTimeout(() => {
    const sugarEl = document.getElementById('sugarProg');
    const stepEl = document.getElementById('stepProg');
    const mealEl = document.getElementById('mealProg');
    if (sugarEl) sugarEl.style.width = '43%';
    if (stepEl) stepEl.style.width = '29%';
    if (mealEl) mealEl.style.width = '71%';
  }, 500);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
