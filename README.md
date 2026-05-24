# Inn Bowl Website

A modern, mobile-first website for Inn Bowl, a franchise-based food truck business operating in the UK that specializes in high-quality bowl food.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Pages Overview](#pages-overview)
- [Customization](#customization)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Features

- Responsive, mobile-first design with yellow and black brand colors
- Multi-page structure (Home, About, Menu, Careers, FAQ, Contact)
- Cookie consent banner compliant with UK GDPR and ePrivacy regulations
- Smooth scroll navigation with shrinking header on scroll
- FAQ page with real-time search functionality
- Calendly integration for booking consultations (feature-flagged)
- Maintenance mode support via environment variable
- Animated visual effects with yellow/orange/red glow accents

## Tech Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1 with custom design tokens
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **Font**: Poppins (Google Fonts)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.17 or later
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
- **npm** (comes with Node.js) or **pnpm** or **yarn**
  - Verify installation: `npm --version`

## Installation

### Step 1: Download and Extract

1. Download the ZIP file from GitHub or v0
2. Extract the ZIP file to your desired location
3. Open a terminal/command prompt and navigate to the extracted folder:

```bash
cd path/to/inn-bowl-website
```

### Step 2: Install Dependencies

Using npm (recommended):
```bash
npm install
```

Using pnpm:
```bash
pnpm install
```

Using yarn:
```bash
yarn install
```

This will install all required dependencies listed in `package.json`.

## Environment Variables

Create a `.env.local` file in the root directory of the project:

```bash
touch .env.local
```

Add the following environment variables:

```env
# ============================================
# REQUIRED VARIABLES
# ============================================

# No required variables for basic local development

# ============================================
# OPTIONAL VARIABLES
# ============================================

# Calendly Integration
# Set to "true" to enable Calendly booking widget on Contact page
# Default: disabled (shows alternative contact methods)
NEXT_PUBLIC_ENABLE_CALENDLY=false

# Maintenance Mode
# Set to "TRUE" to redirect all traffic to maintenance page
# Only works in production environment (not in local dev)
MAINTENANCE_MODE=FALSE

# ============================================
# PRODUCTION ONLY (Vercel)
# ============================================

# These are automatically set by Vercel:
# NODE_ENV - "production" or "development"
```

### Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_ENABLE_CALENDLY` | No | `false` | Enable Calendly booking widget |
| `MAINTENANCE_MODE` | No | `FALSE` | Redirect all traffic to maintenance page (production only) |

## Running Locally

### Development Mode (with hot reload)

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

Features of development mode:
- Hot module replacement (changes reflect instantly)
- Detailed error messages
- React strict mode enabled

### Production Build (for testing)

Build the application:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```

The application will start at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
inn-bowl-website/
├── app/                          # Next.js App Router pages
│   ├── about/                    # About Us page
│   ├── careers/                  # Careers page
│   ├── contact/                  # Contact Us page
│   ├── cookies/                  # Cookie Policy page
│   ├── faq/                      # FAQ page
│   ├── menu/                     # Menu page
│   ├── privacy/                  # Privacy Policy page
│   ├── terms/                    # Terms of Service page
│   ├── globals.css               # Global styles and design tokens
│   ├── layout.tsx                # Root layout with header/footer
│   └── page.tsx                  # Homepage
├── components/                   # React components
│   ├── about/                    # About page components
│   ├── careers/                  # Careers page components
│   ├── contact/                  # Contact page components
│   ├── faq/                      # FAQ page components
│   ├── home/                     # Homepage components
│   ├── icons/                    # Custom icon components
│   ├── menu/                     # Menu page components
│   ├── ui/                       # shadcn/ui components
│   ├── cookie-consent.tsx        # Cookie consent banner
│   ├── footer.tsx                # Site footer
│   ├── header.tsx                # Site header with navigation
│   └── smooth-link.tsx           # Smooth scroll link component
├── lib/                          # Utility functions and contexts
│   ├── cookie-consent.tsx        # Cookie consent context
│   └── utils.ts                  # Utility functions (cn, etc.)
├── public/                       # Static assets
│   ├── images/                   # Image files
│   ├── favicon.png               # Site favicon
│   └── maintenance.html          # Maintenance mode page
├── middleware.ts                 # Next.js middleware (maintenance mode)
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # Tailwind CSS configuration
└── tsconfig.json                 # TypeScript configuration
```

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start development server with hot reload |
| `build` | `npm run build` | Create production build |
| `start` | `npm run start` | Start production server |
| `lint` | `npm run lint` | Run ESLint for code quality |

## Pages Overview

| Route | Page | Description |
|-------|------|-------------|
| `/` | Homepage | Hero section, features, why choose us, location ideation, CTA |
| `/about` | About Us | Company story, mission, and vision |
| `/menu` | Menu | Full menu with 17 signature bowls in 4 categories |
| `/careers` | Careers | Job openings, why join us, how to apply |
| `/faq` | FAQ | Searchable frequently asked questions |
| `/contact` | Contact Us | Contact info and Calendly booking (if enabled) |
| `/privacy` | Privacy Policy | UK GDPR compliant privacy policy |
| `/cookies` | Cookie Policy | Cookie usage information |
| `/terms` | Terms of Service | Legal terms and conditions |

## Customization

### Brand Colors

Edit `app/globals.css` to modify brand colors:

```css
@theme inline {
  --primary: oklch(0.84 0.17 90);           /* Yellow - #EEC12A */
  --secondary: oklch(0.18 0 0);              /* Black */
  --orange: oklch(0.70 0.18 50);             /* Orange accent */
  --red: oklch(0.55 0.20 25);                /* Red accent */
}
```

### Logo

Replace the logo file at:
- `public/images/innbowl-final.png` - Main logo
- `public/favicon.png` - Browser favicon

### Contact Information

Update contact details in:
- `components/contact/contact-info.tsx`
- `components/contact/calendly-disabled.tsx`
- `components/footer.tsx`

### Social Media Links

Edit social media URLs in `components/footer.tsx`

### Calendly URL

When enabling Calendly, update the URL in `components/contact/calendly-booking.tsx`:
```tsx
data-url="https://calendly.com/YOUR-USERNAME/YOUR-EVENT"
```

## Deployment

Build the application:
```bash
npm run build
```

The output will be in the `.next` folder. Follow your hosting provider's instructions for deploying Next.js applications.

## Troubleshooting

### Common Issues

**Issue: `npm install` fails**
```bash
# Clear npm cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Issue: Port 3000 already in use**
```bash
# Use a different port
npm run dev -- -p 3001
```

**Issue: Module not found errors**
```bash
# Ensure all dependencies are installed
npm install

# If using TypeScript errors, regenerate types
npm run build
```

**Issue: Styles not loading**
- Ensure `app/globals.css` is imported in `app/layout.tsx`
- Check that Tailwind CSS is properly configured

**Issue: Images not displaying**
- Verify images exist in `public/images/` directory
- Check image paths start with `/images/` (not `public/images/`)

### Getting Help

- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- Visit [shadcn/ui Documentation](https://ui.shadcn.com)

## License

This project is proprietary software owned by Inn Bowl / HABEAT.

---

Developed and maintained by [Dhivinora Limited](https://www.dhivinora.com)
