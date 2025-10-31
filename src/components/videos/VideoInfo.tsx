import { useState } from "react";
import { BiDownArrow } from "react-icons/bi";

export default function VideoInfo() {
  const [show, setShow] = useState(false);

  const handleToggleShow = () => {
    setShow(pre => !pre);
  }

  return (
    <div className="">
      {/* Title */}
      <div className="mb-4 flex items-center gap-4">
        <h3 className="flex-grow font-semibold text-lg">Video Title</h3>

        <button className="flex-none h-8 aspect-square grid place-items-center rounded-full hover:bg-gray-700" onClick={handleToggleShow}>
          <BiDownArrow className="text-sm" />
        </button>
      </div>

      {/* Describtion */}
      <div className="p-4 bg-gray-800 rounded-lg">
        <div className="text-sm flex flex-col gap-4">
          <p className={`text-ellipsis ${show ? "" : "line-clamp-1"}`}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ratione enim velit beatae ex itaque quae libero molestias quaerat sint non labore incidunt consequatur, veniam nostrum quas expedita, inventore laudantium nam optio laboriosam qui vitae repellendus. Eveniet asperiores rem, beatae velit consequatur, perferendis autem, repellat vero quam libero inventore officiis labore optio quas suscipit corrupti delectus. Quos soluta obcaecati magni tenetur debitis ab, pariatur, cum sed cupiditate placeat ipsam nesciunt deserunt ipsa ut facere, mollitia dolorum molestias atque quaerat at? Exercitationem voluptatum facere molestias aliquam, nam ea et repudiandae libero sapiente repellat nulla sit corporis quo eos odio unde aspernatur optio!</p>
          {show && (
            <>
              <p className="">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi atque necessitatibus tenetur dolores deserunt mollitia soluta ab, perspiciatis inventore sint esse quod temporibus eius ipsam in quae alias quia. Eligendi distinctio, itaque unde quos officiis vitae ab aut, quis porro maxime laboriosam, mollitia odio aliquam sed nesciunt consequatur quibusdam quia!</p>
              <p className="">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo blanditiis repudiandae harum! Debitis nemo laboriosam odit quae laudantium recusandae modi quidem saepe molestias! Eligendi cum ad non ab architecto quod saepe nulla id magnam ea aspernatur mollitia nam, minus, laborum iste libero nesciunt. Esse doloribus nemo facere eum accusamus laborum modi tempore? Ipsam deserunt labore nulla. Recusandae ullam perferendis saepe, cumque rerum exercitationem a voluptatibus cupiditate ex fugit maiores ad asperiores officia minus sequi minima architecto, distinctio, atque deleniti natus.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}