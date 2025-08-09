// Interactive Globe JavaScript
class InteractiveGlobe {
    constructor() {
        this.width = 800;
        this.height = 600;
        this.scale = 200;
        this.rotation = { x: 0, y: 0, z: 0 };
        this.autoRotate = false;
        this.rotationSpeed = 0.5;
        
        this.projection = d3.geoOrthographic()
            .scale(this.scale)
            .translate([this.width / 2, this.height / 2])
            .rotate([this.rotation.x, this.rotation.y, this.rotation.z]);
        
        this.path = d3.geoPath().projection(this.projection);
        this.countries = null;
        
        this.init();
    }
    
    async init() {
        try {
            // Show loading screen
            this.showLoading();
            
            // Create SVG
            this.createSVG();
            
            // Load world data
            await this.loadWorldData();
            
            // Setup interactions
            this.setupInteractions();
            
            // Hide loading screen
            this.hideLoading();
            
            // Start auto rotation
            this.startAutoRotation();
            
        } catch (error) {
            console.error('Error initializing globe:', error);
            this.hideLoading();
        }
    }
    
    showLoading() {
        const loading = document.getElementById('loading');
        loading.classList.remove('hidden');
    }
    
    hideLoading() {
        const loading = document.getElementById('loading');
        loading.classList.add('hidden');
    }
    
    createSVG() {
        const container = d3.select('#globe');
        
        // Responsive sizing
        const containerRect = container.node().getBoundingClientRect();
        this.width = containerRect.width || 800;
        this.height = containerRect.height || 600;
        
        // Adjust scale for mobile
        if (window.innerWidth < 768) {
            this.scale = Math.min(this.width, this.height) * 0.4;
        } else {
            this.scale = Math.min(this.width, this.height) * 0.45;
        }
        
        this.projection.scale(this.scale).translate([this.width / 2, this.height / 2]);
        
        this.svg = container.append('svg')
            .attr('width', this.width)
            .attr('height', this.height);
        
        // Add ocean background
        this.svg.append('circle')
            .attr('cx', this.width / 2)
            .attr('cy', this.height / 2)
            .attr('r', this.scale)
            .style('fill', '#4a90e2')
            .style('stroke', '#357abd')
            .style('stroke-width', '2px');
        
        // Add ocean texture/pattern
        const defs = this.svg.append('defs');
        const gradient = defs.append('radialGradient')
            .attr('id', 'oceanGradient');
        gradient.append('stop')
            .attr('offset', '0%')
            .attr('stop-color', '#87ceeb');
        gradient.append('stop')
            .attr('offset', '100%')
            .attr('stop-color', '#4682b4');
            
        this.svg.select('circle')
            .style('fill', 'url(#oceanGradient)');
        
        // Create country group
        this.countryGroup = this.svg.append('g').attr('class', 'countries');
    }
    
    async loadWorldData() {
        try {
            // Load world topology data
            const world = await d3.json('https://unpkg.com/world-atlas@3/countries-110m.json');
            this.countries = topojson.feature(world, world.objects.countries);
            
            // Draw countries
            this.drawCountries();
            
        } catch (error) {
            console.error('Error loading world data:', error);
            // Fallback: create a simple world representation
            this.createFallbackWorld();
        }
    }
    
    drawCountries() {
        this.countryGroup.selectAll('.country')
            .data(this.countries.features)
            .enter()
            .append('path')
            .attr('class', 'country')
            .attr('d', this.path)
            .style('fill', '#2ecc71')
            .style('stroke', '#27ae60')
            .style('stroke-width', '0.5px')
            .style('cursor', 'pointer')
            .on('mouseover', (event, d) => {
                d3.select(event.currentTarget)
                    .style('fill', '#e74c3c')
                    .style('stroke', '#fff')
                    .style('stroke-width', '1px');
            })
            .on('mouseout', (event, d) => {
                d3.select(event.currentTarget)
                    .style('fill', '#2ecc71')
                    .style('stroke', '#27ae60')
                    .style('stroke-width', '0.5px');
            })
            .on('click', (event, d) => {
                this.handleCountryClick(d);
            });
    }
    
