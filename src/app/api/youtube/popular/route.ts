import { YOUTUBE_API, YOUTUBE_API_KEY } from '@/config';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const params = new URLSearchParams({
      part: 'snippet,statistics',
      chart: 'mostPopular',
      regionCode: 'BR',
      maxResults: '10',
      key: YOUTUBE_API_KEY!,
    });

    const response = await fetch(`${YOUTUBE_API}/videos?${params}`);
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
