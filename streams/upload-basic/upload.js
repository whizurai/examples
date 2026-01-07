/**
 * Basic Video Upload Example (JavaScript)
 * 
 * Demonstrates simple video upload with progress tracking.
 */

const { WhizuraiClient } = require('@whizurai/sdk');
const fs = require('fs');
const path = require('path');

async function main() {
  // Initialize client
  const client = new WhizuraiClient({
    apiKey: process.env.CHEDDARWHIZZY_API_KEY,
    tenantId: process.env.TENANT_ID,
    projectId: process.env.PROJECT_ID,
  });

  // Path to your video
  const videoPath = process.argv[2] || './sample-video.mp4';

  if (!fs.existsSync(videoPath)) {
    console.error('❌ Video file not found:', videoPath);
    process.exit(1);
  }

  console.log('📤 Uploading video:', videoPath);

  try {
    // Upload with progress
    const videoId = await client.streams.uploadFile(videoPath, {
      title: path.basename(videoPath, path.extname(videoPath)),
      tags: ['example', 'demo'],
      onProgress: (progress) => {
        process.stdout.write(`\r⏳ Upload progress: ${progress}%`);
      },
    });

    console.log('\n✅ Upload complete!');
    console.log('📹 Video ID:', videoId);

    // Wait for processing
    console.log('\n⏳ Processing video (this may take a few minutes)...');
    
    const video = await client.streams.waitForReady(videoId, {
      timeout: 300000,
      onStatusChange: (status) => {
        console.log(`   Status: ${status}`);
      },
    });

    console.log('\n✅ Processing complete!');
    console.log('🎬 Duration:', Math.round(video.duration), 'seconds');
    console.log('📐 Resolution:', `${video.width}x${video.height}`);
    console.log('🎨 Variants:', video.variants.length, 'resolutions');

    // Get insights
    console.log('\n🔍 Fetching AI insights...');
    const insights = await client.streams.getInsights(videoId);

    console.log('\n✨ AI Insights:');
    console.log('   Aesthetic Score:', Math.round(insights.aestheticScore * 100) + '%');
    console.log('   Scenes Detected:', insights.scenes.length);
    console.log('   Smart Highlights:', insights.highlights.length);
    console.log('   Predicted Engagement:', Math.round(insights.viralityMarkers.predictedEngagement * 100) + '%');
    console.log('   Tags:', insights.tags.join(', '));

    // Publish to CDN
    console.log('\n🌐 Publishing to CDN...');
    const publishResult = await client.streams.publish(videoId);

    console.log('✅ Published!');
    console.log('🔗 CDN URL:', publishResult.cdnUrl);

    console.log('\n🎉 All done! Your video is live.');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main();

