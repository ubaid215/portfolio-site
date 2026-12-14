"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"
import styles from "@/app/about/page.module.css"

/** Muted, in-view autoplay for the case film, with visible play and sound controls. */
export function CaseFilm({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const userPaused = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current) void video.play().catch(() => {})
      else if (!entry.isIntersecting) video.pause()
    }, { threshold: 0.45 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) { userPaused.current = false; void video.play() }
    else { userPaused.current = true; video.pause() }
  }

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
    if (!video.muted && video.paused) { userPaused.current = false; void video.play() }
  }

  return (
    <div className={styles.filmFrame}>
      <video
        ref={videoRef}
        className={styles.filmVideo}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className={styles.filmControls}>
        <button type="button" onClick={togglePlay} className={styles.filmButton} aria-label={playing ? "Pause the film" : "Play the film"}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
        <button type="button" onClick={toggleSound} className={styles.filmButton} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
          {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
          <span>{muted ? "Sound off" : "Sound on"}</span>
        </button>
      </div>
    </div>
  )
}
