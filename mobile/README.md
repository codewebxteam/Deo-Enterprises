# DEO ENTERPRISE - Customer Mobile Application (Phase 4 Specification)

The mobile application is the core customer-facing interface of the DEO ENTERPRISE ecosystem. Its purpose is to ensure that customers who purchase a stove never face difficulty sourcing biomass pellets.

## Architecture & Technology Stack
- **Framework:** React Native with Expo (SDK 52+)
- **Routing:** Expo Router (File-based navigation)
- **Backend:** Firebase (Authentication, Cloud Firestore, Cloud Storage, Push Notifications)
- **Platforms:** Android (APK/AAB via EAS Build) and iOS (TestFlight/App Store)

---

## Navigation & 5 Core Tabs

### 1. Home Tab (`/app/(tabs)/index.tsx`)
- Welcome header with personalized greeting
- Active Stove status card (Model, Serial No., Warranty status)
- Quick Action: **"Reorder Pellet Fuel (1-Tap)"**
- Fuel Level estimator / usage tracker
- Promotional banners & seasonal bulk discounts
- Nearby dealer fuel availability map preview
- Recent orders status card

### 2. Products Tab (`/app/(tabs)/products.tsx`)
- Categories: Domestic Stoves, Commercial Burners, Industrial Burners, Biomass Pellets
- High-res product images, full technical specs (Kcal, fuel feed rate, electrical supply)
- Add to Cart / Buy Now flow
- Custom Bhatti retrofitting request button

### 3. Fuel Tab (`/app/(tabs)/fuel.tsx`) - *Most Critical Section*
- Available packaging sizes: 10 KG, 25 KG, 50 KG, and 1 Ton Bulk
- **Reorder Fuel in 1 Tap** (Repeat last order with same address)
- **Scheduled Subscription**:
  - Weekly auto-delivery
  - 15-day auto-delivery
  - Monthly bulk delivery
- Delivery mode selector:
  - Doorstep Delivery
  - Store Pickup from Nearby Authorized Showroom
- City-wise fuel inventory indicators (Gorakhpur, Deoria, Basti, etc.)

### 4. Orders Tab (`/app/(tabs)/orders.tsx`)
- Active and past orders
- Live delivery tracking status (Confirmed -> Processing -> Dispatched -> Out for Delivery)
- Delivery driver contact
- Invoices & GST receipts download
- Reorder button on previous orders

### 5. Profile & Equipment Management (`/app/(tabs)/profile.tsx`)
- Customer profile, mobile number, saved delivery addresses
- **My Registered Equipment**:
  - Stove Model (BRV30-1, BRV50-1, BRV50-2)
  - Serial Number & Installation Date
  - Warranty card & user manual PDF
- **Request Service / Raise Complaint**:
  - Upload photo/video of problem
  - Book technician visit
- Help, FAQs & Factory Contact (+91 7052529336)
