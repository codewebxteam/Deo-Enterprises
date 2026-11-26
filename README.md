# DEO ENTERPRISE – Complete Business & Digital Ecosystem

> **"Powering Industries with Sustainable Biomass Energy."**  
> Complete Biomass Fuel & Automatic Pellet Burner Manufacturing Ecosystem.  
> **Location:** Village – Baikunthpur, Belwa-Babu Sundar Nagar, District – Gorakhpur, Uttar Pradesh, India – 273202  
> **Contact:** +91 7052529336 | tinkuniit@gmail.com

---

## Workspace Structure

```
Deo-Enterprise/
├── web/                     # Next.js 16 (React 19, Tailwind CSS v4, Lucide Icons)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx         # Global layout with metadata & dark industrial theme
│   │   │   ├── globals.css        # Tailwind v4 styling & custom scrollbars
│   │   │   ├── page.tsx           # Full-featured Brand Landing Page
│   │   │   └── admin/             # Central Business Management Portal
│   │   │       ├── layout.tsx     # Admin navigation sidebar & header
│   │   │       ├── page.tsx       # Live KPI Dashboard & Operations
│   │   │       ├── enquiries/     # Website leads & WhatsApp quotation CRM
│   │   │       ├── orders/        # Stoves & Pellet bags dispatch tracker
│   │   │       ├── products/      # Burner models & fuel package master
│   │   │       ├── inventory/     # Baikunthpur Factory & city depots stock
│   │   │       └── dealers/       # Authorized city dealers & showrooms
│   │   ├── components/            # Reusable UI Components
│   │   │   ├── Navbar.tsx         # Modern responsive header & contact pills
│   │   │   ├── Hero.tsx           # Industrial value proposition & visual card
│   │   │   ├── AboutSection.tsx   # Gorakhpur manufacturing & ecosystem mission
│   │   │   ├── ProductsSection.tsx# BRV30, BRV50 burners & pellet specs
│   │   │   ├── TechSection.tsx    # Auto auger feed & temp sensor mechanics
│   │   │   ├── RawMaterialsSection.tsx # 12 raw materials (Parali, husk, sawdust)
│   │   │   ├── ApplicationsSection.tsx # Namkeen, Catering, Bakeries, Halwai
│   │   │   ├── SavingsCalculator.tsx   # Interactive ROI vs LPG/Coal/Diesel
│   │   │   ├── EcosystemJourney.tsx    # 10-Step Customer Journey
│   │   │   ├── EnquirySection.tsx      # Interactive form + WhatsApp forward
│   │   │   ├── EnquiryModal.tsx        # Quick quotation popup modal
│   │   │   └── Footer.tsx              # Factory details & navigation
│   │   └── lib/
│   │       ├── data.ts            # Master product specs, materials & pricing
│   │       └── firebase.ts        # Firebase Firestore bridge & mock data
├── mobile/                  # Customer Mobile Application (React Native / Expo)
│   └── README.md            # App architecture, 5 tabs, and Phase 4 implementation
├── docs/                    # Complete Engineering & Business Specifications
│   ├── ARCHITECTURE.md      # System architecture & Firestore schema
│   └── BUSINESS_OVERVIEW.md # Company profile, burner specs, lab notes
└── README.md                # This file
```

---

## How to Run the Web Application

1. Open terminal and navigate to `web`:
   ```bash
   cd web
   ```
2. Start the Next.js development server:
   ```bash
   npm run dev
   ```
3. Open your browser:
   - **Public Website:** [http://localhost:3000](http://localhost:3000)
   - **Admin Panel:** [http://localhost:3000/admin](http://localhost:3000/admin)

4. Production Build:
   ```bash
   npm run build
   ```
