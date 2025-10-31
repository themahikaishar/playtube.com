import { BiSearch } from "react-icons/bi"

export default function SearchBar() {
  return (
    <div className="max-w-md w-full h-10 flex rounded-full hover:shadow-md">
      <div className="flex-none h-full px-4 grid place-items-center bg-gray-800 rounded-tl-full rounded-bl-full cursor-pointer hover:bg-gray-500">
        <BiSearch />
      </div>
      <div className="flex-grow px-4 flex items-center bg-gray-700 rounded-tr-full rounded-br-full hover:bg-gray-600">
        <input className="bg-transparent outline-none" type="text" placeholder="Search" />
      </div>
    </div>
  )
}