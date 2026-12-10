# Haven — Property Finder

A modern, responsive property finder for buying and renting homes. Haven is a front-end demo built with **React 18 + Vite + plain CSS** — no backend, no payment flow, and no router package. All data is seeded in the client and persisted in `localStorage`, so every button, filter, form and dashboard works out of the box.

## Features

- **Home page** — hero with live search bar, popular cities, featured homes, trust signals and an owner call to action.
- **Search & filters** — buy/rent tabs, location, property type, bedrooms, min/max price, keyword search, removable filter chips and sorting.
- **Property details** — photo gallery, key facts, amenities, location card, agent contact details, enquiry form and similar homes.
- **Accounts** — register, log in, log out and persistent sessions. Demo accounts are provided on the login screen.
- **List a property** — validated multi-section form with a live preview, amenity picker and sample photography.
- **Favourites** — heart any listing to save it; the shortlist survives refreshes.
- **User dashboard** — listing statistics, your properties, saved homes and listing removal.
- **Admin console** — platform stats, user search, role changes, account removal, property search and listing removal.
- **Responsive design** — dedicated layouts for desktop, tablet and mobile, including a full-screen mobile navigation drawer.

## Routes

| Route | Description |
| --- | --- |
| `/` | Home page with search, cities and featured listings |
| `/properties` | All listings with filters and sorting |
| `/properties?purpose=sale` | Homes for sale |
| `/properties?purpose=rent` | Homes for rent |
| `/properties?city=Miami&type=Villa` | Pre-filtered search results |
| `/property/:id` | Property detail page |
| `/login` | Sign in (supports `?next=/path`) |
| `/register` | Create an account |
| `/saved` | Saved homes shortlist |
| `/add-property` | Create a listing (signed in) |
| `/dashboard` | User dashboard (signed in) |
| `/dashboard?tab=saved` | Saved homes tab |
| `/admin` | Admin console (admin only) |
| `/admin?tab=properties` | Admin listing management |

This app uses a hash-based router, so URLs look like `/#/properties?purpose=rent`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@haven.com` | `admin123` |
| User | `demo@haven.com` | `demo123` |
| User | `maya@haven.com` | `haven123` |
| User | `liam@haven.com` | `haven123` |

The `demo@haven.com` account owns three seed listings, so its dashboard starts populated. Admins can see the console in the header menu and footer.

> Favourites are shared per browser rather than per account to keep the demo simple. Accounts, listings and saved homes are stored only in your browser.

## Tech stack

- React 18
- Vite 6
- Plain CSS (custom properties, grid/flexbox, responsive breakpoints)
- Custom hash router (`src/router.jsx`)
- Manrope via Google Fonts
- Unsplash imagery with a graceful fallback component

No UI framework, state library or database is used.

## Getting started

```bash
cd propertyfinder
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
propertyfinder/
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx              # Providers, routes and auth guards
│   ├── router.jsx           # Hash router, Link and useRouter
│   ├── index.css            # Design system and responsive styles
│   ├── components/
│   │   ├── AuthLayout.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Icons.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── PropertyImage.jsx
│   │   └── SearchBar.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── FavoritesContext.jsx
│   │   └── PropertyContext.jsx
│   ├── data/
│   │   ├── properties.js    # 12 seed listings, cities, types, amenities
│   │   └── users.js         # Seed accounts
│   ├── pages/
│   │   ├── AddProperty.jsx
│   │   ├── Admin.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetail.jsx
│   │   ├── Register.jsx
│   │   └── Saved.jsx
│   └── utils/
│       └── format.js        # Price, number, date and initials helpers
├── package.json
└── vite.config.js
```

## Data & persistence

| Key | Contents |
| --- | --- |
| `haven_properties_v1` | All property listings |
| `haven_users_v1` | Registered accounts |
| `haven_session_v1` | Signed-in user id |
| `haven_favorites_v1` | Saved property ids |

Clearing site data resets Haven to its seed state. Deleting a listing also removes it from favourites when the saved list is next resolved.

## Design notes

- Palette: Haven blue `#2563eb`, white and cool light grey.
- Typeface: Manrope, with tight display tracking and a compact UI scale.
- Cards use soft borders and restrained shadows; primary actions use a single blue.
- Breakpoints at roughly `1120px`, `1000px`, `960px`, `820px`, `640px` and `430px`.
- Reduced-motion preferences are respected, and images fall back to a branded placeholder if a URL fails.

## Limitations

- Front-end demo only: no server, database, email delivery or payments.
- Property images are remote Unsplash URLs, so an internet connection is required for photography.
- Enquiries, search history and analytics are intentionally not stored.
# propertyfinder
A modern and responsive Property Finder SaaS application that helps users discover, search, and explore properties for sale and rent. Features include property listings, advanced search filters, property details, user authentication, favourites, and dashboards for managing property listings.
