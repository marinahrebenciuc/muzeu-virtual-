# Muzeu Virtual de Artă - Refactored Project Structure

## 📁 Folder Organization

```
muzeu-3d/
│
├── index.html                          # Main entry point
├── config/
│   └── scene-config.js                # Centralized configuration & constants
│
├── css/
│   ├── variables.css                  # CSS custom properties & design tokens
│   └── style.css                       # Base styles & layout
│
├── js/
│   ├── app.js                         # Main application logic & initialization
│   └── components/
│       └── painting-interaction.js    # A-Frame painting interaction component
│
├── assets/
│   ├── tablou1.jpg                    # Painting image 1
│   ├── tablou2.jpg                    # Painting image 2
│   ├── tablou3.jpg                    # Painting image 3
│   ├── tablou4.jpg                    # Painting image 4
│   └── tablou5.jpg                    # Painting image 5
│
└── README.md                           # This file
```

## 📋 File Descriptions

### Core Files
- **index.html** - Main HTML file containing A-Frame scene structure and painting layouts

### Configuration (`config/`)
- **scene-config.js** - Centralized configuration for lighting, colors, dimensions, and assets

### Styles (`css/`)
- **variables.css** - CSS custom properties for colors, dimensions, and lighting intensities
- **style.css** - Base styles, A-Frame overrides, and utility classes

### JavaScript (`js/`)
- **app.js** - Application initialization, keyboard shortcuts, and main logic
- **components/painting-interaction.js** - A-Frame custom component for painting hover/click interactions

### Assets (`assets/`)
- All image files for paintings (tablou1.jpg - tablou5.jpg)

## 🔗 File Dependencies

```
index.html
├── css/variables.css
├── css/style.css
├── config/scene-config.js
├── js/components/painting-interaction.js
└── js/app.js
    └── config/scene-config.js (optional reference)
```

## 🚀 How to Use

1. **Development Server**: Run a local server to serve files
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```

2. **Edit Configuration**: Modify lighting and colors in `config/scene-config.js`

3. **Add New Features**: 
   - Create new components in `js/components/`
   - Add global logic to `js/app.js`
   - Update styles in `css/` files

4. **Add Paintings**: 
   - Place images in `assets/`
   - Referenced in `config/scene-config.js`
   - Update `index.html` with new painting entities

## 🎨 Key Features

- **Clean Architecture**: Separated concerns (config, styles, components, logic)
- **CSS Variables**: Easy theme customization via `css/variables.css`
- **Modular Components**: A-Frame components in dedicated files
- **Centralized Config**: Single source of truth for scene settings

## 📝 Notes

- All paths in `index.html` assume relative paths from the root directory
- Assets paths: `assets/filename`
- CSS/JS paths: `css/`, `js/`, `config/`
- Modify the ambient light color in `config/scene-config.js` for quick theme changes
