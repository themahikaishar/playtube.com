import { IComment } from "../../../types";
import { Avater } from "../../common";

export default function Comment(props: IComment) {
  return (
    <div className="">
      <div className="mb-4 flex items-start gap-4">
        <Avater variant="sm" />

        <div className="">
          <h3 className="font-semibold">{"Comment User"}</h3>
          <span className="text-sm opacity-70">8 days ago</span>
        </div>
      </div>

      <div className="ml-12">
        <div className="px-4 py-2 bg-gray-700 rounded-lg">
          <p className="">{props.text}</p>
        </div>
      </div>
    </div>
  )
}