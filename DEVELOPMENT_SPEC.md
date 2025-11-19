# 부재의 증명사진 - 개발 스펙

## 프로젝트 개요
AI 포토부스: 사용자를 속여 AI 생성 이미지를 선택하게 만든 후, 진실을 밝히는 체험형 예술 작품

---

## 핵심 컨셉
1. 사용자는 3장의 사진 중 하나를 선택한다고 생각함
2. 실제로는 3장 모두 AI가 생성한 이미지
3. 선택 후 "이 순간은 존재하지 않았습니다" 공개
4. QR 코드로 결과 확인

---

## 기술 스택
- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **AI**: Gemini 2.5 Flash (이미지 생성)
- **Database**: Firebase (QR 데이터 저장)
- **Deployment**: Vercel

---

## 화면 플로우

### 1. 시작 화면 (`/`)
```
┌─────────────────────────┐
│                         │
│    부재의 증명사진       │
│                         │
│  Portraits That Never   │
│     Existed             │
│                         │
│   [촬영 시작하기]        │
│                         │
└─────────────────────────┘
```
- 버튼: `촬영 시작하기`
- 클릭 시 → `/capture` 페이지로 이동

---

### 2. 촬영 화면 (`/capture`)
```
자동 시퀀스:
1. 페이지 로드
2. 3초 대기 (아무 표시 없음, 카운팅 없음)
3. 웹캠 스냅샷 자동 촬영
4. "찰칵" 효과음 (선택사항)
5. → `/processing` 페이지로 이동 (촬영한 이미지를 state로 전달)
```

**기술 구현:**
- `navigator.mediaDevices.getUserMedia()` 로 웹캠 접근
- `<video>` 태그로 스트림 표시 (사용자에게 보이지 않게)
- 3초 후 `<canvas>`로 스냅샷 캡처
- Base64로 인코딩
- Next.js `useRouter().push()` 로 `/processing`로 이동

**중요:**
- 카운트다운 없음
- 프리뷰 화면 없음
- 사용자는 "어? 찍힌 거야?" 반응하게 만들기

---

### 3. 처리 화면 (`/processing`)
```
┌─────────────────────────┐
│                         │
│   이미지 준비 중입니다... │
│                         │
│   [로딩 스피너]          │
│                         │
└─────────────────────────┘
```

**백엔드 로직:**
1. 촬영한 이미지를 Gemini API로 전송
2. 3개의 미묘하게 다른 이미지 생성
   - 이미지 1: 입꼬리 살짝 올림 (미소)
   - 이미지 2: 시선 5도 왼쪽
   - 이미지 3: 턱 각도 2도 위
3. 생성 완료 후 → `/select` 페이지로 이동

**Gemini 프롬프트 예시:**
```
Generate 3 subtle variations of this portrait photo:
1. Slight smile (mouth corners up 2-3mm)
2. Gaze shifted 5 degrees left
3. Chin angle tilted 2 degrees up

Keep everything else identical:
- Same background
- Same lighting
- Same clothing
- Same overall expression
- Photorealistic quality
- No obvious AI artifacts
```

---

### 4. 선택 화면 (`/select`)
```
┌─────────────────────────────────────┐
│                                     │
│   당신의 사진을 선택하세요           │
│                                     │
│  [이미지 A]  [이미지 B]  [이미지 C]  │
│                                     │
└─────────────────────────────────────┘
```

**기술 구현:**
- 3개 이미지를 Grid로 배치
- 클릭 가능한 카드 UI
- 호버 효과: 살짝 확대
- 클릭 시: 선택한 이미지 저장 → `/question` 페이지로 이동

---

### 5. 질문 화면 (`/question`)
```
┌─────────────────────────┐
│                         │
│  [선택한 이미지 크게]    │
│                         │
│  이 사진이 당신처럼      │
│  보입니까?              │
│                         │
│     [예]    [아니오]     │
│                         │
└─────────────────────────┘
```

**기술 구현:**
- 선택한 이미지 중앙에 크게 표시
- 2개 버튼
- 클릭 시: 답변 저장 → `/reveal` 페이지로 이동

---

### 6. 반전 화면 (`/reveal`)
```
┌─────────────────────────┐
│                         │
│  이 순간은              │
│  존재하지 않았습니다     │
│                         │
│  이 표정을 짓지 않았습니다│
│  이 각도를 보지 않았습니다│
│                         │
│  3장 모두                │
│  AI가 생성한 이미지입니다│
│                         │
│  당신은 존재하지 않은    │
│  당신을 선택했습니다     │
│                         │
└─────────────────────────┘

3초 후 자동으로 → /qr 페이지 이동
```

