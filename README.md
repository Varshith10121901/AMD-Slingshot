# Eat Healthy - AI Health & Nutrition Assistant

Eat Healthy is a smart AI-powered health assistant and e-commerce platform designed for the Indian context. It integrates live health vitals, weather conditions, and active medications to provide highly personalized food delivery options, warnings, and alternatives.

## 🚀 Features (All 10 Included)

1. **Medication + Food Safety Warning:** Detects dangerous interactions (e.g., Metformin + Sweets).
2. **Wearable Integration:** Real-time simulated sync for Blood Sugar, Heart Rate, and Steps.
3. **Weather-Based Logic:** Stricter warnings during extreme weather conditions (e.g., 42°C heat).
4. **AI Photo Scanner:** Upload meal photos to get an instant nutritional breakdown.
5. **Budget Focus:** Suggests cheaper kirana/local alternatives for health foods.
6. **Family Mode:** Adapts a single meal search for different family members (Diabetic vs Normal vs Child).
7. **Habit Tracker:** Visual weekly streak, progress bars, and Health Score.
8. **Chronic Disease Focus:** Prioritizes Type 2 Diabetes management.
9. **Cultural Adaptation:** Tailored for Indian cuisine (Thalis, Makhana, Sprouts, etc.).
10. **Personalized Context:** Factors in age, time of day, and specific health conditions.

## 📂 Project Structure

```
├── index.html              # Frontend UI
├── styles.css              # Custom styling (Tailwind + CSS)
├── app.js                  # Frontend logic & API simulation
├── README.md               # Documentation
├── Dockerfile              # Containerization
└── backend/                # Future Production Backend
    ├── main.py             # FastAPI Server
    ├── gemini_service.py   # Google Gemini Integration
    └── supabase/
        └── schema.sql      # Database schema
```

## 🛠️ How to Run Locally (Frontend Only)

Since the frontend is a single-page application simulating the AI logic, simply open `index.html` in any modern web browser.

## 🐳 How to Run Backend (Docker)

```bash
docker build -t eat-healthy-backend .
docker run -p 8000:8000 eat-healthy-backend
```
