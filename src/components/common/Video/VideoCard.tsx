import { BiUser } from "react-icons/bi"
import { IVideo } from "../../../types"


export default function VideoCard(props: IVideo) {
  return (
    <div className="w-full">
      {/* Thumbnail */}
      <a className="mb-2 aspect-video grid bg-gray-700 rounded-lg overflow-hidden curosr-pointer hover:bg-gray-600" href={`/videos/${props.id}`}>

      </a>

      {/* Info */}
      <div className="px-2 py-2 flex gap-4">
        {/* Info Left */}
        <div className="flex-none">
          {/* User Avater */}
          <a className="w-10 h-10 grid place-items-center bg-gray-600 rounded-full hover:bg-gray-500" href={`/${props.userId}`}>
            <BiUser />
          </a>
        </div>

        {/* Info Right */}
        <div className="flex-grow">
          <a className="font-semibold" href={`/videos/${props.id}`}>{props.name}</a>
          <p className="text-sm opacity-75">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>        
      </div>
    </div>
  )
}