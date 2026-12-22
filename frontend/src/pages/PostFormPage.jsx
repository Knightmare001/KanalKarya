import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsApi } from '../services/api';

const MAX_BYTES = 50 * 1024 * 1024;

export default function PostFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mediaType, setMediaType] = useState('image');
  const [status, setStatus] = useState('published');
  const [mediaFile, setMediaFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [mediaPreview, setMediaPreview] = useState('');

  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return undefined;
    let active = true;
    setLoading(true);

    postsApi
      .getById(id)
      .then((res) => {
        if (!active) return;
        const post = res?.data;
        if (!post) {
          setError('Karya tidak ditemukan.');
          return;
        }
        if (post.userId !== user?.id) {
          setError('Anda tidak memiliki izin untuk mengedit karya ini.');
          return;
        }
        setTitle(post.title || '');
        setDescription(post.description || '');
        setMediaType(post.mediaType || 'image');
        setStatus(post.status || 'published');
      })
      .catch((err) => {
        if (active) setError(err.message || 'Gagal memuat data karya.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, isEdit, user?.id]);

  useEffect(() => {
    if (!mediaFile || !mediaFile.type.startsWith('image/')) {
      setMediaPreview('');
      return undefined;
    }
    const objectUrl = URL.createObjectURL(mediaFile);
    setMediaPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [mediaFile]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Judul karya wajib diisi.');
      return;
    }
    if (!isEdit && !mediaFile) {
      setError('File media utama wajib dipilih.');
      return;
    }
    if (mediaFile && mediaFile.size > MAX_BYTES) {
      setError('Ukuran file media melebihi batas 50 MB.');
      return;
    }
    if (coverFile && coverFile.size > MAX_BYTES) {
      setError('Ukuran file cover melebihi batas 50 MB.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('media_type', mediaType);
    formData.append('status', status);
    if (mediaFile) formData.append('media', mediaFile);
    if (coverFile) formData.append('cover', coverFile);

    setSubmitting(true);
    try {
      const res = isEdit
        ? await postsApi.update(id, formData)
        : await postsApi.create(formData);
      const savedId = res?.data?.id || id;
      navigate(savedId ? `/posts/${savedId}` : '/my-posts');
    } catch (err) {
      setError(err.message || 'Gagal menyimpan karya.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="h-96 animate-pulse rounded-xl bg-blue-50" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <Link
          to={isEdit ? `/posts/${id}` : '/my-posts'}
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-blue-700 hover:underline"
        >
          Kembali
        </Link>
      </div>

      <div className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-1 inline-block h-1 w-10 rounded-full bg-blue-700" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-blue-950">
          {isEdit ? 'Edit Karya' : 'Unggah Karya Baru'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Batas ukuran file maksimal 50 MB (gambar, video, atau audio).
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div>
            <label
              htmlFor="post-title"
              className="mb-1 block text-sm font-medium text-slate-800"
            >
              Judul Karya
            </label>
            <input
              id="post-title"
              type="text"
              maxLength={255}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600"
            />
          </div>

          <div>
            <label
              htmlFor="post-description"
              className="mb-1 block text-sm font-medium text-slate-800"
            >
              Deskripsi (Opsional)
            </label>
            <textarea
              id="post-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="post-media-type"
                className="mb-1 block text-sm font-medium text-slate-800"
              >
                Jenis Media
              </label>
              <select
                id="post-media-type"
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600"
              >
                <option value="image">Gambar</option>
                <option value="video">Video</option>
                <option value="audio">Audio</option>
                <option value="animation">Animasi</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="post-status"
                className="mb-1 block text-sm font-medium text-slate-800"
              >
                Status Publikasi
              </label>
              <select
                id="post-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600"
              >
                <option value="published">Tayang (Publik)</option>
                <option value="draft">Draf</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="post-media-file"
              className="mb-1 block text-sm font-medium text-slate-800"
            >
              File Media Utama{' '}
              {isEdit ? '(Opsional, kosongkan jika tidak diganti)' : '(Wajib)'}
            </label>
            <input
              id="post-media-file"
              type="file"
              accept="image/*,video/*,audio/*"
              onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-slate-700 file:mr-4 file:min-h-[44px] file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-800 hover:file:bg-blue-100"
            />
            {mediaFile && (
              <p className="mt-1 text-xs text-slate-600">
                Terpilih: {mediaFile.name}
              </p>
            )}
            {mediaPreview && (
              <img
                src={mediaPreview}
                alt="Pratinjau media"
                width="480"
                height="270"
                className="mt-3 max-h-56 rounded-lg border border-blue-100 object-contain"
              />
            )}
          </div>

          <div>
            <label
              htmlFor="post-cover-file"
              className="mb-1 block text-sm font-medium text-slate-800"
            >
              Gambar Sampul / Cover (Opsional)
            </label>
            <input
              id="post-cover-file"
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-slate-700 file:mr-4 file:min-h-[44px] file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-800 hover:file:bg-blue-100"
            />
            {coverFile && (
              <p className="mt-1 text-xs text-slate-600">
                Terpilih: {coverFile.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[44px] w-full rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:opacity-50"
          >
            {submitting
              ? 'Menyimpan...'
              : isEdit
                ? 'Simpan Perubahan'
                : 'Unggah Karya'}
          </button>
        </form>
      </div>
    </div>
  );
}
