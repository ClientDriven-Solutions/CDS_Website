import Header from "../components/Header";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#000111] overflow-hidden relative">
      {/* Header */}
      <Header />

      {/* Decorative corner shapes */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-red-900/40 to-transparent pointer-events-none"
           style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-purple-900/20 to-transparent pointer-events-none"
           style={{ clipPath: "polygon(100% 100%, 0 100%, 100% 0)" }}></div>

      {/* Large gradient circle background */}
      <div className="absolute -left-[200px] sm:-left-[300px] lg:-left-[369px] -top-[48px] w-[1500px] sm:w-[2000px] lg:w-[2250px] h-[1500px] sm:h-[2000px] lg:h-[2250px] pointer-events-none">
        <svg
          width="2250"
          height="2250"
          viewBox="0 0 2250 2250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <filter
              id="filter0_dd_42_864"
              x="-262.483"
              y="-210.108"
              width="2367.53"
              height="2320.53"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dx="-232.33" dy="-179.955" />
              <feGaussianBlur stdDeviation="89.7763" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.858824 0 0 0 0 0.309804 0 0 0 0 0.176471 0 0 0 0.66 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_42_864"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="5.3718" />
              <feGaussianBlur stdDeviation="2.6859" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_42_864"
                result="effect2_dropShadow_42_864"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_42_864"
                result="shape"
              />
            </filter>
            <linearGradient
              id="paint0_linear_42_864"
              x1="1700.4"
              y1="1210.89"
              x2="728.31"
              y2="1344.55"
              gradientUnits="userSpaceOnUse"
            >
              <stop />
              <stop offset="0.734279" stopColor="#171819" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_42_864"
              x1="633.302"
              y1="-342.437"
              x2="1439.92"
              y2="691.546"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.186801" stopColor="#DB4F2D" />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g filter="url(#filter0_dd_42_864)">
            <circle
              cx="1124.54"
              cy="1124.54"
              r="974.982"
              transform="rotate(9.64398 1124.54 1124.54)"
              fill="url(#paint0_linear_42_864)"
            />
            <circle
              cx="1124.54"
              cy="1124.54"
              r="974.982"
              transform="rotate(9.64398 1124.54 1124.54)"
              fill="url(#paint1_linear_42_864)"
            />
          </g>
        </svg>
      </div>

      {/* Gradient blur overlay at top */}
      <div
        className="absolute top-0 left-0 right-0 h-[275px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(89, 50, 241, 0.70) 0%, rgba(219, 79, 45, 0.70) 28.37%, rgba(15, 55, 238, 0.70) 49.52%, rgba(13, 40, 183, 0.70) 70.67%, rgba(181, 160, 247, 0.70) 88.46%, rgba(6, 9, 52, 0.70) 100%)",
          filter: "blur(204.3px)",
        }}
      ></div>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 backdrop-blur-sm mb-8">
          <span className="text-white text-sm sm:text-base tracking-wider uppercase">
            CONSECTETUR ADIPISCING ELIT
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center leading-tight mb-12 max-w-5xl px-4">
          Lorem Ipsum Dolor Sit Ame
        </h1>

        {/* CTA Button */}
        <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-black text-lg sm:text-xl rounded-full hover:bg-white/90 transition-colors mb-32">
          Explore More
        </button>

        {/* Decorative star */}
        <div className="mt-auto">
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-40"
          >
            <path
              d="M15.3249 0C15.3249 9.31034 5.17241 14.2308 0 14.2308C11.3793 14.2308 15.3249 24.1379 15.3249 30C15.3249 17.5862 24.8276 14.2308 30 14.2308C19.6552 14.2308 15.3249 4.48276 15.3249 0Z"
              fill="white"
              fillOpacity="0.4"
            />
          </svg>
        </div>
      </main>
    </div>
  );
}
