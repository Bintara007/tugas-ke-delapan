import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Selamat Datang di <span className="text-indigo-400">NextAuth App</span>
        </h1>
        <p className="mt-6 text-lg text-gray-300">
          Aplikasi ini menggunakan Next.js dan NextAuth untuk sistem otentikasi dan proteksi halaman.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">
          <Link
            href="/login"
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-md font-semibold transition text-white"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-md font-semibold transition text-white"
          >
            Daftar
          </Link>
        </div>

        <div className="mt-16">
          <p className="text-sm text-gray-500">Halaman ini dapat diakses oleh siapa saja tanpa login.</p>
        </div>
      </div>
    </div>
  )
}
