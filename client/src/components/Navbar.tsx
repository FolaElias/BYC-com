import { useState } from 'react'
import { Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react'
import logo from '../assets/LOGO.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-white relative">

      {/* Main bar */}
      <div className="w-full px-6 md:px-10 h-16 flex items-center justify-between">

        {/* Left nav links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-base text-black hover:opacity-70 whitespace-nowrap">Shop Products</a>
          <a href="#" className="text-base text-black hover:opacity-70">Blog</a>
          <a href="#" className="text-base text-black hover:opacity-70">FAQ</a>
        </div>

        {/* Hamburger — visible on mobile */}
        <button
          className="md:hidden text-black hover:opacity-70 cursor-pointer"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <a href="/">
            <img src={logo} alt="BYC" className="h-9 md:h-10 w-auto" />
          </a>
        </div>

        {/* Right nav links + icons */}
        <div className="flex items-center gap-5 md:gap-8">
          {/* Text links — hidden on mobile */}
          <a href="#" className="hidden md:block text-base text-black hover:opacity-70">About Us</a>
          <a href="#" className="hidden md:block text-base text-black hover:opacity-70">Contact</a>

          {/* Icons — always visible */}
          <div className="flex items-center gap-4 md:gap-5">
            <button aria-label="Search" className="text-black hover:opacity-70 cursor-pointer">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Account" className="text-black hover:opacity-70 cursor-pointer">
              <User size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Wishlist" className="hidden sm:block text-black hover:opacity-70 cursor-pointer">
              <Heart size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Cart" className="text-black hover:opacity-70 cursor-pointer">
              <ShoppingCart size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          <a href="#" className="text-base text-black hover:opacity-70">Shop Products</a>
          <a href="#" className="text-base text-black hover:opacity-70">Blog</a>
          <a href="#" className="text-base text-black hover:opacity-70">FAQ</a>
          <a href="#" className="text-base text-black hover:opacity-70">About Us</a>
          <a href="#" className="text-base text-black hover:opacity-70">Contact</a>
        </div>
      )}

    </nav>
  )
}
