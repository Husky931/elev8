'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState<'EN' | 'CN'>('EN')

  const menuItems = [
    'Home',
    'Entertainment',
    'Experiential',
    'Our Clients',
    'The Vision',
    'Contact'
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full flex justify-between items-center px-10 py-2 bg-black/50 transition-all duration-300 z-50 ${isMenuOpen ? 'bg-[#111]' : ''}`}>
      <div className="flex items-center">
        <a href="/" className="flex items-center">
          <Image 
            src="/assets/logo-Bo3Eh-NI.png" 
            alt="ELEV8 Logo" 
            width={100} 
            height={50}
            className="w-[100px] h-[50px]"
          />
        </a>
      </div>

      <div className="flex items-center">
        <div className="flex items-center text-white text-base cursor-pointer mr-4 font-normal">
          <span 
            className={`px-1 transition-colors ${language === 'EN' ? 'font-bold' : ''}`}
            onClick={() => setLanguage('EN')}
          >
            EN
          </span>
          <span className="text-white px-1">|</span>
          <span 
            className={`px-1 transition-colors ${language === 'CN' ? 'font-bold' : ''}`}
            onClick={() => setLanguage('CN')}
          >
            中文
          </span>
        </div>

        <div 
          className="flex flex-col cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className={`w-8 h-0.5 bg-white mb-1.5 transition-all duration-300 ${isMenuOpen ? 'transform translate-y-2 rotate-45' : ''}`}></div>
          <div className={`w-8 h-0.5 bg-white mb-1.5 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-8 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'transform -translate-y-2 -rotate-45' : ''}`}></div>
        </div>
      </div>

      <div 
        className={`fixed top-14 left-0 w-full flex justify-center items-center flex-col bg-[#111] transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible h-0'
        }`}
        style={{ height: isMenuOpen ? 'auto' : '0' }}
      >
        <ul className="list-none">
          {menuItems.map((item, index) => (
            <li 
              key={index}
              className="my-3 text-xl font-light text-white cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
