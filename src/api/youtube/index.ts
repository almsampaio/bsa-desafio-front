export async function fetchYouTubeVideos(query: string) {
  const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Erro ao buscar vídeos');
  return res.json();
}

export async function fetchYouTubeVideoDetails(videoId: string) {
  const res = await fetch(`/api/youtube/video?id=${videoId}`);
  if (!res.ok) throw new Error('Erro ao buscar detalhes do vídeo');
  return res.json();
}

export async function fetchYouTubeVideosStats(ids: string[]) {
  const res = await fetch(`/api/youtube/stats?ids=${ids.join(',')}`);
  if (!res.ok) throw new Error('Erro ao buscar estatística dos videos');
  return res.json();
}

export async function fetchYouTubePopularVideos() {
  const response = await fetch('/api/youtube/popular');
  if (!response.ok) throw new Error('Erro ao buscar vídeos populares');
  return response.json();
}
