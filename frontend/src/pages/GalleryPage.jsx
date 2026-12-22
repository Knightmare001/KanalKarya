import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { postsApi } from '../services/api';

const MEDIA_FILTERS = [
  { value: '', label: 'Semua' },
  { value: 'image', label: 'Gambar' },
  { value: 'video', label: 'Video' },
  { value: 'audio', label: 'Audio' },
  { value: 'animation', label: 'Animasi' },
];

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mediaType = searchParams.get('media_type') || '';
  const userId = searchParams.get('user_id') || '';
  const creatorName = searchParams.get('creator') || '';
  const page = Number(searchParams.get('page')) || 1;

  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    postsApi
      .list({
        status: 'published',
        media_type: mediaType || undefined,
        user_id: userId || undefined,
        page,
        limit: 12,
      })
      .then((res) => {
        if (!active) return;
        setPosts(res?.data?.items || []);
        setPagination(
          res?.data?.pagination || { page: 1, totalPages: 1, total: 0 }
        );
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Gagal memuat daftar karya.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [mediaType, userId, page]);

  const updateParams = (next) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value) updated.delete(key);
      else updated.set(key, String(value));
    });
    setSearchParams(updated);
  };

  const handleSelectCreator = (creator) => {
    updateParams({
      user_id: creator.id,
      creator: creator.username,
      page: 1,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="mb-8 rounded-xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">
          Showcase Karya Multimedia
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-700 sm:text-base">
          Koleksi foto, video, audio, dan animasi yang dibagikan oleh anggota
          terdaftar.
        </p>
      </section>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jenis media">
          {MEDIA_FILTERS.map((item) => {
            const active = mediaType === item.value;
            return (
              <button
                key={item.value || 'all'}
                type="button"
                onClick={() => updateParams({ media_type: item.value, page: 1 })}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'border border-blue-200 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {userId && (
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <span>
              Pembuat: <strong className="text-blue-900">{creatorName || userId}</strong>
            </span>
            <button
              type="button"
              onClick={() => updateParams({ user_id: '', creator: '', page: 1 })}
              className="min-h-[44px] rounded-lg border border-blue-200 bg-white px-3 py-1 text-xs font-medium text-blue-800 hover:bg-blue-50"
            >
              Hapus filter
            </button>
          </div>
        )}
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-64 animate-pulse rounded-xl border border-blue-100 bg-blue-50"
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-medium text-red-900">{error}</p>
          <button
            type="button"
            onClick={() => updateParams({ page })}
            className="mt-4 min-h-[44px] rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
          >
            Muat ulang
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="rounded-xl border border-blue-100 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Belum ada karya yang ditampilkan
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {mediaType || userId
              ? 'Coba hapus filter untuk melihat seluruh karya yang tersedia.'
              : 'Unggah karya pertama Anda untuk ditampilkan di galeri.'}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {(mediaType || userId) && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="min-h-[44px] rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50"
              >
                Tampilkan semua
              </button>
            )}
            <Link
              to="/upload"
              className="min-h-[44px] inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
            >
              Unggah karya
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onSelectCreator={handleSelectCreator}
              />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman"
              className="mt-8 flex items-center justify-center gap-3"
            >
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => updateParams({ page: page - 1 })}
                className="min-h-[44px] rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50 disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <span className="text-sm text-slate-600">
                Halaman {pagination.page} dari {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => updateParams({ page: page + 1 })}
                className="min-h-[44px] rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50 disabled:opacity-40"
              >
                Berikutnya
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
