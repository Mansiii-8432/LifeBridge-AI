# 🚨 LifeBridge AI — Emergency Response & Disaster Assistant

<div align="center">

![LifeBridge AI](https://img.shields.io/badge/Track-Agents%20for%20Good-red?style=for-the-badge&logo=shield&logoColor=white)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **"When disaster strikes, every second counts. LifeBridge AI connects people to safety."**

<img src="screenshot.png" alt="LifeBridge AI Dashboard Mockup" width="100%" style="border-radius: 12px; margin: 20px 0; border: 1px solid rgba(255,255,255,0.1);" />

</div>

---

## 🌍 The Problem

When floods, earthquakes, cyclones, or accidents happen, people often **don't know**:

| ❓ Question | 😰 The Crisis |
|---|---|
| 🏠 Where are the shelters? | Families wander in dangerous zones |
| 🛣️ Which roads are safe? | People drive into flooded/blocked roads |
| 🏥 How to get medical help? | Injured people can't locate care centers |
| 📦 What emergency supplies are needed? | Families run out of water & food |
| 👪 Where are my missing family members? | Separation with no way to reconnect |
| 🤝 Who can help / Who needs help? | Volunteers can't reach those in need |

**LifeBridge AI solves all of this — in one intelligent, offline-capable platform.**

---

## 🤖 What is LifeBridge AI?

LifeBridge AI is a **multi-agent emergency response web platform** that acts as a **real-time command center for disaster-affected civilians and relief coordinators**. It combines:

- 🗺️ A **live interactive map** with hazard zones, shelters, and medical stations
- 🤖 An **AI-powered conversational assistant** that answers emergency queries
- 🧭 A **Safe Route Finder** that calculates paths avoiding blocked/flooded roads
- 👥 A **Missing Persons Registry** for families to track & reunite
- 🤝 A **Community Aid Hub** for matching volunteers with survivors
- 🧮 A **Survival Supply Calculator** powered by international relief standards
- 📊 A **Real-time Crisis Analytics Dashboard** for coordinators

---

## 🔁 System Architecture & Workflow

```mermaid
graph TD
    A[👤 Disaster-Affected User] --> B{LifeBridge AI Platform}
    
    B --> C[🗺️ Live Emergency Map Agent]
    B --> D[🤖 AI Response Assistant Agent]
    B --> E[👥 Missing Persons Registry Agent]
    B --> F[🤝 Community Aid Hub Agent]
    B --> G[🧮 Supply Planner Agent]
    B --> H[📊 Crisis Analytics Agent]
    
    C --> C1[Render shelter/hazard/medical markers]
    C --> C2[Safe Route Finder - avoids blocked roads]
    C --> C3[Crowdsourced Hazard Reporting]
    C --> C4[Weather Overlay - Wind & Radar]
    
    D --> D1[Natural Language Query Processing]
    D --> D2[Shelter Location Responses]
    D --> D3[Evacuation Procedure Guidance]
    D --> D4[Supply Ration Calculations]
    
    E --> E1[Submit missing person report]
    E --> E2[Search & filter directory]
    E --> E3[Update status - Missing/Safe/Reunited]
    
    F --> F1[Post aid requests]
    F --> F2[Register volunteer offers]
    F --> F3[Contact matching system]
    
    G --> G1[Family size input]
    G --> G2[Duration & threat type selection]
    G --> G3[Printable survival checklist]
    
    H --> H1[Live active hazard counters]
    H --> H2[Shelter occupancy donut chart]
    H --> H3[Sector-wise hazard bar chart]
```

---

## 🧠 AI Agent Flow — How the Response Assistant Works

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant A as 🤖 AI Assistant
    participant M as 🗺️ Map Engine
    participant D as 📦 Disaster Database

    U->>A: "Where is the nearest shelter?"
    A->>D: Query shelter database
    D-->>A: Return shelter list with capacity
    A->>M: Cross-check with hazard zones
    M-->>A: Safe/unsafe access routes
    A-->>U: Structured response with shelter details + routes

    U->>A: "What supplies do I need for 4 people for 7 days?"
    A->>D: Fetch WHO/UN relief standard formulas
    D-->>A: Water = 3L/person/day, Food = 2000kcal/day
    A-->>U: Calculated checklist: 84L water, 56,000 kcal food

    U->>A: "What should I do during an earthquake?"
    A->>D: Fetch disaster protocol guide
    D-->>A: DROP > COVER > HOLD ON sequence
    A-->>U: Step-by-step emergency protocol
```

---

## 🗺️ User Journey Map

```mermaid
journey
    title Disaster Survivor's Journey with LifeBridge AI
    section Before Disaster Hits
      Check local alert feed: 5: User
      Update self status to Safe: 4: User
    section During Disaster
      Open Live Map: 5: User
      Find nearest open shelter: 5: User, AI Agent
      Calculate safe evacuation route: 5: Map Agent
      Report local road blockage: 4: User
      Chat with AI for guidance: 5: User, AI Agent
    section After Disaster
      Register missing family member: 4: User
      Search missing persons board: 5: User
      Post/find community aid offer: 4: User, Volunteer
      Check survival supply checklist: 5: User
      View crisis stats dashboard: 3: Coordinator
```

---

## 🌊 Disaster Response Flow (Flood Example)

```mermaid
flowchart LR
    A([🌊 Flood Alert]) --> B[User opens LifeBridge AI]
    B --> C{What does user need?}
    
    C -->|Find Shelter| D[📍 Map shows open shelters with capacity]
    C -->|Evacuation Route| E[🛣️ Route Finder calculates safe path]
    C -->|Medical Help| F[🏥 Nearest trauma center pin shown]
    C -->|Missing Family| G[👥 Search Missing Persons Registry]
    C -->|Need Supplies| H[📦 Supply Calculator generates checklist]
    C -->|Offer Help| I[🤝 Post to Community Aid Hub]
    
    D --> J[✅ User safely evacuated]
    E --> J
    F --> J
    G --> K[✅ Family reunited]
    H --> L[✅ Survival kit prepared]
    I --> M[✅ Volunteer matched with survivor]
```

---

## ✨ Features

### 🗺️ 1. Live Emergency Map & Navigation
- **Interactive SVG map** with zoom-capable sectors (North / East / Downtown / South Coast)
- **Color-coded markers**: 🟢 Shelters · 🔴 Hazards · 🔵 Medical Stations · 💧 Flood Zones
- **Click any marker** → fly-out detail card with capacity, status, and urgency info
- **Filter toggles** to show/hide each category
- **Weather overlays**: Wind Vector streams & Satellite Radar animations

### 🧭 2. Safe Route Finder
- Select your **current sector** and **target shelter**
- AI calculates a safe path **actively avoiding blocked/flooded roads**
- **Renders animated dashed route** directly on the map with estimated travel time
- Warns users when primary routes are blocked and provides alternative detours

### 📢 3. Crowdsourced Hazard Reporting
- Citizens can **report new hazards** (road blockages, water logging, medical emergencies)
- New report **instantly adds a pin** to the live map
- Crisis stats dashboard **auto-updates** when new reports are submitted

### 🤖 4. AI Response Assistant
- Conversational AI answers natural language emergency questions
- **Pre-built query shortcuts**: Find shelter · Safe roads · Supply calculations · Earthquake protocol
- Covers all major disaster types: **Flood, Cyclone, Earthquake, Accident**
- Displays **Disaster Safety Guides** (Flood / Cyclone / Earthquake) alongside chat

### 👥 5. Missing Persons Registry
- **Submit missing person reports** with description, last location, and contact info
- **Search & filter** board by name or status
- Update status: `Missing` → `Safe` → `Reunited`
- **Live bulletin board** with styled person cards

### 🤝 6. Community Aid & Volunteer Hub
- **Two-mode form**: Post aid requests OR register volunteer offers
- Categories: Water & Food · Blankets · First-Aid · Transport · Volunteer Power
- **Live community board** with matching cards
- Contact button to call aid providers directly

### 🧮 7. Emergency Supply Planner
- Input **family size** + **disaster duration** + **disaster type**
- Calculates based on **WHO/UN international relief standards**:
  - Water: 3 liters/person/day
  - Food: 2,000 kcal/person/day
- **Printable checklist** with 3 categories: Rations · First-Aid · Threat-Specific Tools

### 📊 8. Crisis Analytics Dashboard
- **Live counters**: Active hazards · Shelter occupancy · Volunteers · Safe registrations
- **Donut chart**: Shelter-by-shelter capacity visualization
- **Bar chart**: Hazards distributed across map sectors
- **Auto-updates** when new incidents or users are registered

### 🆘 9. SOS Emergency Broadcast
- **One-click SOS button** (top-right, always visible with pulsing animation)
- Simulates **GPS coordinate detection & emergency broadcast**
- Connected to local Search & Rescue dispatch number display

### 🏷️ 10. Self-Status Update System
- Users update their personal status: **Safe** · **Isolated** · **Need Assistance**
- Status badge updates in real-time on the alert ticker bar

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 with semantic elements |
| Styling | Vanilla CSS3 — dark mode glassmorphism, CSS variables, animations |
| Logic | ES6+ JavaScript — state management, DOM rendering, routing simulation |
| Icons | Lucide Icons (via CDN) |
| Fonts | Google Fonts — Inter & Outfit |
| Map | Custom SVG vector engine with animated route overlays |
| Charts | Pure CSS + SVG donut & bar charts |
| Server | Python `http.server` (for local demo) |

---

## 🚀 Running Locally

### Option 1: Python (Recommended)
```bash
# Clone the repository
git clone https://github.com/Mansiii-8432/LifeBridge-AI.git
cd LifeBridge-AI

# Start the local server
python -m http.server 8000
```
Open **http://localhost:8000** in your browser.

### Option 2: VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Open `index.html`
3. Click **"Go Live"** at the bottom status bar

### Option 3: Direct Open
Simply double-click `index.html` to open it in your browser (note: some features work better with a server).

---

## 📁 Project Structure

```
LifeBridge-AI/
│
├── index.html          # Main application shell — all 6 panel layouts
├── styles.css          # Full design system — dark theme, animations, responsive
├── app.js              # Application engine — state, routing, AI, forms, charts
└── README.md           # Project documentation
```

---

## 🎯 Track: Agents for Good

LifeBridge AI was built for the **"Agents for Good"** capstone track — using AI agent patterns to create real-world social impact:

| Agent Role | Function |
|---|---|
| **Map Intelligence Agent** | Processes location data, renders hazard zones, computes safe routes |
| **Conversational AI Agent** | Interprets natural language, retrieves emergency knowledge base responses |
| **Missing Persons Agent** | Manages person registry state, search/filter, status tracking |
| **Aid Matching Agent** | Matches volunteer capabilities with survivor resource needs |
| **Supply Intelligence Agent** | Applies WHO relief formulas to compute family-level survival kits |
| **Analytics Agent** | Aggregates live incident data into meaningful dashboard visualizations |

---

## 🌐 Impact Potential

- ✅ Works with **no backend required** — all logic runs client-side (offline-capable architecture)
- ✅ Mobile-responsive — critical for disaster zones with limited device access
- ✅ Designed for **low-bandwidth** environments
- ✅ Supports **crowdsourced data** — community-driven accuracy
- ✅ Expandable to real APIs (Google Maps, GDACS disaster feeds, LLM backends)

---

## 👩‍💻 Author

**Mansi** ([@Mansiii-8432](https://github.com/Mansiii-8432))

> Built with ❤️ for social good — LifeBridge AI: *Bridging Lives in Crisis*

---

<div align="center">

**⭐ Star this repo if LifeBridge AI inspires you!**

</div>
