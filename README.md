# BCIC IT Club Website

A modern, open-source website for BCIC IT Club built with Next.js and deployable to Vercel.

## 🚀 Features

- **Modern Design**: Beautiful gradient backgrounds, smooth animations, and responsive layout
- **Fast Performance**: Built with Next.js 14 for optimal performance
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Mobile Responsive**: Works perfectly on all devices
- **Easy to Deploy**: One-click deployment to Vercel

## 📄 Pages

- **Home**: Hero section, features, live catalogue, recent projects, and pricing
- **About Us**: Club description and key highlights
- **Sectors**: Interactive cards for different club activities
- **Contact Us**: Contact information and social links
- **Club Members**: Member directory (coming soon)

## 🛠️ Tech Stack

- [Next.js 14](https://nextjs.org/) - React Framework
- [React 18](https://reactjs.org/) - UI Library
- CSS Modules - Scoped styling
- Google Fonts - Noto Sans & Playfair Display

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/bcic-it.git
   cd bcic-it
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Deployment

### Deploy to Vercel

The easiest way to deploy this website is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## 🎨 Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#A03048` | Headers, buttons, accents |
| Secondary | `#2B3990` | Gradients, links |
| Background | `#EDF1F7` | Page backgrounds |
| Text | `#333333` | Body text |

## 📁 Project Structure

```
bcic-it/
├── src/
│   ├── app/
│   │   ├── layout.js      # Root layout
│   │   ├── page.js        # Homepage
│   │   ├── globals.css    # Global styles
│   │   ├── about/         # About page
│   │   ├── sectors/       # Sectors page
│   │   ├── contact/       # Contact page
│   │   └── members/       # Members page
│   └── components/
│       ├── Header.js      # Navigation header
│       ├── Footer.js      # Page footer
│       ├── Hero.js        # Hero section
│       ├── Features.js    # Features grid
│       ├── LiveCatalogue.js
│       ├── RecentProjects.js
│       └── Pricing.js
├── public/                # Static assets
├── package.json
└── README.md
```

## 👤 Credits

- **Original Design**: [BCIC IT Club Blogger](https://bcic-itclub.blogspot.com/)
- **Developer**: [Asadujjaman Apon](https://www.facebook.com/aponexe69)
- **Organization**: BCIC College IT Club

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ by BCIC IT Club
