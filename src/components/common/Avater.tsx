import { BiUser } from "react-icons/bi";

interface IAvater {
  img?: string,
  href?: string,
  variant?: "sm" | "base" | "lg"
}

export default function Avater(props: IAvater) {
  const size = props.variant === "sm"
    ? "h-8 text-sm"
    : props.variant === "lg"
    ? "h-12 text-2xl"
    : "w-10";
    
  return (
    <a className={`flex-none ${size} aspect-square grid place-items-center bg-gray-600 rounded-full hover:bg-gray-500`} href={props.href}>
      <BiUser />
    </a>
  )
}