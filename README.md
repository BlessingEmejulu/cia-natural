# Cia Natural

Cia Natural is a vibrant, responsive drinks website for showcasing tigernut and spicy zobo beverages. It provides product discovery, bottle-size selection, ingredient stories, and a validated WhatsApp ordering flow for customers around Uli Campus, Nigeria.

## Features

- Signature Plain, Banana Blend, and Spicy Tigernut drinks
- Spicy Zobo hibiscus drink showcase
- 35cl and 50cl bottle-size selections
- Animated, responsive product carousel
- Ingredient and flavour information
- Live WhatsApp order preview
- Customer name, quantity, bottle size, flavour, and delivery/pickup note validation
- Pre-filled WhatsApp message generation
- Accessible navigation and skip-to-content support
- Optimized static image assets

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- Motion
- React Hook Form
- Zod
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the production build |
| `npm run lint` | Runs Next.js linting |

## Project Structure

```text
cia-natural/
|-- public/
|   `-- images/
|       |-- editorial/
|       |-- hero/
|       |-- ingredients/
|       `-- products/
|-- src/
|   |-- app/
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   `-- page.tsx
|   |-- components/
|   |   |-- CiaNaturalExperience.tsx
|   |   |-- Navbar.tsx
|   |   |-- HeroSection.tsx
|   |   |-- FlavourShowcase.tsx
|   |   |-- BestsellerSection.tsx
|   |   |-- BottleSizeSection.tsx
|   |   |-- IngredientSection.tsx
|   |   |-- OrderSection.tsx
|   |   `-- Footer.tsx
|   `-- data/
|       |-- brand.ts
|       `-- products.ts
|-- next.config.mjs
|-- package.json
`-- tsconfig.json
```

## Customization

Brand details, WhatsApp contact information, storage guidance, and navigation links are centralized in [src/data/brand.ts](src/data/brand.ts).

Products, bottle sizes, ingredients, descriptions, flavour notes, prices, and image paths are centralized in [src/data/products.ts](src/data/products.ts).

The primary app composition is in [src/components/CiaNaturalExperience.tsx](src/components/CiaNaturalExperience.tsx), while global styles and theme variables are in [src/app/globals.css](src/app/globals.css).

## Ordering

The order form in [src/components/OrderSection.tsx](src/components/OrderSection.tsx) builds a pre-filled WhatsApp message. It validates customer details and limits standard orders to 1-100 bottles.

For larger orders, customers are directed to contact Cia Natural directly.

Current WhatsApp number: `+234 813 809 1981`

## Deployment

The project can be deployed on any platform that supports Next.js, including Vercel.

Build the application before deployment:

```bash
npm run build
```
