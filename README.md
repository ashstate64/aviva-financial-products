# Aviva Financial Products Landing Page

A modern, responsive landing page showcasing Aviva's premium financial products, built with Next.js 15, TypeScript, and Tailwind CSS. This project recreates Aviva's distinctive design language with their signature skewed layouts, color palette, and typography.

## 🎯 Features

- **Authentic Aviva Design**: Recreates Aviva's unique visual identity with skewed layouts and signature color scheme
- **Three Financial Products**: Showcases two fixed income bonds and one high-interest savings account
- **Mobile-First Responsive**: Optimized for all device sizes with smooth animations
- **Modern Tech Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **Interactive Elements**: Smooth scrolling navigation, hover effects, and mobile menu
- **Performance Optimized**: Fast loading with Next.js Image optimization

## 🎨 Design Elements

### Color Palette
- **Primary Blue**: `#191d64` (Aviva Wealth 800)
- **Accent Yellow**: `#ffd900` (Aviva Yellow 500)
- **Light Blue**: `#9ccdfb` (Aviva Blue 300)
- **Neutral Grays**: Various shades from `#f7f7f7` to `#191919`
- **Success Green**: `#d0ebb9` (Aviva Green 500)
- **Teal Accent**: `#37afba` (Aviva Teal 500)

### Typography
- **Display Font**: Aviva Curve (fallback to Source Sans Pro)
- **Body Font**: Source Sans Pro Variable Font
- **Weights**: Light (300), Normal (400), Medium (500), Semibold (600), Bold (700)

### Signature Design Elements
- **Skewed Layouts**: Aviva's characteristic -20° skew transforms
- **Geometric Patterns**: Rounded corners and angular intersections
- **Gradient Overlays**: Subtle background gradients
- **Floating Elements**: Animated calculator icons and badges

## 📦 Products Featured

### 1. Fixed Income Bond - Series A
- **Coupon**: 4.375% (Bi-annually)
- **Issuer**: Aviva PLC
- **Redemption**: 12 September 2049
- **Issue Size**: £400.0M

### 2. Fixed Income Bond - Series B
- **Coupon**: 6.125% (Annually)
- **Issuer**: Aviva PLC
- **Redemption**: 14 November 2036
- **Issue Size**: £200.0M

### 3. High Interest Savings Account
- **AER**: 4.24% (Fixed, 1 Year)
- **Range**: £25,000 – £2,000,000
- **Access**: End of term
- **Cooling-off**: 14 days

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aviva-financial-products
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📱 Mobile-First Design

The landing page is built with a mobile-first approach, ensuring optimal experience across all devices:

- **Mobile**: Stacked layout with touch-friendly navigation
- **Tablet**: Optimized grid layouts and spacing
- **Desktop**: Full Aviva hero design with skewed elements

## 🎭 Animations

- **Hero Animation**: Content slides up with staggered timing
- **Product Cards**: Hover effects with subtle lift animations
- **Floating Elements**: Gentle floating animation for calculator icon
- **Smooth Scrolling**: Navigation with smooth scroll behavior

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Aviva design system styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main landing page
└── components/
    ├── Header.tsx           # Navigation with mobile menu
    ├── Hero.tsx             # Hero section with Aviva styling
    └── ProductCard.tsx      # Reusable product display cards
```

## 🎨 Customization

### Adding New Products
Edit the `products` array in `src/app/page.tsx`:

```typescript
const products = [
  {
    title: "Your Product Name",
    productType: "Product Type",
    primaryRate: "X.XX%",
    rateLabel: "Rate Description",
    features: [
      { label: "Feature", value: "Value" }
    ],
    bgColor: "bg-gradient-to-br from-aviva-blue-50 to-white",
    accentColor: "border-aviva-blue-600"
  }
];
```

### Modifying Colors
Update the color palette in `tailwind.config.ts` under the `colors` section.

### Adding Images
Place new images in `public/images/` and reference them with `/images/filename.ext`.

## 🔧 Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Source Sans Pro (Google Fonts)
- **Images**: Next.js Image Optimization
- **Animations**: CSS Keyframes + Tailwind

## 📄 License

This project is for demonstration purposes. Aviva branding and assets are property of Aviva PLC.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test responsiveness across devices
5. Submit a pull request

---

**Note**: This is a demonstration project showcasing modern web development techniques with Aviva's design language. For actual financial products, please visit [aviva.co.uk](https://www.aviva.co.uk).