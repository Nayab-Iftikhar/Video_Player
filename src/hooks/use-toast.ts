import { toast } from "../components/ui/Toaster";
import type { ToastOptions } from "../types";

export const useToast = () => {
  return {
    toast: (options: ToastOptions) => {
      const { title, description, variant = "default" } = options;

      try {
        switch (variant) {
          case "destructive":
            toast.error(title, { description });
            break;
          case "success":
            toast.success(title, { description });
            break;
          default:
            toast(title, { description });
            break;
        }
      } catch (error) {
        console.error("Toast error:", error);
        // Fallback to console if toast fails
        console.log(
          `${variant?.toUpperCase() || "INFO"}: ${title}${
            description ? ` - ${description}` : ""
          }`
        );
      }
    },
  };
};
