# Akhil Narayanoju - Portfolio Website

A modern, responsive personal portfolio website for showcasing your skills, projects, and experience as an Angular / Frontend Developer.

## Features

- **Responsive Design**: Fully mobile-responsive with smooth animations
- **Modern UI**: Clean white background with blue and gray accent colors
- **Sticky Navigation**: Fixed navbar with smooth scrolling between sections
- **Interactive Elements**: Hover effects, animations, and transitions
- **Contact Form**: Functional email form (ready for backend integration)
- **Scroll Animations**: Elements fade in as you scroll
- **Scroll to Top**: Convenient button to return to the top of the page
- **SEO Optimized**: Proper meta tags and semantic HTML

## Sections

1. **Hero Section**: Profile image, name, title, and call-to-action buttons
2. **About Me**: Professional introduction and statistics
3. **Skills**: Technology cards showcasing your expertise
4. **Projects**: Featured project cards with descriptions
5. **Experience**: Timeline of professional experience
6. **Contact**: Contact form and social media links

## How to Use

### 1. Replace Profile Image

Replace `profile.svg` with your own professional photo. You can use:
- `profile.jpg`
- `profile.png`
- Or keep the SVG and customize it

Update the image source in `index.html` (line 36):
```html
<img src="YOUR_IMAGE.jpg" alt="Akhil Narayanoju" class="hero-image">
```

### 2. Update Personal Information

**Contact Details** (Search for these in `index.html`):
- Email: Replace `your.email@example.com` with your actual email
- Phone: Replace `+1 (XXX) XXX-XXXX` with your phone number
- Location: Replace `Your Location` with your city/country

**Social Media Links**:
- GitHub: Replace `https://github.com/yourusername`
- LinkedIn: Replace `https://linkedin.com/in/yourusername`
- Twitter: Replace `https://twitter.com/yourusername` (in contact section)

### 3. Customize Content

**About Me Section**: Edit the paragraphs describing your background and experience

**Skills Section**: Add or remove skill cards as needed. Each card follows this structure:
```html
<div class="skill-card">
    <div class="skill-icon">
        <i class="fab fa-angular"></i>
    </div>
    <h3>Skill Name</h3>
    <p>Brief description</p>
</div>
```

**Projects Section**: Update project details:
- Replace placeholder images
- Update project titles and descriptions
- Modify technology tags
- Add project links

**Experience Section**: Customize your work history in the timeline

### 4. Add Resume Download

Create a PDF resume and save it as `resume.pdf` in the same folder as your website files. The download button is already configured in the Experience section.

### 5. Customize Colors

All colors are defined in `styles.css` at the top using CSS variables:
```css
:root {
    --primary-color: #4A90E2;  /* Main blue color */
    --secondary-color: #6C63FF; /* Purple accent */
    --dark-gray: #333333;
    --medium-gray: #666666;
    --light-gray: #F5F5F5;
}
```

Simply change these values to match your preferred color scheme.

### 6. Contact Form Integration

The contact form is currently set up with client-side validation. To make it fully functional:

**Option 1: Use a Form Service**
- [Formspree](https://formspree.io/)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- [EmailJS](https://www.emailjs.com/)

**Option 2: Create Your Own Backend**
- Uncomment the fetch code in `script.js` (around line 100)
- Replace `'your-backend-endpoint'` with your API endpoint

**Example with Formspree**:
```html
<form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### 7. Deploy Your Website

**Free Hosting Options**:
- **GitHub Pages**: Perfect for static websites
  1. Create a GitHub repository
  2. Upload your files
  3. Enable GitHub Pages in settings

- **Netlify**: Drag and drop deployment
  1. Visit [netlify.com](https://www.netlify.com/)
  2. Drag your project folder
  3. Done!

- **Vercel**: Fast and easy deployment
  1. Visit [vercel.com](https://vercel.com/)
  2. Import your project
  3. Deploy

## File Structure

```
PortfolioWebsite/
│
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript for interactivity
├── profile.svg         # Placeholder profile image (replace with your photo)
├── resume.pdf          # Your resume (add this file)
└── README.md           # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization Tips

### Add More Projects
Copy a project card and modify the content:
```html
<div class="project-card">
    <div class="project-image">
        <img src="project-image.jpg" alt="Project Name">
        <div class="project-overlay">
            <a href="https://project-link.com" class="project-link">
                <i class="fas fa-external-link-alt"></i>
            </a>
        </div>
    </div>
    <div class="project-content">
        <h3>Project Name</h3>
        <p>Description...</p>
        <div class="project-tags">
            <span class="tag">Tech 1</span>
            <span class="tag">Tech 2</span>
        </div>
    </div>
</div>
```

### Add More Skills
```html
<div class="skill-card">
    <div class="skill-icon">
        <i class="fab fa-react"></i> <!-- Find icons at fontawesome.com -->
    </div>
    <h3>React</h3>
    <p>Component-based development</p>
</div>
```

### Change Fonts
Add Google Fonts to the `<head>` section of `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
```

Then update the font-family in `styles.css`:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

## Icons

This website uses [Font Awesome](https://fontawesome.com/) for icons. You can:
- Browse available icons at [fontawesome.com/icons](https://fontawesome.com/icons)
- Replace icon classes in the HTML to change icons
- Example: `<i class="fab fa-angular"></i>`

## Need Help?

- [Font Awesome Icons](https://fontawesome.com/)
- [CSS Tricks](https://css-tricks.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

## License

Free to use and customize for your personal portfolio.

---

**Built with HTML, CSS, and JavaScript**

Good luck with your portfolio! 🚀
