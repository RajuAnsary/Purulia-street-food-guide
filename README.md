# 🍛 Purulia Street Food Guide

A simple web-based local guide that recommends authentic street food in Purulia, West Bengal based on time and location preferences. Built for the **Kiro Week 5 Challenge** using only local knowledge without external APIs.

## 🌟 Features

- **Natural Language Queries**: Ask in plain English like "Evening snacks in Santaldih"
- **Time-Based Recommendations**: Get appropriate food suggestions for morning, afternoon, evening, or night
- **Location-Aware**: Prioritizes foods available at specific locations (Santaldih Bazar, Purulia Station, etc.)
- **Cultural Context**: Includes local preferences, pricing, and cultural notes
- **Offline-First**: Works completely offline using local knowledge base
- **Mobile Responsive**: Works perfectly on all devices

## 🚀 Quick Start

1. **Clone or Download** this repository
2. **Open `index.html`** in any modern web browser
3. **Start exploring!** Try these example queries:
   - `"Evening snacks in Santaldih"`
   - `"Best street food in Purulia"`
   - `"Morning breakfast at station"`
   - `"Spicy food at College More"`

## 🏗️ Architecture

- **Frontend**: Pure HTML, CSS, JavaScript (no frameworks)
- **Knowledge Base**: `product.md` file containing local street food information
- **Components**:
  - Query Processor: Parses natural language input
  - Context Parser: Loads local knowledge from markdown
  - Recommendation Engine: Matches queries with relevant suggestions
  - Response Formatter: Creates user-friendly output

## 🍜 Local Knowledge

The system includes comprehensive information about:

### **Popular Foods**
- **Ghugni** - Spicy yellow pea curry (₹10-20)
- **Jhalmuri** - Puffed rice with mustard oil and spices (₹5-15)
- **Singara** - Deep-fried potato pastries (₹3-8)
- **Chowmein** - Local-style stir-fried noodles (₹15-30)
- **Aloo Chop** - Potato fritters (₹5-12)
- **Beguni** - Eggplant fritters (₹8-15)

### **Key Locations**
- **Santaldih Bazar** - Heart of street food scene
- **Purulia Station** - Quick snacks for travelers
- **College More** - Student-friendly options
- **Station Road** - Established food stalls
- **Matha More** - Family-friendly atmosphere

## 🎯 Challenge Requirements Met

✅ **Simple web-based interface**  
✅ **Time and location-based recommendations**  
✅ **Local culture understanding**  
✅ **All knowledge from custom context file (product.md)**  
✅ **No external APIs, maps, or databases**  
✅ **Works with example queries from challenge**  

## 🛠️ Development

Built using **Kiro Spec-Driven Development**:

1. **Requirements Analysis** - Defined user stories and acceptance criteria
2. **System Design** - Architected components and data flow
3. **Implementation** - Built incrementally with testing
4. **Validation** - Tested with real Purulia queries

### **Project Structure**
```
purulia-street-food-guide/
├── index.html              # Main application interface
├── styles.css              # Responsive styling
├── product.md              # Local knowledge base
├── query-processor.js      # Natural language parsing
├── context-parser.js       # Knowledge base loader
├── recommendation-engine.js # Matching algorithm
├── response-formatter.js   # Output formatting
├── main.js                 # Application integration
└── .kiro/specs/local-guide/
    ├── requirements.md     # Feature requirements
    ├── design.md          # System design
    └── tasks.md           # Implementation plan
```

## 🌍 Cultural Authenticity

This guide reflects genuine Purulia street food culture:
- **Spice Preferences**: Locals prefer extra spicy food
- **Social Aspects**: Evening street food is a community activity
- **Seasonal Variations**: Monsoon specialties like Beguni
- **Economic Factors**: Budget-friendly options for all
- **Local Ingredients**: Mustard oil for authentic flavors

## 🤝 Contributing

Want to add more local knowledge or improve the system?
1. Fork this repository
2. Update `product.md` with new food information
3. Test your changes locally
4. Submit a pull request

## 📱 Browser Support

Works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

MIT License - Feel free to use this project for learning or building your own local food guides!

## 🙏 Acknowledgments

- Built for **Kiro Week 5 Challenge**
- Inspired by the rich street food culture of Purulia, West Bengal
- Thanks to local food vendors and the community for authentic knowledge

---

**Made with ❤️ for food lovers in Purulia and beyond!**