// src/app/page.jsx
export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Selamat Datang di Blog Next.js</h1>
      <p className="text-gray-600 mb-6">
        Ini adalah aplikasi blog sederhana yang dibangun dengan Next.js 14 dan App Router.
        Pelajari cara membuat routing, layout, dan halaman dinamis dengan mudah.
      </p>
      <div className="bg-blue-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Fitur yang dipelajari:</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>File-system based routing</li>
          <li>Layout persisten dengan Navbar</li>
          <li>Dynamic routes dengan [slug]</li>
          <li>Navigasi dengan Link component</li>
          <li>Server Components default</li>
        </ul>
      </div>
    </div>
  )
}