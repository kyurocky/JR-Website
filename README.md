# Julie Rockingham – Real Estate & Notary Services Website

A modern, responsive website built with HTML, CSS, and JavaScript for a professional real estate and notary services business.

## 📋 Features

✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
✅ **Modern UI/UX** - Clean design with smooth animations and hover effects
✅ **Navigation** - Sticky navbar with mobile hamburger menu
✅ **Hero Section** - Eye-catching headline with call-to-action buttons
✅ **Services Section** - Display of 3 main services with icons and hover effects
✅ **About Section** - Information about Julie with professional image placeholder
✅ **Booking Form** - Complete form with validation (Name, Email, Phone, Service, Date, Notes)
✅ **Testimonials** - Client reviews in card layout with animations
✅ **Contact Section** - Contact information, hours, and map placeholder
✅ **Footer** - Clean footer with social media links
✅ **Smooth Scrolling** - Animated transitions between sections
✅ **Form Validation** - Real-time validation for all form fields
✅ **Animations** - Fade-in effects, hover states, and scroll reveals

---

## 🎨 Color Palette

- **Primary Black**: `#1a1a1a` - Main text and backgrounds
- **Luxury Gold**: `#d4af37` - Accents and call-to-action buttons
- **Professional Blue**: `#2c5aa0` - Secondary accent color
- **Light Background**: `#f9f7f4` - Soft alternating section backgrounds
- **White**: `#ffffff` - Primary background

---

## 📁 File Structure

```
Julie's Website/
│
├── index.html       # Main HTML structure
├── styles.css       # All styling and responsive design
├── script.js        # JavaScript functionality
└── README.md        # This file
```

---

## 🚀 How to Use

### 1. **Open the Website**

- Simply open `index.html` in your web browser
- No server required - it's a static site!

### 2. **Customize Content**

Edit the following sections in `index.html`:

- **Logo/Name**: Change "Julie Rockingham" in the navbar
- **Hero Text**: Update headline and subtext
- **Services**: Modify service descriptions and icons
- **About Section**: Replace with your own bio
- **Contact Info**: Update phone, email, and service area
- **Testimonials**: Replace with actual client reviews
- **Social Links**: Add your actual social media URLs

### 3. **Customize Styling**

Edit `styles.css` to change:

- Colors in `:root` variables
- Fonts and typography
- Spacing and layout
- Animations and transitions

### 4. **Modify Functionality**

Edit `script.js` to:

- Change validation rules
- Add form submission to backend
- Add more interactive features

---

## 🔧 Customization Guide

### Change Color Scheme

In `styles.css`, find the `:root` section at the top (lines 1-20):

```css
:root {
  --primary-color: #1a1a1a; /* Change this */
  --secondary-color: #d4af37; /* Change this */
  --accent-blue: #2c5aa0; /* Change this */
  /* ... more colors */
}
```

### Replace Image Placeholder

The About section uses a placeholder. Replace it with an actual image:

```html
<!-- In index.html, find this -->
<div class="image-placeholder">
  <i class="fas fa-user-tie"></i>
</div>

<!-- Replace with -->
<img src="path-to-your-image.jpg" alt="Julie Rockingham" class="about-image" />

<!-- Add this CSS to styles.css -->
.about-image { width: 100%; height: auto; border-radius: 1rem; box-shadow:
var(--shadow-hover); }
```

### Add Google Maps

Replace the map placeholder in the Contact section:

```html
<!-- Find this in index.html -->
<div class="map-placeholder">
  <i class="fas fa-map"></i>
  <p>Google Maps Embed</p>
</div>

<!-- Replace with your Google Maps embed code -->
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  width="100%"
  height="400"
  style="border:0; border-radius: 1rem;"
  allowfullscreen=""
  loading="lazy"
></iframe>
```

### Connect Form to Backend

The booking form currently shows a success message. To send data to a server:

Edit `script.js` and modify the `handleBookingSubmit` function:

```javascript
// Replace the console.log with this:
const formData = {
  name,
  email,
  phone,
  service,
  date,
  message,
};

// Send to your backend
fetch("https://your-backend.com/api/bookings", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(formData),
})
  .then((response) => response.json())
  .then((data) => {
    showFormSuccess(name, service, date);
  })
  .catch((error) => {
    showFormError("An error occurred. Please try again.");
    console.error("Error:", error);
  });
```

