# PharmResource Hub - Essential Resources for Pharmacists

A comprehensive website designed specifically for pharmacists, featuring curated books and trusted websites to support pharmaceutical practice and education.

## Features

### 📚 Books Section
- **Comprehensive Collection**: Essential pharmaceutical textbooks and references
- **Categorized Content**: Books organized by specialty (Clinical, Pharmacology, Research)
- **Detailed Information**: Each book includes author, description, and relevant tags
- **Interactive Cards**: Hover effects and smooth animations

### 🌐 Websites Section
- **Curated Resources**: Trusted pharmaceutical websites and online tools
- **Professional Organizations**: Links to major pharmacy associations
- **Research Databases**: Access to PubMed, Cochrane Library, and other research sources
- **Drug Information**: Links to Drugs.com, DrugBank, FDA, and other drug references
- **Educational Platforms**: Medical education and CME resources

### 🔍 Search & Filter Functionality
- **Real-time Search**: Search across books, websites, authors, and descriptions
- **Category Filters**: Filter by content type (Books, Websites, Clinical, Pharmacology, Research)
- **Responsive Interface**: Works seamlessly on all devices
- **Keyboard Shortcuts**: Ctrl/Cmd + K to focus search

### 🎨 Modern Design
- **Professional UI**: Clean, modern interface designed for healthcare professionals
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: WCAG compliant with proper contrast ratios and keyboard navigation
- **Smooth Animations**: Subtle animations enhance user experience

### 🛠️ Interactive Features
- **Favorites System**: Save books and websites to a personal list (localStorage)
- **Contact Form**: Get in touch with suggestions or feedback
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Navigate between sections smoothly

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Modern CSS with Flexbox and CSS Grid
- **Icons**: Font Awesome 6
- **Fonts**: Inter (Google Fonts)
- **Storage**: localStorage for favorites functionality

## File Structure

```
/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Getting Started

1. **Clone or Download**: Get the project files
2. **Open**: Simply open `index.html` in your web browser
3. **Explore**: Browse books and websites, use search and filters
4. **Customize**: Add your own resources by editing the HTML

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Features in Detail

### Books Included
- **Goodman & Gilman's The Pharmacological Basis of Therapeutics**
- **Clinical Pharmacy and Therapeutics**
- **Rang & Dale's Pharmacology**
- **Handbook of Clinical Pharmacy**
- **Pharmaceutical Research Methods**
- **Molecular Pharmacology**

### Websites Included
- **American Pharmacists Association (APhA)** - Professional organization
- **PubMed** - Biomedical literature database
- **Drugs.com** - Comprehensive drug information
- **FDA** - U.S. Food and Drug Administration
- **DrugBank** - Detailed pharmaceutical database
- **Medscape** - Medical news and education
- **Cochrane Library** - Evidence-based healthcare
- **Lexicomp** - Clinical drug information

### Customization

To add more books or websites:

1. **Books**: Add new `.book-card` elements in the `#booksGrid` section
2. **Websites**: Add new `.website-card` elements in the `#websitesGrid` section
3. **Categories**: Update the `data-category` attributes and filter buttons as needed

### Local Development

No build process required! Simply:
1. Open `index.html` in your browser
2. Make changes to HTML, CSS, or JS files
3. Refresh the browser to see changes

## Performance Optimizations

- **Optimized CSS**: Efficient selectors and minimal reflows
- **Debounced Search**: Search input is debounced to improve performance
- **Intersection Observer**: Lazy loading and scroll animations
- **Minimal Dependencies**: Only essential external resources loaded

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant color ratios
- **Focus Indicators**: Clear focus states for all interactive elements

## Contributing

To add more pharmaceutical resources:

1. Research and verify the credibility of new resources
2. Follow the existing card structure for consistency
3. Test on multiple devices and browsers
4. Ensure all links are working and up-to-date

## License

This project is open source and available under the MIT License.

## Contact

For suggestions, feedback, or contributions, please use the contact form on the website or reach out directly.

---

**Built with ❤️ for the pharmaceutical community**