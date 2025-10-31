import { Header, Sidebar } from "../components/common"
import { VideoCard } from "../components/common/Video"
import { VIDEOS } from "../constances"

export default function HomePage() { 
  return (
    <div className="h-screen bg-gray-900 text-gray-100">
      <Header />

      <main className="h-[calc(100vh-4rem)] flex overflow-y-scroll">
        <Sidebar />

        <div className="flex-grow px-4 py-4">
          {/* VIDEOS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VIDEOS.map(item => (
              <VideoCard {...item} key={item.id} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
