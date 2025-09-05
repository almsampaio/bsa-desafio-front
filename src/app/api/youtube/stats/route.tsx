import { YOUTUBE_API, YOUTUBE_API_KEY } from '@/config';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ids = searchParams.get('ids');

  if (!ids) {
    return NextResponse.json({ error: 'Missing ids' }, { status: 400 });
  }

  const url = `${YOUTUBE_API}/videos?part=statistics,snippet&id=${ids}&key=${YOUTUBE_API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return NextResponse.json(data);
}
