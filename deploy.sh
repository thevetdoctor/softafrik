#!/bin/bash
set -e

DISTRIBUTION_ID="EKCCBSFH2M45H"

# echo "📦 Installing dependencies..."
# npm ci

echo "🔨 Building production bundle..."
npm run build

echo "🚀 Syncing build to S3..."
npx serverless s3sync

echo "🧹 Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/*" \
  --output text

echo "✅ Deployed! Changes will be live at https://softafrik.hobar.link in ~1-2 minutes."
