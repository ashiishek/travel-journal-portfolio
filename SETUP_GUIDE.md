# Travel Journal - Setup Guide

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
# or
ng serve
```
Navigate to `http://localhost:4200/`

### 3. Build for Production
```bash
npm run build
```

## ✅ What's Included

### Core Features
- ✅ **5 Main Pages**: Home, Journey, Project Details, About, Contact
- ✅ **Responsive Design**: Mobile-first, works on all devices
- ✅ **Day/Night Theme**: Toggle with persistent storage
- ✅ **SVG Map**: Interactive world map with location pins
- ✅ **Project Filtering**: Filter by tags and tech stack
- ✅ **Smooth Animations**: Page transitions, hover effects, scroll reveals
- ✅ **Form Validation**: Client-side contact form with error handling
- ✅ **Accessibility**: ARIA labels, keyboard navigation, semantic HTML

### Technical Implementation
- ✅ **Angular 15+**: Modern framework with latest features
- ✅ **TypeScript**: Fully typed for type safety
- ✅ **RxJS**: Reactive programming with Observables
- ✅ **SCSS**: Advanced styling with CSS variables
- ✅ **Angular Animations**: Built-in page transitions
- ✅ **OnPush Change Detection**: Performance optimized
- ✅ **Lazy Loading**: Route-based code splitting

### Project Structure
```
✅ src/app/core/models/journal-entry.model.ts - Data model
✅ src/app/data/journal-entries.ts - 5 sample projects with complete data
✅ src/app/core/services/ - JournalService, ThemeService
✅ src/app/animations/ - Page and card animations
✅ src/app/components/ - Layout, Home, Map, Journal components
✅ src/app/pages/ - Journey and Project Details pages
✅ src/app/shared/ui/ - Badge, Chip, Button components
✅ src/app/app-routing.module.ts - Routes with animation keys
✅ src/styles.scss - Global styles with theme variables
```

## 📝 Next Steps

### Add Your Projects
Edit `src/app/data/journal-entries.ts`:

```typescript
{
  id: '6',
  title: 'Your Project Title',
  subtitle: 'Brief description',
  slug: 'your-project-slug',
  date: 'December 2024',
  location: 'Your City, Country',
  coordinates: { lat: 40.7128, lng: -74.0060 }, // New York example
  coverImage: { src: 'assets/images/your-cover.jpg', alt: 'Your image' },
  tags: ['Your', 'Tags'],
  techStack: ['Tech1', 'Tech2', 'Tech3'],
  story: `Your detailed project story...`,
  highlights: [
    'Key achievement 1',
    'Key achievement 2',
    'Key achievement 3'
  ],
  gallery: [
    { src: 'assets/images/pic1.jpg', alt: 'Description', description: 'Caption' }
  ],
  links: [
    { label: 'GitHub', url: 'https://github.com/your-repo' },
    { label: 'Live Demo', url: 'https://your-demo.com' }
  ]
}
```

### Add Images
1. Create `src/assets/images/` folder
2. Add your cover images and gallery images
3. Update paths in `journal-entries.ts`

### Customize Theme
Edit `src/styles.scss` to change colors:

```scss
:root {
  --accent-primary: #e74c3c;  /* Main color */
  --text-primary: #2c3e50;     /* Text color */
  --bg-primary: #fafafa;       /* Background */
}

body[data-theme='night'] {
  --accent-primary: #ff6b6b;   /* Dark theme main */
  --text-primary: #ecf0f1;     /* Dark theme text */
  --bg-primary: #1a1a1a;       /* Dark theme bg */
}
```

### Update Contact Links
In `src/app/components/contact/contact.component.html`, replace:
- `your-email@example.com` → Your actual email
- GitHub link → Your GitHub profile
- LinkedIn link → Your LinkedIn profile
- Twitter link → Your Twitter profile

## 🚀 Deployment

### Netlify
```bash
npm run build
# Drag dist/ folder to Netlify
```

### Vercel
```bash
# Connect GitHub repo to Vercel
# Push changes to trigger auto-deployment
```

### GitHub Pages
```bash
npm run build -- --base-href="/travel-journal/"
# Deploy dist/ to gh-pages branch
```

## 🔧 Available Scripts

```bash
npm start              # Start dev server (ng serve)
npm run build          # Production build
npm run lint           # Run linter
npm run test           # Run tests
npm run preview        # Preview production build locally
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px  
- **Desktop**: 768px - 1024px
- **Large**: > 1024px

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators for all interactive elements
- Skip to main content link
- High color contrast ratios
- Alt text on all images

## 🎨 Theme System

The app uses CSS variables for theming. Toggle between day/night mode using the theme button in the header.

### Day Theme
- Light backgrounds
- Dark text
- Red accent color

### Night Theme
- Dark backgrounds
- Light text
- Bright red accent color

## 📚 File Organization

```
src/
├── app/
│   ├── core/              # Services, models, guards
│   ├── data/              # Static data
│   ├── animations/        # Angular animations
│   ├── components/        # Reusable components
│   ├── pages/             # Page containers
│   ├── shared/            # Shared utilities
│   ├── app.component.*    # Root component
│   ├── app.module.ts      # Module config
│   └── app-routing.module.ts # Routes
├── assets/                # Static assets (images, etc)
├── styles.scss            # Global styles
└── main.ts               # Bootstrap
```

## 🐛 Troubleshooting

### Images Not Showing?
- Check file paths in `journal-entries.ts`
- Verify images exist in `src/assets/images/`
- Clear browser cache (Ctrl+Shift+Delete)

### Theme Not Working?
- Check localStorage for 'theme' key
- Clear localStorage: `localStorage.clear()`
- Refresh page

### Build Errors?
```bash
npm install  # Reinstall dependencies
ng build     # Try building again
```

## 📖 Documentation

See README.md for:
- Complete feature list
- Technologies used
- Advanced customization
- Future enhancement ideas

---

**Happy Building! 🚀**

