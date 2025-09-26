import { Search } from "lucide-react"

const SearchBar = () => {
  return (
    <div className="flex items-center border border-gray-200 rounded-full px-3 py-2 bg-gray-50 max-w-sm">
      <input 
        type="text" 
        placeholder="Search products..." 
        className="w-full bg-transparent focus:outline-none text-sm placeholder-gray-500" 
      />
      <button className="p-1 ml-2 rounded-full bg-black text-white hover:bg-gray-800 transition-colors">
        <Search className="h-4 w-4" />
      </button>
    </div>
  )
}
export default SearchBar