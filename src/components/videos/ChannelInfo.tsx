import { BiBell } from "react-icons/bi"
import { Avater } from "../../components/common"

export default function ChannelInfo(props: { name: string, img: string, subscribers: number, subscribed: boolean }) { 
  return (
    <div className="py-4 flex items-center justify-between gap-4">
      {/* Left */}
      <div className="flex items-start gap-4">
        <Avater />
        <div className="">
          <h3 className="font-semibold">{props.name}</h3>
          <span className="text-sm opacity-70">{props.subscribers} Subscribers</span>
        </div>
      </div>

      {/* Right */}
      <div className="flex-none flex items-start gap-4">
        <button className="h-10 px-4 flex items-center gap-2 bg-red-700 rounded-lg shadow-lg hover:bg-red-800">
          <BiBell />
          <span className="text-sm font-semibold">Subscribe</span>
        </button>
      </div>
    </div>
  )
}



