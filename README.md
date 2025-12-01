# 🌊 ShoreSquad - Beach Cleanup, Made Social

## Project Overview

ShoreSquad is a modern web application that mobilizes young people to clean beaches by combining interactive mapping, real-time weather tracking, and social crew management. The platform makes eco-action fun, connected, and easily accessible.

**One-Line Pitch:** Rally your crew, track weather, and hit the next beach cleanup with our dope map app!

---

## 🎨 Brand Identity

### Color Palette
- **Ocean Blue** (`#0077BE`) - Primary color, trust and environmental connection
- **Sand Gold** (`#F4A000`) - Secondary, energy and warmth
- **Sea Green** (`#00C9A7`) - Accent, growth and sustainability
- **Coral Red** (`#FF6B6B`) - Alerts and urgency
- **Dark Charcoal** (`#1A1A1A`) & **White** (`#FFFFFF`) - Neutrals

### Visual Identity
- Modern, youthful aesthetic aligned with Gen Z values
- Nature-inspired emojis and icons
- Gradient overlays combining ocean and environmental themes
- Mobile-first responsive design

---

## ✨ Key Features

### 1. **Interactive Map**
- Real-time beach cleanup event locations
- Integration with Leaflet.js for mapping
- Geolocation services to find nearby cleanups
- Click-to-join functionality
- Sample events pre-loaded for demonstration

### 2. **Weather Integration**
- Real-time coastal weather data via Open-Meteo API
- Temperature, humidity, wind speed tracking
- Visual weather emoji indicators
- Alert system for hazardous conditions
- No API key required (free service)

### 3. **Crew Management**
- Create and manage beach cleanup crews
- Invite and manage crew members
- Track crew contributions
- Social features for team engagement
- Local storage persistence

### 4. **Impact Dashboard**
- Track personal cleanup statistics
- Monitor trash collected
- Calculate carbon offset impact
- Gamification elements (future expansion)
- Real-time stat updates

### 5. **Responsive Design**
- Mobile-first approach (480px, 768px, 1024px breakpoints)
- Touch-friendly buttons (48px minimum for accessibility)
- Hamburger menu for mobile navigation
- Optimized for all screen sizes

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Modern features: CSS Grid, Flexbox, CSS Variables, Animations
- **JavaScript (Vanilla)** - No framework dependencies for lightweight performance
- **Leaflet.js** - Open-source mapping library
- **Open-Meteo API** - Free weather data (no authentication)

### Development Tools
- **Live Server** - Local development with hot reload
- **Git** - Version control with .gitignore configuration
- **VS Code** - Recommended editor with Live Server extension

### Performance Features
- Lazy loading for images
- Service Worker support (PWA ready)
- Local storage for data persistence
- Optimized bundle size (no heavy frameworks)
- CSS minification-ready

---

## 📂 Project Structure

```
ShoreSquad/
├── index.html           # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css      # Complete styling with accessibility
├── js/
│   └── app.js          # Main application logic
├── assets/             # Images, icons, media (ready for expansion)
├── .vscode/
│   ├── settings.json   # Live Server configuration
│   └── launch.json     # Debugger configuration
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (optional, for package management)
- VS Code with Live Server extension
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd ShoreSquad
   ```

2. **Open with Live Server:**
   - Right-click `index.html`
   - Select "Open with Live Server"
   - Browser opens at `http://localhost:5500`

3. **Alternative: Manual setup**
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

### Development Workflow

1. **Edit files** - Save changes trigger Live Server refresh
2. **Monitor console** - Check browser DevTools for logs
3. **Test responsiveness** - Use DevTools device emulation
4. **Commit changes** - Use git commands to version control

---

## 💡 JavaScript Features & Interactivity

### State Management
- Centralized state object in `ShoreSquad.state`
- Local storage persistence for crew data
- Real-time stat updates

### Key Functions

#### Map Management
```javascript
ShoreSquad.initMap()        // Initialize Leaflet map
ShoreSquad.getUserLocation()// Get user's GPS coordinates
ShoreSquad.addSampleCleanups() // Load demo cleanup events
ShoreSquad.locateUser()     // Center map on user
```

#### Weather Integration
```javascript
ShoreSquad.fetchWeatherData()  // Async weather API call
ShoreSquad.displayWeather()    // Render weather UI
ShoreSquad.getWeatherDescription() // Weather code mapping
```

