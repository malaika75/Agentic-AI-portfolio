# Deployment Guide - Malaika Zahid Portfolio

## Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel (5 Minutes)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "feat: Agentic AI Portfolio"
git branch -M main
git remote add origin https://github.com/malaika75/portfolio.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import `malaika75/portfolio`
5. Click "Deploy" (Vercel auto-detects Next.js)
6. Done! Your portfolio is live at `https://portfolio-username.vercel.app`

### Step 3: Custom Domain (Optional)
1. Buy domain (Namecheap, GoDaddy, etc.)
2. In Vercel: Settings → Domains → Add Domain
3. Add DNS records from Vercel to your domain provider
4. Wait 24-48 hours for DNS propagation

## Environment Variables

No environment variables needed for basic deployment.

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.ts` and `globals.css`

### Deployment Issues
- Verify all dependencies in `package.json`
- Check Vercel build logs
- Ensure no TypeScript errors: `npm run build`

## Performance Optimization

Already included:
- Next.js Image optimization
- Font optimization (Geist)
- Code splitting
- Lazy loading with Framer Motion
- Tailwind CSS purging

## SEO Checklist

✅ Meta tags configured
✅ Open Graph tags
✅ Twitter Cards
✅ Semantic HTML
✅ Mobile responsive
✅ Fast loading

## Next Steps

1. Update project links when live
2. Add Google Analytics (optional)
3. Set up contact form backend (optional)
4. Add blog posts with MDX (optional)
5. Connect Calendly for scheduling

---

Need help? Email: malaika57680@gmail.com
