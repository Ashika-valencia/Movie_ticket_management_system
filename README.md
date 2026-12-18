# TicketFlicks: Movie Ticket Booking App

A movie ticket booking web app built with **Angular** and **Angular Material**. Users can browse movies, filter by category, view details, pick seats, choose a payment method and see a booking summary.

🔗 **Live demo:** https://ashika-valencia.github.io/Movie_ticket_management_system/

> This is a front-end project. Movie data is defined in the app, and sign-up, login and payment are simulated in the browser; no real payments are processed.

## Features

- **Movie catalogue** with category filters (Action, Comedy, Cartoon) and search
- **Movie details**: rating, genre, cast, director, release date and duration
- **Seat selection** with live price calculation
- **Payment step**: choose a payment method (simulated)
- **Booking summary** after checkout
- **Sign up / log in**, with each user's bookings saved to their profile
- Light/dark theme toggle

## Tech stack

| Area | Tools |
|---|---|
| Framework | Angular (standalone components, Angular Router) |
| UI | Angular Material, CSS |
| Language | TypeScript, RxJS |
| Hosting | GitHub Pages |

## Project structure

```
src/app/
├── components/
│   ├── movie-list/       # Catalogue with category filters
│   ├── movie-detail/     # Movie information page
│   ├── seat-selection/   # Seat map and pricing
│   ├── payment-mode/     # Payment method selection
│   ├── booking/          # Booking summary
│   ├── auth/             # Sign up and log in
│   └── navbar/
├── services/             # MovieService, AuthService
├── models/               # Movie model
└── app.routes.ts         # Routes
```

## Run locally

```bash
git clone https://github.com/Ashika-valencia/Movie_ticket_management_system.git
cd Movie_ticket_management_system
npm install
npx ng serve
```

Then open http://localhost:4200.
