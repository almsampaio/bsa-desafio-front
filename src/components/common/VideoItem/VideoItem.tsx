export const VideoItem = () => {
  return (
    <div>
      <div className="w-full aspect-video">
        <iframe
          id="existing-iframe-example"
          className="w-full h-full rounded-lg"
          src="https://www.youtube.com/embed/M7lc1UVf-VE?enablejsapi=1"
        ></iframe>
      </div>
      <div className="py-2">
        <h3 className="font-medium">Título do vídeo</h3>
        <p className="text-sm text-zinc-400">100,000 visualizações</p>
      </div>
    </div>
  );
};
