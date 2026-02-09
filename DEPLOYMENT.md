# Deployment Guide

## Quick Start

This is a **static website** that works without any build process. You can:

1. **Open locally**: Simply open `index.html` in your browser
2. **Deploy to any static host**: Drag and drop the entire folder

## Deployment Options

### Option 1: Netlify (Recommended)

**Method A: Drag & Drop**
1. Go to [netlify.com](https://netlify.com)
2. Drag the entire project folder onto the Netlify dashboard
3. Your site is live instantly!

**Method B: Git Integration**
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Netlify will auto-deploy on every push
4. Uses `netlify.toml` configuration (already included)

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts
4. Your site is deployed!

### Option 3: GitHub Pages

1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch (e.g., `main`) and root directory
4. Your site will be live at `https://yourusername.github.io/repo-name`

### Option 4: AWS S3

1. Create an S3 bucket
2. Enable static website hosting
3. Upload all files
4. Make bucket public (or use CloudFront)
5. Access via S3 website URL

### Option 5: Local Development

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx http-server -p 8080

# Using PHP
php -S localhost:8080
```

Then open `http://localhost:8080` in your browser.

## Pre-Deployment Checklist

- [ ] Update `config.json` with your personal information
- [ ] Update all JSON files in `data/` folders with your actual data
- [ ] Add your PDF resume and update `pdfUrl` in `config.json`
- [ ] Test all three modes (Overview, Query, Deep Dive)
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Check browser console for errors

## Customization After Deployment

All content is in JSON files - you can update them anytime:

1. Edit the JSON files
2. Commit and push (if using Git deployment)
3. Or re-upload (if using drag & drop)
4. Changes appear immediately (may need cache refresh)

## Performance Tips

- All JSON files are loaded on page load (fast for resume-sized data)
- No external dependencies to slow down loading
- Minimal CSS and JavaScript for fast rendering
- Works offline once loaded (browser caching)

## Troubleshooting

**Issue**: "Failed to load system data"
- **Fix**: Check browser console, verify all JSON files are accessible

**Issue**: Styles not loading
- **Fix**: Ensure `styles.css` is in the same directory as `index.html`

**Issue**: White screen on deployment
- **Fix**: Check file paths are correct (case-sensitive on Linux servers)

**Issue**: Query commands not working
- **Fix**: Open browser console to check for JavaScript errors

## SEO & Meta Tags

To improve SEO, add to `<head>` in `index.html`:

```html
<meta name="description" content="Professional resume of [Your Name]">
<meta name="keywords" content="software engineer, developer, [your skills]">
<meta property="og:title" content="[Your Name] - Resume">
<meta property="og:description" content="[Your professional summary]">
```

## Analytics (Optional)

To add Google Analytics, add before closing `</body>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

## Custom Domain

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Update DNS records as instructed

### GitHub Pages
1. Add `CNAME` file with your domain
2. Update DNS to point to GitHub Pages
3. Wait for DNS propagation

## Security Headers (Optional)

For production, consider adding security headers in `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "no-referrer-when-downgrade"
```

## Backup

Always keep a local copy of your JSON data files. Consider:
- Storing in a private Git repository
- Regular backups to cloud storage
- Version control for tracking changes

---

**Need Help?** Check the main `README.md` for detailed documentation.
