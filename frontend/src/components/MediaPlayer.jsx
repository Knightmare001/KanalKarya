import { getMediaTypeLabel, resolveMediaUrl } from '../utils/media';

export default function MediaPlayer({ post }) {
  const mediaSrc = resolveMediaUrl(post.mediaUrl);
  const coverSrc = resolveMediaUrl(post.coverUrl);

  if (post.mediaType === 'video') {
    return (
      <div className="overflow-hidden rounded-xl border border-blue-100 bg-slate-950 shadow-sm">
        <video
          src={mediaSrc}
          poster={coverSrc || undefined}
          controls
          className="aspect-video w-full"
        >
          Browser Anda tidak mendukung pemutaran video.
        </video>
      </div>
    );
  }

  if (post.mediaType === 'audio') {
    return (
      <div className="overflow-hidden rounded-xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6">
        {coverSrc && (
          <img
            src={coverSrc}
            alt={`Sampul ${post.title}`}
            width="640"
            height="360"
            className="mb-4 aspect-video w-full rounded-lg object-cover"
          />
        )}
        <p className="mb-2 text-xs font-semibold text-blue-700">
          Pemutar {getMediaTypeLabel(post.mediaType)}
        </p>
        <audio src={mediaSrc} controls className="w-full">
          Browser Anda tidak mendukung pemutaran audio.
        </audio>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-blue-100 bg-blue-50/60 shadow-sm">
      <img
        src={mediaSrc}
        alt={post.title}
        width="1280"
        height="720"
        className="max-h-[75vh] w-full object-contain"
      />
    </div>
  );
}
