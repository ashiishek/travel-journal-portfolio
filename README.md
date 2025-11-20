# Travel Journal - Immersive Portfolio

An immersive, storybook-style Angular portfolio showcasing a global career journey. This application combines beautiful design with modern web technologies to create an engaging narrative about professional growth and technical achievements across different locations.

## 🌍 Features

### 🎨 Design & UX
- **Storybook Aesthetic**: Paper textures, stamps, and chapter-like organization
- **Day/Night Theme Toggle**: Persistent theme preference with CSS variables
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Smooth Animations**: Page-flip transitions, card hover effects, and scroll reveals
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, sufficient contrast

### 📱 Pages & Components
- **Home Page**: Hero section with featured project and call-to-action
- **Journey Page**: Interactive world map with location pins and filterable project grid
- **Project Details**: Full-bleed cover image, sticky navigation, multi-section content with gallery slider
- **About Page**: Project philosophy, tech stack, and design principles
- **Contact Page**: Contact form with client-side validation and contact information

### ⚙️ Technical Features
- **Angular 15+**: Modern Angular with standalone components ready
- **TypeScript**: Strict typing for all data models
- **RxJS**: Reactive programming patterns
- **Lazy Loading**: Route-based code splitting
- **OnPush Change Detection**: Optimized performance for presentational components
- **SCSS**: Comprehensive theming with CSS variables
- **Angular Animations**: Built-in route transitions and component animations

## 📦 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── journal-entry.model.ts       # Data model for entries
│   │   └── services/
│   │       ├── journal.service.ts           # Journal data management
│   │       └── theme.service.ts             # Theme switching service
│   ├── data/
│   │   └── journal-entries.ts               # Static dummy data (6+ entries)
│   ├── animations/
│   │   ├── page-animations.ts               # Route page-flip transitions
│   │   └── card-animations.ts               # Card hover reveals
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header/                      # Sticky navigation header
│   │   │   ├── footer/                      # Footer with links and info
│   │   │   └── theme-toggle/                # Day/Night theme toggle button
│   │   ├── home/                            # Home page with hero and featured entry
│   │   ├── map/                             # SVG world map with entry pins
│   │   ├── journal-entry/                   # Reusable entry card component
│   │   ├── journal-list/                    # Grid with tag/tech stack filters
│   │   ├── about/                           # About page
│   │   └── contact/                         # Contact form page
│   ├── pages/
│   │   ├── journey/                         # Combines map + journal list
│   │   └── project-details/                 # Full project view with sections
│   ├── shared/
│   │   └── ui/
│   │       ├── badge.component.ts           # Badge/label component
│   │       ├── chip.component.ts            # Interactive chip component
│   │       └── button.component.ts          # Reusable button component
│   ├── app-routing.module.ts                # Route definitions with animation keys
│   ├── app.component.ts                     # Root component with animation wiring
│   ├── app.component.html                   # Root template
│   ├── app.component.scss                   # Root styles
│   └── app.module.ts                        # Module declarations and imports
├── styles.scss                              # Global styles and theme variables
├── main.ts                                  # Bootstrap file
└── index.html                               # HTML template
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Angular CLI: `npm install -g @angular/cli`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travel-journal-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add images** (Optional)
   - Create `src/assets/images/` directory
   - Add images referenced in `src/app/data/journal-entries.ts`
   - Update image paths if needed

### Development

1. **Start the development server**
   ```bash
   ng serve
   # or
   npm start
   ```
   Navigate to `http://localhost:4200/`

2. **Build for production**
   ```bash
   ng build --prod
   # or
   npm run build
   ```
   Output files will be in `dist/travel-journal-portfolio/`

3. **Run tests** (if configured)
   ```bash
   ng test
   ```

## 🎨 Theming & Customization

### Theme Variables
Edit `src/styles.scss` to customize the day/night theme:

```scss
:root {
  /* Day Theme Colors */
  --accent-primary: #e74c3c;
  --text-primary: #2c3e50;
  --bg-primary: #fafafa;
  /* ... more variables */
}

body[data-theme='night'] {
  /* Night Theme Colors */
  --accent-primary: #ff6b6b;
  --text-primary: #ecf0f1;
  --bg-primary: #1a1a1a;
  /* ... more variables */
}
```

### Adding New Projects
Edit `src/app/data/journal-entries.ts`:

