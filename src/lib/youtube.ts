export interface VideoData {
  url: string;
  videoId: string;
  lastPosition: number;
  lastPositionTimestamp: number;
}

import { STORAGE_KEYS, ERROR_MESSAGES, VIDEO_SETTINGS } from "../constants";

const STORAGE_KEY = STORAGE_KEYS.VIDEO_DATA;

export const extractVideoId = (url: string): string | null => {
  if (!url?.trim()) return null;

  try {
    const normalizedUrl = url.trim();

    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/i,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/i,
      /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/i,
    ];

    for (const pattern of patterns) {
      const match = normalizedUrl.match(pattern);
      if (match?.[1] && match[1].length === 11) {
        return match[1];
      }
    }

    return null;
  } catch (error) {
    console.error("Error extracting video ID:", error);
    return null;
  }
};

export const saveVideoData = (url: string): VideoData | null => {
  if (!url?.trim()) {
    console.error(ERROR_MESSAGES.NO_URL);
    return null;
  }

  const videoId = extractVideoId(url);
  if (!videoId) {
    console.error(ERROR_MESSAGES.INVALID_URL);
    return null;
  }

  const videoData: VideoData = {
    url: url.trim(),
    videoId,
    lastPosition: 0,
    lastPositionTimestamp: Date.now(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(videoData));
    return videoData;
  } catch (error) {
    console.error(ERROR_MESSAGES.STORAGE_ERROR, error);
    return null;
  }
};

export const getVideoData = (): VideoData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;

    const parsed = JSON.parse(data);

    if (
      parsed &&
      typeof parsed.videoId === "string" &&
      typeof parsed.lastPosition === "number"
    ) {
      return parsed;
    }

    return null;
  } catch (error) {
    console.error("Failed to retrieve video data:", error);
    clearVideoData();
    return null;
  }
};

export const calculateStartTime = (videoData: VideoData): number => {
  if (!videoData.lastPositionTimestamp) return videoData.lastPosition;

  const elapsedSeconds = Math.floor(
    (Date.now() - videoData.lastPositionTimestamp) / 1000
  );
  const calculatedTime = videoData.lastPosition + elapsedSeconds;

  return Math.max(0, calculatedTime);
};

export const updateVideoPosition = (position: number): void => {
  if (position < VIDEO_SETTINGS.MIN_SAVE_POSITION) return;

  const data = getVideoData();
  if (!data) return;

  const updatedData: VideoData = {
    ...data,
    lastPosition: Math.floor(position),
    lastPositionTimestamp: Date.now(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error(ERROR_MESSAGES.STORAGE_ERROR, error);
  }
};

export const clearVideoData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear video data:", error);
  }
};
