import { YOUTUBE_API, YOUTUBE_API_KEY } from '@/config';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json(
      { error: "Missing query param 'q'" },
      { status: 400 },
    );
  }

  const apiKey = YOUTUBE_API_KEY;
  const url = new URL(`${YOUTUBE_API}/search`);
  url.searchParams.set('part', 'snippet');
  url.searchParams.set('maxResults', '10');
  url.searchParams.set('type', 'video');
  url.searchParams.set('q', query);
  url.searchParams.set('key', apiKey || '');

  const res = await fetch(url.toString());

  const data = await res.json();

  return NextResponse.json(data);
}
