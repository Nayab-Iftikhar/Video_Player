export interface VideoData {
  url: string;
  videoId: string;
  lastPosition: number;
  lastPositionTimestamp: number;
}

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
}

export interface VideoFormProps {
  onSubmit: (url: string) => void;
  initialUrl?: string;
}

export interface VideoPlayerProps {
  videoId: string;
  startTime: number;
  onEdit: () => void;
}

export interface ButtonVariant {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "destructive"
    | "ghost"
    | "link";
  size?: "sm" | "md" | "lg" | "icon";
}

export interface NavigationLink {
  to: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
}

export interface NavigationProps {
  className?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
