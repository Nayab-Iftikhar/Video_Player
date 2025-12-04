import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { VideoPlayer } from "../components/VideoPlayer";
import { Navigation } from "../components/layout/Navigation";
import {
  getVideoData,
  calculateStartTime,
  clearVideoData,
} from "../lib/youtube";
import { useToast } from "../hooks/use-toast";

const VideoPage = React.memo(() => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [videoId, setVideoId] = useState<string | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeVideo = () => {
      try {
        const videoData = getVideoData();

        if (!videoData) {
          toast({
            title: "No Video Found",
            description: "Please select a video first.",
            variant: "destructive",
          });
          navigate("/");
          return;
        }

        setVideoId(videoData.videoId);
        setStartTime(calculateStartTime(videoData));
      } catch (error) {
        console.error("Error loading video:", error);
        toast({
          title: "Error",
          description: "Failed to load video data.",
          variant: "destructive",
        });
        navigate("/");
      } finally {
        setIsLoading(false);
      }
    };

    initializeVideo();
  }, [navigate, toast]);

  const handleEdit = useCallback(() => {
    try {
      clearVideoData();
      navigate("/");
    } catch (error) {
      console.error("Error clearing video data:", error);
      navigate("/");
    }
  }, [navigate]);

  if (isLoading) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center space-y-6">
            <div className="spinner h-16 w-16 mx-auto"></div>
            <p className="text-gray-700 text-xl font-medium">
              Loading your video...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!videoId) {
    return null;
  }

  return (
    <div className="pt-16">
      <Navigation />
      <VideoPlayer
        videoId={videoId}
        startTime={startTime}
        onEdit={handleEdit}
      />
    </div>
  );
});

VideoPage.displayName = "VideoPage";

export default VideoPage;
