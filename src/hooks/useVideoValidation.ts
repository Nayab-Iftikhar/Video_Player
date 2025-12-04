import { useMemo, useCallback } from "react";
import { extractVideoId } from "../lib/youtube";

export const useVideoValidation = (url: string) => {
  const isValidUrl = useMemo(() => {
    return url.trim() ? Boolean(extractVideoId(url)) : true;
  }, [url]);

  const validateUrl = useCallback((urlToValidate: string) => {
    const trimmedUrl = urlToValidate.trim();
    if (!trimmedUrl) {
      return { isValid: false, error: "Please enter a YouTube URL" };
    }

    const videoId = extractVideoId(trimmedUrl);
    if (!videoId) {
      return { isValid: false, error: "Please enter a valid YouTube URL" };
    }

    return { isValid: true, videoId };
  }, []);

  return {
    isValidUrl,
    validateUrl,
  };
};
