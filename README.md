# Kasambira Primary School Website

A modern, responsive website built for Kasambira Primary School in Kamuli District, Uganda. The website showcases the school's academic excellence, facilities, and commitment to quality education.

## 🎓 About Kasambira Primary School

- **Founded:** February 22, 2016
- **Location:** Kasambira, Kamuli District, Uganda
- **Motto:** "God Holds The Key"
- **Current Enrollment:** 601 students
- **Classes:** Baby Class through Primary 7

## ✨ Features

### Pages
- **Homepage** - Hero section, quick stats, school values, and latest news
- **About Us** - School history, vision, mission, leadership team, and infrastructure
- **Academics** - Class structure, curriculum, academic performance records
- **Admissions** - Application process, requirements, fee structure
- **News & Events** - Latest updates, upcoming events, and achievements
- **Gallery** - Photo and video galleries organized by category
- **Contact** - Contact form, office information, and location map

### Technical Features
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Modern animations using Framer Motion
- ✅ Fast loading with optimized components
- ✅ SEO-friendly structure
- ✅ Accessible navigation
- ✅ WhatsApp integration for quick contact
- ✅ Newsletter subscription
- ✅ Interactive forms
- ✅ Smooth scrolling
- ✅ Custom scrollbar styling

## 🛠️ Technology Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite (Rolldown)
- **Styling:** Tailwind CSS 4.1
- **Animations:** Framer Motion
- **Routing:** React Router DOM
- **Runtime:** Bun

## 📦 Installation

### Prerequisites
- Node.js 18+ or Bun
- npm or Bun package manager

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd kasambira
```

2. Install dependencies:
```bash
# Using npm
npm install

# Or using Bun
bun install
```

3. Start the development server:
```bash
# Using npm
npm run dev

# Or using Bun
bun run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🏗️ Build for Production

```bash
# Using npm
npm run build

# Or using Bun
bun run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
kasambira/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── layout/      # Layout components (Header, Footer)
│   │   └── ui/          # UI components (Button, Card, Section)
│   ├── data/            # School data and content
│   │   └── schoolData.ts
│   ├── pages/           # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Academics.tsx
│   │   ├── Admissions.tsx
│   │   ├── News.tsx
│   │   ├── Gallery.tsx
│   │   └── Contact.tsx
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Customization

### Update School Information
Edit `src/data/schoolData.ts` to update:
- Contact details
- School statistics
- Academic performance data
- Leadership team
- News and events
- FAQ content

### Styling
The website uses Tailwind CSS. Main color scheme:
- Primary: Blue 900 (#1e3a8a)
- Secondary: Green 600 (#16a34a)
- Accent: Purple 600 (#9333ea)

### Adding Images
Place images in the `public/images/` directory and update references in the code.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Vercel
```bash
vercel
```

### Netlify
```bash
netlify deploy --prod
```

### Traditional Hosting
1. Build the project: `npm run build`
2. Upload the `dist` folder to your web server
3. Configure your server to serve `index.html` for all routes

## 📝 Content Updates

### Adding News/Events
Update the `newsEvents` array in `src/data/schoolData.ts`:

```typescript
{
  id: 4,
  type: 'news',
  title: 'Your News Title',
  date: '2025-02-15',
  excerpt: 'Brief description...',
  image: '/images/news/your-image.jpg',
  content: 'Full content here...'
}
```

### Updating Contact Information
Edit the `schoolInfo.contact` object in `src/data/schoolData.ts`:

```typescript
contact: {
  phone: '+256 XXX XXX XXX',
  email: 'info@kasambiraprimary.ac.ug',
  whatsapp: '+256 XXX XXX XXX',
  address: 'Kasambira, Kamuli District, Uganda',
  officeHours: 'Monday - Friday: 8:00 AM - 5:00 PM'
}
```

## 🔧 Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- Functional components with hooks
- Tailwind CSS for styling
- Framer Motion for animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

Copyright © 2025 Kasambira Primary School. All rights reserved.

## 👥 Credits

Developed by [Your Name/Agency]

## 📞 Support

For technical support or inquiries:
- Email: info@kasambiraprimary.ac.ug
- Phone: +256 XXX XXX XXX
- WhatsApp: +256 XXX XXX XXX

## 🎯 Future Enhancements

- [ ] Online payment integration
- [ ] Student/parent portal
- [ ] Online application form submission
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Blog section
- [ ] Alumni portal
- [ ] Event calendar with reminders
- [ ] Photo upload by parents
- [ ] Newsletter automation

---

**Kasambira Primary School** - "God Holds The Key"

Since 2016 | Growing from 132 to 601 students | Excellence in Education