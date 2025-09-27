import { Heart, ShoppingBag } from "lucide-react"
import Link from "next/link"
import SearchBar from "./search-bar"
import { redirect } from "next/navigation"


const NavigationBar = () => {
  return (
    <nav className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-100 my-4 rounded-full max-w-7xl mx-auto border-2 shadow-lg">
      {/* Left section - Brand and Search */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2" >
          <span className="font-bold text-2xl text-black">N</span>
          <span className="font-normal text-lg text-black">nitec.</span>
        </Link>
        <SearchBar />
      </div>

      {/* Right section - User Profile */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <Link href="/cart"><ShoppingBag  className="h-5 w-5 text-gray-700" /></Link>
        </button>
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <Heart className="h-5 w-5 text-gray-700" />
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-900">Ryman Alex</span>
          <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-sm font-medium">
            RA
          </div>
        </div>
      </div>
    </nav>
  )
}
export default NavigationBar