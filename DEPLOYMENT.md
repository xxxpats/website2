# S3 + CloudFront Deployment Guide (Free Tier $0)

## Architecture
- **S3**: Static website hosting (free 50GB/month storage)
- **CloudFront**: CDN delivery (free 1TB/month data transfer)
- **GitHub**: Source code (optional, for version control)

## Prerequisites
- AWS account (free tier available)
- AWS CLI installed locally

## Setup Steps

### 1. Create S3 Bucket
```bash
# Create bucket (unique name globally)
aws s3 mb s3://your-unique-bucket-name --region us-east-1

# Configure bucket for static website hosting
aws s3 website s3://your-unique-bucket-name/ \
  --index-document index.html \
  --error-document 404.html

# Enable static website hosting from AWS Console:
# 1. Go to S3 > Select bucket > Properties
# 2. Scroll to "Static website hosting"
# 3. Click "Edit"
# 4. Select "Use this bucket to host a website"
# 5. Index document: index.html
# 6. Error document: 404.html
# 7. Click "Save changes"
```

### 2. Upload Static Files to S3
```bash
# Navigate to the output directory
cd /home/alex/.openclaw/workspace/restaurant-travel-blog

# Upload all files (recursive)
aws s3 sync out/ s3://your-unique-bucket-name/ --delete

# Verify
aws s3 ls s3://your-unique-bucket-name/
```

### 3. Set Bucket Permissions (for public access)
```bash
# Disable "Block all public access" (needed for CloudFront)
# Or use bucket policy (if Block Public Access is enabled)

# From AWS Console:
# 1. Select bucket
# 2. Go to Permissions tab
# 3. Bucket Policy > Edit
# 4. Add this policy:

{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-unique-bucket-name/*"
    }
  ]
}
```

### 4. Create CloudFront Distribution
From AWS Console:
1. Go to CloudFront > Create distribution
2. Origin settings:
   - Origin domain: Select your S3 bucket (not the static website endpoint)
   - Origin access control: Create new > Canned origin access control > Ok
3. Settings:
   - Viewer protocol policy: Redirect HTTP to HTTPS (if using SSL)
   - Allowed HTTP methods: GET, HEAD, OPTIONS
   - Cache based on: All Requester
   - Compress objects automatically: Yes
4. Default root object: index.html
5. CDN Settings:
   - Price class: Use this price class (Select #1 All Edge Locations - in us-east-1)
6. Wait for distribution deployment (~10-15 minutes)
7. Copy your CloudFront distribution URL (format: https://d123456.cloudfront.net)

## Cost Breakdown (Free Tier)
- **S3 Storage**: $0/GB for first 50GB/month
- **CloudFront Data Transfer**: $0.085/GB for first 1TB/month
- **Requests**: $0.00 per 10,000 requests

**Estimated monthly cost**: ~$0-5 (only if you exceed free tier)

## Auto-Deploy Script
```bash
#!/bin/bash
# deploy-to-s3.sh - Update S3 and CloudFront

BUCKET="your-unique-bucket-name"
DIST_ID="your-cloudfront-distribution-id"

echo "🚀 Deploying to S3..."

# Build the project
npm run build

# Upload to S3
aws s3 sync out/ s3://$BUCKET/ --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id $DIST_ID \
  --paths "/*"

echo "✅ Deployment complete!"
```

## Access URLs
- **S3 Direct**: https://your-unique-bucket-name.s3-website-us-east-1.amazonaws.com
- **CloudFront CDN**: https://d123456.cloudfront.net

## Benefits
- ✅ Free tier for first 12 months (or lifetime for some tiers)
- ✅ Global CDN (CloudFront)
- ✅ HTTPS support (CloudFront SSL)
- ✅ Automatic scaling
- ✅ Low latency worldwide

## Troubleshooting

### Bucket not accessible
- Check "Block all public access" is disabled
- Verify bucket policy allows public reads

### Images not loading
- Ensure `next.config.ts` has `images.remotePatterns` configured
- Check S3 public access policies

### Cache issues
- Invalidate CloudFront cache after deployment
- Use `aws cloudfront create-invalidation` command

## GitHub Integration (Optional)
```bash
# Create GitHub repo
git init
git add out/
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/restaurant-blog.git
git push -u origin main

# Use GitHub Pages as additional deployment option
# Settings > Pages > Source: main branch
```
