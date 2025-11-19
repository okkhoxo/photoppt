export default function CoverSlide() {
  return (
    <div className="slide-container">
      <div className="slide flex items-center justify-center relative bg-[#f5f1e8]">
        {/* Paper texture */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23776d5a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-4xl px-16">
          {/* Main Title */}
          <div className="mb-12">
            <h1 className="text-7xl font-light tracking-tight text-[#2a2419] mb-6">
              원본 / 원본
            </h1>

            {/* Hand-drawn underline SVG */}
            <svg className="w-96 h-3 mb-8" viewBox="0 0 400 12">
              <path
                d="M 5 8 Q 100 6 200 7 T 395 8"
                stroke="#2a2419"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <p className="text-4xl text-[#5a5040] font-light mb-4">
              原本 / 遠本
            </p>
            <p className="text-2xl text-[#8a7a6a] font-light italic">
              The Original / The Distant
            </p>
          </div>

          {/* Metadata */}
          <div className="mt-20 space-y-3 text-[#5a5040]">
            <p className="text-lg font-light">
              AI Interactive Photobooth Installation
            </p>
            <p className="text-lg font-light">
              2025
            </p>

            {/* Small arrow SVG */}
            <svg className="w-32 h-8 mt-6" viewBox="0 0 120 30">
              <path
                d="M 5 15 L 95 15 M 85 8 L 95 15 L 85 22"
                stroke="#8a7a6a"
                strokeWidth="1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p className="text-base text-[#8a7a6a] pt-4">
              유재영
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
