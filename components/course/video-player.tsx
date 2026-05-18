"use client"

import { useState, useRef } from "react"
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  SkipBack, 
  SkipForward,
  Settings,
  CheckCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface VideoPlayerProps {
  videoId: string // YouTube video ID
  title: string
  onComplete?: () => void
  isCompleted?: boolean
}

export function VideoPlayer({ videoId, title, onComplete, isCompleted }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const [progress, setProgress] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // YouTube embed URL with privacy-enhanced domain and parameters to reduce branding/related videos
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&iv_load_policy=3&disablekb=1&origin=${origin}`

  const toggleFullscreen = () => {
    if (!containerRef.current) return

    // Prefer requesting fullscreen on the iframe element for better browser behavior
    const iframe = containerRef.current.querySelector('iframe') as HTMLElement | null

    const requestFS = (el: any) => {
      if (!el) return
      if (el.requestFullscreen) return el.requestFullscreen()
      if (el.webkitRequestFullscreen) return el.webkitRequestFullscreen()
      if (el.mozRequestFullScreen) return el.mozRequestFullScreen()
      if (el.msRequestFullscreen) return el.msRequestFullscreen()
    }

    const exitFS = () => {
      if (document.exitFullscreen) return document.exitFullscreen()
      if ((document as any).webkitExitFullscreen) return (document as any).webkitExitFullscreen()
      if ((document as any).mozCancelFullScreen) return (document as any).mozCancelFullScreen()
      if ((document as any).msExitFullscreen) return (document as any).msExitFullscreen()
    }

    if (document.fullscreenElement) {
      exitFS()
    } else if (iframe) {
      requestFS(iframe)
    } else {
      requestFS(containerRef.current)
    }
  }

  const handleMarkComplete = () => {
    if (onComplete) {
      onComplete()
    }
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-full bg-black rounded-xl overflow-hidden group"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Video Container */}
      <div className="relative aspect-video">
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        
        {/* Overlay to hide YouTube branding (covers bottom right area) */}
        <div 
          className="absolute bottom-0 right-0 w-32 h-12 bg-transparent cursor-pointer z-10"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      {/* Custom Controls Overlay - shows on hover */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress Bar */}
        <div className="mb-3">
          <Slider
            value={[progress]}
            max={100}
            step={0.1}
            onValueChange={(value) => setProgress(value[0])}
            className="cursor-pointer"
          />
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Play/Pause */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/20"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>

            {/* Skip Backward */}
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <SkipBack className="w-5 h-5" />
            </Button>

            {/* Skip Forward */}
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <SkipForward className="w-5 h-5" />
            </Button>

            {/* Volume */}
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </Button>
              <div className="w-20 hidden sm:block">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  max={100}
                  step={1}
                  onValueChange={(value) => {
                    setVolume(value[0])
                    if (value[0] > 0) setIsMuted(false)
                  }}
                />
              </div>
            </div>

            {/* Time Display */}
            <span className="text-white text-sm ml-2">
              0:00 / 12:34
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Mark as Complete */}
            {!isCompleted && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white hover:bg-white/20 text-xs"
                onClick={handleMarkComplete}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Mark Complete
              </Button>
            )}
            {isCompleted && (
              <span className="text-emerald-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Completed
              </span>
            )}

            {/* Settings */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Settings className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Playback Speed</DropdownMenuItem>
                <DropdownMenuItem>Quality</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Fullscreen */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/20"
              onClick={toggleFullscreen}
            >
              <Maximize className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
