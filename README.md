# Intelligence Resume Interface

A static, client-side professional resume interface with intelligence-analyst dashboard aesthetics and modular JSON-driven architecture.

## Features

### Three Interaction Modes

1. **Overview Mode**: Immediate summary of key information with professional profile cards
2. **Query Mode**: Command-line style interface with natural language parsing
3. **Deep Dive Mode**: Expandable sections with comprehensive details and evidence

### Information Grammar

All query responses follow a structured format:
- **Title**: Clear identification of the analysis topic
- **Summary**: Brief contextual overview
- **Key Findings**: Quantitative metrics and highlights
- **Evidence**: Detailed data points and examples
- **Implications**: Professional assessment and conclusions

### Modular Architecture

- JSON-driven content system for easy updates
- Folder-based organization (`data/skills/`, `data/experience/`, etc.)
- Zero build dependencies - pure HTML/CSS/JavaScript
- Extensible design for adding new sections

## Project Structure

```
.
├── index.html              # Main entry point
├── styles.css              # Professional dashboard styling
├── app.js                  # Core interaction logic
├── config.json             # Global metadata and configuration
├── data/
│   ├── skills/
│   │   └── skills.json     # Technical skills data
│   ├── experience/
│   │   └── experience.json # Work history data
│   ├── projects/
│   │   └── projects.json   # Project portfolio data
│   └── education/
│       └── education.json  # Education and certifications
├── netlify.toml            # Netlify deployment configuration
└── README.md               # This file
```

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

### Customization

#### 1. Update Personal Information

Edit `config.json`:

```json
{
  "name": "Your Name",
  "title": "Your Title",
  "location": "Your Location",
  "email": "your.email@example.com",
  "linkedin": "linkedin.com/in/yourprofile",
  "github": "github.com/yourusername",
  "pdfUrl": "/path/to/your/resume.pdf",
  "summary": "Your professional summary..."
}
```

#### 2. Update Skills

Edit `data/skills/skills.json`:

```json
{
  "summary": "Your skills summary...",
  "categories": [
    {
      "name": "Category Name",
      "items": [
        {
          "name": "Skill Name",
          "level": 8,
          "years": 5
        }
      ]
    }
  ]
}
```

#### 3. Update Experience

Edit `data/experience/experience.json`:

```json
{
  "summary": "Your experience summary...",
  "totalYears": 8,
  "positions": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "location": "Location",
      "period": "2021 - Present",
      "summary": "Role description...",
      "achievements": ["Achievement 1", "Achievement 2"],
      "technologies": ["Tech1", "Tech2"]
    }
  ]
}
```

#### 4. Update Projects

Edit `data/projects/projects.json`:

```json
{
  "summary": "Your projects summary...",
  "items": [
    {
      "name": "Project Name",
      "summary": "Project description...",
      "impact": "Business impact...",
      "technologies": ["Tech1", "Tech2"],
      "metrics": ["Metric 1", "Metric 2"]
    }
  ]
}
```

#### 5. Update Education

Edit `data/education/education.json`:

```json
{
  "summary": "Your education summary...",
  "items": [
    {
      "degree": "Degree Name",
      "institution": "Institution Name",
      "period": "2012 - 2016",
      "gpa": "3.8/4.0",
      "honors": ["Honor 1", "Honor 2"]
    }
  ],
  "certifications": ["Certification 1", "Certification 2"]
}
```

## Deployment

### Netlify (Recommended)

1. Create a Netlify account at [netlify.com](https://netlify.com)
2. Drag and drop the project folder onto Netlify's deployment page
3. Your site will be live instantly with a custom URL

**OR** Connect to Git:

1. Push your code to GitHub, GitLab, or Bitbucket
2. Connect your repository to Netlify
3. Netlify will automatically deploy on every push

### Other Static Hosts

This project is compatible with any static hosting service:

- **GitHub Pages**: Push to a `gh-pages` branch
- **Vercel**: Import project and deploy
- **AWS S3**: Upload files to an S3 bucket with static hosting enabled
- **Cloudflare Pages**: Connect repository and deploy

## Available Query Commands

When in Query Mode, try these commands:

- `skills` - Analyze technical capabilities
- `experience` - Review work history
- `projects` - Examine key projects
- `education` - Display academic background
- `contact` - Show contact information
- `summary` - Generate comprehensive summary
- `help` - Display all available commands

Natural language variations are supported (e.g., "show me skills", "what projects").

## Extending the System

### Adding a New Section

1. Create a new folder in `data/` (e.g., `data/awards/`)
2. Add a JSON file with your data structure
3. Update `app.js` to load the new data in the `loadAllData()` method
4. Add query handler in `handleQuery()` method
5. Add rendering logic for Overview, Query, and Deep Dive modes

Example:

```javascript
// In loadAllData()
const awardsResponse = await fetch('data/awards/awards.json');
this.data.awards = await awardsResponse.json();

// In handleQuery()
else if (normalizedQuery.includes('award')) {
    result = this.generateAwardsAnalysis();
}
```

## Design Philosophy

- **Professional Aesthetics**: Dark dashboard theme with high contrast and clean typography
- **Zero Dependencies**: Pure vanilla JavaScript, no frameworks or build tools
- **Performance**: All data loaded upfront, instant navigation between modes
- **Accessibility**: Keyboard navigation throughout, semantic HTML
- **Maintainability**: Modular architecture, clear separation of concerns
- **Extensibility**: Easy to add new sections and customize content

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

Uses modern ES6+ features including async/await, template literals, and arrow functions.

## Technical Details

- **No Build Process**: Works by opening `index.html` directly
- **Client-Side Only**: All processing happens in the browser
- **JSON Data**: All content stored in easy-to-edit JSON files
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Static**: No server-side processing or database required

## Customizing the Design

### Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --bg-primary: #0a0e1a;
    --accent-primary: #4a9eff;
    /* ... other variables ... */
}
```

### Typography

Change the font-family in `styles.css`:

```css
body {
    font-family: 'Your Font', monospace;
}
```

### Layout

Modify grid and flexbox properties in `styles.css` to adjust spacing and layout.

## License

This project is provided as-is for personal use. Customize and deploy as your professional resume.

## Support

For questions or issues:
1. Check the browser console for error messages
2. Verify all JSON files have valid syntax (use [jsonlint.com](https://jsonlint.com))
3. Ensure file paths are correct (case-sensitive on most hosting platforms)

## Version

**v1.0.0** - Initial release with three interaction modes and modular JSON architecture
