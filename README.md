# CK ATELIER — Angular E-Commerce Demo

A polished dark-luxury e-commerce UI built with Angular 17, designed for QA automation testing practice.

## 🚀 Live Demo (GitHub Pages)

After deployment: `https://<your-username>.github.io/<repo-name>/`

## 🔐 Test Credentials

| Field    | Value      |
|----------|------------|
| Username | `testUser` |
| Password | `testPwd`  |

## 📄 Pages

| Route        | Description                                       |
|--------------|---------------------------------------------------|
| `/login`     | Split-panel login with validation & error states  |
| `/home`      | Hero banner, categories, featured products        |
| `/products`  | Full catalogue with search, filter, sort + cart   |

## 🏷️ Test Selectors (`data-testid`)

Every interactive element carries a `data-testid` attribute for automation:

### Login Page
- `login-form` · `username-input` · `password-input`
- `toggle-password` · `login-submit` · `error-message`
- `username-error` · `password-error` · `credentials-hint`

### Navbar
- `nav-logo` · `nav-home` · `nav-products`
- `cart-btn` · `cart-count` · `user-display` · `logout-btn`

### Home Page
- `home-page` · `hero-headline` · `hero-shop-btn` · `hero-explore-btn`
- `categories-grid` · `category-<name>` · `featured-grid`
- `featured-product-<id>` · `add-to-cart-<id>` · `cart-toast`

### Products Page
- `products-page` · `search-input` · `search-clear` · `sort-select`
- `category-pills` · `cat-pill-<category>` · `products-grid`
- `product-card-<id>` · `product-name-<id>` · `product-price-<id>`
- `add-to-cart-<id>` · `cart-toggle-btn` · `cart-sidebar`
- `cart-item-<id>` · `qty-increase-<id>` · `qty-decrease-<id>`
- `cart-remove-<id>` · `cart-total` · `checkout-btn` · `clear-cart-btn`

## 🛠️ Local Development

```bash
npm install
npm start           # http://localhost:4200
```

## 🏗️ Build for GitHub Pages

```bash
# Replace <base-href> with your repo name:
ng build --base-href /ck-shop/ --output-hashing all

# Output: dist/ck-shop/browser/
```

## ⚙️ GitHub Pages Setup

1. Push to GitHub
2. Go to **Settings → Pages**
3. Source: **GitHub Actions**
4. The included workflow (`.github/workflows/deploy.yml`) handles builds automatically on push to `main`

## 🧱 Tech Stack

- Angular 17 (Standalone Components, Signals)
- TypeScript with strict mode
- SCSS with CSS Custom Properties
- HashLocationStrategy (GitHub Pages SPA routing)
- No backend · No database · sessionStorage session

