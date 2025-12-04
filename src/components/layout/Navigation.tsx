import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Video, Image } from "lucide-react";
import { cn } from "../../lib/utils";
import { NAVIGATION_LINKS } from "../../constants";
import type { NavigationLink } from "../../types";
import { ErrorBoundary } from "../ErrorBoundary";

const iconMap = {
  Home,
  Video,
  Image,
} as const;

type IconName = keyof typeof iconMap;

const createNavigationLinks = (): NavigationLink[] => {
  return NAVIGATION_LINKS.map(({ to, iconName, label }) => ({
    to,
    icon: iconMap[iconName as IconName],
    label,
  }));
};

const NavigationContent = React.memo(() => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navigationLinks = useMemo(() => createNavigationLinks(), []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div
              className="w-8 h-8 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 flex items-center justify-center"
              aria-hidden={true}
            >
              <Video className="h-5 w-5 text-white" />
            </div>
            <span className="ml-2 text-xl font-bold text-gray-900 hidden sm:block">
              Youtube Video Player
            </span>
          </div>

          <div className="flex space-x-1" role="menubar">
            {navigationLinks.map(({ to, icon: Icon, label }) => {
              if (!Icon) {
                console.warn(`Missing icon for navigation link: ${label}`);
                return null;
              }

              return (
                <Link
                  key={to}
                  to={to}
                  role="menuitem"
                  aria-current={currentPath === to ? "page" : undefined}
                  aria-label={`Navigate to ${label} page`}
                  className={cn(
                    "flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                    currentPath === to
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden={true} />
                  <span className="text-sm font-medium hidden sm:block">
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
});

NavigationContent.displayName = "NavigationContent";

const NavigationFallback = () => (
  <nav
    className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
    role="navigation"
    aria-label="Main navigation"
  >
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-2">
          <div
            className="w-8 h-8 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 flex items-center justify-center"
            aria-hidden={true}
          >
            <Video className="h-5 w-5 text-white" />
          </div>
        </div>
        <div className="text-sm text-gray-500">
          Navigation temporarily unavailable
        </div>
      </div>
    </div>
  </nav>
);

export const Navigation: React.FC = () => (
  <ErrorBoundary fallback={<NavigationFallback />}>
    <NavigationContent />
  </ErrorBoundary>
);

Navigation.displayName = "Navigation";
