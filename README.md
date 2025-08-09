# 🌍 Interactive Globe for Kids

An educational, interactive globe web application designed for children to learn about different countries, their capitals, currencies, and flags in a fun and engaging way.

## ✨ Features

- **Interactive 3D Globe**: Rotate and explore the world with mouse/touch interactions
- **Country Information**: Click on any country to see:
  - Country name
  - Capital city
  - Currency
  - Continent
  - Population
  - Country flag
- **Kid-Friendly Design**: Bright colors, fun animations, and easy-to-use interface
- **Auto-Rotation**: Watch the globe spin automatically
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Educational**: Perfect for kids aged 5+ to learn geography

## 🚀 How to Use

1. **Explore the Globe**: Drag to rotate the globe and explore different regions
2. **Click Countries**: Click on any country to learn about it
3. **Auto Rotate**: Use the "Auto Rotate" button to watch the globe spin
4. **Reset View**: Use the "Reset View" button to return to the default position
5. **Close Info**: Click the X or press Escape to close country information

## 🛠️ Setup and Installation

### Option 1: Local Development
1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. That's it! No installation required.

### Option 2: GitHub Pages Deployment
1. Create a new GitHub repository
2. Upload all project files to the repository
3. Go to repository Settings → Pages
4. Select "Deploy from a branch" and choose "main" branch
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Option 3: CloudFront Deployment
1. Upload files to an S3 bucket
2. Enable static website hosting on the S3 bucket
3. Create a CloudFront distribution pointing to your S3 bucket
4. Configure CloudFront for SPA (Single Page Application) if needed

## 📁 Project Structure

```
interactive-globe/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── globe.js           # Main JavaScript functionality
├── countries-data.js  # Country information database
└── README.md          # This file
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 Educational Value

This interactive globe helps children learn:
- **Geography**: Location of countries and continents
- **Cultural Awareness**: Flags and capitals of different nations
- **Math Skills**: Population numbers and basic statistics
- **Technology Skills**: Mouse/touch interaction and navigation

## 🎨 Customization

### Adding More Countries
Edit `countries-data.js` to add more countries with their information:

```javascript
"Country Name": {
    capital: "Capital City",
    currency: "Currency Name",
    continent: "Continent Name",
    population: "Population Count",
    flag: "https://flagcdn.com/w320/countrycode.png"
}
```

### Changing Colors
Edit `styles.css` to modify:
- Background gradients
- Country colors
- Button styles
- Text colors

### Modifying Interactions
Edit `globe.js` to change:
- Rotation speed
- Click behaviors
- Animation effects
- Sound effects

## 🔧 Technical Details

- **D3.js**: For SVG manipulation and geographic projections
- **TopoJSON**: For world map data
- **HTML5/CSS3**: For structure and styling
- **Vanilla JavaScript**: For interactivity
- **Flag API**: Uses flagcdn.com for country flags

## 🌟 Features for Parents/Teachers

- **Safe Content**: No external links or inappropriate content
- **Educational Focus**: Designed specifically for learning
- **Screen Time Friendly**: Engaging but not addictive
- **Offline Capable**: Works without internet after initial load
- **No Data Collection**: Completely client-side application

## 🐛 Troubleshooting

### Globe not loading?
- Check internet connection (needed for map data and flags)
- Try refreshing the page
- Ensure JavaScript is enabled in browser

### Countries not clickable?
- Wait for the globe to fully load
- Try clicking directly on the country boundaries
- Check browser console for error messages

### Flags not showing?
- Check internet connection
- Flag images load from external CDN
- Some countries might not have flags available

## 📱 Mobile Usage Tips

- Use single finger to drag and rotate the globe
- Tap countries to see information
- Zoom using pinch gestures if supported
- Portrait orientation works best for information panels

## 🎯 Learning Activities

### For Parents/Teachers:
1. **Geography Quiz**: Have kids find specific countries
2. **Capital Challenge**: Name the capital after clicking a country
3. **Flag Recognition**: Show flags and guess the country
4. **Population Comparison**: Compare population sizes
5. **Continent Exploration**: Explore one continent at a time

## 🔮 Future Enhancements

Potential additions:
- Audio pronunciation of country names
- More detailed country information
- Quiz mode with scoring
- Favorite countries feature
- Continent-specific views
- Historical timeline integration

## 📄 License

This project is open source and free to use for educational purposes.

## 🙏 Credits

- Map data from Natural Earth
- Flag images from FlagCDN
- Built with D3.js and TopoJSON
- Font: Comic Neue (Google Fonts)

---

**Made with ❤️ for curious kids around the world! 🌍**
