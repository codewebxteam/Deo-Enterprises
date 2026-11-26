# DEO ENTERPRISE - Complete Digital Ecosystem Architecture

This document defines the end-to-end technical architecture, Firebase database schema, and operational design for **DEO ENTERPRISE** (Biomass Pellets & Automated Pellet Burner Manufacturing, Gorakhpur, UP).

---

## 1. System Ecosystem Architecture

```
                    ┌──────────────────────────────────────────────┐
                    │               DEO ENTERPRISE                 │
                    │         Unified Firebase Backend             │
                    │   (Auth, Firestore, Storage, Cloud Funcs)    │
                    └───────┬──────────────────────┬───────────────┘
                            │                      │
            ┌───────────────┴────────┐    ┌────────┴───────────────┐
            │                        │    │                        │
  ┌─────────▼──────────┐   ┌─────────▼────▼─────┐     ┌────────────▼───────────┐
  │   Public Website   │   │    Admin Panel     │     │ Customer Mobile App    │
  │   (Next.js App)    │   │  (Protected Route) │     │ (React Native + Expo)  │
  │                    │   │                    │     │                        │
  │ • Brand Identity   │   │ • Live Dashboard   │     │ • My Registered Stove  │
  │ • Product Catalog  │   │ • Enquiries & CRM  │     │ • 1-Tap Fuel Reorder   │
  │ • Specs & Tech     │   │ • Order Tracking   │     │ • Recurring Delivery   │
  │ • ROI Calculator   │   │ • Inventory & Hubs │     │ • Nearby Dealers Map   │
  │ • Lead Capture     │   │ • Dealer Network   │     │ • Technician Service   │
  └────────────────────┘   └────────────────────┘     └────────────────────────┘
```

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Public Website** | Next.js 16 (App Router), React 19 | High-performance SEO, modern responsive landing page |
| **Styling** | Tailwind CSS v4, Lucide Icons | Premium dark industrial theme (Green, Lime, Charcoal, White) |
| **Admin Panel** | Next.js (`/admin` routes) | Operations, lead management, dispatches, inventory |
| **Customer Mobile App** | React Native, Expo, Expo Router | iOS & Android app for stove registration & lifelong fuel supply |
| **Database** | Google Cloud Firestore | Real-time multi-platform synchronized NoSQL database |
| **Authentication** | Firebase Authentication | Phone OTP (Mobile App) + Email/Password (Admin & Web) |
| **Storage** | Firebase Cloud Storage | Burner images, brochures, test reports, customer service photos |
| **Cloud Logic** | Firebase Cloud Functions | Automated notifications, order confirmation, inventory sync |

---

## 3. Firestore Database Collections Schema

### `users`
```json
{
  "uid": "USER_ID",
  "name": "Ramesh Kumar",
  "phone": "+919839012345",
  "email": "ramesh@example.com",
  "role": "customer | dealer | admin",
  "businessType": "Namkeen Manufacturing",
  "registeredStoves": ["STOVE_SERIAL_123"],
  "createdAt": "2026-11-26T10:00:00Z"
}
```

### `products`
```json
{
  "id": "brv50-1",
  "category": "burner | pellet",
  "modelCode": "BRV50-1 Kcal",
  "name": "High-Heat Pellet Burner BRV50-1",
  "capacityRange": "30,000 – 1,00,000 Kcal/hr",
  "minCapacityKcal": 30000,
  "maxCapacityKcal": 100000,
  "fuelConsumptionMinKgHr": 7,
  "fuelConsumptionMaxKgHr": 25,
  "fuelType": "Biomass Pellets (6-10 mm)",
  "features": ["Temperature sensor", "Auto feeder", "Forced secondary air"],
  "priceInr": 48500,
  "isActive": true
}
```

### `orders`
```json
{
  "id": "ORD-1002",
  "userId": "USER_ID",
  "customerName": "Radhe Shyam Namkeen",
  "phone": "+919839123456",
  "deliveryAddress": {
    "street": "Plot 12, Sahjanwa Industrial Area",
    "city": "Gorakhpur",
    "state": "UP",
    "pincode": "273209"
  },
  "items": [
    { "productId": "pkg-50kg", "name": "50 KG Biomass Pellet Sack", "qty": 10, "unitPrice": 700 }
  ],
  "totalAmount": 7000,
  "orderType": "Stove | Fuel | Event Booking",
  "status": "Pending | Confirmed | Processing | Dispatched | Delivered",
  "dispatchDepot": "Baikunthpur Central Factory",
  "createdAt": "2026-11-26T08:30:00Z"
}
```

### `enquiries`
```json
{
  "id": "ENQ-101",
  "name": "Rameshwar Maurya",
  "phone": "+919838012345",
  "email": "mauryafoods@gmail.com",
  "city": "Gorakhpur",
  "businessType": "Namkeen Manufacturing",
  "interestedProduct": "BRV50-1 Burner & 1 Ton Monthly Fuel",
  "message": "Cost calculation and demo needed.",
  "status": "new | contacted | quoted | closed",
  "createdAt": "2026-11-26T09:40:00Z"
}
```

### `inventory`
```json
{
  "locationId": "wh-gkp-central",
  "locationName": "Baikunthpur Central Factory Warehouse",
  "city": "Gorakhpur",
  "pelletStockTons": 38.5,
  "burnerUnits": {
    "brv30-1": 12,
    "brv50-1": 8,
    "brv50-2": 4
  },
  "lastUpdated": "2026-11-26T09:00:00Z"
}
```

### `dealers`
```json
{
  "dealerId": "DLR-GKP-01",
  "businessName": "Purvanchal Biomass Solutions",
  "contactPerson": "Shri Harishankar Shukla",
  "phone": "+919415012345",
  "city": "Gorakhpur",
  "address": "Sahjanwa Industrial Area",
  "monthlyQuotaTons": 15,
  "activeStoves": 18,
  "status": "Active"
}
```

### `serviceRequests`
```json
{
  "id": "SRV-201",
  "userId": "USER_ID",
  "stoveSerial": "DEO-BRV50-2024-042",
  "issueDescription": "Feeder screw speed calibration required",
  "status": "Open | Assigned | In Progress | Resolved",
  "technicianAssigned": "Ajay Sharma",
  "createdAt": "2026-11-26T11:00:00Z"
}
```

---

## 4. Key Business Value & Customer Journey

1. **Stove Acquisition**: Customer purchases BRV series burner online or through a local dealer.
2. **Registration**: Registers stove via QR code / Serial number in mobile app.
3. **Automated Reordering**: One-click repeat orders of 10kg, 25kg, 50kg bags or bulk truckloads.
4. **Local Availability**: Hub depots in Gorakhpur, Deoria, Basti, Kushinagar ensure prompt same-day or next-day delivery.
5. **After-Sales Support**: Dedicated service scheduling with factory technician warranty coverage.