#### Crew Management
```javascript
ShoreSquad.createCrew()      // Create new crew
ShoreSquad.renderCrewList()  // Display crews
ShoreSquad.joinCleanup()     // Join event
```

#### Performance
```javascript
ShoreSquad.registerServiceWorker() // PWA offline support
Lazy loading with IntersectionObserver
```

---

## ♿ Accessibility & UX Principles

### WCAG 2.1 AA Compliance
- ✅ Semantic HTML (`<header>`, `<nav>`, `<section>`, `<footer>`)
- ✅ ARIA labels for interactive elements
- ✅ Color contrast ratios (4.5:1 for text)
- ✅ Keyboard navigation support
- ✅ Focus visible indicators (gold outline)

### UX Design Principles
- **Mobile-First**: Start with mobile, enhance for desktop
- **Progressive Enhancement**: Works without JavaScript
- **Performance**: Fast load times, minimal dependencies
- **Accessibility**: Inclusive design for all users
- **Visual Hierarchy**: Clear CTAs and navigation
- **Consistency**: Unified design system with CSS variables

### Features
- High contrast mode support (`@media prefers-contrast`)
- Reduced motion preference (`@media prefers-reduced-motion`)
- Touch-friendly button sizes (48px x 48px minimum)
- Readable typography (16px base, 1.6 line-height)
- Clear focus indicators for keyboard users
- Aria live regions for dynamic content

---

## 📊 Future Enhancements

### Phase 2
- [ ] User authentication (Firebase/Auth0)
- [ ] Real-time notifications (Push API)
- [ ] Image gallery uploads
- [ ] Leaderboards and achievements
- [ ] Social media integration

### Phase 3
- [ ] Backend API (Node.js/Express)
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] Admin panel for event management

### Phase 4
- [ ] Mobile app (React Native/Flutter)
- [ ] Offline-first PWA
- [ ] Advanced filtering and search
- [ ] Integration with environmental APIs
- [ ] Partnerships and sponsorships

---

## 🔧 Configuration Files

### `.vscode/settings.json`
Live Server configuration:
- Port: 5500
- Full reload enabled
- Custom browser settings

### `.vscode/launch.json`
Debugger configuration for Chrome DevTools

### `.gitignore`
Excludes:
- `node_modules/`
- `.DS_Store`
- Environment files
- IDE configuration

---

## 📝 Git Workflow

### Initial Setup
```bash
git init
git config user.name "Your Name"
git config user.email "your@email.com"
```

### Making Changes
```bash
git add .
git commit -m "Descriptive commit message"
git log --oneline  # View commit history
```

### Branching (Recommended)
```bash
git branch feature/crew-invites
git checkout feature/crew-invites
# Make changes
git add .
git commit -m "Add crew invite system"
git checkout main
git merge feature/crew-invites
```

---

## 📱 Responsive Breakpoints

```css
Desktop:  1024px and up (3-column layouts)
Tablet:   768px - 1023px (2-column layouts)
Mobile:   480px - 767px (1-column layouts)
Small:    < 480px (adjusted font sizes, stacked buttons)
```

---

## 🌐 Deployment Options

### Vercel (Recommended)
```bash
vercel
# Automatic deployment on git push
```

### GitHub Pages
```bash
# Push to gh-pages branch
# Enable in repository settings
```

### Netlify
- Connect GitHub repo
- Auto-deploy on push
- Free SSL certificate

### Traditional Hosting
- Upload files via FTP/SSH
- Requires HTTPS for geolocation
- CDN for asset delivery

---

## 📞 Support & Feedback

For issues, suggestions, or contributions:
1. Create an issue with detailed description
2. Fork and submit pull requests
3. Follow the existing code style
4. Add tests for new features

---

## 📄 License

ShoreSquad © 2025. All rights reserved.

---

## 🙏 Acknowledgments

- **Leaflet.js** - Open-source mapping library
- **Open-Meteo** - Free weather API
- **OpenStreetMap** - Tile providers
- Community contributors and testers

---

## 🌊 Join ShoreSquad Today!

Rally your crew. Clean our beaches. Make a difference.

**Live Demo:** [Visit ShoreSquad](http://localhost:5500)

---

*Last Updated: December 2025*
*Version: 1.0.0 - Initial Release*