    createFallbackWorld() {
        // Create a simple representation if world data fails to load
        const continents = [
            { name: "North America", coords: [[-100, 45], [-80, 25], [-120, 50]] },
            { name: "South America", coords: [[-60, -10], [-80, -20], [-50, -30]] },
            { name: "Europe", coords: [[10, 50], [30, 45], [0, 60]] },
            { name: "Africa", coords: [[20, 0], [30, -20], [10, 10]] },
            { name: "Asia", coords: [[100, 30], [120, 50], [80, 40]] },
            { name: "Australia", coords: [[140, -25], [150, -30], [130, -20]] }
        ];
        
        this.countryGroup.selectAll('.continent')
            .data(continents)
            .enter()
            .append('circle')
            .attr('class', 'continent')
            .attr('r', 15)
            .attr('cx', d => this.projection(d.coords[0])?.[0] || 0)
            .attr('cy', d => this.projection(d.coords[0])?.[1] || 0)
            .style('fill', '#2ecc71')
            .style('stroke', '#27ae60')
            .style('cursor', 'pointer')
            .on('click', (event, d) => {
                this.showCountryInfo(d.name, getCountryData(d.name));
            });
    }
    
    handleCountryClick(countryData) {
        // Get country name from the data
        let countryName = countryData.properties.NAME || countryData.properties.name || 'Unknown';
        
        // Get country information
        const countryInfo = getCountryData(countryName);
        
        // Show country information
        this.showCountryInfo(countryName, countryInfo);
        
        // Add some visual feedback
        this.highlightCountry(countryData);
    }
    
    highlightCountry(countryData) {
        // Reset all countries
        this.countryGroup.selectAll('.country')
            .style('fill', '#2ecc71')
            .style('stroke', '#27ae60')
            .style('stroke-width', '0.5px');
        
        // Highlight selected country
        this.countryGroup.selectAll('.country')
            .filter(d => d === countryData)
            .style('fill', '#f39c12')
            .style('stroke', '#fff')
            .style('stroke-width', '2px');
    }
    
    showCountryInfo(countryName, countryInfo) {
        // Populate country information
        document.getElementById('country-name').textContent = countryName;
        document.getElementById('country-capital').textContent = countryInfo.capital;
        document.getElementById('country-currency').textContent = countryInfo.currency;
        document.getElementById('country-continent').textContent = countryInfo.continent;
        document.getElementById('country-population').textContent = countryInfo.population;
        
        // Set flag image
        const flagImg = document.getElementById('country-flag');
        flagImg.src = countryInfo.flag;
        flagImg.alt = `${countryName} flag`;
        
        // Show the info panel
        const infoPanel = document.getElementById('country-info');
        infoPanel.classList.remove('hidden');
        
        // Add some fun sound effect (optional - browsers might block autoplay)
        this.playClickSound();
    }
    
