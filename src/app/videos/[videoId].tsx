import { Header } from "../../components/common"
import { VideoItem } from "../../components/common/Video"
import VideoPlayer from "../../components/common/VideoPlayer"
import { ChannelInfo, ReactionPanel, VideoInfo } from "../../components/videos"
import { CreateComment, Comment } from "../../components/videos/Comments"
import { VIDEOS } from "../../constances"

export default function GetVideoByVideoIdPage() { 
  return (
    <div className="h-screen bg-gray-900 text-gray-100">
      <Header />

      <main className="h-[calc(100vh-4rem)] flex overflow-y-scroll">
        <div className="md:w-4/6 p-4">
          {/* Video Section */}
          <div className="">
            <VideoPlayer />
            <ReactionPanel />
            <VideoInfo />
            <ChannelInfo name={"Channel Name"} img={""} subscribers={200} subscribed />
          </div>

          {/* Comment Section */}
          <div className="py-8">
            <CreateComment />

            {/* Commments */}
            <div className="mt-4 py-4 flex flex-col gap-4">
              <Comment id={"01"} text={"Awesome"} userId={"1"} />
            </div>
          </div>
        </div>


        {/* Right Sidebar */}
        <div className="flex-grow px-4 py-4 border-l-2 border-gray-700">
          {/* Recomentations */}
          <div className="flex flex-col gap-4">
            {VIDEOS.map(item => (
              <VideoItem {...item} key={item.id} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}



