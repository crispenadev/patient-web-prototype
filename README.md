# Web Application

Simple, fast, and lightweight web application built with vanilla HTML, CSS, and JavaScript.

## Features

- **Zero Dependencies**: No npm packages, no build process
- **Fast Loading**: Instant page loads
- **Reusable API Client**: Easy-to-use HTTP client that can be shared with mobile app
- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Clean and professional interface

## Structure

```
web/
├── index.html          # Landing page
├── app.html            # Main application
├── app.js              # Application logic
├── styles.css          # All styles
├── api/
│   └── client.js       # Reusable API client
└── components/
    └── utils.js        # Utility functions
```

## Getting Started

### Option 1: Local File System

Simply open `index.html` in your browser:

```bash
open index.html
```

### Option 2: Local Server

Using Python:
```bash
python -m http.server 8000
```

Using Node.js:
```bash
npx http-server -p 8000
```

Using PHP:
```bash
php -S localhost:8000
```

Then visit: http://localhost:8000

## API Configuration

Edit the `API_BASE_URL` in `app.js`:

```javascript
window.API_BASE_URL = 'https://your-api.example.com';
```

Or set it via environment/config before loading:

```html
<script>
  window.API_BASE_URL = 'https://your-api.example.com';
</script>
<script src="app.js"></script>
```

## API Client Usage

The API client is framework-agnostic and can be used anywhere:

```javascript
// GET request
const { data } = await api.get('/users');

// POST request
const { data } = await api.post('/users', {
  name: 'John Doe',
  email: 'john@example.com'
});

// PUT request
const { data } = await api.put('/users/123', { name: 'Jane' });

// DELETE request
await api.delete('/users/123');

// Custom headers
const { data } = await api.get('/protected', {
  headers: { 'Authorization': 'Bearer token' }
});
```

### Using in Mobile App

Copy `api/client.js` to your mobile app and adapt it:

```javascript
// For React Native, change the export:
export { APIClient, api };

// Or use require in React Native:
const { api } = require('./api/client');
```

## Utilities

Available in `components/utils.js`:

```javascript
// Date formatting
utils.formatDate(new Date());

// Currency formatting
utils.formatCurrency(1234.56, 'USD');

// Email validation
utils.validateEmail('user@example.com');

// Local storage
utils.storage.set('key', { data: 'value' });
const data = utils.storage.get('key');
utils.storage.remove('key');

// Debounce
const debouncedFn = utils.debounce(() => {
  console.log('Called after 300ms');
}, 300);

// Create elements programmatically
const button = utils.createElement('button', {
  className: 'btn btn-primary',
  onClick: () => alert('Clicked!')
}, ['Click Me']);
```

## Deployment

### Static Hosting

Deploy to any static hosting service:

- **Netlify**: Drag & drop the `web/` folder
- **Vercel**: Deploy via CLI or GitHub
- **GitHub Pages**: Push to gh-pages branch
- **Firebase Hosting**: `firebase deploy`
- **AWS S3**: Upload files to S3 bucket

### No Build Step Required

Just upload the files as-is. No compilation, no transpilation, no bundling.

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## Development Tips

1. Use browser DevTools for debugging
2. Test responsive design with DevTools device emulation
3. Use Live Server VSCode extension for auto-reload
4. Keep files small and focused
5. Use vanilla JS features (no polyfills needed for modern browsers)

## Adding Features

### New Page

1. Create `new-page.html`
2. Link from existing pages
3. Add route to navigation

### New Component

1. Add function to `components/utils.js` or create new file
2. Import in HTML: `<script src="components/new-component.js"></script>`
3. Use in your app

### API Integration

1. Configure `API_BASE_URL` in `app.js`
2. Use the `api` client to make requests
3. Handle responses and errors

## Security Notes

- Always validate user input
- Sanitize data before displaying
- Use HTTPS in production
- Don't expose sensitive keys in client code
- Use environment variables for configuration
