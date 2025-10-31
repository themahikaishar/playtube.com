import { BiUser } from "react-icons/bi"
import SearchBar from "./SearchBar"

export default function Header() { 
  return (
    <header className="h-14 px-4 sticky top-0 grid grid-cols-[1fr,3fr,1fr] gap-4 bg-gray-900 border-b-2 border-gray-700">
      {/* Header Left */}
      <div className="flex items-center">
        <a className="font-bold text-2xl" href="/">PlayTube</a>
      </div>

      {/* Header Center */}
      <div className="flex items-center justify-center">
        <SearchBar />          
      </div>

      {/* Header Right */}
      <div className="flex items-center justify-end">
        <div className="h-10 aspect-square grid place-items-center bg-gray-700 rounded-full cursor-pointer hover:bg-gray-600">
          <BiUser />
        </div>
      </div>
    </header>
  )
}