'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useEffect, useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [activeStyle, setActiveStyle] = useState({ width: 0, height: 0, left: 0, top: 0 })
  const navRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({})

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
  ]

  useEffect(() => {
    const activeLink = navLinks.find(link => {
      if (link.href === '/') {
        return pathname === link.href
      }
      return pathname.startsWith(link.href)
    })

    if (activeLink && navRefs.current[activeLink.href]) {
      const element = navRefs.current[activeLink.href]
      if (element) {
        const rect = element.getBoundingClientRect()
        const parentRect = element.parentElement?.parentElement?.getBoundingClientRect()
        
        if (parentRect) {
          setActiveStyle({
            width: rect.width,
            height: rect.height,
            left: rect.left - parentRect.left,
            top: rect.top - parentRect.top,
          })
        }
      }
    }
  }, [pathname, navLinks])

  return (
    <header className="sticky top-4 z-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar flottante */}
        <div className="relative flex items-center justify-between bg-[#FEF2F4]/90 backdrop-blur-md rounded-full px-6 py-2 shadow-lg border border-[#FEF2F4]">
          {/* Logo */}
          <Link href="/" className="text-2xl font-light tracking-wide z-10">
            Mau<span className="font-semibold text-[#D14D72]">Skin</span>
          </Link>

          {/* Navigation avec cercle flottant */}
          <nav className="relative">
            <ul className="flex space-x-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    ref={(el) => {
                      navRefs.current[link.href] = el
                    }}
                    className={`
                      relative z-10 block px-5 py-2 text-base font-medium rounded-full transition-colors duration-300
                      ${pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                        ? 'text-[#D14D72] font-semibold'
                        : 'text-gray-600 hover:text-[#D14D72]'
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Cercle flottant */}
            <div
              className="absolute bg-[#D14D72] rounded-full transition-all duration-300 ease-out shadow-md"
              style={{
                width: `${activeStyle.width}px`,
                height: `${activeStyle.height}px`,
                transform: `translate(${activeStyle.left}px, ${activeStyle.top}px)`,
              }}
            />
          </nav>

          {/* Bouton Contact + Panier */}
          <div className="flex items-center space-x-4 z-10">
            <Link
              href="/contact"
              className="px-5 py-2 text-base font-medium rounded-full bg-[#D14D72] text-white hover:bg-[#b83e62] transition-colors shadow-sm"
            >
              Contact
            </Link>
            
            <Link href="/cart" className="relative">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-gray-700 hover:text-[#D14D72] transition-colors" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
                />
              </svg>
              <span className="absolute -top-2 -right-2 bg-[#D14D72] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}