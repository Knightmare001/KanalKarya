import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import { useAuth } from '../context/AuthContext';
import { postsApi } from '../services/api';
import { formatDate, getMediaTypeLabel, resolveMediaUrl } from '../utils/media';

export default function MyPostsPage() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState('published');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [targetPost, setTargetPost] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPosts = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    setError('');
    try {
      const res = await postsApi.list({
        user_id: user.id,
        status: statusFilter,
        limit: 50,
      });
      setPosts(res?.data?.items || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat karya Anda.');
    } finally {
      setLoading(false);
    }
  }, [user?.id, statusFilter]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleConfirmDelete = async () => {
    if (!targetPost) return;
    setDeleting(true);
    try {
      await postsApi.remove(targetPost.id);
      setTargetPost(null);
      fetchPosts();
    } catch (err) {
      setError(err.message || 'Gagal menghapus karya.');
      setTargetPost(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 border-b border-blue-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-950">
            Karya Saya
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola karya yang sudah Anda unggah.
          </p>
        </div>
        <Link
          to="/upload"
          className="min-h-[44px] inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          Unggah Karya Baru
        </Link>
      </div>

      <div className="mb-6 flex gap-2" role="group" aria-label="Filter status karya">
        {[
          { value: 'published', label: 'Tayang' },
          { value: 'draft', label: 'Draf' },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setStatusFilter(item.value)}
            className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              statusFilter === item.value
                ? 'bg-blue-700 text-white'
                : 'border border-blue-200 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-24 animate-pulse rounded-xl bg-blue-50"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {error}
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="rounded-xl border border-blue-100 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Belum ada karya pada status {statusFilter === 'draft' ? 'draf' : 'tayang'}.
          </p>
          <Link
            to="/upload"
            className="mt-4 min-h-[44px] inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            Unggah Karya
          </Link>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <ul className="space-y-3">
          {posts.map((post) => {
            const thumb = resolveMediaUrl(
              post.coverUrl ||
                (post.mediaType === 'image' || post.mediaType === 'animation'
                  ? post.mediaUrl
                  : '')
            );
            return (
              <li
                key={post.id}
                className="flex flex-col gap-4 rounded-xl border border-blue-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-blue-50">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={post.title}
                        width="96"
                        height="64"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-medium text-blue-800">
                        {getMediaTypeLabel(post.mediaType)}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Link
                      to={`/posts/${post.id}`}
                      className="font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-slate-600">
                      {getMediaTypeLabel(post.mediaType)} ·{' '}
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/posts/${post.id}/edit`}
                    className="min-h-[44px] inline-flex items-center rounded-lg border border-blue-200 px-3.5 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setTargetPost(post)}
                    className="min-h-[44px] rounded-lg bg-red-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-red-800"
                  >
                    Hapus
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={Boolean(targetPost)}
        title="Hapus karya ini?"
        message={`Karya "${targetPost?.title || ''}" akan dihapus secara permanen beserta file medianya.`}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTargetPost(null)}
      />
    </div>
  );
}
