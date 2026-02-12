---
trigger: manual
---

# CAMFIT Design System & Brand Guidelines

> **Version:** 2.0 (Rebranding)
> **Brand Slogan:** "지금 이 순간부터 모험이 되도록" (From this moment on, let it be an adventure)
> **Core Identity:** 아웃도어 라이프스타일 네비게이터 (Experience Navigator)

---

## 1. Brand Identity (Brand Essence)

캠핏은 단순한 캠핑 예약 앱을 넘어, 아웃도어 전반의 경험을 안내하는 **라이프스타일 브랜드**로 진화합니다.

### 1.1 Core Keywords
* **Navigator:** 사용자의 경험을 안내하는 가이드
* **Outdoor Expansion:** 캠핑에서 아웃도어 전반으로의 확장
* **Personalization:** 개인화된 맞춤형 추천과 큐레이션
* **Win-Win (상생):** B2B와 B2C를 잇는 상생 플랫폼

### 1.2 Persona & Tone
* **Persona:** 자유롭고 건강하며, 본질을 추구하는 탐험가
* **Reference Attributes:**
    * 파타고니아의 가치 (지속가능성, 본질 추구)
    * 나이키의 에너지 (도전정신, 활동적)
    * 유니클로의 담백함 (나만의 것을 찾는)
* **Voice & Tone:**
    * **DO:** 활기찬(Vibrant), 진취적인(Progressive), 활동적인(Active)
    * **DO NOT:** 투박한, 강인한, 담백하기만 한, 복잡한, 진부한

---

## 2. Visual Identity Principles

### 2.1 Logo & Symbol (The "A" Motif)
* **Concept:** 기존의 '캠핑 텐트 형상'에서 벗어나 **'공간(Space)'이라는 추상적 개념**으로 확장.
* **Shape:** 알파벳 'A'를 연상시키는 삼각형 구조이나, 디테일을 제거하고 미니멀하게 표현.
* **Corner Radius:** 캠핏의 친근함을 반영하여 모든 모서리는 둥글게(Round) 처리.

### 2.2 Design Rules (Keywords)
* **Dynamic:** 정적인 예약 도구에서 벗어나 역동적인 브랜드 이미지를 전달.
* **Spatial:** 2D 평면을 넘어 공간감과 입체감을 부여.
* **Vivid:** 높은 채도의 컬러를 사용하여 생동감 부여.

---

## 3. Color System

브랜드의 활동적이고 자유로운 이미지를 극대화하기 위해 **높은 채도와 명도 대비**를 사용합니다.

### 3.1 Primary Color
* **Camfit Green:** `#01DF82`
    * *Role:* 브랜드 메인 컬러, 생동감, 자연, 에너지.
    * *Usage:* 주요 액션 버튼(CTA), 로고, 강조 텍스트.

### 3.2 Secondary Palette (Vivid & Playful)
UI 집중도를 높이고 서브 컬러 간의 조화를 고려한 시스템입니다.
* **Blue:** `#1975FF` (신뢰, 정보 전달)
* **Lime:** `#C9FF00` (포인트, 활기)
* **Purple:** `#727CF5`
* **Red:** `#FF383C` (알림, 경고)
* **Orange:** `#FF7300`
* **Amber:** `#FFC107`
* **Violet:** `#9047FF`

### 3.3 Background & Surface
* **Dark Mode (Implied):** 비주얼 무드보드와 그래픽 에셋 배경이 주로 어두운 톤(Dark Gray/Black)으로 표현되어, 형광빛의 Primary Color가 돋보이도록 구성.

---

## 4. Typography System

디자인과 개발의 효율성을 고려하여 폰트 시스템을 이원화하여 운영합니다.

### 4.1 Brand Font (Display)
* **Font Name:** **Whyte Hangul (화이트 한글)**
* **Usage:** 타이틀, 헤드라인, 핵심 비주얼 영역.
* **Characteristics:** 획의 비대칭과 곡선 엣지가 특징으로, 캠핏의 활기와 역동성을 시각적으로 전달.

### 4.2 System Font (Body & UI)
* **Font Name:** **Pretendard (프리텐다드)**
* **Usage:** 본문, UI 컴포넌트, 정보 전달 텍스트.
* **Reason:** 다양한 굵기(Variable Font)를 지원하여 유지보수 효율이 높고 가독성이 뛰어남.

---

## 5. Iconography & Graphic Style (3D & Spatial)

기존의 평면(Flat) 디자인에서 벗어나 **공간감과 입체감**이 느껴지는 3D 그래픽 스타일을 사용합니다.

### 5.1 Graphic Guidelines
* **Perspective (View):** 주로 **Isometric** 또는 **60도 각도**의 비스듬한 뷰를 사용하여 활동성을 부각.
* **Material (Glass):** 성숙한 톤의 **Glass(유리)** 재질감을 조합하여 세련미와 신뢰감을 줌.
* **Lighting (Glow):** 내부에서 은은하게 뿜어져 나오는 **빛(Glow)** 효과를 사용하여, 오프라인의 경험이 온라인으로 연결됨을 표현.
* **Detail:** 불필요한 장식은 배제하되, 볼륨감(입체감)은 확실하게 살림.

### 5.2 AI Generation Prompting (Camfic Factory Style)
AI로 이미지를 생성할 때는 다음 키워드를 포함해야 함:
> `3D render`, `isometric view`, `glass texture`, `inner glow`, `rounded edges`, `vivid colors`, `minimalist shapes`, `soft lighting`, `high contrast`.

---

## 6. UI/UX Guidelines for AI Code Generation

AI가 프론트엔드 코드를 생성할 때 다음 규칙을 준수해야 합니다.

### 6.1 Layout & Structure
* **Rounded Corners:** 버튼, 카드, 모달 등 모든 UI 요소의 모서리는 넉넉한 `border-radius`를 가짐 (친근함 강조).
* **Card UI:** 콘텐츠는 카드 형태로 그룹화하며, 그림자(Shadow)보다는 은은한 입체감이나 배경색 대비를 활용.

### 6.2 Interaction & Feedback
* **Button Style:** Primary Color(`#01DF82`) 배경에 Black 또는 White 텍스트를 사용하여 높은 가독성 확보.
* **States:** Hover나 Active 상태에서 명확한 피드백 제공 (Scale up 또는 Brightness 조절).


---