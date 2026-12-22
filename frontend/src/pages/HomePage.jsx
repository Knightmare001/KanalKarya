import { Link } from 'react-router-dom';
import homeVisual from '../assets/gambar_home.png';

const CREATORS = ['Anugrah Ryan', 'Egi Prayogi', 'Teuku Malam Putra'];

export default function HomePage() {
  return (
    <div className="bg-white">
      <section className="relative flex items-center overflow-hidden bg-gradient-to-br from-blue-50/70 via-white to-white lg:min-h-[calc(100vh-4rem)]">
        {/* Soft blue decorative shapes on the left side */}
        <div aria-hidden="true" className="pointer-events-none hidden lg:block">
          <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-blue-100/70" />
          <div className="absolute bottom-10 left-8 h-24 w-24 rounded-full bg-blue-200/40" />
          <div className="absolute top-24 left-[30%] h-10 w-10 rounded-full border-2 border-blue-200/80" />
          <div className="absolute bottom-24 left-[28%] h-4 w-4 rounded-full bg-blue-300/70" />
          <div className="absolute top-[52%] left-6 grid grid-cols-3 gap-2 opacity-50">
            {Array.from({ length: 9 }).map((_, idx) => (
              <span key={idx} className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            ))}
          </div>
        </div>

        {/* Hero collage positioned cleanly on the right */}
        <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%]">
          <img
            src={homeVisual}
            alt="Kolase karya multimedia foto, video, audio, dan animasi di KanalKarya"
            width="1920"
            height="1080"
            fetchPriority="high"
            className="h-full w-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-white via-white/75 to-transparent"
          />
        </div>

        <div className="relative z-10 w-full px-6 py-12 sm:px-10 sm:py-16 lg:px-14 xl:px-25">
          <div className="max-w-md space-y-6 lg:max-w-[36%]">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-sm bg-blue-700" />
              <span className="text-2xl font-extrabold tracking-tight text-blue-800 sm:text-3xl">KanalKarya</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
              Jelajahi
              <br />
              Karya Kreatif
              <br />
              <span className="relative inline-block text-blue-700">
                dalam Satu Tempat
                <span aria-hidden="true" className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-blue-300/80" />
              </span>
            </h1>

            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              Platform berbagi dan showcase karya multimedia seperti foto, video, audio, dan animasi. Tempat Anda bisa
              mengunggah karya sendiri sekaligus menemukan karya kreator lain.
            </p>

            <div className="pt-2">
              <Link
                to="/gallery"
                className="min-h-[48px] inline-flex items-center justify-center rounded-xl bg-blue-700 px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
              >
                Mulai Jelajahi
              </Link>
            </div>
          </div>

          <div className="mt-10 lg:hidden">
            <img
              src={homeVisual}
              alt="Kolase karya multimedia foto, video, audio, dan animasi di KanalKarya"
              width="1280"
              height="720"
              fetchPriority="high"
              className="w-full rounded-2xl border border-blue-100 object-cover object-right shadow-sm"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="created-by-heading" className="border-t border-blue-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <h2
            id="created-by-heading"
            className="text-center text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl"
          >
            Created by
          </h2>

          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {CREATORS.map((name) => (
              <li
                key={name}
                className="flex items-center gap-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <div
                  aria-hidden="true"
                  className="h-16 w-16 shrink-0 rounded-full border border-blue-200 bg-slate-100 sm:h-20 sm:w-20"
                />
                <p className="text-lg font-semibold text-slate-900 sm:text-xl">{name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
