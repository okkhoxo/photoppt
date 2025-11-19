export default function ExperienceSlide() {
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
            <p className="text-sm text-[#8a7a6a] font-light mb-2">02</p>
            <h2 className="text-4xl font-light text-[#2a2419] mb-4">
              방금 경험한 것
            </h2>
            <svg className="w-48 h-2" viewBox="0 0 200 8">
              <path d="M 5 4 Q 50 3 100 4 T 195 4" stroke="#2a2419" strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Statement */}
          <div className="mb-12 p-6 bg-[#2a2419] text-[#f5f1e8] rounded-lg">
            <p className="text-2xl leading-relaxed font-light text-center">
              "인간은 AI를 구분하지 못했습니다"
            </p>
          </div>

          {/* Process Steps */}
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-[#8a7a6a] flex items-center justify-center text-[#5a5040] font-light">
                1
              </div>
              <div className="pt-1">
                <h3 className="text-xl text-[#2a2419] mb-1">촬영</h3>
                <p className="text-base text-[#8a7a6a] font-light">
                  실제 사진 1장 촬영
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-[#8a7a6a] flex items-center justify-center text-[#5a5040] font-light">
                2
              </div>
              <div className="pt-1">
                <h3 className="text-xl text-[#2a2419] mb-1">AI 생성</h3>
                <p className="text-base text-[#8a7a6a] font-light">
                  3장의 미묘한 변형 생성 <span className="italic">(모두 AI)</span>
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-[#8a7a6a] flex items-center justify-center text-[#5a5040] font-light">
                3
              </div>
              <div className="pt-1">
                <h3 className="text-xl text-[#2a2419] mb-1">선택</h3>
                <p className="text-base text-[#8a7a6a] font-light">
                  "실제 사진"을 고른다고 생각함
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-[#8a7a6a] flex items-center justify-center text-[#5a5040] font-light">
                4
              </div>
              <div className="pt-1">
                <h3 className="text-xl text-[#2a2419] mb-1">확인</h3>
                <p className="text-base text-[#8a7a6a] font-light">
                  "이게 나 같다"고 확신
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#2a2419] flex items-center justify-center text-[#f5f1e8] font-light">
                5
              </div>
              <div className="pt-1">
                <h3 className="text-xl text-[#2a2419] mb-1">폭로</h3>
                <p className="text-base text-[#8a7a6a] font-light">
                  모두 AI 생성이었음
                </p>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="my-8 flex justify-center">
            <svg className="w-12 h-16" viewBox="0 0 40 60">
              <path d="M 20 5 L 20 45" stroke="#8a7a6a" strokeWidth="1" strokeDasharray="2,3" />
              <path d="M 15 38 L 20 45 L 25 38" stroke="#8a7a6a" strokeWidth="1" fill="none" />
            </svg>
          </div>

          {/* Key Insight */}
          <div className="border-l-4 border-[#2a2419] pl-6 py-3">
            <p className="text-lg text-[#5a5040] leading-relaxed font-light italic">
              선택 후 알게 되는 것이 기만입니다
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
