import { IconType } from "react-icons"
import { BiHeart, BiLike, BiShare } from "react-icons/bi"

export default function ReactionPanel() {
  return (
    <div className="py-4 flex items-center gap-4">
      {/* Left */}
      <div className="flex items-center gap-4">
        <ReactionItem icon={BiLike} value={"400 K"} />
        <ReactionItem icon={BiHeart} value={"20 K"} />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <ReactionItem icon={BiShare} value={"21"} />
      </div>
    </div>
  )
}


function ReactionItem(props: { icon: IconType, value: string, onClick?: () => void }) {
  return (
    <button className="h-10 flex items-center bg-gray-800 rounded-lg shadow-lg select-none" onClick={props.onClick}>
      <div className="flex-none h-10 aspect-square grid place-items-center bg-gray-700 rounded-lg">
        <props.icon />
      </div>
      
      <p className="px-4 font-semibold text-sm">{props.value}</p>
    </button> 
  )
}