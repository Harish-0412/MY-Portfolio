import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import motionReel from "../../gxybd2yBLBRv3ATlrNF36QPi9k4.mp4";
import motionReelPoster from "../assets/reel-poster.jpg";

export default function MotionReel({ covered }: { covered: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const nearby = useInView(videoRef, { once: true, margin: "400px" });
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (covered) videoRef.current?.pause();
  }, [covered]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    const pauseWhenHidden = () => {
      if (document.hidden) video.pause();
    };
    observer.observe(video);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    setFailed(false);
    if (!video.src || video.error) video.src = motionReel;
    try {
      await video.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFailed(true);
      }
    }
  }

  return (
    <button
      type="button"
      className={`reel ${playing ? "is-playing" : ""}`}
      onClick={togglePlayback}
      aria-label={playing ? "Pause motion reel" : "Play motion reel"}
    >
      <video
        ref={videoRef}
        width={1080}
        height={1350}
        muted
        playsInline
        loop
        preload="none"
        poster={nearby ? motionReelPoster : undefined}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span className="reel-control">
        {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        {!playing && "Play motion reel"}
      </span>
      {failed && <span role="status">Playback failed. Press play to retry.</span>}
    </button>
  );
}