---

## 📱 Responsive Breakpoints

The website is optimized for:

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px (480px for small phones)

All styles automatically adjust for these breakpoints.

---

## 🎭 Animation Effects

The website includes several CSS animations:

- **fadeInDown** - Hero section title
- **fadeInUp** - Cards and forms scrolling into view
- **fadeInLeft** - About image
- **fadeInRight** - About content and contact map
- **Hover Effects** - Smooth transitions on all interactive elements
- **Scroll Reveals** - Elements animate when scrolled into view

---

## 📋 Form Fields

The booking form collects:

1. **Name** - Required, minimum 2 characters
2. **Email** - Required, must be valid email format
3. **Phone** - Required, must contain at least 7 digits
4. **Service** - Required dropdown selection
5. **Date** - Required, cannot be in the past
6. **Additional Notes** - Optional textarea

Validation messages appear in red if there's an error, and green when submission is successful.

---

## 🔗 Navigation

The navigation includes smooth scrolling to:

- Home (Hero Section)
- Services
- About
- Testimonials
- Contact
- Book Now (Booking Form)

Mobile menu automatically closes when a link is clicked.

---

## 🎯 Next Steps for a Live Website

To deploy this website:

1. **Get a Domain**: Purchase a domain name (GoDaddy, Namecheap, etc.)
2. **Choose Hosting**: Use services like:
   - Netlify (free, easy)
   - Vercel (free, fast)
   - GitHub Pages (free)
   - Traditional hosting (Bluehost, SiteGround, etc.)
3. **Upload Files**: Upload HTML, CSS, and JS files
4. **Add Backend** (optional):
   - Connect booking form to email service
   - Use services like Formspree, Netlify Forms, or SendGrid
   - Build a backend with Node.js, Python, etc.
5. **SEO Optimization**:
   - Add meta descriptions
   - Implement Open Graph tags
   - Create XML sitemap
   - Submit to Google Search Console
6. **Analytics**:
   - Add Google Analytics tracking
   - Monitor visitor behavior

---

## 📧 Contact Form Integration Options

### Option 1: Formspree (Easiest)

```javascript
fetch("https://formspree.io/f/YOUR-FORM-ID", {
  method: "POST",
  body: JSON.stringify(formData),
});
```

### Option 2: Netlify Forms

Add `netlify` attribute to form in HTML:

```html
<form netlify>
  <!-- form fields -->
</form>
```

### Option 3: SendGrid / Similar Service

Use their API with a backend endpoint.

---

## 🖼️ Font & Icon Libraries

This website uses:

- **Google Fonts**: Playfair Display (headings) and Inter (body text)
- **Font Awesome**: Icons for services, contact info, and social media
- **CDN Links**: All external resources are loaded from CDN

No installation required - everything works out of the box!

---

## 🐛 Troubleshooting

**Problem**: Form validation not working

- **Solution**: Ensure JavaScript file is linked and check browser console for errors

**Problem**: Icons not showing

- **Solution**: Check internet connection (Font Awesome uses CDN)

**Problem**: Responsiveness issues on mobile

- **Solution**: Ensure viewport meta tag is in `<head>` (it's already there)

**Problem**: Smooth scrolling not working

- **Solution**: Check that all section IDs match their href values

---

## ✨ Tips for Best Results

1. **Performance**: Images should be optimized and compressed
2. **SEO**: Add a sitemap and robots.txt for search engine crawling
3. **Security**: When adding backend, use HTTPS
4. **Accessibility**: The website is semantic HTML with good alt text
5. **Testing**: Test on multiple devices and browsers

---

## 📞 Support & Customization

For additional customization needs:

1. Update the `<meta>` tags in the `<head>` for better SEO
2. Add an analytics script (Google Analytics, Hotjar, etc.)
3. Implement a real backend for form submissions
4. Add a blog section for real estate tips
5. Create individual service pages with more details

---

## 📄 License

This website template is provided as-is for use by Julie Rockingham's business.

---

**Last Updated**: March 2026
**Version**: 1.0
**Status**: ✅ Production Ready
