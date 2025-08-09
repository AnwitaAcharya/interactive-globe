// Country data with information for the interactive globe
const countriesData = {
    "United States": {
        capital: "Washington, D.C.",
        currency: "US Dollar ($)",
        continent: "North America",
        population: "333 million",
        flag: "https://flagcdn.com/w320/us.png"
    },
    "Canada": {
        capital: "Ottawa",
        currency: "Canadian Dollar (C$)",
        continent: "North America",
        population: "39 million",
        flag: "https://flagcdn.com/w320/ca.png"
    },
    "Mexico": {
        capital: "Mexico City",
        currency: "Mexican Peso ($)",
        continent: "North America",
        population: "130 million",
        flag: "https://flagcdn.com/w320/mx.png"
    },
    "Brazil": {
        capital: "Brasília",
        currency: "Brazilian Real (R$)",
        continent: "South America",
        population: "216 million",
        flag: "https://flagcdn.com/w320/br.png"
    },
    "Argentina": {
        capital: "Buenos Aires",
        currency: "Argentine Peso ($)",
        continent: "South America",
        population: "46 million",
        flag: "https://flagcdn.com/w320/ar.png"
    },
    "Chile": {
        capital: "Santiago",
        currency: "Chilean Peso ($)",
        continent: "South America",
        population: "20 million",
        flag: "https://flagcdn.com/w320/cl.png"
    },
    "United Kingdom": {
        capital: "London",
        currency: "British Pound (£)",
        continent: "Europe",
        population: "67 million",
        flag: "https://flagcdn.com/w320/gb.png"
    },
    "France": {
        capital: "Paris",
        currency: "Euro (€)",
        continent: "Europe",
        population: "68 million",
        flag: "https://flagcdn.com/w320/fr.png"
    },
    "Germany": {
        capital: "Berlin",
        currency: "Euro (€)",
        continent: "Europe",
        population: "84 million",
        flag: "https://flagcdn.com/w320/de.png"
    },
    "Italy": {
        capital: "Rome",
        currency: "Euro (€)",
        continent: "Europe",
        population: "59 million",
        flag: "https://flagcdn.com/w320/it.png"
    },
    "Spain": {
        capital: "Madrid",
        currency: "Euro (€)",
        continent: "Europe",
        population: "48 million",
        flag: "https://flagcdn.com/w320/es.png"
    },
    "Russia": {
        capital: "Moscow",
        currency: "Russian Ruble (₽)",
        continent: "Europe/Asia",
        population: "146 million",
        flag: "https://flagcdn.com/w320/ru.png"
    },
    "China": {
        capital: "Beijing",
        currency: "Chinese Yuan (¥)",
        continent: "Asia",
        population: "1.4 billion",
        flag: "https://flagcdn.com/w320/cn.png"
    },
    "Japan": {
        capital: "Tokyo",
        currency: "Japanese Yen (¥)",
        continent: "Asia",
        population: "125 million",
        flag: "https://flagcdn.com/w320/jp.png"
    },
    "India": {
        capital: "New Delhi",
        currency: "Indian Rupee (₹)",
        continent: "Asia",
        population: "1.4 billion",
        flag: "https://flagcdn.com/w320/in.png"
    },
    "South Korea": {
        capital: "Seoul",
        currency: "South Korean Won (₩)",
        continent: "Asia",
        population: "52 million",
        flag: "https://flagcdn.com/w320/kr.png"
    },
    "Thailand": {
        capital: "Bangkok",
        currency: "Thai Baht (฿)",
        continent: "Asia",
        population: "70 million",
        flag: "https://flagcdn.com/w320/th.png"
    },
    "Australia": {
        capital: "Canberra",
        currency: "Australian Dollar (A$)",
        continent: "Oceania",
        population: "26 million",
        flag: "https://flagcdn.com/w320/au.png"
    },
    "New Zealand": {
        capital: "Wellington",
        currency: "New Zealand Dollar (NZ$)",
        continent: "Oceania",
        population: "5 million",
        flag: "https://flagcdn.com/w320/nz.png"
    },
    "South Africa": {
        capital: "Cape Town",
        currency: "South African Rand (R)",
        continent: "Africa",
        population: "60 million",
        flag: "https://flagcdn.com/w320/za.png"
    },
    "Egypt": {
        capital: "Cairo",
        currency: "Egyptian Pound (£E)",
        continent: "Africa",
        population: "105 million",
        flag: "https://flagcdn.com/w320/eg.png"
    },
    "Nigeria": {
        capital: "Abuja",
        currency: "Nigerian Naira (₦)",
        continent: "Africa",
        population: "223 million",
        flag: "https://flagcdn.com/w320/ng.png"
    },
    "Kenya": {
        capital: "Nairobi",
        currency: "Kenyan Shilling (KSh)",
        continent: "Africa",
        population: "56 million",
        flag: "https://flagcdn.com/w320/ke.png"
    },
    "Morocco": {
        capital: "Rabat",
        currency: "Moroccan Dirham (MAD)",
        continent: "Africa",
        population: "37 million",
        flag: "https://flagcdn.com/w320/ma.png"
    },
    "Turkey": {
        capital: "Ankara",
        currency: "Turkish Lira (₺)",
        continent: "Europe/Asia",
        population: "85 million",
        flag: "https://flagcdn.com/w320/tr.png"
    },
    "Saudi Arabia": {
        capital: "Riyadh",
        currency: "Saudi Riyal (﷼)",
        continent: "Asia",
        population: "36 million",
        flag: "https://flagcdn.com/w320/sa.png"
    },
    "United Arab Emirates": {
        capital: "Abu Dhabi",
        currency: "UAE Dirham (AED)",
        continent: "Asia",
        population: "10 million",
        flag: "https://flagcdn.com/w320/ae.png"
    },
    "Israel": {
        capital: "Jerusalem",
        currency: "Israeli Shekel (₪)",
        continent: "Asia",
        population: "10 million",
        flag: "https://flagcdn.com/w320/il.png"
    },
    "Norway": {
        capital: "Oslo",
        currency: "Norwegian Krone (kr)",
        continent: "Europe",
        population: "5 million",
        flag: "https://flagcdn.com/w320/no.png"
    },
    "Sweden": {
        capital: "Stockholm",
        currency: "Swedish Krona (kr)",
        continent: "Europe",
        population: "10 million",
        flag: "https://flagcdn.com/w320/se.png"
    },
    "Denmark": {
        capital: "Copenhagen",
        currency: "Danish Krone (kr)",
        continent: "Europe",
        population: "6 million",
        flag: "https://flagcdn.com/w320/dk.png"
    },
    "Netherlands": {
        capital: "Amsterdam",
        currency: "Euro (€)",
        continent: "Europe",
        population: "17 million",
        flag: "https://flagcdn.com/w320/nl.png"
    },
    "Belgium": {
        capital: "Brussels",
        currency: "Euro (€)",
        continent: "Europe",
        population: "12 million",
        flag: "https://flagcdn.com/w320/be.png"
    },
    "Switzerland": {
        capital: "Bern",
        currency: "Swiss Franc (CHF)",
        continent: "Europe",
        population: "9 million",
        flag: "https://flagcdn.com/w320/ch.png"
    },
    "Austria": {
        capital: "Vienna",
        currency: "Euro (€)",
        continent: "Europe",
        population: "9 million",
        flag: "https://flagcdn.com/w320/at.png"
    },
    "Poland": {
        capital: "Warsaw",
        currency: "Polish Zloty (zł)",
        continent: "Europe",
        population: "38 million",
        flag: "https://flagcdn.com/w320/pl.png"
    },
    "Czech Republic": {
        capital: "Prague",
        currency: "Czech Koruna (Kč)",
        continent: "Europe",
        population: "11 million",
        flag: "https://flagcdn.com/w320/cz.png"
    },
    "Hungary": {
        capital: "Budapest",
        currency: "Hungarian Forint (Ft)",
        continent: "Europe",
        population: "10 million",
        flag: "https://flagcdn.com/w320/hu.png"
    },
    "Greece": {
        capital: "Athens",
        currency: "Euro (€)",
        continent: "Europe",
        population: "11 million",
        flag: "https://flagcdn.com/w320/gr.png"
    },
    "Portugal": {
        capital: "Lisbon",
        currency: "Euro (€)",
        continent: "Europe",
        population: "10 million",
        flag: "https://flagcdn.com/w320/pt.png"
    },
    "Ireland": {
        capital: "Dublin",
        currency: "Euro (€)",
        continent: "Europe",
        population: "5 million",
        flag: "https://flagcdn.com/w320/ie.png"
    },
    "Finland": {
        capital: "Helsinki",
        currency: "Euro (€)",
        continent: "Europe",
        population: "6 million",
        flag: "https://flagcdn.com/w320/fi.png"
    }
};

// Alternative country names mapping (for different naming conventions in map data)
const countryNameMap = {
    "United States of America": "United States",
    "USA": "United States",
    "UK": "United Kingdom",
    "Britain": "United Kingdom",
    "Republic of Korea": "South Korea",
    "South Korea": "South Korea",
    "UAE": "United Arab Emirates",
    "Czech Republic": "Czech Republic"
};

// Function to get country data by name
function getCountryData(countryName) {
    // Check direct match first
    if (countriesData[countryName]) {
        return countriesData[countryName];
    }
    
    // Check alternative names
    const mappedName = countryNameMap[countryName];
    if (mappedName && countriesData[mappedName]) {
        return countriesData[mappedName];
    }
    
    // Return default data if country not found
    return {
        capital: "Information not available",
        currency: "Information not available",
        continent: "Unknown",
        population: "Information not available",
        flag: "https://via.placeholder.com/120x80/cccccc/666666?text=No+Flag"
    };
}
