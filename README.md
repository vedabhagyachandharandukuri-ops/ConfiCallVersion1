# ConfiCall Legal Center - Website

A professional, responsive legal documentation website for ConfiCall featuring privacy policies, terms & conditions, safety guidelines, and business policies.

## 📁 Project Structure

```
ConfiCallTrustable/
├── index.html              # Welcome page with policy cards
├── privacy-summary.html    # Privacy overview
├── privacy-policy.html     # Complete privacy policy
├── terms.html              # Terms & Conditions
├── terms-of-use.html       # Acceptance of Usage
├── safety.html             # User Safety Policy
├── business.html           # Business & Service Provider Policy
├── advertising.html        # Advertising Policy
├── styles.css              # Global styling (responsive, green theme)
├── script.js               # JavaScript for interactivity
└── README.md               # This file
```

## 🎨 Design Features

- **Green Color Scheme**: Primary green (`#2ecc71`), light green (`#d5f4e6`), medium green (`#66d99e`)
- **Mobile-First Responsive Design**: Fully optimized for phones, tablets, and desktops
- **Professional Clean Layout**: Minimalist design communicating trust & transparency
- **Dark text on light backgrounds**: Excellent readability
- **Smooth interactions**: Hover effects, smooth scrolling, active states

## 📄 Pages Overview

### Welcome Page (index.html)
- Professional greeting and introduction
- Navigation row with quick links
- Policy cards grid showing all available documents
- Footer with site links and legal information

### Privacy Pages
- **Privacy Summary**: Quick overview of privacy practices
- **Privacy Policy**: Comprehensive data handling and protection details

### Terms & Conditions Pages
- **Terms & Conditions**: Legal agreement governing service use
- **Acceptance of Usage**: User responsibilities and permitted activities

### Other Policies
- **User Safety Policy**: Safety features, fraud prevention, enforcement
- **Business Policy**: Guidelines for businesses and service providers
- **Advertising Policy**: Standards for advertisements on the platform

## ✨ Interactive Features

### Table of Contents (TOC)
- Sticky sidebar on desktop
- Mobile toggle button
- Click to jump to sections
- Highlights current section on scroll

### Search Functionality
- Search box on policy pages
- Real-time search results
- Highlights matching text
- Shows result count

### Navigation
- Breadcrumb links (← Back to Legal Center)
- Row navigation between related policies
- Previous/Next policy navigation
- Active page highlighting

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with sidebar TOC
- **Tablet** (max-width: 768px): Single column, collapsible TOC
- **Mobile** (max-width: 480px): Optimized mobile layout, adjusted typography

## 🔧 How to Use

1. **Open the website**: Open `index.html` in any modern web browser
2. **Navigate policies**: Click on policy cards or navigation buttons to view different documents
3. **Search policies**: Use the search box on policy pages to find specific information
4. **Use Table of Contents**: Click TOC items to jump to sections
5. **Browse footer**: Use footer links for quick access to all policies

## 🎯 Customization Guide

### Change Colors
Edit `:root` variables in `styles.css`:
```css
:root {
  --primary-green: #2ecc71;
  --light-green: #d5f4e6;
  --medium-green: #66d99e;
  /* ... other colors ... */
}
```

### Update Company Name
Replace "ConfiCall" with your company name in:
- All HTML files (header, footer, titles)
- Update logo and branding

### Add New Policy
1. Create new HTML file (e.g., `cookie-policy.html`)
2. Copy template structure from any existing policy page
3. Update content, headings, and TOC
4. Add link to `index.html` and footer
5. Update navigation in other pages

### Update Metadata
Edit in each HTML file's `<head>`:
```html
<title>Policy Name - ConfiCall Legal Center</title>
<meta name="description" content="Description of the policy" />
```

## 📋 Content Sections (To Be Updated)

Each policy page includes sample sections. Replace with actual content:

- Privacy pages: Replace sample privacy information
- Terms pages: Update legal requirements and conditions
- Safety page: Update safety standards and enforcement
- Business page: Customize business requirements
- Advertising page: Specify advertising guidelines

## ✅ Best Practices

1. **Mobile Testing**: Always test on mobile devices
2. **Typography**: Maintain consistent heading hierarchy (H1, H2, H3)
3. **Links**: Keep internal links updated when reorganizing
4. **SEO**: Update page titles and meta descriptions
5. **Performance**: Keep images and files optimized
6. **Accessibility**: Maintain good color contrast and semantic HTML

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 Static File Serving

This website uses static HTML, CSS, and JavaScript. To serve it:

### Option 1: Local File
Simply open `index.html` in a browser

### Option 2: Local Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server
```

Then visit: `http://localhost:8000`

### Option 3: Online Hosting
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Firebase Hosting
- Any HTTPS-enabled hosting provider

## 📝 License

© 2026 ConfiCall. All rights reserved.

## 🤝 Support

For questions or updates to this legal website:
- Email: legal@conficall.com
- Website: www.conficall.com

---

**Last Updated**: 31 August 2026
**Version**: 1.0