**애니메이션:**
- Fade in 효과
- 텍스트 한 줄씩 나타나기 (0.5초 간격)

---

### 7. QR 코드 화면 (`/qr`)
```
┌─────────────────────────┐
│                         │
│  QR 코드를 스캔하세요    │
│                         │
│   [대형 QR 코드]         │
│                         │
│  당신의 사진을 확인할 수  │
│  있습니다               │
│                         │
└─────────────────────────┘
```

**QR 코드 생성:**
- 고유 ID 생성 (예: `uuid`)
- Firebase에 데이터 저장:
  ```json
  {
    "id": "abc123",
    "selectedImage": "base64...",
    "answer": "예",
    "timestamp": "2025-11-19T10:30:00Z"
  }
  ```
- QR 코드: `https://yourdomain.com/result/abc123`

---

### 8. 결과 페이지 (`/result/[id]`)
```
┌─────────────────────┐
│  [선택한 AI 사진]    │
│                     │
│  촬영: 2025.11.19   │
│  상태: 생성됨        │
│                     │
│  당신의 답변: "예"   │
│  (이게 나처럼 보임)  │
│                     │
│  ─────────────────   │
│                     │
│  이 순간은 존재하지  │
│  않았습니다.        │
│                     │
│  그런데 당신처럼     │
│  보였습니까?        │
│                     │
│  ─────────────────   │
│                     │
│  통계:              │
│  총 체험자: 847명    │
│  AI 선택률: 97.2%   │
│  "나 같다": 89.3%   │
└─────────────────────┘
```

**기술 구현:**
- Dynamic route: `app/result/[id]/page.tsx`
- Firebase에서 데이터 fetch
- 실시간 통계 표시
- 공유 버튼 (선택사항)

---

## 파일 구조

```
/app
  /page.tsx                 # 시작 화면
  /capture
    /page.tsx               # 촬영 화면
  /processing
    /page.tsx               # AI 생성 중
  /select
    /page.tsx               # 3장 선택
  /question
    /page.tsx               # "나 같아?" 질문
  /reveal
    /page.tsx               # 반전 공개
  /qr
    /page.tsx               # QR 코드
  /result
    /[id]
      /page.tsx             # 결과 페이지
  /api
    /generate-images
      /route.ts             # Gemini API 호출
    /save-result
      /route.ts             # Firebase 저장
    /get-result
      /route.ts             # Firebase 조회
    /stats
      /route.ts             # 통계 조회

/components
  /CameraCapture.tsx        # 웹캠 캡처 컴포넌트
  /ImageGrid.tsx            # 3개 이미지 그리드
  /QRCode.tsx               # QR 코드 생성기
  /LoadingSpinner.tsx       # 로딩 애니메이션

/lib
  /gemini.ts                # Gemini API 래퍼
  /firebase.ts              # Firebase 설정
  /utils.ts                 # 유틸 함수

/public
  /sounds
    /shutter.mp3            # 셔터 소리 (선택사항)
```

---

## API 엔드포인트

### POST `/api/generate-images`
**Request:**
```json
{
  "image": "base64_encoded_image"
}
```

**Response:**
```json
{
  "images": [
    "base64_image_1",
    "base64_image_2",
    "base64_image_3"
  ]
}
```

**구현:**
```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: Request) {
  const { image } = await request.json();

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  // 3개 이미지 생성 로직
  // ...

  return Response.json({ images: [...] });
}
```

---

### POST `/api/save-result`
**Request:**
```json
{
  "selectedImage": "base64...",
  "answer": "예",
  "timestamp": "2025-11-19T10:30:00Z"
}
```

**Response:**
```json
{
  "id": "abc123",
  "qrUrl": "https://yourdomain.com/result/abc123"
}
```

---

### GET `/api/get-result/[id]`
**Response:**
```json
{
  "selectedImage": "base64...",
  "answer": "예",
  "timestamp": "2025-11-19T10:30:00Z"
}
```

---

### GET `/api/stats`
**Response:**
```json
{
  "totalUsers": 847,
  "aiSelectionRate": 97.2,
  "yesRate": 89.3
}
```

---

## 환경 변수 (.env.local)

