# Amy Hansen - Leadership Development Portfolio

A breathtaking, professional portfolio website showcasing Amy Hansen's 16+ years of expertise in leadership development, training facilitation, and organizational excellence.

## 🌟 Features

### Core Components

1. **Hero Section**
   - Full-height impactful introduction with animated background
   - Professional headshot placeholder
   - Clear value proposition and CTAs
   - Smooth scroll to timeline functionality

2. **Metrics Bar**
   - At-a-glance statistics (16+ years, Top 10%, National Level, #1 Ranked)
   - Icon-based visual representation
   - Staggered animations on scroll

3. **Interactive Career Timeline** ⭐
   - Vertical timeline with clickable job nodes
   - Expanding impact panels with detailed achievements
   - Desktop: Side-by-side layout
   - Mobile: Stacked responsive layout
   - Smooth Framer Motion animations

4. **Skills & Expertise Showcase**
   - Three categorized skill sections:
     - Leadership Strategy
     - Training Facilitation
     - Instructional Design
   - Visual pill badges with icons
   - Hover effects and smooth transitions

5. **Testimonials Carousel**
   - Auto-rotating professional endorsements
   - Manual navigation controls
   - Dot indicators for current slide
   - Elegant quote presentation

6. **About Me Section**
   - Secondary photo placeholder
   - Compelling biographical narrative
   - Core values grid with icons
   - Warmth and professionalism balance

7. **Contact & Footer**
   - Functional contact form with success state
   - Direct email and LinkedIn links
   - Professional footer with quick links
   - Fully responsive design

## 🎨 Design System

### Color Palette

- **Primary (Electric Teal)**: `#0ea5e9` - Used for CTAs, highlights, and interactive elements
- **Accent (Muted Gold)**: `#d97706` - Used for secondary emphasis and visual interest
- **Neutral Base (Deep Slate)**: `#0f172a` to `#1e293b` - Professional dark background
- **Text**: White and neutral grays for excellent readability

### Typography

- **Display Font**: Plus Jakarta Sans (headings, hero text)
- **Body Font**: Inter (all content, UI elements)
- **Hierarchy**: Clear distinction between display, heading, and body sizes
- **White Space**: Generous spacing for premium feel

### Animations

- **Framer Motion**: Sophisticated scroll-triggered animations
- **Hover States**: Subtle scale and color transitions
- **Timeline Interactions**: Smooth expand/collapse panels
- **Background Effects**: Gentle floating gradient elements

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```
   The site will open at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```
   Optimized files will be in the `build/` directory

## 📁 Project Structure

```
amy-hansen-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero section with headshot
│   │   ├── MetricsBar.jsx     # Key statistics display
│   │   ├── Timeline.jsx       # Interactive career timeline
│   │   ├── Skills.jsx         # Skills showcase
│   │   ├── Testimonials.jsx   # Carousel component
│   │   ├── About.jsx          # About Me section
│   │   ├── Contact.jsx        # Contact form
│   │   └── Footer.jsx         # Site footer
│   ├── App.jsx                # Main application
│   ├── index.js               # Entry point
│   └── index.css              # Global styles
├── tailwind.config.js         # Tailwind customization
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies
```

## 🎯 Key Implementation Details

### Interactive Timeline

The centerpiece feature uses:
- **State Management**: Track selected job with `useState`
- **Conditional Rendering**: Show/hide impact panels
- **Animations**: Framer Motion's `AnimatePresence` for smooth transitions
- **Responsive Design**: Different layouts for mobile vs desktop
- **Click Handlers**: Toggle job details on node/card clicks

### Component Architecture

Each section is a self-contained React component:
- **Modular**: Easy to update individual sections
- **Reusable**: Icons and patterns can be extracted
- **Maintainable**: Clear separation of concerns
- **Accessible**: Semantic HTML and ARIA labels

### Performance Optimizations

- **Lazy Loading**: Animations trigger on viewport entry
- **Optimized Assets**: Icons via lucide-react (tree-shakeable)
- **Minimal Dependencies**: Only essential libraries
- **Production Build**: Optimized and minified

## 🖼️ Customization Guide

### Adding Real Images

Replace placeholders in:

1. **Hero Section** (`src/components/Hero.jsx`):
   ```jsx
   <img src="/path-to-headshot.jpg" alt="Amy Hansen" className="w-full h-full object-cover" />
   ```

2. **About Section** (`src/components/About.jsx`):
   ```jsx
   <img src="/path-to-about-photo.jpg" alt="Amy Hansen - About" className="w-full h-full object-cover" />
   ```

### Connecting Contact Form

Update the `handleSubmit` function in `src/components/Contact.jsx` to integrate with:
- Email services (EmailJS, SendGrid, etc.)
- Backend API
- Form handling services (Formspree, Netlify Forms)

### Updating Content

All content is embedded in the component files:
- **Timeline data**: `src/components/Timeline.jsx` (timelineData array)
- **Skills**: `src/components/Skills.jsx` (skillCategories array)
- **Testimonials**: `src/components/Testimonials.jsx` (testimonials array)

### Changing Colors

Modify `tailwind.config.js`:
```javascript
colors: {
  primary: { ... },  // Change teal to your preferred color
  accent: { ... },   // Change gold to your preferred accent
}
```

## 📱 Responsive Design

- **Mobile-first approach**: Optimized for all screen sizes
- **Breakpoints**: Tailwind's default breakpoints (sm, md, lg, xl, 2xl)
- **Touch-friendly**: Adequate tap targets for mobile users
- **Performance**: Optimized animations for mobile devices

## 🛠️ Technologies Used

- **React 18**: Modern UI framework
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Advanced animations
- **Lucide React**: Beautiful icon library
- **Google Fonts**: Inter & Plus Jakarta Sans

## 📄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📧 Contact

For questions or customization requests, reach out to Amy Hansen:
- Email: amytracyhansen@gmail.com
- LinkedIn: [Amy Hansen](https://www.linkedin.com/in/amy-hansen-16b3a699/)

## 📝 License

© 2024 Amy Hansen. All rights reserved.

---

Built with ❤️ for leadership excellence
