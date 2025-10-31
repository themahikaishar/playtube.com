import { BiPlay, BiSkipPrevious, BiSkipNext, BiVolumeFull, BiCaptions } from "react-icons/bi";

export default function VideoController() {
  return (
    <div className="w-full absolute bottom-0 bg-gray-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
      {/* Top */}
      <div className="px-20 py-2 flex-grow flex items-center gap-2">
        {/* TimelineWrapper */}
        <div className="w-full">
          {/* Timeline */}
          <div className="h-2 relative bg-gray-400 rounded-full">
            {/* Timeline Current */}
            <div className="w-1/6 h-full relative bg-gray-600 rounded-full z-20">
              <div className="h-3 aspect-square absolute top-1/2 right-0 -translate-y-1/2 bg-red-700 rounded-full cursor-pointer"></div>
            </div>
            {/* Timeline Downloaded */}
            <div className="w-3/6 h-full absolute top-0 left-0 bg-gray-700 rounded-full z-10"></div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="p-2 flex-none flex items-center justify-between gap-2">
        {/* Bottom Left */}
        <div className="flex-none flex items-center gap-2">
          <button className="w-8 h-8 grid place-items-center bg-gray-800 rounded-lg hover:bg-gray-700">
            <BiPlay className="text-lg" />
          </button>
          <button className="w-8 h-8 grid place-items-center bg-gray-800 rounded-lg hover:bg-gray-700">
            <BiSkipPrevious className="text-lg" />
          </button>
          <button className="w-8 h-8 grid place-items-center bg-gray-800 rounded-lg hover:bg-gray-700">
            <BiSkipNext className="text-lg" />
          </button>

          {/* Volume */}
          <div className="flex items-center gap-2 /group">
            <button className="w-8 h-8 grid place-items-center bg-gray-800 rounded-lg hover:bg-gray-700">
              <BiVolumeFull className="text-lg" />
            </button>

            {/* Volume Slider Wrapper */}
            <div className="w-16 h-2 bg-gray-700 rounded-full /opacity-0 /group-hover:opacity-100">
              {/* Volume Slider */}
              <div className="w-3/6 h-full relative bg-gray-600 rounded-full">
                <div className="h-3 aspect-square absolute top-1/2 right-0 -translate-y-1/2 bg-red-700 rounded-full cursor-pointer"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right */}
        <div className="flex-none flex items-center gap-2">
          <button className="w-8 h-8 grid place-items-center bg-gray-800 rounded-lg hover:bg-gray-700">
            <BiCaptions className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  )
}