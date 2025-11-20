# Travel Journal - Deployment Guide

## Pre-Deployment Checklist

- [ ] All images added to `src/assets/images/`
- [ ] Project data updated in `src/app/data/journal-entries.ts`
- [ ] Contact links updated in `src/app/components/contact/`
- [ ] Theme colors customized in `src/styles.scss` (optional)
- [ ] `npm run build` completes successfully
- [ ] Tested on mobile devices
- [ ] All links are correct and working

## Deployment Options

### Option 1: Netlify (Recommended for Beginners)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Create Netlify Account**
   - Go to https://netlify.com
   - Sign up with GitHub or email

3. **Deploy**
   - Drag and drop `dist/travel-journal-portfolio` folder to Netlify
   - Or connect GitHub repo for automatic deployments

4. **Custom Domain** (Optional)
   - In Netlify settings, add your custom domain

### Option 2: Vercel

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign in with GitHub

3. **Deploy**
   - Push your code to GitHub
   - Vercel will auto-deploy on each push

4. **Configuration**
   - Vercel auto-detects Angular projects
   - No additional config needed

### Option 3: GitHub Pages

1. **Install GitHub Pages package**
   ```bash
   npm install --save-dev angular-cli-ghpages
   ```

2. **Build with base href**
   ```bash
   ng build --base-href="/travel-journal-portfolio/"
   ```

3. **Deploy**
   ```bash
   npx ngh --dir=dist/travel-journal-portfolio
   ```

4. **Settings**
   - Go to repository Settings → Pages
   - Select "Deploy from branch"
   - Choose `gh-pages` branch

### Option 4: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   - Select your project
   - Set public directory to `dist/travel-journal-portfolio`

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

### Option 5: AWS S3 + CloudFront

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Create S3 bucket**
   - Go to AWS S3 console
   - Create bucket with your domain name
   - Enable static website hosting

3. **Upload files**
   ```bash
   aws s3 sync dist/travel-journal-portfolio s3://your-bucket-name/
   ```

4. **Setup CloudFront** (Optional)
   - Creates CDN for faster loading
   - Provides HTTPS automatically

### Option 6: Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18 as builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist/travel-journal-portfolio /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Build Docker image**
   ```bash
   docker build -t travel-journal:latest .
   ```

3. **Run container**
   ```bash
   docker run -p 80:80 travel-journal:latest
   ```

## Performance Optimization

### Before Deployment

1. **Optimize Images**
   ```bash
   # Use tools like:
   - TinyPNG (https://tinypng.com)
   - ImageOptim
   - Squoosh (https://squoosh.app)
   ```

2. **Enable Production Mode**
   - Build uses `--prod` flag by default
   - Includes tree-shaking and minification

3. **Enable Compression**
   - Netlify/Vercel handle automatically
   - For custom servers, enable gzip

### After Deployment

1. **Monitor Performance**
   - Use Google PageSpeed Insights
   - Check Core Web Vitals
   - Use Lighthouse

2. **Setup Analytics** (Optional)
   - Add Google Analytics
   - Monitor user behavior

## SSL/HTTPS Setup

### Netlify
- HTTPS automatically enabled
- Free SSL certificate included

### Vercel
- HTTPS automatically enabled
- Free SSL certificate included

### GitHub Pages
- HTTPS automatically enabled for *.github.io domains

### Custom Domain with Firebase
- Free SSL certificate from Google Cloud
- Auto-renewal included

### AWS S3 + CloudFront
- Purchase SSL from AWS Certificate Manager (free)
- Enable in CloudFront distribution

## Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=dist/travel-journal-portfolio
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Setup
1. Generate Netlify tokens
2. Add to GitHub Secrets
3. Push to main branch to auto-deploy

## Environment-Specific Configuration

### Development
```bash
npm start
# Runs on localhost:4200
# Full source maps
# Slow reload time
```

### Production
```bash
npm run build
# Optimized bundles
# No source maps
# Minified code
```

## Post-Deployment Checklist

- [ ] Site loads on custom domain
- [ ] All pages accessible
- [ ] Images display correctly
- [ ] Theme toggle works
- [ ] Forms validate properly
- [ ] Links work correctly
- [ ] Mobile layout responsive
- [ ] Performance acceptable
- [ ] SEO meta tags present
- [ ] Analytics tracking working

## Monitoring & Maintenance

### Setup Monitoring
1. **Google Analytics**
   - Track user behavior
   - Monitor traffic sources

2. **Sentry** (Error Tracking)
   - Track application errors
   - Get alerts on failures

3. **Uptime Monitor**
   - UptimeRobot (free)
   - Pingdom
   - Watch for downtime

### Regular Maintenance
- Check for security updates monthly
- Update Angular dependencies quarterly
- Review analytics monthly
- Test all pages monthly

## Rollback Plan

### If deployment fails
1. Revert to previous commit
2. Fix issues locally
3. Re-deploy

### For Netlify
- Navigate to Deploys
- Click on previous successful deploy
- Click "Publish deploy"

### For GitHub Pages
- Go to gh-pages branch
- Revert to previous commit
- Push changes

## Cost Estimation

| Service | Cost | Notes |
|---------|------|-------|
| Netlify | Free | Generous free tier |
| Vercel | Free | Great for Next.js, works with Angular |
| GitHub Pages | Free | Free with GitHub repo |
| Firebase | Free | Up to 10GB storage |
| AWS S3 | ~$0.50/month | Minimal for small site |
| Domain | $8-15/year | GoDaddy, Namecheap, etc. |
| SSL | Free | Built-in for most services |

## SEO Configuration

### Add Meta Tags
In `src/index.html`:

```html
<meta name="description" content="My career journey portfolio">
<meta name="keywords" content="portfolio, projects, career">
<meta name="og:title" content="Travel Journal">
<meta name="og:description" content="My career journey portfolio">
<meta name="og:image" content="your-image-url">
```

### Sitemap
Create `src/assets/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/journey</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/about</loc>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/contact</loc>
    <priority>0.7</priority>
  </url>
</urlset>
```

### robots.txt
Create `src/assets/robots.txt`:

```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

---

**Ready to deploy? Choose your platform above and get started!**
