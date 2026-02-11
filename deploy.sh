#!/bin/bash
# Deploy script for S3 + CloudFront (Free Tier $0)

set -e

# Configuration
BUCKET="xxxpats-blog"  # CHANGE THIS to your unique bucket name
DIST_ID="ABCDE12345"  # CHANGE THIS to your CloudFront distribution ID

echo "🚀 xxxpats - Deployment to S3 + CloudFront"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if aws cli is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI not found. Please install it first.${NC}"
    exit 1
fi

# Check if bucket name is configured
if [ "$BUCKET" == "xxxpats-blog" ]; then
    echo -e "${YELLOW}⚠️  Please configure your S3 bucket name in this script!${NC}"
    read -p "Enter your S3 bucket name: " BUCKET
fi

if [ "$DIST_ID" == "ABCDE12345" ]; then
    echo -e "${YELLOW}⚠️  Please configure your CloudFront distribution ID!${NC}"
    read -p "Enter your CloudFront distribution ID: " DIST_ID
fi

# Build the project
echo -e "${BLUE}📦 Building project...${NC}"
npm run build

# Upload to S3
echo -e "${BLUE}☁️  Uploading to S3...${NC}"
aws s3 sync out/ "s3://$BUCKET/" --delete

# Invalidate CloudFront cache
if [ "$DIST_ID" != "ABCDE12345" ]; then
    echo -e "${BLUE}🔄 Invalidating CloudFront cache...${NC}"
    aws cloudfront create-invalidation \
        --distribution-id "$DIST_ID" \
        --paths "/*"

    echo -e "${GREEN}✅ CloudFront cache invalidated!${NC}"
fi

# Final URLs
echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
echo ""
echo "Your site will be available at:"
echo "  S3: https://$BUCKET.s3-website-us-east-1.amazonaws.com"
if [ "$DIST_ID" != "ABCDE12345" ]; then
    echo "  CloudFront: https://$DIST_ID.cloudfront.net"
fi
echo ""
echo -e "${BLUE}💡 Tip: You can create a GitHub Actions workflow to automate deployment${NC}"
