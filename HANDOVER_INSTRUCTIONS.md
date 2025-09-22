# ISB Alumni Workspace Portal - Handover Instructions

## 📋 Overview
This package contains the complete source code for the ISB Alumni Workspace Portal - a React-based web application that provides exclusive workspace booking discounts for ISB Alumni through Awfis partnership.

## 🚀 Quick Start (For Technical Users)

### Prerequisites
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Setup Commands
```bash
# 1. Extract the ZIP file and navigate to the project folder
cd isb-alumni-workspace-portal

# 2. Install dependencies
npm install

# 3. Start development server (for testing)
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build (optional)
npm run preview
```

## 🌐 Deployment Options

### Option 1: Netlify (Recommended - Free & Easy)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop the `dist` folder (created after `npm run build`) to Netlify
3. Your site will be live immediately with a custom URL
4. **Custom Domain**: Go to Site Settings → Domain Management → Add custom domain

### Option 2: Vercel (Alternative)
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "New Project" → Upload the entire project folder
3. Vercel will automatically detect it's a Vite project and build it
4. **Custom Domain**: Go to Project Settings → Domains

### Option 3: Traditional Web Hosting
1. Run `npm run build` to create the `dist` folder
2. Upload the entire contents of the `dist` folder to your web hosting provider
3. Point your domain to the uploaded files

### Option 4: GitHub Pages
1. Upload code to a GitHub repository
2. Go to Repository Settings → Pages
3. Set source to "GitHub Actions"
4. Create `.github/workflows/deploy.yml` with provided configuration

## 📁 Project Structure
```
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── HeroSection.tsx  # Main hero section
│   │   ├── AwfisInfo.tsx    # Product cards with booking links
│   │   ├── LoginForm.tsx    # Alumni login form
│   │   └── ui/              # Reusable UI components
│   ├── assets/              # Images and static files
│   ├── pages/               # Page components
│   └── lib/                 # Utility functions
├── public/                  # Public assets
│   └── lovable-uploads/     # Uploaded images
├── index.html               # Main HTML file
├── package.json             # Dependencies and scripts
└── vite.config.ts           # Build configuration
```

## 🔧 Customization Guide

### Updating Content
- **Hero Text**: Edit `src/components/HeroSection.tsx`
- **Product Information**: Edit `src/components/AwfisInfo.tsx`
- **Booking URLs**: Update the `url` property in `src/components/AwfisInfo.tsx`
- **Images**: Replace files in `src/assets/` or `public/lovable-uploads/`

### Styling Changes
- **Colors & Theme**: Edit `src/index.css` and `tailwind.config.ts`
- **Component Styles**: Modify individual component files in `src/components/`

### SEO Optimization
- **Page Title & Meta**: Edit `index.html`
- **Add New Pages**: Create files in `src/pages/` and update routing in `src/App.tsx`

## 🎯 Key Features
- **Responsive Design**: Works on all devices (desktop, tablet, mobile)
- **SEO Optimized**: Proper meta tags, semantic HTML, and performance optimization
- **Fast Loading**: Built with Vite for optimal performance
- **Modern Stack**: React, TypeScript, Tailwind CSS

## 🔗 Booking Integration
The application includes direct booking links to Awfis with UTM tracking:
- Day Pass bookings
- Cabin Day Pass reservations  
- Meeting room bookings
- Virtual Office services

All links include proper tracking parameters (`utm_source=isbalumnipage&utm_medium=direct&utm_campaign=isbalumniconnect`)

## 🛠️ Troubleshooting

### Build Errors
- **Node.js version**: Ensure you're using Node.js 18+
- **Dependencies**: Delete `node_modules` folder and run `npm install` again
- **Cache issues**: Run `npm run build -- --force`

### Deployment Issues
- **404 errors**: Ensure you're uploading the contents of the `dist` folder, not the folder itself
- **Routing problems**: For SPAs, configure your hosting provider for client-side routing
- **Image loading**: Verify all images are included in the deployment

### Performance Optimization
- Images are already optimized and use modern formats
- The build process automatically minifies CSS and JavaScript
- Lazy loading is implemented for better performance

## 📞 Support
For technical issues with the codebase:
1. Check the browser console for error messages
2. Verify all dependencies are installed (`npm install`)
3. Ensure you're using the correct Node.js version
4. Check hosting provider documentation for deployment requirements

## 🔄 Updates and Maintenance
- **Dependencies**: Run `npm update` periodically to update packages
- **Security**: Monitor for security updates using `npm audit`
- **Content**: Update booking URLs and discount information as needed

---

**Last Updated**: December 2024  
**Framework**: React + Vite + TypeScript  
**Hosting**: Static site (works with any static hosting provider)  
**Domain Ready**: Can be deployed to any custom domain

This is a complete, production-ready web application that can be hosted on any modern web hosting platform.