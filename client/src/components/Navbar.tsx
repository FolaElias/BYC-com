import { Search, User, Heart, ShoppingCart } from 'lucide-react'
import logo from '../assets/LOGO.png'

export default function Navbar() {
  return (
    <nav className="w-full bg-white">
      <div className="w-full px-10 h-16 flex items-center justify-between">

        {/* Left nav links */}
        <div className="flex items-center gap-8">
          <a href="#" className="text-base text-black hover:opacity-70 whitespace-nowrap">Shop Products</a>
          <a href="#" className="text-base text-black hover:opacity-70">Blog</a>
          <a href="#" className="text-base text-black hover:opacity-70">FAQ</a>
        </div>

        {/* Center logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <a href="/">
            <img src={logo} alt="BYC" className="h-10 w-auto" />
          </a>
        </div>

        {/* Right nav links + icons */}
        <div className="flex items-center gap-8">
          <a href="#" className="text-base text-black hover:opacity-70">About Us</a>
          <a href="#" className="text-base text-black hover:opacity-70">Contact</a>

          <div className="flex items-center gap-5">
            <button aria-label="Search" className="text-black hover:opacity-70 cursor-pointer">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Account" className="text-black hover:opacity-70 cursor-pointer">
              <User size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Wishlist" className="text-black hover:opacity-70 cursor-pointer">
              <Heart size={22} strokeWidth={1.5} />
            </button>
            <button aria-label="Cart" className="text-black hover:opacity-70 cursor-pointer">
              <ShoppingCart size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

      </div>
    </nav>
  )
}
