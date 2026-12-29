# Kradha Security & Housekeeping Services — Official Web Platform

A full-stack, database-connected business website, OTP-authenticated customer enquiry portal, and centralized admin dashboard for **Kradha Security & Housekeeping Services** in **Kanpur, Uttar Pradesh, India** (Owner: **Abhishek Tiwari** | Developer: **Harsh Tiwari**).

## Pages Included
1. **Home** (`/`) — Hero banner, metrics strip, dual service divisions, owner profile spotlight, industries served, 3-step hiring flow, Kanpur Google Maps embed.
2. **About Us** (`/about`) — Company overview, leadership profile (Abhishek Tiwari), standards, Kanpur service areas, and secondary website developer credit (Harsh Tiwari).
3. **Our Services** (`/services`) — Complete catalog across Security Guard Services & Housekeeping Services + integrated contract CTA.
4. **Security Guard Services** (`/services/security-guards`) — Companies & factories, offices & commercial buildings, residential societies, trained & verified personnel.
5. **Housekeeping Services** (`/services/housekeeping`) — Housekeeping boys & cleaning staff, office cleaning, factory & industrial housekeeping, commercial building maintenance.
6. **Customer Registration / OTP Login** (`/auth`, plus `/login` and `/register` redirects) — Full registration with mobile OTP verification before login is permitted.
7. **Customer Dashboard** (`/dashboard`) — Verified profile header, KPIs, and full history of submitted enquiries.
8. **Submit Enquiry** (`/enquiry`) — Protected form with auto-fetched Customer Name & Mobile Number, Enquiry Type, Company Name, Staff Count, Address, Description, and Customer Remarks.
9. **Contact Us** (`/contact`) — Kanpur contact cards, DB-connected contact form, interactive Google Maps centered on **Bada Chauraha Metro Station, Kanpur, UP 208001** (`26.47232, 80.35125`), and **Get Directions** button.
10. **Admin Dashboard** (`/admin` + `/admin/login`) — Role-protected executive dashboard for viewing/managing customers, filtering/searching enquiries, updating statuses (`New`, `In Progress`, `Contacted`, `Completed`), adding private internal remarks, viewing customer enquiry histories, and managing contact messages.

## Quick Start (Local Development)

Prerequisites: **Node.js 20 LTS or newer**.

```bash
npm install
npm run db:setup   # Generates Prisma Client, creates SQLite DB (prisma/dev.db), seeds demo data
npm run dev        # Starts at http://localhost:3000
```

### Default Local Seeded Admin Credentials
- **URL:** `http://localhost:3000/admin/login`
- **Email:** `admin@kradhasecurity.in` (configured in `.env` via `ADMIN_EMAIL`)
- **Password:** `ChangeMe@Strong2026` (configured in `.env` via `ADMIN_PASSWORD`)

> **Important:** Change `ADMIN_PASSWORD`, `SESSION_SECRET`, and `OTP_SECRET` in `.env` before deploying to production.

## Switching From SQLite to PostgreSQL (Production)

1. Start PostgreSQL (e.g. `docker compose up -d` using the included `docker-compose.yml`, or any managed PostgreSQL host).
2. Replace `prisma/schema.prisma` with `prisma/schema.postgresql.prisma`.
3. Update `DATABASE_URL` in `.env` to your PostgreSQL connection string.
4. Run `npm run db:setup`.

## Configuring Live SMS OTP Gateway (India)

In `.env`, set `SMS_PROVIDER` to one of:
- `sandbox` *(default local dev — prints OTP to server log and displays a clearly labeled Test OTP banner in the UI)*
- `msg91` *(requires `MSG91_AUTH_KEY` & DLT-approved `MSG91_TEMPLATE_ID`)*
- `fast2sms` *(requires `FAST2SMS_API_KEY`)*
- `twilio` *(requires `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`)*

Set `ALLOW_SANDBOX_OTP="false"` in production.

## Updating Contact Details & Google Maps API Key

In `.env`, replace the placeholder contact values with your official numbers:
- `NEXT_PUBLIC_COMPANY_PHONE`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only with country code, e.g. `9198XXXXXXXX`)
- `NEXT_PUBLIC_COMPANY_EMAIL`
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` *(optional — works keyless using the embedded Google Map for Bada Chauraha Metro Station, Kanpur)*

## Security Highlights
- Separate `CUSTOMER` and `ADMIN` roles enforced server-side on every protected page and API route.
- Passwordless OTP login & registration verification using CSPRNG 6-digit codes, HMAC-SHA256 hashing, 5-min expiry, 30s resend cooldown, and 5-attempt lockout.
- Admin passwords hashed with `crypto.scrypt` + per-user random salt + `timingSafeEqual`.
- HTTP-only, SameSite=Lax DB-backed sessions (immediate revocation on logout or customer deactivation).
- Internal admin remarks (`EnquiryRemark`) are strictly excluded from all customer endpoints.
- Parameterized database queries via Prisma ORM + Zod validation on all routes.
