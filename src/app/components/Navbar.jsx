// src/app/components/Navbar.jsx
'use client' // Wajib karena menggunakan hook

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()
  
  const isActive = (path) => {
    return pathname === path
  }

  return (
    <nav className="p-4 bg-white shadow-md flex gap-4">
      <Link 
        href="/" 
        className={`font-bold ${isActive('/') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
      >
        Home
      </Link>
      <Link 
        href="/blog" 
        className={`hover:text-blue-500 ${isActive('/blog') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
      >
        Blog
      </Link>
      <Link 
        href="/about" 
        className={`hover:text-blue-500 ${isActive('/about') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
      >
        About
      </Link>
    </nav>
  )
}