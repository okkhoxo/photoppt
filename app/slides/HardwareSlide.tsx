export default function HardwareSlide() {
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
            <p className="text-sm text-[#8a7a6a] font-light mb-2">04</p>
            <h2 className="text-4xl font-light text-[#2a2419] mb-4">
              던지는 질문
            </h2>
            <svg className="w-48 h-2" viewBox="0 0 200 8">
              <path d="M 5 4 Q 50 3 100 4 T 195 4" stroke="#2a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Question */}
          <div className="mb-12 text-center">
            <p className="text-2xl text-[#2a2419] font-light leading-relaxed italic">
              "AI와 현실의 경계가 사라진 세계에서,<br/>
              '나'는 무엇인가?"
            </p>
            <svg className="w-72 h-3 mx-auto mt-6" viewBox="0 0 300 12">
              <path d="M 5 6 Q 75 5 150 6 T 295 6" stroke="#8a7a6a" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Questions */}
          <div className="space-y-8 mb-16">
            {/* Question 1 */}
            <div className="flex items-start gap-4">
              <svg className="flex-shrink-0 mt-1 w-6 h-6" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                <text x="12" y="16" textAnchor="middle" fill="#8a7a6a" fontSize="10">?</text>
              </svg>
              <p className="text-xl text-[#2a2419] leading-relaxed font-light">
                내가 선택한 "나"는 진짜 나인가?
              </p>
            </div>

            {/* Question 2 */}
            <div className="flex items-start gap-4">
              <svg className="flex-shrink-0 mt-1 w-6 h-6" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                <text x="12" y="16" textAnchor="middle" fill="#8a7a6a" fontSize="10">?</text>
              </svg>
              <p className="text-xl text-[#2a2419] leading-relaxed font-light">
                AI가 만든 이미지도 "나"의 일부인가?
              </p>
            </div>

            {/* Question 3 */}
            <div className="flex items-start gap-4">
              <svg className="flex-shrink-0 mt-1 w-6 h-6" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#8a7a6a" strokeWidth="1.5" />
                <text x="12" y="16" textAnchor="middle" fill="#8a7a6a" fontSize="10">?</text>
              </svg>
              <p className="text-xl text-[#2a2419] leading-relaxed font-light">
                원본이 없는 세계에서 진정성은 무엇인가?
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12">
            <svg className="w-full h-1" viewBox="0 0 400 4">
              <line x1="0" y1="2" x2="400" y2="2" stroke="#8a7a6a" strokeWidth="0.5" strokeDasharray="4,4" />
            </svg>
          </div>

          {/* Closing Statement */}
          <div className="space-y-6">
            <div className="border-l-4 border-[#2a2419] pl-6 py-3">
              <p className="text-lg text-[#2a2419] leading-relaxed font-light">
                이 작품은 답을 주지 않습니다.
              </p>
            </div>
            <div className="border-l-4 border-[#8a7a6a] pl-6 py-3">
              <p className="text-lg text-[#5a5040] leading-relaxed font-light">
                인간이 방금 속았다는 것을 경험시킬 뿐입니다.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
