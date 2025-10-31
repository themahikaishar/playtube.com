import { BiUser, BiDotsVertical } from "react-icons/bi";

export default function VideoTitleBar() {
  return (
    <div className="w-full p-2 absolute top-0 flex bg-gray-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
      {/* Left */}
      <div className="flex-grow flex items-center gap-2">
        {/* Avater */}
        <a className="w-10 h-10 grid place-items-center bg-gray-600 rounded-full hover:bg-gray-500" href={`/`}>
          <BiUser className="text-base" />
        </a>
        {/* Title */}
        <p className="font-bold text-sm">Video Title</p>
      </div>

      {/* Right */}
      <div className="flex-none flex items-center gap-2">
        <button className="w-10 h-10 grid place-items-center rounded-lg hover:bg-gray-500">
          <BiDotsVertical className="text-base" />
        </button>
      </div>
    </div>
  )
}