import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { q } = await request.json();

    console.log(q, 'qqqqqq');
  } catch (e) {
    console.error(e);
  }
}
