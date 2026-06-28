import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-[1373px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-8 rounded-[94px] backdrop-blur-sm px-4 sm:px-8 py-4 sm:py-5 mt-2">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center flex-shrink-0">
            <div className="text-white font-logo text-[32px] sm:text-[40px] lg:text-[48px] leading-none tracking-tight">
              CDS
            </div>
            <div className="text-white text-[5px] sm:text-[6px] tracking-[0.95px] uppercase">
              CLIENT DRIVEN SOLUTIONS
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              to="#services"
              className="text-white text-[20px] leading-9 px-5 py-2.5 hover:opacity-80 transition-opacity"
            >
              Services
            </Link>
            <Link
              to="#industries"
              className="text-white text-[20px] leading-9 px-5 py-2.5 hover:opacity-80 transition-opacity"
            >
              Industries
            </Link>
            <Link
              to="#insights"
              className="text-white text-[20px] leading-9 px-5 py-2.5 hover:opacity-80 transition-opacity"
            >
              Insights
            </Link>
            <Link
              to="#about"
              className="text-white text-[20px] leading-9 px-5 py-2.5 hover:opacity-80 transition-opacity"
            >
              About Us
            </Link>
            <Link
              to="#careers"
              className="text-white text-[20px] leading-9 px-5 py-2.5 hover:opacity-80 transition-opacity"
            >
              Careers
            </Link>
          </nav>

          {/* Contact Us Button */}
          <Link
            to="#contact"
            className="hidden sm:flex items-center justify-center px-5 py-2.5 rounded-[94px] border-2 border-white/30 text-white text-[20px] leading-9 hover:bg-white/10 transition-colors"
          >
            Contact Us
          </Link>

          {/* Mobile menu button */}
          <button className="lg:hidden text-white p-2">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
