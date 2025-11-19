export default function IntentionSlide() {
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
          {/* Section Title */}
          <div className="mb-12">
            <p className="text-sm text-[#8a7a6a] font-light mb-2">01</p>
            <h2 className="text-4xl font-light text-[#2a2419] mb-4">
              주제의식
            </h2>
            <svg className="w-48 h-2" viewBox="0 0 200 8">
              <path d="M 5 4 Q 50 3 100 4 T 195 4" stroke="#2a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Statement */}
          <div className="mb-16 text-center">
            <p className="text-3xl text-[#2a2419] font-light leading-relaxed">
              AI와 현실의 경계가<br/>
              사라지고 있습니다
            </p>
            <svg className="w-64 h-3 mx-auto mt-6" viewBox="0 0 260 12">
              <path d="M 5 6 Q 65 5 130 6 T 255 6" stroke="#8a7a6a" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Comparison */}
          <div className="grid grid-cols-2 gap-12 mb-16">
            {/* Digital Photo */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <rect x="4" y="4" width="16" height="16" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="3" fill="#8a7a6a" />
                </svg>
                <h3 className="text-2xl text-[#2a2419]">디지털 사진</h3>
              </div>
              <p className="text-lg text-[#5a5040] leading-relaxed font-light pl-9">
                10장 찍어 1장 선택<br/>
                <span className="text-[#8a7a6a] text-base italic">있었던 것 중 고름</span>
              </p>
            </div>

            {/* AI Photo */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                  <path d="M 8 12 L 12 8 L 16 12 L 12 16 Z" fill="#8a7a6a" />
                </svg>
                <h3 className="text-2xl text-[#2a2419]">AI 사진</h3>
              </div>
              <p className="text-lg text-[#5a5040] leading-relaxed font-light pl-9">
                무에서 100장 생성<br/>
                <span className="text-[#8a7a6a] text-base italic">없었던 것 만듦</span>
              </p>
            </div>
          </div>

          {/* Problem Statement */}
          <div className="space-y-8">
            <div className="border-l-4 border-[#2a2419] pl-6 py-3">
              <p className="text-2xl text-[#2a2419] leading-relaxed font-light">
                문제: 인간은 점점 이 둘을 구분하지 못합니다
              </p>
            </div>

            <div className="border-l-4 border-[#8a7a6a] pl-6 py-3">
              <p className="text-xl text-[#5a5040] leading-relaxed font-light">
                더 큰 문제: 구분하지 못한다는 것을 모릅니다
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
