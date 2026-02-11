# xxxpats - Restaurant & Travel Blog

A modern, chic restaurant and travel blog built with Next.js, deployed on AWS S3 + CloudFront (100% free tier).

## 🚀 Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Deploy to S3 + CloudFront ($0 Cost)

#### Option 1: Manual Deployment
```bash
# 1. Make sure AWS CLI is installed
# 2. Create S3 bucket from AWS Console
# 3. Configure CloudFront distribution
# 4. Run deployment script
./deploy.sh
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

#### Option 2: GitHub Actions (Recommended)
```bash
# 1. Create GitHub repository
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/xxxpats.git
git push -u origin main

# 2. Push to GitHub
git push origin main

# GitHub Actions will automatically deploy on push
```

## 📁 Project Structure

```
restaurant-travel-blog/
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind CSS with custom colors
│   │   ├── layout.tsx       # Root layout with metadata (name: xxxpats)
│   │   └── page.tsx         # Homepage (16KB)
│   ├── components/          # Reusable React components
│   └── lib/                 # Utility functions
├── out/                     # Static export (for S3 deployment)
├── public/                  # Static assets
├── deploy.sh               # Deployment script
├── DEPLOYMENT.md           # Detailed deployment guide
├── DEPLOYMENT_READY.md     # Quick deployment reference
└── package.json            # Dependencies
```

## 🎨 Features

- ✅ **Modern Design**: Dark mode, smooth animations, parallax effects
- ✅ **Fully Responsive**: Mobile-first approach
- ✅ **Static Export**: Optimized for S3 + CloudFront
- ✅ **100% Free**: Uses AWS free tier (S3 + CloudFront)
- ✅ **Fast**: CDN delivery worldwide
- ✅ **SEO Optimized**: Proper metadata and structure
- ✅ **Type Safe**: Full TypeScript support

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Deployment**: AWS S3 + CloudFront
- **Images**: Unsplash (CDN optimized)

## 📄 Pages

### Homepage (`/`)
- Hero section with parallax effect
- Featured adventures (3 posts)
- Categories (6 topics)
- Latest posts (9 articles)
- Newsletter subscription
- Footer with social links

### Blog Post Example (`/post/:id`)
*To be implemented - dynamic routing*

## 🌐 Deployment URLs

After deployment, your site will be accessible at:
- **S3 Direct**: `https://your-bucket-name.s3-website-us-east-1.amazonaws.com`
- **CloudFront CDN**: `https://d123456.cloudfront.net`

## 💰 Cost Breakdown (Free Tier)

- **S3 Storage**: $0/GB for first 50GB/month
- **CloudFront Data Transfer**: $0.085/GB for first 1TB/month
- **Requests**: $0.00 per 10,000 requests

**Estimated monthly cost**: $0 (assuming under 50GB storage + 1TB transfer)

## 🎯 Next Steps

1. **Customize Content**: Add your own blog posts and images
2. **Deploy**: Follow DEPLOYMENT.md to deploy to S3 + CloudFront
3. **Custom Domain**: Connect your own domain (optional)
4. **Analytics**: Add Google Analytics (optional, free tier available)

## 📝 License

ISC

## 🤝 Contributing

This is a personal project, but feel free to fork and customize!

## 📧 Contact

For questions or feedback, reach out via the contact form (to be implemented).

---

Built with ❤️ and deployed on AWS free tier 🌤️

**Site Name:** xxxpats
