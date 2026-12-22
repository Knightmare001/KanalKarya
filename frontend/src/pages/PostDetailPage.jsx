import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import MediaPlayer from '../components/MediaPlayer';
import { useAuth } from '../context/AuthContext';
import { postsApi } from '../services/api';
import { formatDate, getMediaTypeLabel } from '../utils/media';

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    postsApi
      .getById(id)
      .then((res) => {
        if (!active) return;
        setPost(res?.data || null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Gagal memuat detail karya.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isOwner = Boolean(user?.id && post?.userId === user.id);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await postsApi.remove(post.id);
      navigate('/my-posts');
    } catch (err) {
      setError(err.message || 'Gagal menghapus karya.');
      setConfirmOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="h-80 animate-pulse rounded-xl bg-blue-50" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-xl border border-blue-100 bg-white p-8 text-center">
          <p className="text-base font-medium text-slate-900">
            {error || 'Karya tidak ditemukan.'}
          </p>
          <Link
            to="/gallery"
            className="mt-4 min-h-[44px] inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            Kembali ke Galeri
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <Link
          to="/gallery"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-blue-700 hover:underline"
        >
          Kembali ke Galeri
        </Link>
      </div>

      <article className="space-y-6">
        <MediaPlayer post={post} />

        <div className="flex flex-col gap-4 border-b border-blue-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
              <span>{getMediaTypeLabel(post.mediaType)}</span>
              <span className="text-slate-400">·</span>
              <span className="font-normal text-slate-600">
                {formatDate(post.createdAt)}
              </span>
              {post.status === 'draft' && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">
                  Draf
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {post.title}
            </h1>
            <p className="text-sm text-slate-600">
              Oleh{' '}
              <Link
                to={`/gallery?user_id=${encodeURIComponent(post.user?.id || '')}&creator=${encodeURIComponent(post.user?.username || '')}`}
                className="font-medium text-blue-800 hover:underline"
              >
                {post.user?.username || 'Anonim'}
              </Link>
            </p>
          </div>

          {isOwner && (
            <div className="flex gap-2">
              <Link
                to={`/posts/${post.id}/edit`}
                className="min-h-[44px] inline-flex items-center rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="min-h-[44px] rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
              >
                Hapus
              </button>
            </div>
          )}
        </div>

        {post.description ? (
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
            {post.description}
          </p>
        ) : (
          <p className="text-sm italic text-slate-500">
            Tidak ada deskripsi tambahan untuk karya ini.
          </p>
        )}
      </article>

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus karya ini?"
        message={`Karya "${post.title}" akan dihapus secara permanen beserta file medianya.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
