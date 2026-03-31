# React Website with Tailwind CSS

A modern, responsive React website built with Vite, Tailwind CSS, and scroll-based animations.

## Features

- **React 18** with functional components and hooks
- **Tailwind CSS** for styling
- **Fully responsive** design (mobile, tablet, desktop, large screens)
- **Smooth scroll animations** (fade-in, slide, parallax effects)
- **Semantic component structure** (Layout, Sections, reusable UI components)
- **Static dummy data** (no APIs or backend)
- **Performance-optimized** animations using Intersection Observer API

## Project Structure

```
react-website/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── AnimatedSection.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Container.jsx
│   │   │   ├── Section.jsx
│   │   │   └── SectionTitle.jsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   └── sections/        # Page sections
│   │       ├── Hero.jsx
│   │       ├── Features.jsx
│   │       ├── About.jsx
│   │       ├── Services.jsx
│   │       ├── Testimonials.jsx
│   │       └── Contact.jsx
│   ├── data/                # Static data files
│   │   ├── navigation.js
│   │   ├── hero.js
│   │   ├── features.js
│   │   ├── about.js
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── contact.js
│   │   └── footer.js
│   ├── hooks/               # Custom hooks
│   │   ├── useScrollAnimation.js
│   │   └── useParallax.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Replacing Dummy Data

All data is stored in `src/data/` as JavaScript objects. Simply modify these files to update content:

- `navigation.js` - Header menu items
- `hero.js` - Hero section content
- `features.js` - Features list
- `about.js` - About section content
- `services.js` - Services offerings
- `testimonials.js` - Customer testimonials
- `contact.js` - Contact information and form fields
- `footer.js` - Footer links and social media

### Styling

All styling uses Tailwind CSS utility classes. No inline styles or CSS files needed (except `index.css` for Tailwind directives).

To customize colors, animations, or other design tokens, edit `tailwind.config.js`.

### Animations

The project includes two custom hooks for animations:

- `useScrollAnimation` - Triggers animations when elements enter viewport
- `useParallax` - Creates parallax scrolling effects

Adjust animation timing and easing in the component styles or Tailwind config.

## Components

### Reusable UI Components

- **AnimatedSection** - Wrapper for scroll-based animations
- **Button** - Primary and secondary button styles
- **Card** - Card container with hover effects
- **Container** - Max-width container with responsive padding
- **Section** - Full-width section wrapper
- **SectionTitle** - Consistent section titles with animations

### Layout Components

- **Header** - Fixed navigation with mobile menu
- **Footer** - Multi-column footer with social links
- **Layout** - Main layout wrapper

### Section Components

- **Hero** - Hero section with CTA buttons
- **Features** - Feature grid with icons
- **About** - About content with stats
- **Services** - Services list with highlights
- **Testimonials** - Customer testimonial cards
- **Contact** - Contact form and information

## Performance

- Uses Intersection Observer API for scroll animations (no scroll event listeners)
- CSS transitions for smooth animations
- Lightweight and optimized for fast loading
- No external animation libraries

## Browser Support

Modern browsers with ES6+ support:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
