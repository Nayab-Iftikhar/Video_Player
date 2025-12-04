import React, { useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

const NotFoundPage = React.memo(() => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Log 404 error for analytics
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const handleGoHome = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const handleGoBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center space-y-8 p-8">
        <div className="space-y-4">
          <h1 className="text-8xl font-bold text-gradient-primary">404</h1>
          <h2 className="text-3xl font-bold text-gray-800">Page Not Found</h2>
          <p className="text-xl text-gray-600 max-w-lg mx-auto leading-relaxed">
            Oops! The page you're looking for seems to have wandered off into
            the digital void.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={handleGoHome}
            variant="primary"
            className="font-semibold"
          >
            <Home className="mr-2 h-4 w-4" />
            Go to Home
          </Button>
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="font-semibold"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
});

NotFoundPage.displayName = "NotFoundPage";

export default NotFoundPage;
