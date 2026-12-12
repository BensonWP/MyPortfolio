import type { LocaleContent } from "./types";
import { sharedProfile } from "./shared";

export const en: LocaleContent = {
  profile: {
    roles: ["Full Stack Developer", "Flutter", "AI-assisted workflow"],
    headline: {
      lead: "Turning ideas into",
      accent: "real apps",
      close: "people use every day.",
    },
    intro:
      "Hi, I'm Benson Wira Pambudi, a full stack developer building Android apps with Flutter and web systems with Laravel, PHP, and MySQL. I use AI as a tool, then verify the result until it holds up.",
    availability: "Open to freelance & junior roles",
  },
  about: {
    heading: {
      lead: "Design decisions, backed by",
      accent: "working code.",
    },
    lead: "I like the part of the job where a design has to hold up on a real device: real content, small screens, slow connections, and keyboard users.",
    paragraphs: [
      "My work sits where the data model and the interface meet. Most of my personal projects are Flutter apps backed by Drift/SQLite or Firebase, while my internship work was Laravel web systems on MySQL with REST APIs, so a feature starts as a schema and a sync rule before it becomes a screen.",
      "I use AI as an accelerator, not an autopilot: I write the spec, review what comes back line by line, and only call it done when tests, a clean analyze, and a manual pass on a real device agree. Edge cases get the same attention as the happy path.",
    ],
    services: [
      {
        title: "Mobile development",
        text: "Flutter apps with Riverpod or Provider state, local databases, and offline behavior designed in from the first schema.",
      },
      {
        title: "Web development",
        text: "Laravel and PHP web systems with MySQL and Tailwind CSS, turning a business flow into modules connected through REST APIs.",
      },
      {
        title: "Data, sync, and testing",
        text: "Drift/SQLite and MySQL models, a Firebase backend with security rules plus Supabase Storage for images, and unit tests for the logic that money and dates depend on.",
      },
    ],
    facts: [
      { label: "Focus", value: "Flutter mobile apps and Laravel web systems" },
      { label: "Currently", value: "7th-semester student (internship completed)" },
      { label: "Location", value: sharedProfile.location },
    ],
  },
  projects: [
    {
      slug: "arison",
      title: "Arison",
      summary:
        "A point-of-sale and ordering app built for a family toasted-bread and burger stall: customers browse, order, and pay by QRIS while the owner manages products, stock, and daily sales from the same account.",
      role: "Solo developer, design to release",
      statusLabel: "Family business",
      detail: {
        timeline: "2026 - ongoing",
        problem: [
          "Arison is a small family stall selling toasted bread, banana fritters, and burgers. Orders were taken verbally at the counter, and the day's sales were tallied by hand at closing, so mistakes only showed up when the money was counted.",
          "Changing the menu meant rewriting a board, and a promo existed only if someone remembered to announce it. Stock lived in the owner's head, and there was no shared view of what was sold, what ran out, or what still needed preparing.",
        ],
        approach: [
          "I built one Flutter app with two sides that share the same data: a customer app for browsing, ordering, and tracking, and an owner dashboard for the till, stock, and reports. Firebase Auth and Firestore hold the shared state, with security rules deciding who can read what.",
          "Customers can browse as guests and only sign in at checkout, because forcing an account before seeing the menu is where people leave. The owner side grew around the closing routine: open or close the store, run the POS, adjust stock, then read the day's report.",
        ],
        outcome: [
          {
            title: "One screen for the whole stall day",
            description:
              "Menu, promos, stock, orders, and the sales report now open in the same app, so the state of the business is visible in one place instead of spread across a board, memory, and a notebook.",
          },
          {
            title: "Orders customers can follow",
            description:
              "A placed order can be tracked instead of asked about at the counter, and QRIS payment settings live in the app the owner already opens every day.",
          },
          {
            title: "Promos that actually run",
            description:
              "A promo created in the app appears in the customer cart immediately, instead of depending on someone remembering to announce it.",
          },
        ],
        lessons: [
          "A missing AuthWrapper once left the app stuck on the login screen, and the Firestore stream died after sign-out. Auth state is part of the interface, not plumbing behind it, so it now gets tested like a screen.",
          "A search delegate that never filled its extent blanked the whole home screen. Layout errors can take down more than the widget that caused them.",
          "Firestore rules that denied reads on the users collection broke profiles and loyalty points silently. Rules are a feature, and they get checked with the same care as code.",
        ],
        features: [
          {
            title: "Customer ordering",
            description:
              "Browse the menu, search products, build a cart with promos applied, pay by QRIS, and follow the order until it is ready. Skeleton loading covers the slow moments instead of a blank screen.",
          },
          {
            title: "Guest-first entry",
            description:
              "Anyone can open the app and see the menu before signing in. A guest banner explains what an account adds, and sign-in happens at the point where it matters: checkout.",
          },
          {
            title: "Owner dashboard",
            description:
              "POS screen for taking orders, product and promo management, stock adjustment, store open/closed status, QRIS settings, and a sales report for closing the day.",
          },
          {
            title: "Store status and promos",
            description:
              "The owner can close the store for the day and customers see that immediately. Promo carousels and detail sheets keep offers visible without a physical board.",
          },
        ],
        highlights: [
          {
            title: "Authentication flow",
            description:
              "Email and Google sign-in, email verification, forgot-password, and guest browsing, all behind one auth wrapper so session state cannot drift between screens.",
          },
          {
            title: "Data and security rules",
            description:
              "Firestore collections for products, orders, and users, with indexes for the queries the reports run and rules that scope reads per user.",
          },
          {
            title: "Payments",
            description:
              "QRIS payment sheet and processing overlay included, with QRIS settings managed from the owner side instead of hard-coded in the app.",
          },
          {
            title: "State with Provider",
            description:
              "Auth, cart, products, orders, promos, bundles, and store status each live in a dedicated provider, so a screen rebuilds only when the data it shows changes.",
          },
        ],
        screenTexts: [
          {
            caption: "Customer catalog with categories and popular picks.",
            alt: "Arison customer catalog showing Beef Burger and roti bakar menu items",
          },
          {
            caption: "Product detail with quantity picker and add-to-cart total.",
            alt: "Detail page for Roti Bakar Pisang Keju Coklat priced at Rp 23.000",
          },
          {
            caption:
              "Owner POS mode: tap items to build a sale, totals update instantly.",
            alt: "Owner cashier screen with two items totaling Rp 30.000",
          },
          {
            caption:
              "Owner dashboard: open/closed toggle, order counts, and low-stock alerts.",
            alt: "Arison owner dashboard showing zero active orders and six low-stock items",
          },
        ],
      },
    },
    {
      slug: "myduit",
      title: "MyDuit",
      summary:
        "A personal finance tracker that works fully offline first: budgets, bills, debts, and cash flow stored on the device, with optional sync across devices when you want it.",
      role: "Solo developer",
      statusLabel: "Personal project",
      detail: {
        timeline: "2026 - ongoing",
        problem: [
          "Most finance apps ask for an account before they show a single number. For money records, that trade is backwards: the data is sensitive, and the app should earn trust by working on the device first.",
          "It is also easy to know your balance and still be surprised. Bills, installments, money owed to you, and money you owe sit in different places, so working out how much is really left takes manual arithmetic every time.",
        ],
        approach: [
          "MyDuit is local-first: everything is stored in SQLite through Drift and the app is fully functional without an account. Firebase sync is optional and layered on top, so signing in adds devices without becoming a gate.",
          "The home screen answers one question first: what remains after upcoming obligations, including overdue items, plus a 12-month projection. Reminders fire at 08:00 on H-3, H-1, and the due day, and a bill paid this month is not reminded again.",
        ],
        outcome: [
          {
            title: "The remaining balance, not just the balance",
            description:
              "Total balance is shown next to what is left after unpaid bills and due debts, so a healthy-looking wallet does not hide an obligation due tomorrow.",
          },
          {
            title: "Every obligation in one urgent list",
            description:
              "Bills, debts, and receivables share one list ordered by urgency, and tapping an item opens the right tab instead of making the user hunt for it.",
          },
          {
            title: "Usable with no account at all",
            description:
              "A fresh install records expenses immediately. Sync, when enabled, removes nothing and locks nothing behind a login.",
          },
        ],
        lessons: [
          "Partial payments taught me that remaining amounts should be derived from payment history, never typed in. Status follows from the math: unpaid, partial, settled.",
          "A reminder that fires for an already-paid bill is worse than no reminder. Reminder logic has to read the same records the user sees, not a separate schedule.",
          "Privacy mode and undo delete look like small features, but they are the reason a person trusts a finance app with real numbers. Safety features are core features.",
        ],
        features: [
          {
            title: "Home",
            description:
              "Balance after obligations, a 12-month projection, a 7-day in/out chart, wallet summary, a privacy mode that hides amounts, and undo for deletions.",
          },
          {
            title: "Reports and budgets",
            description:
              "Monthly category summary with donut chart and breakdown, 6-month and 7-day trends, and per-category budgets with warnings before the limit and alerts once spending passes it.",
          },
          {
            title: "Wallets",
            description:
              "Cash, bank, e-wallet, and card wallets with automatic brand logos, custom brand management, and archiving that keeps the data intact instead of deleting it.",
          },
          {
            title: "Bills and debts",
            description:
              "Recurring and installment bills, plus two-way debts: what you owe and what others owe you, with partial settlement tracked against the original amount.",
          },
        ],
        highlights: [
          {
            title: "Local-first data layer",
            description:
              "Drift over SQLite with UUID-keyed records, so local writes never wait on a network and optional sync has a stable identity to merge against.",
          },
          {
            title: "Optional Firebase sync",
            description:
              "Authentication and Cloud Firestore sync sit beside the local database. The app stays fully usable signed out, which was a design requirement, not a fallback.",
          },
          {
            title: "Scheduled reminders",
            description:
              "Local notifications at 08:00 for H-3, H-1, and the due day across a rolling 3-month horizon, suppressed for bills already settled this month.",
          },
          {
            title: "Money safety details",
            description:
              "Privacy mode hides every amount on screen, undo softens a mistaken delete, and wallet archiving preserves history instead of destroying it.",
          },
        ],
        screenTexts: [
          {
            caption:
              "Home with total balance, next bill reminder, and balance after obligations.",
            alt: "MyDuit home showing Rp 2.302.500 total balance and an H-3 bill reminder",
          },
          {
            caption: "Add-transaction sheet: amount, wallet, category, note, and date.",
            alt: "New expense form for Rp 35.000 in the Makanan category",
          },
          {
            caption: "Wallet detail lists every transaction with its timestamp.",
            alt: "Cash wallet detail listing three sample transactions",
          },
          {
            caption:
              "Bills grouped by week with due-soon badges (H-3) and quick pay.",
            alt: "Bills list showing Internet Contoh Rp 299.000 due in three days",
          },
        ],
      },
    },
    {
      slug: "mykendaraan",
      title: "Motor Log",
      summary:
        "An Android app for logging fuel use and scheduled maintenance: odometer-based km/L, service reminders, and document expiry alerts (PKB, STNK, SIM, insurance) computed from your own log instead of stored flags.",
      role: "Solo developer",
      statusLabel: "Personal project",
      detail: {
        timeline: "2026 - ongoing",
        problem: [
          "Fuel economy is usually guessed. Without recording odometer and liters together, there is no way to know whether a motorbike suddenly drinks more than it should, or what fuel really costs per kilometer.",
          "Maintenance and documents run on intervals nobody memorizes: services by distance or time, PKB and STNK renewals, SIM expiry, insurance. Missing one usually means a queue, a fine, or a missed trip.",
        ],
        approach: [
          "The odometer is the foundation: every fuel and service record carries a date and an odometer reading. Status is computed from the last log plus the interval, never stored, so the record and its status can never disagree.",
          "Fuel math follows the full-to-full method with support for partial fills, since real refueling rarely empties the tank. Alerts repeat at 60, 30, 7, and 1 days out, and everything stays on the device with JSON backup exports.",
        ],
        outcome: [
          {
            title: "Cost per kilometer, per period",
            description:
              "km/L, average consumption, fuel cost, and total ownership cost (fuel, service, tax) are computed per period and per vehicle instead of estimated in your head.",
          },
          {
            title: "Wear you can see coming",
            description:
              "Maintenance status colors and an anomaly detector flag a sudden drop in fuel economy on the home screen, while service history stays one multi-item form away.",
          },
          {
            title: "Nothing leaves the phone",
            description:
              "No server and no account. Backup and restore move as versioned JSON, with CSV export for looking at the numbers elsewhere.",
          },
        ],
        lessons: [
          "Partial fills broke the first fuel calculation. The fix was a dedicated calculator with unit tests for partial and incomplete data, not another patch in the form.",
          "Storing a status flag would have drifted from reality the first time an interval changed. Computing status from the last log made interval edits safe by construction.",
          "Scheduled reminders fail silently when the OS restricts background work. The app now ships a battery-optimization help page instead of assuming notifications will fire.",
        ],
        features: [
          {
            title: "Fuel log",
            description:
              "Odometer-based entries with automatic price and total calculation, km/L per period including partial fills, and full edit/delete history.",
          },
          {
            title: "Maintenance tracking",
            description:
              "Preset service items (starting with a Suzuki Smash 110 template) become scheduled care by distance and/or time, whichever comes first, recorded in one multi-item form.",
          },
          {
            title: "Document reminders",
            description:
              "PKB, STNK, SIM, and insurance records with staged notifications at 60, 30, 7, and 1 days, plus a renewal history behind an 'already renewed' action.",
          },
          {
            title: "Trends and backup",
            description:
              "Fuel economy trend chart, monthly fuel cost chart, anomaly warnings, and JSON or CSV export/import with schema-version validation.",
          },
        ],
        highlights: [
          {
            title: "Tested domain logic",
            description:
              "fuel_calculator, maintenance_status, and odometer_estimator are unit-tested, including partial-fill and incomplete-data cases. The project roadmap records 49 passing tests with a clean analyze.",
          },
          {
            title: "Computed, not stored",
            description:
              "Due dates and statuses derive from the last record plus the configured interval, so editing an interval or a log entry updates every screen consistently.",
          },
          {
            title: "Reliable local notifications",
            description:
              "Scheduled notifications with permission handling, reboot rescheduling, and a dedicated battery-optimization guide page.",
          },
          {
            title: "Portable data",
            description:
              "Versioned JSON backup and restore, CSV export, and periodic backup reminders, because local-first only works if the data can leave.",
          },
        ],
        screenTexts: [
          {
            caption: "Home hero: vehicle, current odometer, and latest consumption.",
            alt: "Motor Log home for a Honda Beat at 12.830 km with 42.9 km/L average",
          },
          {
            caption:
              "Fuel form converts rupiah to liters from the master price and tracks full-tank fills.",
            alt: "Fuel entry of Rp 50.000 Pertalite at 12.650 km with full-tank toggle on",
          },
          {
            caption:
              "Consumption summary across full-tank intervals: latest, average, best.",
            alt: "Fuel history showing 42.9 km/L consumption from two full-tank fills",
          },
          {
            caption:
              "Statistics for distance, fuel cost, cost per km, and a consumption chart.",
            alt: "Statistics screen with 180 km traveled and Rp 511 per km cost",
          },
        ],
      },
    },
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "CV Akses Digital, Cirebon",
      period: "Jul 2026 — Dec 2026",
      tag: "Internship",
      summary:
        "Built five modules of a customer management system (customer flow, work orders, service changes, billing, termination) plus contract features and inventory integration APIs across three connected Laravel systems.",
      skills: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "REST API", "GitHub"],
    },
    {
      role: "D4 Smart City Information Systems",
      company: "Politeknik Negeri Indramayu",
      period: "2023 — expected 2027",
      summary:
        "7th-semester student in the D4 Smart City Information Systems program. The industrial internship at CV Akses Digital counted as the Industrial Internship course, with the final project still ahead.",
      skills: [],
    },
  ],
};
