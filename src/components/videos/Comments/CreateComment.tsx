import { Avater } from "../../common";

export default function CreateComment() {
  return (
    <div className="flex items-start gap-4">
      <Avater variant="sm" />

      <div className="flex-grow px-4 py-2 bg-gray-700 rounded-lg">
        <textarea
          className="w-full h-full bg-transparent outline-none"
          placeholder="Write a comment."
        />
      </div>
      
      <div className="flex-none">
        <button className="h-10 px-4 flex items-center font-semibold text-sm bg-blue-700 rounded-lg">
          Comment
        </button>
      </div>
    </div>
  )
}