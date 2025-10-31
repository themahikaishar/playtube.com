import { BiUser } from "react-icons/bi";
import { IVideo } from "../../../types";

export default function VideoItem(props: IVideo) {
  return (
    <div className="w-full flex gap-4 ">
      {/* Thumbnail */}
      <a className="max-w-40 w-2/6 h-full flex-none mb-2 aspect-video grid bg-gray-700 rounded-lg overflow-hidden curosr-pointer hover:bg-gray-600" href={`/videos/${props.id}`}>

      </a>

      {/* Info */}
      <div className="">
        {/* Info Right */}
        <div className="mb-2 flex-grow">
          <a className="text-sm font-semibold" href={`/videos/${props.id}`}>{props.name}</a>
          <p className="text-xs opacity-75">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>

        {/* Info Left */}
        <div className="flex-none">
          {/* User Avater */}
          <a className="w-6 h-6 grid place-items-center bg-gray-600 rounded-full hover:bg-gray-500" href={`/${props.userId}`}>
            <BiUser className="text-sm" />
          </a>
        </div>
      </div>
    </div>
  )
}