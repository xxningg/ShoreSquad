# ShoreSquad Quick Start Guide

## 🚀 Launch in 30 Seconds

### Option 1: Live Server (Recommended)
1. Install **Live Server** extension in VS Code
   - Open Extensions (Ctrl+Shift+X)
   - Search "Live Server"
   - Click Install

2. Right-click `index.html` → **Open with Live Server**

3. Browser opens at `http://localhost:5500` ✨

### Option 2: Python Built-in Server
```bash
cd ShoreSquad
python -m http.server 8000
# Visit http://localhost:8000
```

### Option 3: Node HTTP Server
```bash
npm install -g http-server
http-server
# Visit http://localhost:8080
```

---

## 📋 What You Get

✅ **HTML5 Boilerplate** - Semantic, accessible markup
✅ **Brand-Aligned CSS** - Ocean blue, sand gold, sea green palette
✅ **Interactive JavaScript** - Map, weather, crew management
✅ **Git Repository** - Version control ready
✅ **Live Server Config** - Hot reload development
✅ **Responsive Design** - Mobile-first (480px to 4K)
✅ **Accessibility Features** - WCAG 2.1 AA compliant

---

## 🎨 Brand Colors (CSS Variables)

Copy and paste anywhere in CSS:

```css
--primary-blue: #0077BE        /* Ocean, trust */
--secondary-gold: #F4A000      /* Energy, warmth */
--accent-green: #00C9A7        /* Growth, sustainability */
--alert-red: #FF6B6B           /* Urgency */
--dark-charcoal: #1A1A1A       /* Text, dark */
--light-white: #FFFFFF         /* Background */
--light-gray: #F5F5F5          /* Subtle backgrounds */
```

---

## 💻 JavaScript Modules

### ShoreSquad.state
Main application state object:
```javascript
ShoreSquad.state = {
  userLocation: [lat, lng],
  crews: [],
  cleanups: [],
  userStats: { cleanupsAttended, crewMembers, trashCollected, carbonOffset }
}
```

### Key Methods
```javascript
ShoreSquad.init()                    // Initialize app
ShoreSquad.initMap()                 // Setup Leaflet map
ShoreSquad.fetchWeatherData()        // Get weather via API
ShoreSquad.createCrew(name, desc)    // Create crew
ShoreSquad.updateStats()             // Refresh statistics
ShoreSquad.saveToLocalStorage()      // Persist data
```

---

## 🗺️ Interactive Features

### Map
- **Click markers** to see cleanup details
- **📍 My Location** button to center on your position
- **🔄 Refresh** to reload nearby events
- Uses **Leaflet.js** + **OpenStreetMap**

### Weather
- Real-time coastal conditions
- Temperature, humidity, wind speed
- Visual emoji indicators (☀️ 🌤️ 🌧️ ⛈️)
- Uses **Open-Meteo free API** (no key needed)

### Crew Management
- **Create crews** with name & description
- **Join existing crews** with code
- Track members and impact
- Data saved to browser (localStorage)

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile Small | < 480px | 1 column, stacked |
| Mobile | 480-767px | 1 column |
| Tablet | 768-1023px | 2 columns |
| Desktop | 1024px+ | 3+ columns |

---

## 🎯 Key Sections

| Section | Purpose | File |
|---------|---------|------|
| Hero | Eye-catching intro | index.html:line 47 |
| Map | Find cleanup events | index.html:line 56 |
| Weather | Coastal conditions | index.html:line 72 |
| Crew | Social features | index.html:line 91 |
| Impact | Statistics & tracking | index.html:line 110 |
| Footer | Legal & links | index.html:line 130 |

---

## 🔧 Customization Examples

### Change Primary Color
In `css/styles.css`:
```css
:root {
    --primary-blue: #YOUR_HEX_CODE;  /* Change this */
}
```

### Add New Section
In `index.html`:
```html
<section id="new-section">
    <h2>New Feature</h2>
    <p>Content here...</p>
</section>
```

### Add Event Listener
In `js/app.js`:
```javascript
const element = document.getElementById('my-element');
element.addEventListener('click', () => {
    console.log('Clicked!');
});
```

---

## 📊 Performance Checklist

- ✅ No jQuery or heavy frameworks
- ✅ Lazy loading ready
- ✅ Service Worker compatible (PWA)
- ✅ CSS variables for easy theming
- ✅ Optimized animations
- ✅ Accessible to all users

---

## 🚨 Debugging Tips

### In Browser DevTools (F12)
1. **Console tab** - Check for JavaScript errors
2. **Network tab** - Monitor API calls
3. **Application tab** - View localStorage data
4. **Elements tab** - Inspect HTML structure

### Check Geolocation
```javascript
navigator.geolocation.getCurrentPosition(
  pos => console.log(pos.coords),
  err => console.error(err)
)
```

### Test Weather API
Visit in browser:
```
https://api.open-meteo.com/v1/forecast?latitude=32.7157&longitude=-117.1611&current=temperature_2m,weather_code
```

---

## 📦 Git Commands Cheat Sheet

```bash
# View status
git status

# Stage changes
git add .

# Commit with message
git commit -m "Your message"

# View history
git log --oneline

# Create branch
git branch feature-name
git checkout feature-name

# Merge branch
git checkout main
git merge feature-name

# Push to remote (after setup)
git push origin main
```

---

## 🌐 Deploy Options

### Vercel (1 click)
- Push to GitHub
- Connect repo to Vercel
- Auto-deploys on git push

### Netlify
- Connect GitHub repo
- Free SSL, custom domains
- Form submission handling

### GitHub Pages
- Push to `gh-pages` branch
- Enable in repo settings
- Free hosting

---

## 📞 Next Steps

1. **Explore the code** - Read comments in HTML, CSS, JS
2. **Modify colors** - Use CSS variables to rebrand
3. **Add features** - Extend JavaScript modules
4. **Test mobile** - Use Chrome DevTools (F12 → mobile icon)
5. **Deploy** - Choose a platform above
6. **Share** - Send link to team/friends

---

## 🎓 Learning Resources

- **Leaflet.js**: https://leafletjs.com/
- **Open-Meteo**: https://open-meteo.com/
- **HTML5 Accessibility**: https://www.w3.org/WAI/WCAG21/quickref/
- **CSS Grid**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- **JavaScript ES6+**: https://javascript.info/

---

## 💡 Pro Tips

- **Live Reload**: Save any file → page auto-refreshes
- **Inspect Element**: Right-click any element → Inspect
- **Responsive Design Mode**: Ctrl+Shift+M (Chrome)
- **Dark Mode Support**: Add `@media (prefers-color-scheme: dark)` to CSS
- **Progressive Web App**: Add manifest.json for installability

---

## 🎉 You're Ready!

Your ShoreSquad website is fully set up and ready to customize.

**Happy coding! 🌊**

---

*Questions? Check README.md for detailed documentation.*
