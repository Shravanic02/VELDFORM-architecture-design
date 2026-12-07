# VELD & FORM — Static E-Commerce Website Template

A modern, agency-grade, responsive 6-page static e-commerce template built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Folder Structure

```text
/
├── index.html             # Homepage (Hero, Categories, Trending, Promo, Best Sellers, Benefits, Testimonials, Newsletter, Gallery)
├── shop.html              # Product Catalog (Sidebar filters, category tabs, search, sorting, pagination)
├── product-details.html   # Product Detail View (Gallery + zoom, variants, tabs, reviews, related & recently viewed)
├── cart.html              # Shopping Bag (Quantity controls, promo codes, shipping estimate, demo checkout)
├── about.html             # Brand Story, Mission & Vision, Craft Pillars, Animated Counters
├── contact.html           # Showroom & Concierge Info, Validated Contact Form (Demo), FAQ Accordion
├── css/
│   ├── style.css          # CSS custom properties, typography, layout grids, drawers, modals, footer
│   ├── animations.css     # Keyframes, IntersectionObserver reveals, reduced-motion compliance
│   └── responsive.css     # Desktop, tablet, and mobile breakpoints
├── js/
│   ├── products.js        # Modular product catalog, categories, testimonials, promo codes, card renderer
│   ├── cart.js            # localStorage persistence for Cart, Wishlist, Recently Viewed, Reviews, Demo Orders
│   ├── animations.js      # Scroll progress indicator, Back-to-Top, scroll reveals, animated counters
│   ├── main.js            # Global navigation, search overlay, quick view, account drawer, homepage/contact handlers
│   ├── shop.js            # Client-side filtering, sorting, search, and pagination
│   └── product-details.js # Dynamic product page hydration, variant selection, tabs, review submission
└── assets/
    ├── images/            # Studio product & interior photography
    └── logo/              # SVG geometric brand mark
```

## Working Frontend Demo Features

- **Cart & Wishlist Persistence (`localStorage`)**: Add/remove items, adjust quantities, toggle wishlist hearts, and view saved items inside the Account drawer.
- **Promo Codes**: Try `ATELIER10` (10% off) or `VELD15` (15% off) on `cart.html`.
- **Filtering & Sorting (`shop.html`)**: Filter by category, studio brand, max price slider, minimum rating, stock availability, and keyword search.
- **Dynamic Product Details (`product-details.html?slug=...`)**: Supports deep linking via `?slug=` or `?id=`, image zoom, finish/size swatches, and local review publishing.

## Customization

1. **Colors & Typography**: Edit CSS variables inside `:root` in `css/style.css`.
2. **Products & Categories**: Edit the `PRODUCTS`, `CATEGORIES`, and `PROMO_CODES` arrays in `js/products.js`.
3. **Demo Notice**: All checkout, newsletter, and contact form submissions operate purely client-side for demonstration purposes.