    playClickSound() {
        // Create a simple beep sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        } catch (error) {
            // Ignore audio errors
        }
    }
    
    setupInteractions() {
        // Mouse/touch interactions for rotating the globe
        let isDragging = false;
        let startX, startY, startRotationX, startRotationY;
        
        this.svg
            .call(d3.drag()
                .on('start', (event) => {
                    isDragging = true;
                    startX = event.x;
                    startY = event.y;
                    startRotationX = this.rotation.x;
                    startRotationY = this.rotation.y;
                })
                .on('drag', (event) => {
                    if (isDragging) {
                        const deltaX = event.x - startX;
                        const deltaY = event.y - startY;
                        
                        this.rotation.x = startRotationX + deltaX * 0.5;
                        this.rotation.y = startRotationY - deltaY * 0.5;
                        
                        // Constrain Y rotation
                        this.rotation.y = Math.max(-90, Math.min(90, this.rotation.y));
                        
                        this.updateProjection();
                    }
                })
                .on('end', () => {
                    isDragging = false;
                })
            );
        
        // Button interactions
        document.getElementById('rotateBtn').addEventListener('click', () => {
            this.toggleAutoRotation();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetView();
        });
        
        document.getElementById('closeBtn').addEventListener('click', () => {
            this.hideCountryInfo();
        });
        
        // Close info panel when clicking outside
        document.addEventListener('click', (event) => {
            const infoPanel = document.getElementById('country-info');
            const globeContainer = document.querySelector('.globe-container');
            
            if (!infoPanel.contains(event.target) && !globeContainer.contains(event.target)) {
                this.hideCountryInfo();
            }
        });
        
        // Keyboard interactions
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                this.hideCountryInfo();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    toggleAutoRotation() {
        this.autoRotate = !this.autoRotate;
        const button = document.getElementById('rotateBtn');
        
        if (this.autoRotate) {
            button.textContent = '⏸️ Stop Rotation';
            button.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        } else {
            button.textContent = '🔄 Auto Rotate';
            button.style.background = 'linear-gradient(135deg, #ff6b6b, #feca57)';
        }
    }
    
    resetView() {
        this.rotation = { x: 0, y: 0, z: 0 };
        this.updateProjection();
        this.hideCountryInfo();
        
        // Reset country highlighting
        if (this.countryGroup) {
            this.countryGroup.selectAll('.country')
                .style('fill', '#2ecc71')
                .style('stroke', '#27ae60')
                .style('stroke-width', '0.5px');
        }
    }
    
    hideCountryInfo() {
        const infoPanel = document.getElementById('country-info');
        infoPanel.classList.add('hidden');
        
        // Reset country highlighting
        if (this.countryGroup) {
            this.countryGroup.selectAll('.country')
                .style('fill', '#2ecc71')
                .style('stroke', '#27ae60')
                .style('stroke-width', '0.5px');
        }
    }
    
    updateProjection() {
        this.projection.rotate([this.rotation.x, this.rotation.y, this.rotation.z]);
        
        if (this.countryGroup) {
            this.countryGroup.selectAll('.country')
                .attr('d', this.path);
        }
    }
    
    startAutoRotation() {
        const rotate = () => {
            if (this.autoRotate) {
                this.rotation.x += this.rotationSpeed;
                if (this.rotation.x >= 360) this.rotation.x = 0;
                this.updateProjection();
            }
            requestAnimationFrame(rotate);
        };
        requestAnimationFrame(rotate);
    }
    
    handleResize() {
        const container = d3.select('#globe');
        const containerRect = container.node().getBoundingClientRect();
        
        this.width = containerRect.width || 800;
        this.height = containerRect.height || 600;
        
        // Adjust scale for mobile
        if (window.innerWidth < 768) {
            this.scale = Math.min(this.width, this.height) * 0.4;
        } else {
            this.scale = Math.min(this.width, this.height) * 0.45;
        }
        
        this.projection.scale(this.scale).translate([this.width / 2, this.height / 2]);
        
        this.svg
            .attr('width', this.width)
            .attr('height', this.height);
        
        this.svg.select('circle')
            .attr('cx', this.width / 2)
            .attr('cy', this.height / 2)
            .attr('r', this.scale);
        
        this.updateProjection();
    }
}

// Initialize the globe when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add some fun loading messages
    const loadingMessages = [
        "Loading the world... 🌎",
        "Preparing countries... 🗺️",
        "Adding some magic... ✨",
        "Almost ready... 🚀"
    ];
    
    let messageIndex = 0;
    const loadingText = document.querySelector('.loading p');
    
    const messageInterval = setInterval(() => {
        loadingText.textContent = loadingMessages[messageIndex];
        messageIndex = (messageIndex + 1) % loadingMessages.length;
    }, 1000);
    
    // Initialize the globe
    const globe = new InteractiveGlobe();
    
    // Clear the message interval when loading is done
    setTimeout(() => {
        clearInterval(messageInterval);
    }, 3000);
});
