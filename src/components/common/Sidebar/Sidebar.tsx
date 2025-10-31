import { SIDEBAR_MENU } from "../../../constances";

export default function Sidebar() {
  return (
    <div className="flex-none max-w-[17rem] w-14 md:w-full border-r-2 border-gray-700">
      {/* SIDEBAR_MENU */}
      <div className="py-1 md:p-2 flex flex-col items-center md:items-start">
        {SIDEBAR_MENU.map(item => (
          <a className="w-12 h-12 md:w-full md:h-auto md:px-4 md:py-3 flex items-center justify-center md:justify-start gap-4 rounded-lg hover:bg-gray-800" href={item.href} key={item.name}>
            <item.icon className="text-2xl" />
            <span className="hidden md:block text-sm font-semibold">{item.name}</span>
          </a>
        ))}
      </div>      
    </div>
  )
}