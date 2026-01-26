'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface MenuItem {
  label: string
  href?: string
  submenu?: { label: string; href: string }[]
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [language, setLanguage] = useState<'EN' | 'CN'>('EN')
  const menuRef = useRef<HTMLDivElement>(null)

  const menuItems: MenuItem[] = [
    {
      label: 'Entertainment',
      submenu: [
        { label: 'URBAN EXPLORATION | THE NORTH FACE', href: '/entertainment-marketing-case/the-north-face-urban-exploration' },
        { label: 'BEYOND BRAVE | DIESEL', href: '/entertainment-marketing-case/diesel-beyond-brave' },
        { label: 'FIND YOUR ISLAND | CORONA', href: '/entertainment-marketing-case/corona-find-your-island' },
        { label: 'MOON FESTIVAL | BUDWEISER', href: '/entertainment-marketing-case/budweiser-find-moon-festival' },
        { label: 'View all', href: '/entertainment-marketing-cases' }
      ]
    },
    {
      label: 'Experiential',
      submenu: [
        { label: 'WALKING WILD | MIZONE', href: '/experiential-marketing-case/mizone-walking-wild' },
        { label: 'PINNACLE ANNUAL MEETING | THE NORTH FACE', href: '/experiential-marketing-case/the-north-face-pinnacle-annual-meeting' },
        { label: 'AB-INBEV | BUDWEISER', href: '/experiential-marketing-case/budweiser-ab-inbev' },
        { label: 'SPARTAN KIDS | APTAMIL', href: '/experiential-marketing-case/aptamil-spartan-kids' },
        { label: 'HARBIN SUMMER FESTIVAL | HARBIN 1900', href: '/experiential-marketing-case/harbin-1900-summer-festival' },
        { label: 'View all', href: '/experiential-marketing-cases' }
      ]
    },
    { label: 'Our Clients', href: '#clients' },
    { label: 'The Vision', href: '#vision' },
    { label: 'Contact', href: '#contact' }
  ]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openDropdown])

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false)
    setOpenDropdown(null)

    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div ref={menuRef} className="fixed top-0 left-0 w-full z-50">
      <nav
        className={`flex justify-between items-center px-4 md:px-10 py-2 transition-all duration-300 ${isMenuOpen ? 'bg-black' : 'bg-black/50 backdrop-blur-sm'
          }`}
      >
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/logo-Bo3Eh-NI.png"
              alt="ELEV8 Logo"
              width={100}
              height={50}
              className="w-[100px] md:w-[125px] h-auto"
            />
          </Link>
        </div>

        <div className="flex items-center">
          <div className="hidden md:flex items-center text-white text-base cursor-pointer mr-6 font-normal">
            <span
              className={`px-2 transition-colors hover:text-gray-300 ${language === 'EN' ? 'font-bold' : ''}`}
              onClick={() => setLanguage('EN')}
            >
              EN
            </span>
            <span className="text-white px-1">|</span>
            <span
              className={`px-2 transition-colors hover:text-gray-300 ${language === 'CN' ? 'font-bold' : ''}`}
              onClick={() => setLanguage('CN')}
            >
              中文
            </span>
          </div>

          <button
            type="button"
            className="flex flex-col cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-8 h-0.5 bg-white mb-1.5 transition-all duration-300 ${isMenuOpen ? 'transform translate-y-2 rotate-45' : ''}`} />
            <div className={`w-8 h-0.5 bg-white mb-1.5 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-8 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'transform -translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Menu panel — same black as nav when open */}
      <div
        className={`w-full bg-black transition-all duration-500 ease-in-out overflow-y-auto ${isMenuOpen ? 'opacity-100 visible max-h-[calc(100vh-73px)]' : 'opacity-0 invisible max-h-0'
          }`}
      >
        <div className="px-6 py-8 md:px-12 md:py-12 flex flex-col items-center">
          <ul className="list-none w-full max-w-2xl flex flex-col items-center text-center space-y-2">
            {menuItems.map((item, index) => (
              <li key={index} className="relative w-full flex flex-col items-center">
                {item.submenu ? (
                  <div className="w-full flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="w-full text-xl md:text-2xl font-light text-white hover:text-gray-300 transition-colors py-4 md:py-5"
                    >
                      {item.label}
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 w-full flex flex-col items-center ${openDropdown === item.label ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                    >
                      <ul className="space-y-3 mt-2 w-full max-w-md flex flex-col items-center text-center">
                        {item.submenu.map((subItem, subIndex) => (
                          <li key={subIndex} className="w-full flex justify-center">
                            <Link
                              href={subItem.href}
                              onClick={() => handleLinkClick(subItem.href)}
                              className={`block py-3 md:py-4 transition-colors ${subItem.label === 'View all'
                                ? 'text-lg md:text-xl font-light text-gray-300 hover:text-white'
                                : 'text-base md:text-lg font-light text-gray-400 hover:text-white'
                                }`}
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href || '#'}
                    onClick={() => handleLinkClick(item.href || '#')}
                    className="block w-full text-xl md:text-2xl font-light text-white hover:text-gray-300 transition-colors py-4 md:py-5"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Language selector for mobile */}
          <div className="flex items-center justify-center text-white text-base mt-10 pt-10 border-t border-white/20">
            <span
              className={`px-3 cursor-pointer transition-colors ${language === 'EN' ? 'font-bold' : ''}`}
              onClick={() => setLanguage('EN')}
            >
              EN
            </span>
            <span className="text-white px-2">|</span>
            <span
              className={`px-3 cursor-pointer transition-colors ${language === 'CN' ? 'font-bold' : ''}`}
              onClick={() => setLanguage('CN')}
            >
              中文
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
