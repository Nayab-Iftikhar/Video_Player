import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Navigation } from "../components/layout/Navigation";
import { ArrowLeft, RefreshCw } from "lucide-react";

const GifPage = React.memo(() => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleBackToVideo = useCallback(() => {
    navigate("/video");
  }, [navigate]);

  const handleImageLoad = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleImageError = useCallback(() => {
    setImageError(true);
    setIsLoading(false);
  }, []);

  const handleRetry = useCallback(() => {
    setImageError(false);
    setIsLoading(true);
  }, []);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-4 space-y-8 pt-20">
        <header className="text-center space-y-4">
          <p className="text-gray-700 text-xl font-medium">
            Here's something to brighten your day.
          </p>
        </header>

        <div className="w-full max-w-2xl rounded-lg overflow-hidden shadow-lg border border-gray-200 relative">
          {isLoading && (
            <div className="absolute inset-0 bg-gray-100 flex items-center justify-center min-h-[300px]">
              <div className="text-center space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-600">Loading GIF...</p>
              </div>
            </div>
          )}

          {imageError ? (
            <div className="bg-gray-100 flex flex-col items-center justify-center min-h-[300px] space-y-4">
              <p className="text-gray-600">Failed to load GIF</p>
              <Button onClick={handleRetry} variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            </div>
          ) : (
            <img
              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExejNjbWluYnA5dDRjdDR5bG1vOGdlYXN3dWc2eWQxczNqbWpsYmczNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/d314tXXrfzPGqZlnMu/giphy.gif"
              alt="Learning JavaScript GIF"
              className="w-full h-auto"
              onLoad={handleImageLoad}
              onError={handleImageError}
              loading="lazy"
            />
          )}
        </div>

        <Button
          onClick={handleBackToVideo}
          variant="primary"
          className="font-semibold shadow-lg transition-all duration-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Video
        </Button>
      </main>
    </>
  );
});

GifPage.displayName = "GifPage";

export default GifPage;
