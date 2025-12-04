// Application constants
export const APP_NAME = "YouTube Video Player";
export const APP_DESCRIPTION = "YouTube Video Player with Resume Functionality";

// YouTube API constants
export const YOUTUBE_EMBED_BASE_URL = "https://www.youtube.com/embed";
export const YOUTUBE_API_SCRIPT_URL = "https://www.youtube.com/iframe_api";

// Storage keys
export const STORAGE_KEYS = {
  VIDEO_DATA: "videoData",
  USER_PREFERENCES: "userPreferences",
} as const;

// Video player settings
export const VIDEO_SETTINGS = {
  SAVE_INTERVAL: 5000,
  MIN_SAVE_POSITION: 1,
} as const;

// Navigation routes
export const ROUTES = {
  HOME: "/",
  VIDEO: "/video",
  GIF: "/gif",
} as const;

// Error messages
export const ERROR_MESSAGES = {
  INVALID_URL: "Please enter a valid YouTube URL",
  NO_URL: "Please enter a YouTube URL",
  VIDEO_LOAD_ERROR: "Failed to load video",
  STORAGE_ERROR: "Failed to save video data",
  GENERIC_ERROR: "Something went wrong",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  VIDEO_SAVED: "Video saved successfully!",
  POSITION_UPDATED: "Position saved",
} as const;

// Navigation configuration
export const NAVIGATION_LINKS = [
  { to: ROUTES.HOME, iconName: "Home", label: "Home" },
  { to: ROUTES.VIDEO, iconName: "Video", label: "Video" },
  { to: ROUTES.GIF, iconName: "Image", label: "GIF" },
] as const;

export type NavigationLinkConfig = (typeof NAVIGATION_LINKS)[number];
