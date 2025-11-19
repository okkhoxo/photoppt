export default function ConceptSlide() {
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
            <p className="text-sm text-[#8a7a6a] font-light mb-2">03</p>
            <h2 className="text-4xl font-light text-[#2a2419] mb-4">
              이중 기만의 구조
            </h2>
            <svg className="w-48 h-2" viewBox="0 0 200 8">
              <path d="M 5 4 Q 50 3 100 4 T 195 4" stroke="#2a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Content */}
          <div className="space-y-12">
            {/* First Deception */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-8 h-8" viewBox="0 0 30 30">
                    <rect x="3" y="3" width="24" height="24" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                    <text x="15" y="18" textAnchor="middle" fill="#8a7a6a" fontSize="10" fontFamily="monospace">1</text>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl text-[#2a2419] mb-3">첫 번째 기만: 이미지</h3>
                  <p className="text-lg text-[#5a5040] leading-relaxed font-light">
                    관람객은 3장의 실제 사진 중에서 선택한다고 믿습니다.
                  </p>
                  <div className="mt-4 pl-6 border-l-2 border-[#8a7a6a]">
                    <p className="text-base text-[#8a7a6a] italic">
                      "어느 게 더 잘 나왔지?"
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow down */}
              <div className="pl-4">
                <svg className="w-12 h-16" viewBox="0 0 40 60">
                  <path d="M 20 5 L 20 45" stroke="#8a7a6a" strokeWidth="1" strokeDasharray="2,3" />
                  <path d="M 15 38 L 20 45 L 25 38" stroke="#8a7a6a" strokeWidth="1" fill="none" />
                </svg>
              </div>

              {/* Revelation */}
              <div className="pl-12 py-4 bg-[#ebe7de]/50 rounded-lg">
                <p className="text-xl text-[#2a2419]">
                  실제: 3장 모두 AI가 생성한 이미지
                </p>
              </div>
            </div>

            {/* Second Deception */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-8 h-8" viewBox="0 0 30 30">
                    <rect x="3" y="3" width="24" height="24" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                    <text x="15" y="18" textAnchor="middle" fill="#8a7a6a" fontSize="10" fontFamily="monospace">2</text>
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl text-[#2a2419] mb-3">두 번째 기만: 데이터</h3>
                  <p className="text-lg text-[#5a5040] leading-relaxed font-light">
                    AI 분석 보고서가 과학적이고 정밀해 보입니다.
                  </p>
                  <div className="mt-4 pl-6 space-y-1 text-sm text-[#8a7a6a] font-mono">
                    <p>얼굴 대칭도: 92.4%</p>
                    <p>검출 신뢰도: 98.2%</p>
                    <p>시선 방향: 좌측 4.3°</p>
                  </div>
                </div>
              </div>

              {/* Arrow down */}
              <div className="pl-4">
                <svg className="w-12 h-16" viewBox="0 0 40 60">
                  <path d="M 20 5 L 20 45" stroke="#8a7a6a" strokeWidth="1" strokeDasharray="2,3" />
                  <path d="M 15 38 L 20 45 L 25 38" stroke="#8a7a6a" strokeWidth="1" fill="none" />
                </svg>
              </div>

              {/* Revelation */}
              <div className="pl-12 py-4 bg-[#ebe7de]/50 rounded-lg">
                <p className="text-xl text-[#2a2419]">
                  실제: 무작위로 생성된 가짜 데이터
                </p>
              </div>
            </div>

            {/* Key Point */}
            <div className="mt-12 p-6 bg-[#2a2419] text-[#f5f1e8] rounded-lg">
              <p className="text-lg leading-relaxed font-light">
                작품은 <span className="italic">과학적 객관성</span>과 <span className="italic">데이터 기반 분석</span>에 대한<br />
                맹목적 신뢰를 비판합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
