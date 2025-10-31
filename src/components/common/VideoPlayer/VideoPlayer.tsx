import VideoController from "./VideoController";
import VideoTitleBar from "./VideoTitleBar";

export default function VideoPlayer() {
  return (
    <div className="relative bg-gray-800 rounded-lg group">
      <VideoTitleBar />
      
      {/* Video Wrapper */}
      <div className="aspect-video rounded-lg">
        {/* Vidoe */}
        <video className="w-full aspect-video rounded-lg" src="" controls={false} />
      </div>

      <VideoController />
    </div>
  )
}



