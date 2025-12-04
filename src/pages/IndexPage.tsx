import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { VideoForm } from "../components/VideoForm";
import { Navigation } from "../components/layout/Navigation";
import { saveVideoData } from "../lib/youtube";
import { useToast } from "../hooks/use-toast";

const IndexPage = React.memo(() => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = useCallback(
    async (url: string) => {
      try {
        const videoData = saveVideoData(url);

        if (videoData) {
          toast({
            title: "Success",
            description: "Video saved successfully!",
            variant: "success",
          });
          navigate("/video");
        } else {
          throw new Error("Failed to save video data");
        }
      } catch (error) {
        console.error("Error saving video:", error);
        toast({
          title: "Error",
          description: "Failed to save video. Please try again.",
          variant: "destructive",
        });
      }
    },
    [navigate, toast]
  );

  return (
    <div className="pt-16">
      <Navigation />
      <VideoForm onSubmit={handleSubmit} />
    </div>
  );
});

IndexPage.displayName = "IndexPage";

export default IndexPage;