```bash
# Gemini API
GEMINI_API_KEY=your_gemini_api_key

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Deployment
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

---

## Firebase 데이터베이스 구조

### Collection: `results`
```javascript
{
  id: "abc123",              // 자동 생성 ID
  selectedImage: "base64...", // 선택한 이미지
  answer: "예",               // "예" 또는 "아니오"
  timestamp: Timestamp,       // 생성 시간
  userAgent: "...",           // 브라우저 정보 (선택)
}
```

---

## 개발 단계

### Phase 1: 기본 플로우 (1-2일)
- [ ] Next.js 프로젝트 설정
- [ ] 7개 페이지 라우팅 구현
- [ ] 페이지 간 navigation 연결
- [ ] 기본 UI (Tailwind)

### Phase 2: 카메라 기능 (1일)
- [ ] 웹캠 접근 권한
- [ ] 3초 후 자동 촬영
- [ ] Base64 인코딩
- [ ] State 관리 (촬영 이미지 전달)

### Phase 3: Gemini 통합 (2-3일)
- [ ] Gemini API 설정
- [ ] 이미지 생성 프롬프트 최적화
- [ ] 3개 변형 이미지 생성
- [ ] 에러 핸들링

### Phase 4: Firebase 연동 (1일)
- [ ] Firebase 프로젝트 생성
- [ ] 데이터 저장 API
- [ ] 데이터 조회 API
- [ ] 통계 계산 API

### Phase 5: QR 코드 (0.5일)
- [ ] QR 코드 생성 라이브러리 설치
- [ ] 고유 ID 생성
- [ ] QR 코드 표시

### Phase 6: 폴리싱 (1-2일)
- [ ] 애니메이션 추가
- [ ] 반응형 디자인
- [ ] 에러 처리
- [ ] 로딩 상태
- [ ] 접근성 개선

### Phase 7: 배포 (0.5일)
- [ ] Vercel 배포
- [ ] 환경 변수 설정
- [ ] 도메인 연결 (선택)
- [ ] 테스트

**총 예상 기간: 7-10일**

---

## 주요 라이브러리

```json
{
  "dependencies": {
    "next": "14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@google/generative-ai": "^0.1.0",
    "firebase": "^10.7.0",
    "qrcode": "^1.5.3",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.0.1",
    "postcss": "^8",
    "tailwindcss": "^3.3.0",
    "typescript": "^5"
  }
}
```

---

## 핵심 기술 도전 과제

### 1. Gemini 이미지 생성 품질
- **문제**: 미묘한 변화만 만들기 어려움
- **해결**: 프롬프트 엔지니어링, 여러 번 시도

### 2. 웹캠 자동 촬영
- **문제**: 사용자가 준비 안 됐을 수 있음
- **해결**: "촬영 시작하기" 버튼 클릭 후 3초는 충분

### 3. 이미지 전달
- **문제**: Base64는 URL에 담기 힘듦
- **해결**: Context API 또는 sessionStorage 사용

### 4. QR 코드 스캔 경험
- **문제**: QR이 너무 작으면 스캔 힘듦
- **해결**: 화면의 50% 크기로 크게 표시

---

## 디자인 가이드라인

### 색상:
- 배경: `#0a0a0a` (거의 검정)
- 텍스트: `#f5f5f5` (흰색)
- 강조: `#ffffff` (순백)
- 보조: `#666666` (회색)

### 타이포그래피:
- 제목: `text-4xl md:text-6xl font-bold`
- 본문: `text-lg md:text-xl`
- 버튼: `text-xl font-semibold`

### 레이아웃:
- 모든 화면 중앙 정렬
- 최대 너비: `max-w-4xl`
- 패딩: `p-8 md:p-16`

### 애니메이션:
- 페이지 전환: `fade-in` 0.3s
- 텍스트 등장: `slide-up` 0.5s
- 버튼 호버: `scale-105` 0.2s

---

## 테스트 체크리스트

- [ ] 웹캠 권한 거부 시 에러 처리
- [ ] Gemini API 실패 시 재시도
- [ ] 네트워크 끊김 시 에러 메시지
- [ ] 모바일 반응형 확인
- [ ] QR 코드 스캔 테스트
- [ ] 여러 브라우저에서 테스트 (Chrome, Safari, Firefox)
- [ ] Firebase 저장/조회 정상 동작
- [ ] 통계 계산 정확성

---

## 주의사항

1. **개인정보 보호**
   - 원본 이미지는 AI 생성 후 즉시 삭제
   - Firebase에 저장하는 것은 선택한 AI 이미지만
   - IP 주소 등 개인정보 수집하지 않음

2. **웹캠 권한**
   - HTTPS 필수 (Vercel 자동 제공)
   - 권한 거부 시 안내 메시지

3. **비용 관리**
   - Gemini API: 무료 tier 확인
   - Firebase: Firestore 읽기/쓰기 횟수 모니터링

4. **성능**
   - 이미지 최적화 (WebP 포맷)
   - Lazy loading
   - API 응답 캐싱 (가능한 경우)

---

이제 바로 코딩 시작할 수 있습니다! 🚀

어떤 부분부터 시작할까요?
