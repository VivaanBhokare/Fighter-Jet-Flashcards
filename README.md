# Fighter Jet Flash Cards

An interactive web application showcasing 8 major fighter jets with beautiful 3D flip cards, smooth animations, and real-time search functionality. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✈️ Features

- **8 Major Fighter Jets**: F-22 Raptor, Su-57 Felon, F-35 Lightning II, Eurofighter Typhoon, Dassault Rafale, Chengdu J-20, Saab Gripen E, and F-15 Eagle
- **3D Card Flip Animation**: Click any card to flip and see detailed information
- **Glass-morphism Design**: Modern glass-effect cards with gradient backgrounds that vary by country
- **Smooth Animations**: Staggered entrance effects, hover interactions, and scale transforms using Framer Motion
- **Real-time Search**: Filter jets by name, country, role, or generation
- **Fully Responsive**: 2 columns on mobile, 3 on tablet, and 4 on desktop
- **Optimized for Vercel**: Ready for deployment with proper meta tags and performance optimizations

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd fighter-jet-flashcards
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
fighter-jet-flashcards/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with meta tags
│   └── page.tsx             # Main page component
├── components/
│   ├── JetCard.tsx          # Individual jet card with flip animation
│   └── SearchBar.tsx        # Search input component
├── lib/
│   └── jets.ts              # Fighter jet data and types
├── public/                  # Static assets (if any)
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🎨 Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for React
- **Next/Image**: Optimized image component

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy" and your app will be live in minutes

### Manual Deployment

1. Build the production version:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

The application will be available at `http://localhost:3000`

### Environment Variables

No environment variables are required for this project. All data is static and included in the codebase.

## 🎯 Features in Detail

### Fighter Jet Data

Each jet includes:
- **Name**: Official designation
- **Country**: Country of origin
- **Flag Emoji**: Visual country indicator
- **Image**: High-quality aircraft image
- **Max Speed**: Maximum speed in km/h
- **Role**: Primary mission role
- **Generation**: Fighter generation classification
- **Description**: Detailed information about the aircraft
- **First Flight**: Year of first flight
- **Status**: Current operational status

### Animations

- **Card Flip**: 3D rotation on click using CSS transforms and Framer Motion
- **Staggered Entrance**: Cards appear sequentially with a delay
- **Hover Effects**: Scale transform on hover for better interactivity
- **Search Animation**: Smooth transitions when filtering results

### Responsive Design

- **Mobile (< 640px)**: 1 column layout
- **Tablet (640px - 1024px)**: 2-3 column layout
- **Desktop (> 1024px)**: 4 column layout

## 🔧 Customization

### Adding New Fighter Jets

Edit `lib/jets.ts` and add a new object to the `fighterJets` array:

```typescript
{
  id: "unique-id",
  name: "Aircraft Name",
  country: "Country Name",
  flagEmoji: "🇺🇸",
  imagePath: "https://image-url.com",
  maxSpeed: 2000,
  role: "Role",
  generation: "Generation",
  description: "Description",
  firstFlight: 2000,
  status: "Status"
}
```

### Customizing Colors

Edit the `countryGradients` object in `lib/jets.ts` to change gradient colors for each country.

### Modifying Animations

Adjust animation parameters in `components/JetCard.tsx`:
- `duration`: Animation speed
- `delay`: Stagger delay between cards
- `stiffness` and `damping`: Spring animation physics

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Fighter jet images from Unsplash
- Design inspiration from modern glass-morphism UI trends
- Data compiled from public sources

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository.

---

Built with ❤️ using Next.js 14

