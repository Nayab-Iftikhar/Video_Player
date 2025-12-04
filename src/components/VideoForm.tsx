import React, { useState, useCallback, useRef, useEffect } from "react";
import { Button } from "./ui/Button";
import { Card, Input, Label } from "./ui";
import { useToast } from "../hooks/use-toast";
import { useVideoValidation } from "../hooks/useVideoValidation";
import { cn } from "../lib/utils";
import type { VideoFormProps } from "../types";
import { ErrorBoundary } from "./ErrorBoundary";

const VideoFormContent = React.memo<VideoFormProps>(
  ({ onSubmit, initialUrl = "" }) => {
    const [url, setUrl] = useState(initialUrl);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const { toast } = useToast();
    const { isValidUrl, validateUrl } = useVideoValidation(url);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      if (inputRef.current && !initialUrl) {
        inputRef.current.focus();
      }
    }, [initialUrl]);

    const handleSubmit = useCallback(
      async (e: React.FormEvent) => {
        e.preventDefault();

        if (isSubmitting) return;

        setSubmitError(null);

        const validation = validateUrl(url);
        if (!validation.isValid) {
          toast({
            title: "Error",
            description: validation.error,
            variant: "destructive",
          });
          inputRef.current?.focus();
          return;
        }

        setIsSubmitting(true);
        try {
          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Request timeout")), 30000)
          );

          await Promise.race([onSubmit(url), timeoutPromise]);
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "An unexpected error occurred";

          setSubmitError(errorMessage);
          toast({
            title: "Submission Error",
            description: errorMessage,
            variant: "destructive",
          });
        } finally {
          setIsSubmitting(false);
        }
      },
      [url, onSubmit, toast, isSubmitting, validateUrl]
    );

    const handleUrlChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setUrl(e.target.value);
        if (submitError) {
          setSubmitError(null);
        }
      },
      [submitError]
    );

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg p-8 shadow-xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gradient-primary">
              YouTube Video Player
            </h1>
            <p className="text-gray-600 text-lg">
              Enter a YouTube video URL to get started
            </p>
          </div>{" "}
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-2">
              <Label
                htmlFor="url"
                className="text-gray-900 text-sm font-medium"
              >
                YouTube Video URL
              </Label>
              <Input
                ref={inputRef}
                id="url"
                name="url"
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={url}
                onChange={handleUrlChange}
                className={cn(
                  "bg-white transition-colors",
                  !isValidUrl
                    ? "border-red-300 focus:border-red-600"
                    : "border-gray-300 focus:border-blue-600"
                )}
                aria-invalid={!isValidUrl}
                aria-describedby={!isValidUrl ? "url-error" : undefined}
                disabled={isSubmitting}
                required
              />
              {!isValidUrl && (
                <p id="url-error" className="text-sm text-red-600" role="alert">
                  Please enter a valid YouTube URL
                </p>
              )}
            </div>

            {submitError && (
              <div
                className="p-3 bg-red-50 border border-red-200 rounded-md"
                role="alert"
                aria-live="polite"
              >
                <p className="text-sm text-red-800">
                  <strong>Submission failed:</strong> {submitError}
                </p>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full font-semibold shadow-lg transition-all duration-300"
              disabled={isSubmitting || !url.trim() || !isValidUrl}
              aria-describedby={submitError ? "submit-error" : undefined}
            >
              {isSubmitting ? "Processing..." : "Save & Play Video"}
            </Button>
          </form>
        </Card>
      </div>
    );
  }
);

VideoFormContent.displayName = "VideoFormContent";

const VideoFormFallback = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <Card className="w-full max-w-lg p-8 shadow-xl">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Video Form Error</h2>
        <p className="text-gray-600">
          The video form encountered an error. Please refresh the page to try
          again.
        </p>
        <Button
          onClick={() => window.location.reload()}
          variant="primary"
          className="mt-4"
        >
          Reload Page
        </Button>
      </div>
    </Card>
  </div>
);

export const VideoForm: React.FC<VideoFormProps> = (props) => (
  <ErrorBoundary fallback={<VideoFormFallback />}>
    <VideoFormContent {...props} />
  </ErrorBoundary>
);

VideoForm.displayName = "VideoForm";
