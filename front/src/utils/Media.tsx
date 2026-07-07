import { type MediaField } from '../hooks/useAboutContent';

export function hasMedia(media: MediaField | undefined | null): boolean {
  if (!media) return false;
  return (media.type === 'image' && !!media.image) || (media.type === 'video' && !!media.video_url);
}
function toEmbedUrl(url: string): string {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;

  const vi = url.match(/vimeo\.com\/(\d+)/);
  if (vi) return `https://player.vimeo.com/video/${vi[1]}`;

  return url;
}

interface MediaProps {
  media:      MediaField;
  className?: string;
}

export default function Media({ media, className = '' }: MediaProps) {
  if (!media) return null;
  const base = `rounded-2xl shadow-lg w-full object-cover ${className}`;

  if (media.type === 'video' && media.video_url) {
    return <iframe src={toEmbedUrl(media.video_url)} className={`${base} aspect-video`} allowFullScreen />;
  }

  if (media.type === 'image' && media.image) {
    return <img src={media.image} alt="" className={base} />;
  }

  return null;
}