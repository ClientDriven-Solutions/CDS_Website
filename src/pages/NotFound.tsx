import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "../components/Header";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#000111] overflow-hidden relative">
      <Header />
      
      {/* Gradient blur overlay at top */}
      <div
        className="absolute top-0 left-0 right-0 h-[275px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(89, 50, 241, 0.70) 0%, rgba(219, 79, 45, 0.70) 28.37%, rgba(15, 55, 238, 0.70) 49.52%, rgba(13, 40, 183, 0.70) 70.67%, rgba(181, 160, 247, 0.70) 88.46%, rgba(6, 9, 52, 0.70) 100%)",
          filter: "blur(204.3px)",
        }}
      ></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-8xl font-bold mb-4 text-white">404</h1>
          <p className="text-2xl text-white/70 mb-8">Oops! Page not found</p>
          <Link 
            to="/" 
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-black text-lg rounded-full hover:bg-white/90 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
