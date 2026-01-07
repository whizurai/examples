# Whizurai Streams - Examples

Example projects demonstrating how to use Whizurai Streams.

## Examples

### 1. upload-basic/
Basic video upload with progress tracking.

**Files**:
- `upload.js` - JavaScript/Node.js example
- `upload.py` - Python example

**Run**:
```bash
# JavaScript
cd upload-basic
export CHEDDARWHIZZY_API_KEY=whizur_sk_...
export TENANT_ID=your-tenant-id
export PROJECT_ID=your-project-id
node upload.js path/to/video.mp4

# Python
python upload.py path/to/video.mp4
```

### 2. player-embed/ (Future)
Embed video player in web applications.

### 3. auto-highlight-reel/ (Future)
Auto-generate highlight reels from uploaded videos.

## Prerequisites

### JavaScript Examples
```bash
npm install @whizurai/sdk
```

### Python Examples
```bash
pip install whizurai
```

## Environment Variables

All examples require:

```bash
export CHEDDARWHIZZY_API_KEY=whizur_sk_your-api-key
export TENANT_ID=your-tenant-id
export PROJECT_ID=your-project-id
```

Get these from your Whizurai dashboard: https://whizur.qa.whizurai.com/settings/api-keys

## Sample Videos

Download sample videos for testing:

```bash
# Download Big Buck Bunny (free test video)
curl -o sample-video.mp4 \
  https://download.blender.org/demo/movies/BBB/bbb_sunflower_1080p_30fps_normal.mp4
```

## Output

All examples output:
- ✅ Video ID
- 📊 Processing status updates
- 🎬 Video duration and resolution
- ✨ AI insights (aesthetic score, scenes, highlights)
- 🔗 CDN URL for playback

## Troubleshooting

**"File too large" error**:
- Maximum file size is 5GB
- Compress video before uploading

**"Invalid API key" error**:
- Check that `CHEDDARWHIZZY_API_KEY` is set correctly
- Verify key is active in dashboard

**"Timeout waiting for video" error**:
- Processing can take up to 10 minutes for large videos
- Increase timeout parameter

## Next Steps

- Read [Quickstart Guide](../../docs/getting-started/streams-quickstart.md)
- Browse [API Reference](../../docs/api/streams-api.md)
- Explore [SDK Documentation](../../docs/sdk/)

