"""
Basic Video Upload Example (Python)

Demonstrates simple video upload with progress tracking.
"""

import os
import sys
from pathlib import Path
from whizurai import WhizuraiClient


def main():
    # Initialize client
    client = WhizuraiClient(
        api_key=os.environ['CHEDDARWHIZZY_API_KEY'],
        tenant_id=os.environ['TENANT_ID'],
        project_id=os.environ['PROJECT_ID'],
    )

    # Get video path from arguments
    video_path = sys.argv[1] if len(sys.argv) > 1 else 'sample-video.mp4'

    if not os.path.exists(video_path):
        print(f'❌ Video file not found: {video_path}')
        sys.exit(1)

    print(f'📤 Uploading video: {video_path}')

    try:
        # Upload with progress
        video_id = client.streams.upload_file(
            video_path,
            title=Path(video_path).stem,
            tags=['example', 'demo'],
            on_progress=lambda p: print(f'\r⏳ Upload progress: {p}%', end=''),
        )

        print('\n✅ Upload complete!')
        print(f'📹 Video ID: {video_id}')

        # Wait for processing
        print('\n⏳ Processing video (this may take a few minutes)...')
        
        video = client.streams.wait_for_ready(
            video_id,
            timeout=300,
            on_status_change=lambda s: print(f'   Status: {s}'),
        )

        print('\n✅ Processing complete!')
        print(f'🎬 Duration: {round(video.duration)} seconds')
        print(f'📐 Resolution: {video.width}x{video.height}')
        print(f'🎨 Variants: {len(video.variants)} resolutions')

        # Get insights
        print('\n🔍 Fetching AI insights...')
        insights = client.streams.get_insights(video_id)

        print('\n✨ AI Insights:')
        print(f'   Aesthetic Score: {round(insights.aesthetic_score * 100)}%')
        print(f'   Scenes Detected: {len(insights.scenes)}')
        print(f'   Smart Highlights: {len(insights.highlights)}')
        print(f'   Predicted Engagement: {round(insights.virality_markers["predicted_engagement"] * 100)}%')
        print(f'   Tags: {", ".join(insights.tags)}')

        # Publish to CDN
        print('\n🌐 Publishing to CDN...')
        result = client.streams.publish(video_id)

        print('✅ Published!')
        print(f'🔗 CDN URL: {result["cdnUrl"]}')

        print('\n🎉 All done! Your video is live.')

    except Exception as e:
        print(f'\n❌ Error: {e}')
        sys.exit(1)


if __name__ == '__main__':
    main()

