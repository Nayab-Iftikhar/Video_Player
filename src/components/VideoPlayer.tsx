import React, { useEffect, useState, useCallback, useRef } from "react";
import { Button } from "./ui/Button";
import { Edit, AlertCircle } from "lucide-react";
import type { VideoPlayerProps } from "../types";
import { ErrorBoundary } from "./ErrorBoundary";

const VideoPlayerContent = React.memo<VideoPlayerProps>(
  ({ videoId, startTime, onEdit }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const loadingTimeoutRef = useRef<number | null>(null);

    const stableVideoId = videoId || "";
    const stableStartTime = startTime || 0;

    const handleIframeLoad = useCallback(() => {
      setIsLoading(false);
      setHasError(false);
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
    }, []);

    const handleIframeError = useCallback(() => {
      setIsLoading(false);
      setHasError(true);
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
    }, []);

    useEffect(() => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }

      loadingTimeoutRef.current = setTimeout(() => {
        setHasError(true);
        setIsLoading(false);
      }, 10000);

      return () => {
        if (loadingTimeoutRef.current) {
          clearTimeout(loadingTimeoutRef.current);
          loadingTimeoutRef.current = null;
        }
      };
    }, [stableVideoId, stableStartTime]);

    if (
      !videoId ||
      videoId.length !== 11 ||
      !/^[a-zA-Z0-9_-]+$/.test(videoId)
    ) {
      return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 space-y-8 pt-20">
          <div className="w-full max-w-6xl flex flex-col items-center space-y-4">
            <AlertCircle className="h-16 w-16 text-red-500" />
            <h2 className="text-2xl font-semibold text-gray-800">
              Invalid Video ID
            </h2>
            <p className="text-gray-600 text-center">
              The video ID "{videoId}" is not valid. Please enter a valid
              YouTube URL.
            </p>
            <Button onClick={onEdit} variant="secondary">
              <Edit className="mr-2 h-4 w-4" />
              Edit Video URL
            </Button>
          </div>
        </div>
      );
    }

    const embedUrl = `https://www.youtube.com/embed/${stableVideoId}?autoplay=1&start=${stableStartTime}&rel=0&modestbranding=1`;

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 space-y-8 pt-20">
        <div className="w-full max-w-6xl">
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-2xl border border-gray-200 relative bg-black">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-lg">Loading video...</div>
              </div>
            )}
            {hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <AlertCircle className="h-12 w-12 text-red-400" />
                <div className="text-white text-center">
                  <p className="text-lg font-semibold">Failed to load video</p>
                  <p className="text-sm text-gray-300 mt-2">
                    Please check your connection or try a different video
                  </p>
                </div>
                <Button
                  onClick={() => window.location.reload()}
                  variant="secondary"
                  size="sm"
                >
                  Retry
                </Button>
              </div>
            )}
            <iframe
              ref={iframeRef}
              src={embedUrl}
              title={`YouTube video player - Video ID: ${stableVideoId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-presentation"
            />
          </div>
        </div>

        <Button
          onClick={onEdit}
          variant="secondary"
          className="border border-gray-300 transition-all duration-300"
        >
          <Edit className="mr-2 h-4 w-4" />
          Edit Video URL
        </Button>
      </div>
    );
  }
);

VideoPlayerContent.displayName = "VideoPlayerContent";

const VideoPlayerFallback = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 space-y-8 pt-20">
    <div className="w-full max-w-6xl flex flex-col items-center space-y-4">
      <AlertCircle className="h-16 w-16 text-red-500" />
      <h2 className="text-2xl font-semibold text-gray-800">
        Video Player Error
      </h2>
      <p className="text-gray-600 text-center">
        The video player encountered an error. Please refresh the page to try
        again.
      </p>
      <div className="flex space-x-4">
        <Button onClick={() => window.location.reload()} variant="primary">
          Reload Page
        </Button>
        <Button onClick={() => window.history.back()} variant="secondary">
          Go Back
        </Button>
      </div>
    </div>
  </div>
);

export const VideoPlayer: React.FC<VideoPlayerProps> = (props) => (
  <ErrorBoundary fallback={<VideoPlayerFallback />}>
    <VideoPlayerContent {...props} />
  </ErrorBoundary>
);

VideoPlayer.displayName = "VideoPlayer";