```typescript
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Your Project Title',
    subtitle: 'Brief description',
    slug: 'url-friendly-slug',
    date: 'Month Year',
    location: 'City, Country',
    coordinates: { lat: 35.0116, lng: 135.7681 },
    coverImage: { src: 'assets/images/cover.jpg', alt: 'Alt text' },
    tags: ['Tag1', 'Tag2'],
    techStack: ['Tech1', 'Tech2'],
    story: 'Full project story...',
    highlights: ['Achievement 1', 'Achievement 2'],
    gallery: [{ src: 'assets/images/img.jpg', alt: 'Alt text' }],
    links: [{ label: 'View', url: 'https://example.com' }]
  }
];
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

## ♿ Accessibility Features

- Semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`, etc.)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators and skip links
- Sufficient color contrast ratios
- Alt text for all images
- Form validation with error messages
- Screen reader friendly animations

## 🔧 Build & Deploy

### Production Build
```bash
npm run build
```

### Deploy to Netlify
```bash
npm run build
# Drag-and-drop dist/ folder to Netlify
```

### Deploy to Vercel
```bash
npm run build
# Connect GitHub repository to Vercel
```

### Deploy to GitHub Pages
```bash
npm run build -- --base-href="/travel-journal-portfolio/"
# Copy contents of dist/ to gh-pages branch
```

## 📚 Technologies Used

### Frontend Framework
- **Angular 15+**: Modern component-based framework
- **TypeScript**: Typed JavaScript for robust development
- **RxJS**: Reactive programming library

### Styling
- **SCSS**: Preprocessor for advanced CSS features
- **CSS Variables**: Theme management and dynamic styling
- **CSS Grid & Flexbox**: Modern responsive layouts

### Animations
- **Angular Animations**: Built-in animation API
- **CSS Keyframes**: Smooth transitions and effects
- **Transforms**: GPU-accelerated animations

### Development Tools
- **Angular CLI**: Project scaffolding and build tools
- **Webpack**: Module bundling
- **Prettier** (optional): Code formatting

## 🎯 Best Practices

### Performance
- ✅ Lazy-loaded routes
- ✅ OnPush change detection strategy
- ✅ Unsubscribed RxJS subscriptions (using async pipe)
- ✅ Optimized images with `loading="lazy"`
- ✅ No external dependencies except Angular essentials

### Code Quality
- ✅ Strict TypeScript configuration
- ✅ Semantic component naming
- ✅ Comments explaining complex logic
- ✅ Reusable, composable components
- ✅ Clear separation of concerns

### Accessibility
- ✅ WCAG 2.1 compliance
- ✅ Keyboard navigation support
- ✅ ARIA labels and descriptions
- ✅ Focus management
- ✅ Color contrast validation

## 🔮 Future Enhancements

- [ ] GSAP integration for advanced scroll animations
- [ ] API integration to replace static data
- [ ] Backend contact form submission
- [ ] Search functionality
- [ ] Tags/category filtering enhancements
- [ ] Blog-style timeline view
- [ ] Social media sharing
- [ ] Analytics integration
- [ ] PWA capabilities (offline support)
- [ ] Multi-language support (i18n)

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

### Adding Scroll Animations (GSAP)
To add GSAP animations, install GSAP:
```bash
npm install gsap
```

Then import and use in components:
```typescript
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Use GSAP animations in component
```

### Debugging
- Set `enableTracing: true` in `app-routing.module.ts` to debug routing
- Use Angular DevTools Chrome extension for component tree inspection
- Check console for TypeScript compilation errors

### Common Issues

**Images not loading?**
- Ensure image paths match `src/assets/images/` directory
- Check that image filenames in `journal-entries.ts` are correct

**Animations not working?**
- Verify `BrowserAnimationsModule` is imported in `app.module.ts`
- Check browser console for animation errors
- Ensure animation triggers are correctly bound in templates

**Theme not persisting?**
- Check browser localStorage for 'theme' key
- Verify ThemeService is provided in root
- Clear localStorage if needed: `localStorage.removeItem('theme')`

## 👨‍💻 Contributing

Contributions are welcome! Please follow the existing code style and submit pull requests with clear descriptions.

## 📞 Support

For questions or issues, please create a GitHub issue or reach out via the contact form on the website.

---

**Built with ❤️ using Angular**
