import { Link } from 'react-router-dom';
import { getMediaTypeLabel, resolveMediaUrl } from '../utils/media';

export default function PostCard({ post, onSelectCreator }) {
  const previewSrc = resolveMediaUrl(
    post.coverUrl ||
      (post.mediaType === 'image' || post.mediaType === 'animation'
        ? post.mediaUrl
        : '')
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        to={`/posts/${post.id}`}
        className="relative block aspect-video w-full overflow-hidden bg-blue-50"
      >
        {previewSrc ? (
          <img
            src={previewSrc}
            alt={post.title}
            width="640"
            height="360"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-medium text-blue-800">
            {getMediaTypeLabel(post.mediaType)}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-blue-700">
            <span>{getMediaTypeLabel(post.mediaType)}</span>
            {post.status === 'draft' && (
              <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">
                Draf
              </span>
            )}
          </div>
          <h2 className="text-base font-semibold leading-snug text-slate-900">
            <Link
              to={`/posts/${post.id}`}
              className="hover:text-blue-700"
            >
              {post.title}
            </Link>
          </h2>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
          {onSelectCreator && post.user?.id ? (
            <button
              type="button"
              onClick={() => onSelectCreator(post.user)}
              className="font-medium text-slate-700 hover:text-blue-700 hover:underline"
            >
              {post.user.username}
            </button>
          ) : (
            <span className="font-medium text-slate-700">
              {post.user?.username || 'Anonim'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
