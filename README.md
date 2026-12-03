# 3D Parallax Effect

A landing page for the DnD in Berlin community. The forest, headline and Telegram link tilt at different depths in response to pointer movement or touch.

## Demo

Check out the live demo: [3D Parallax Effect](https://dnd-parallax-3d.netlify.app)

## Features

- Layered 3D artwork, beveled lettering and a raised Telegram button
- WebP artwork with separate portrait crops
- Rain and drifting particles loaded after the page
- Pause control and support for the system reduced-motion setting

## Technologies

- HTML5
- CSS3 (3D transformations, CSS variables, custom fonts)
- JavaScript (modular ES6)
- Vite (fast modern build tool)
- ESLint & Stylelint (code quality tools)

## Project Structure

```
dnd-parallax-3d/
├── src/
│   ├── assets/
│   │   ├── images/  - background layers
│   │   └── fonts/   - custom typography
│   ├── styles/
│   │   ├── base/    - foundational styles
│   │   ├── components/ - UI component styles
│   │   └── main.css - main style entry point
│   ├── js/
│   │   ├── components/ - modular JS components
│   │   └── main.js   - main JavaScript entry point
│   └── index.html    - main HTML template
├── dist/           - build output (generated)
├── package.json    - project configuration
├── vite.config.js  - build tool config
├── .eslintrc.cjs   - code linting rules
└── .stylelintrc.json - style linting rules
```

## Getting Started

### Development

```bash
# Clone the repository
git clone https://github.com/sjakaev/dnd-parallax-3d.git
cd dnd-parallax-3d

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

### Code Quality

```bash
# Run JavaScript linting
npm run lint

# Fix JavaScript issues automatically
npm run lint:fix

# Run CSS linting
npm run lint:css

# Fix CSS issues automatically
npm run lint:css:fix
```
