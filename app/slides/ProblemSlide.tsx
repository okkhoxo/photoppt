export default function ProblemSlide() {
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
            <p className="text-sm text-[#8a7a6a] font-light mb-2">05</p>
            <h2 className="text-4xl font-light text-[#2a2419] mb-4">
              기술 구현
            </h2>
            <svg className="w-48 h-2" viewBox="0 0 200 8">
              <path d="M 5 4 Q 50 3 100 4 T 195 4" stroke="#2a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
            {/* Platform */}
            <div className="space-y-3">
              <h3 className="text-xl text-[#2a2419] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="3" fill="#8a7a6a" />
                </svg>
                플랫폼
              </h3>
              <div className="pl-7 space-y-2 text-[#5a5040] font-light">
                <p>Next.js 14</p>
                <p>React, TypeScript</p>
                <p>Tailwind CSS</p>
              </div>
            </div>

            {/* AI Engine */}
            <div className="space-y-3">
              <h3 className="text-xl text-[#2a2419] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="3" fill="#8a7a6a" />
                </svg>
                AI 엔진
              </h3>
              <div className="pl-7 space-y-2 text-[#5a5040] font-light">
                <p>2.5 Flash</p>
                <p>Image API</p>
                <p>약 30초 생성</p>
              </div>
            </div>

            {/* Database */}
            <div className="space-y-3">
              <h3 className="text-xl text-[#2a2419] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="3" fill="#8a7a6a" />
                </svg>
                데이터베이스
              </h3>
              <div className="pl-7 space-y-2 text-[#5a5040] font-light">
                <p>Firebase Firestore</p>
                <p>세션 저장</p>
                <p>QR 코드 연결</p>
              </div>
            </div>

            {/* Deployment */}
            <div className="space-y-3">
              <h3 className="text-xl text-[#2a2419] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="3" fill="#8a7a6a" />
                </svg>
                배포
              </h3>
              <div className="pl-7 space-y-2 text-[#5a5040] font-light">
                <p>Vercel</p>
                <p>photo-delta-six</p>
                <p>.vercel.app</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12">
            <svg className="w-full h-1" viewBox="0 0 400 4">
              <line x1="0" y1="2" x2="400" y2="2" stroke="#8a7a6a" strokeWidth="0.5" strokeDasharray="4,4" />
            </svg>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h3 className="text-xl text-[#2a2419] mb-4">주요 기능</h3>
            <div className="pl-6 space-y-3 text-[#5a5040] font-light">
              <div className="flex items-start gap-3">
                <span className="text-[#8a7a6a] mt-1">—</span>
                <p>실시간 카메라 캡처 (3:4 세로 비율, 480×640px)</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#8a7a6a] mt-1">—</span>
                <p>AI 이미지 생성: 무에서 3개 이미지 생성</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#8a7a6a] mt-1">—</span>
                <p>Firebase 영구 저장 & QR 코드 크로스 디바이스 접근</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#8a7a6a] mt-1">—</span>
                <p>동적 AI 분석 데이터 (페이지 로드 시 무작위 생성)</p>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-12 pt-6 border-t border-[#8a7a6a]/30">
            <p className="text-sm text-[#8a7a6a] italic">
              photo-delta-six.vercel.app
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
