# ZeroMortes - Landing Page

A modern and responsive landing page developed for donation collection and traffic safety awareness, focused on the "Zero Traffic Deaths" movement in Foz do Iguaçu.

## 🎯 About the Project

ZeroMortes is an initiative that aims to raise awareness about the importance of traffic safety, seeking to achieve the milestone of zero traffic deaths in Foz do Iguaçu. This landing page was developed to:

- **Awareness**: Disseminate information about traffic safety
- **Resource Collection**: Facilitate financial donations via PIX and bank transfers
- **Volunteering**: Connect people interested in participating in the movement
- **Mobilization**: Engage the community in educational actions

## 🚀 Technologies Used

### Frontend

- **Next.js 15.3.1** - React framework for web development
- **React 19.0.0** - Library for building user interfaces
- **TypeScript 5** - JavaScript superset with static typing
- **Tailwind CSS 4** - Utility-first CSS framework for styling

### Animations and Interactivity

- **Framer Motion 12.7.4** - Library for fluid animations
- **React Intersection Observer 9.16.0** - Hook to detect elements in viewport
- **Keen Slider 6.8.6** - Library for responsive carousels

### Icons and UI

- **Lucide React 0.501.0** - SVG icon library
- **Custom Font**: PP Telegraf (Regular, UltraBold, UltraLight)

### Development Tools

- **ESLint** - Code quality linter
- **PostCSS** - CSS processor
- **Node.js** - JavaScript runtime

## 🎨 Design and UX

### Color Palette

- **Primary**: `#ffbf28` (Vibrant yellow)
- **Dark**: `#4a4c4d` (Dark gray)
- **Danger**: `#ef3f3c` (Alert red)
- **Light**: `#ffffff` (White)
- **Black**: `#000000` (Black)

### Typography

- **Main Font**: PP Telegraf
- **Weights**: UltraLight (200), Regular (400), UltraBold (700)

### Design Features

- Responsive design (mobile-first)
- Smooth and interactive animations
- Intuitive and accessible interface
- Background with unique visual elements (liquid-cheese pattern)

## 📱 Features

### Landing Page Sections

1. **Header** - Main navigation
2. **Hero** - Main section with call-to-action
3. **Info Cards** - Informative cards about the movement
4. **Manifesto** - Presentation of the cause and objectives
5. **Report Section** - Reports and statistics section
6. **Contribute Section** - Donation and volunteering area
7. **Footer** - Links and contact information

### Donation Features

- **PIX**: PIX key with copy functionality
- **Bank Transfer**: Complete banking information
- **QR Code**: For quick PIX payments
- **Visual Feedback**: Copy confirmation with animations

### Social Integration

- **WhatsApp**: Direct link for WhatsApp contact
- **Social Media**: Links to Instagram and LinkedIn
- **Volunteering**: Interest form for volunteers

## 🌐 Deploy and Online Access

The project is available online through a custom domain:

**🔗 [www.zeromorte.com.br](https://www.zeromorte.com.br)**

- **Platform**: Vercel
- **Domain**: Custom
- **Status**: Active production

## 🛠️ Installation and Execution

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**

```bash
git clone https://github.com/your-username/zeromortes-landing.git
cd zeromortes-landing
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Run the project in development mode**

```bash
npm run dev
# or
yarn dev
```

4. **Access the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Generates production build
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint linter

## 📁 Project Structure

```
zeromortes-landing/
├── public/
│   ├── fonts/telegraf/          # Custom fonts
│   ├── icons/                   # SVG icons
│   └── images/                  # Project images
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx          # Main layout
│   │   └── page.tsx            # Home page
│   ├── components/              # React components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Manifesto.tsx
│   │   ├── InfoCards.tsx
│   │   ├── ReportSection.tsx
│   │   ├── ContributeSection.tsx
│   │   └── Footer.tsx
│   ├── ui/                      # Reusable UI components
│   │   └── AnimatedSectionProps.tsx
│   └── styles/
│       └── globals.css          # Global styles
├── eslint.config.mjs            # ESLint configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## 🎯 Achieved Objectives

- ✅ Modern and responsive landing page
- ✅ Integrated donation system (PIX and transfer)
- ✅ Fluid and interactive animations
- ✅ Accessible and intuitive design
- ✅ SEO optimization
- ✅ Optimized performance
- ✅ Clean and well-structured code

## 🤝 Contribution

This project was developed to support the "Zero Traffic Deaths" movement in Foz do Iguaçu. To contribute:

1. **Financial Donation**: Use the PIX or bank transfer data available in the "Contribute" section
2. **Volunteering**: Contact via WhatsApp to participate in actions
3. **Sharing**: Share the landing page to expand the cause's reach

## 📞 Contact

- **Responsible**: Gilberto Silva
- **WhatsApp**: +55 45 9831-9381
- **PIX**: 45 99831-9381

## 📄 License

This project was developed for educational and social awareness purposes. All rights reserved to the Zero Mortes movement.

---

**Developed with ❤️ for a noble cause - Zero Traffic Deaths!**
