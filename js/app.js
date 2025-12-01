// ============================================
// ShoreSquad - Main Application JavaScript
// Interactive features: Map, Weather, Crew Management
// ============================================

// ============================================
// State Management
// ============================================

const ShoreSquad = {
    state: {
        userLocation: null,
        crews: [],
        cleanups: [],
        userStats: {
            cleanupsAttended: 0,
            crewMembers: 0,
            trashCollected: 0,
            carbonOffset: 0
        }
    },

    // ============================================
    // Initialization
    // ============================================

    init() {
        this.initMap();
        this.initWeather();
        this.initEventListeners();
        this.loadFromLocalStorage();
        this.updateStats();
        console.log('🌊 ShoreSquad initialized successfully!');
    },

    // ============================================
    // Map Functionality
    // ============================================

    map: null,
    markers: [],

    initMap() {
        if (typeof L === 'undefined') {
            console.error('Leaflet library not loaded');
            return;
        }

        // Default location (San Diego, CA - famous beach cleanup destination)
        const defaultLocation = [32.7157, -117.1611];

        this.map = L.map('map').setView(defaultLocation, 12);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
            className: 'map-tiles'
        }).addTo(this.map);

        // Add sample cleanups
        this.addSampleCleanups();

        // Get user location
        this.getUserLocation();
    },

    getUserLocation() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    this.state.userLocation = [latitude, longitude];

                    // Add user marker
                    L.marker(this.state.userLocation, {
                        icon: L.divIcon({
                            html: '📍',
                            iconSize: [32, 32],
                            className: 'user-marker'
                        })
                    }).addTo(this.map)
                     .bindPopup('<strong>Your Location</strong>');

                    this.map.setView(this.state.userLocation, 13);
                },
                (error) => {
                    console.log('Geolocation denied. Using default location.', error);
                }
            );
        }
    },

    addSampleCleanups() {
        const cleanups = [
            { 
                lat: 32.7157, 
                lng: -117.1611, 
                name: 'Pacific Beach Cleanup', 
                date: '2025-12-15',
                time: '10:00 AM',
                crew: 'Ocean Guardians',
                attendees: 24
            },
            { 
                lat: 32.7260, 
                lng: -117.2277, 
                name: 'Mission Beach Revival', 
                date: '2025-12-16',
                time: '2:00 PM',
                crew: 'Wave Riders',
                attendees: 18
            },
            { 
                lat: 32.6401, 
                lng: -117.0842, 
                name: 'Silver Strand Sweep', 
                date: '2025-12-17',
                time: '9:00 AM',
                crew: 'Beach Buddies',
                attendees: 32
            }
        ];

        cleanups.forEach(cleanup => {
            const marker = L.marker([cleanup.lat, cleanup.lng], {
                icon: L.divIcon({
                    html: '🌊',
                    iconSize: [40, 40],
                    className: 'cleanup-marker'
                })
            }).addTo(this.map);

            const popupContent = `
                <div class="popup-content">
                    <h4>${cleanup.name}</h4>
                    <p><strong>Crew:</strong> ${cleanup.crew}</p>
                    <p><strong>Date:</strong> ${cleanup.date}</p>
                    <p><strong>Time:</strong> ${cleanup.time}</p>
                    <p><strong>Attendees:</strong> ${cleanup.attendees}</p>
                    <button onclick="ShoreSquad.joinCleanup('${cleanup.name}')" class="cta-button" style="width: 100%; margin-top: 0.5rem;">
                        Join Cleanup
                    </button>
                </div>
            `;

            marker.bindPopup(popupContent);
            this.markers.push(marker);
            this.state.cleanups.push(cleanup);
        });
    },

    joinCleanup(cleanupName) {
        alert(`✨ You've joined "${cleanupName}"! Check your notifications for details.`);
        this.state.userStats.cleanupsAttended++;
        this.updateStats();
    },

    locateUser() {
        if (this.state.userLocation) {
            this.map.setView(this.state.userLocation, 14);
        } else {
            alert('📍 Fetching your location...');
            this.getUserLocation();
        }
    },

    refreshCleanups() {
        alert('🔄 Cleanups refreshed! New events loaded.');
        // In production, this would fetch from an API
    },

    // ============================================
    // Weather Functionality
    // ============================================

    initWeather() {
        this.fetchWeatherData();
    },

    async fetchWeatherData() {
        try {
            // Using Open-Meteo free weather API (no key required)
            const defaultLat = 32.7157;
            const defaultLng = -117.1611;

            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${defaultLat}&longitude=${defaultLng}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&timezone=America/Los_Angeles`
            );

            const data = await response.json();
            this.displayWeather(data.current);
        } catch (error) {
            console.error('Weather fetch error:', error);
            this.displayWeatherError();
        }
    },

    displayWeather(weatherData) {
        const weatherDisplay = document.getElementById('weather-display');
        const temp = Math.round(weatherData.temperature_2m);
        const humidity = weatherData.relative_humidity_2m;
        const windSpeed = Math.round(weatherData.wind_speed_10m);
        const weatherCode = weatherData.weather_code;

        const weatherDescription = this.getWeatherDescription(weatherCode);
        const weatherEmoji = this.getWeatherEmoji(weatherCode);

        const html = `
            <div class="weather-details">
                <p style="font-size: 3rem; margin: 0;">${weatherEmoji}</p>
                <p><strong>Temperature:</strong> ${temp}°F</p>
                <p><strong>Condition:</strong> ${weatherDescription}</p>
                <p><strong>Humidity:</strong> ${humidity}%</p>
                <p><strong>Wind Speed:</strong> ${windSpeed} mph</p>
                <p style="margin-top: 1rem; color: #00C9A7; font-weight: 600;">
                    ✅ Good conditions for beach cleanup!
                </p>
            </div>
        `;

        weatherDisplay.innerHTML = html;
    },

    displayWeatherError() {
        const weatherDisplay = document.getElementById('weather-display');
        weatherDisplay.innerHTML = `
            <p>Unable to load weather data. Please try again later.</p>
            <p style="font-size: 0.9rem; color: #999;">Showing cached conditions...</p>
        `;
    },

    getWeatherDescription(code) {
        const descriptions = {
            0: 'Clear Sky',
            1: 'Mostly Clear',
            2: 'Partly Cloudy',
            3: 'Overcast',
            45: 'Foggy',
            48: 'Depositing Rime Fog',
            51: 'Light Drizzle',
            53: 'Moderate Drizzle',
            55: 'Dense Drizzle',
            61: 'Slight Rain',
            63: 'Moderate Rain',
            65: 'Heavy Rain',
            71: 'Slight Snow',
            73: 'Moderate Snow',
            75: 'Heavy Snow',
            80: 'Slight Rain Showers',
            81: 'Moderate Rain Showers',
            82: 'Violent Rain Showers',
            85: 'Slight Snow Showers',
            86: 'Heavy Snow Showers',
            95: 'Thunderstorm',
            96: 'Thunderstorm with Hail',
            99: 'Thunderstorm with Heavy Hail'
        };
        return descriptions[code] || 'Unknown';
    },

    getWeatherEmoji(code) {
        if (code === 0) return '☀️';
        if (code <= 2) return '🌤️';
        if (code === 3) return '☁️';
        if (code <= 48) return '🌫️';
        if (code <= 67) return '🌧️';
        if (code <= 86) return '❄️';
        return '⛈️';
    },

    // ============================================
    // Crew Management
    // ============================================

    openCrewModal() {
        const modal = document.getElementById('crew-modal');
        modal.classList.add('active');
    },

    closeCrewModal() {
        const modal = document.getElementById('crew-modal');
        modal.classList.remove('active');
    },

    createCrew(name, description) {
        const crew = {
            id: Date.now(),
            name,
            description,
            members: [{ name: 'You', role: 'Founder', avatar: '👤' }],
            createdDate: new Date().toLocaleDateString()
        };

        this.state.crews.push(crew);
        this.renderCrewList();
        this.updateStats();
        this.saveToLocalStorage();
        this.closeCrewModal();

        alert(`🎉 Crew "${name}" created successfully!`);
    },

    renderCrewList() {
        const crewList = document.getElementById('crew-list');

        if (this.state.crews.length === 0) {
            crewList.innerHTML = '<p class="empty-state">No crews yet. Create or join one to get started!</p>';
            return;
        }

        const html = this.state.crews.map(crew => `
            <div class="crew-card">
                <h3>${crew.name}</h3>
                <p>${crew.description}</p>
                <p style="font-size: 0.9rem; color: #999;">
                    <strong>Members:</strong> ${crew.members.length}
                </p>
                <p style="font-size: 0.9rem; color: #999;">
                    <strong>Founded:</strong> ${crew.createdDate}
                </p>
                <button class="action-button" onclick="ShoreSquad.viewCrew(${crew.id})" style="width: 100%; margin-right: 0; margin-top: 1rem;">
                    View Crew
                </button>
            </div>
        `).join('');

        crewList.innerHTML = html;
    },

    viewCrew(crewId) {
        const crew = this.state.crews.find(c => c.id === crewId);
        if (crew) {
            alert(`👥 ${crew.name}\n\nMembers: ${crew.members.length}\n\nDescription: ${crew.description}`);
        }
    },

    // ============================================
    // Statistics & Impact
    // ============================================

    updateStats() {
        const stats = this.state.userStats;

        document.getElementById('cleanups-count').textContent = stats.cleanupsAttended;
        document.getElementById('crew-count').textContent = this.state.crews.length + 1; // +1 for user
        document.getElementById('trash-count').textContent = (stats.trashCollected || 0).toFixed(0);
        document.getElementById('carbon-count').textContent = (stats.trashCollected * 0.5).toFixed(1); // Estimation

        // Animate stat numbers
        this.animateNumbers();
    },

    animateNumbers() {
        const numbers = document.querySelectorAll('.stat-number');
        numbers.forEach(num => {
            num.style.animation = 'none';
            setTimeout(() => {
                num.style.animation = 'slideUp 0.3s ease';
            }, 10);
        });
    },

    // ============================================
    // Event Listeners
    // ============================================

    initEventListeners() {
        // Navigation
        document.addEventListener('DOMContentLoaded', () => {
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');

            if (hamburger) {
                hamburger.addEventListener('click', () => {
                    navMenu.classList.toggle('active');
                    hamburger.setAttribute('aria-expanded',
                        hamburger.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'
                    );
                });
            }

            // Close menu on link click
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                });
            });
        });

        // Map controls
        const locateBtn = document.getElementById('locate-btn');
        const refreshBtn = document.getElementById('refresh-btn');

        if (locateBtn) locateBtn.addEventListener('click', () => this.locateUser());
        if (refreshBtn) refreshBtn.addEventListener('click', () => this.refreshCleanups());

        // CTA button
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                const mapSection = document.getElementById('map');
                mapSection.scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Crew creation
        const createCrewBtn = document.getElementById('create-crew-btn');
        const crewForm = document.getElementById('crew-form');
        const closeModal = document.querySelector('.close');

        if (createCrewBtn) createCrewBtn.addEventListener('click', () => this.openCrewModal());
        if (closeModal) closeModal.addEventListener('click', () => this.closeCrewModal());

        if (crewForm) {
            crewForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('crew-name').value;
                const description = document.getElementById('crew-description').value;
                this.createCrew(name, description);
                crewForm.reset();
            });
        }

        // Close modal on background click
        const modal = document.getElementById('crew-modal');
        if (modal) {
            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeCrewModal();
                }
            });
        }

        // Join crew button
        const joinCrewBtn = document.getElementById('join-crew-btn');
        if (joinCrewBtn) {
            joinCrewBtn.addEventListener('click', () => {
                const crewCode = prompt('Enter crew code to join:');
                if (crewCode) {
                    alert(`🎉 Crew code "${crewCode}" submitted! You'll be added shortly.`);
                }
            });
        }
    },

    // ============================================
    // Local Storage Persistence
    // ============================================

    saveToLocalStorage() {
        try {
            localStorage.setItem('shoresquad-data', JSON.stringify(this.state));
            console.log('💾 Data saved to local storage');
        } catch (error) {
            console.error('LocalStorage save error:', error);
        }
    },

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('shoresquad-data');
            if (saved) {
                const data = JSON.parse(saved);
                this.state.crews = data.crews || [];
                this.state.userStats = data.userStats || this.state.userStats;
                this.renderCrewList();
                console.log('📖 Data loaded from local storage');
            }
        } catch (error) {
            console.error('LocalStorage load error:', error);
        }
    },

    // ============================================
    // Service Worker Registration (PWA)
    // ============================================

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js').catch(error => {
                console.log('Service Worker registration failed:', error);
            });
        }
    }
};

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    ShoreSquad.init();
    ShoreSquad.registerServiceWorker();
});

// ============================================
// Performance Optimization: Lazy Loading
// ============================================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}
