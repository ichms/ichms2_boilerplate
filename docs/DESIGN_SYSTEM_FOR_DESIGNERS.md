# 디자인 시스템 가이드 - 디자이너용

> Figma 디자이너를 위한 디자인 토큰 및 컴포넌트 작업 가이드

## 📋 목차

1. [Figma 작업 기본 원칙](#1-figma-작업-기본-원칙)
2. [디자인 토큰 시스템](#2-디자인-토큰-시스템)
3. [컴포넌트 디자인 가이드](#3-컴포넌트-디자인-가이드)
4. [개발자와 협업하기](#4-개발자와-협업하기)
5. [토큰 동기화](#5-토큰-동기화)

---

## 1. Figma 작업 기본 원칙

### 1.1 필수 원칙

#### ✅ 반드시 지켜야 할 것

1. **Auto Layout 사용**
   - 모든 프레임과 컴포넌트에 Auto Layout 적용
   - 절대 좌표 배치 금지

2. **토큰 기반 디자인**
   - 직접 색상 입력 금지
   - 프로젝트에 정의된 토큰만 사용

3. **컴포넌트화**
   - 반복되는 요소는 반드시 컴포넌트로 생성
   - Variants를 활용해 상태 관리

4. **네이밍 규칙 준수**
   - 일관된 이름 사용
   - 개발자가 이해하기 쉬운 이름

### 1.2 Auto Layout 적용

#### ✅ 올바른 예

```
Frame (Auto Layout: Vertical, gap: 16)
├── Header (Auto Layout: Horizontal, gap: 8)
│   ├── Icon (24x24)
│   └── Title (hug)
├── Content (Auto Layout: Vertical, gap: 12)
│   ├── Description (fill)
│   └── Image (fill)
└── Footer (Auto Layout: Horizontal, gap: 8)
    ├── Button (hug)
    └── Button (hug)
```

**설정**:
- Direction: Vertical / Horizontal
- Gap: 4px 단위 (4, 8, 12, 16, 24...)
- Padding: 4px 단위
- Alignment: Center, Start, End
- Resizing: Hug / Fill / Fixed

#### ❌ 잘못된 예

```
Frame (절대 좌표 배치)
├── Header (x: 0, y: 0)
├── Content (x: 0, y: 64)
└── Footer (x: 0, y: 400)
```

**문제점**:
- 반응형 대응 불가
- 콘텐츠 추가 시 수동 조정 필요
- 개발 구현 시 불일치 발생

### 1.3 컴포넌트 구조

#### 컴포넌트 네이밍

```
Component Name
├── Property: Variant (Default, Hover, Active)
├── Property: Size (Small, Medium, Large)
└── Property: State (Enabled, Disabled)
```

**예시**:

```
Button
├── Variant: Primary, Secondary, Outline, Ghost
├── Size: SM, MD, LG
└── State: Default, Hover, Active, Disabled
```

---

## 2. 디자인 토큰 시스템

### 2.1 토큰이란?

**디자인 토큰**은 디자인 시스템의 **원자 단위**입니다.

```
색상, 크기, 간격, 둥근 모서리, 그림자 등을 
변수로 정의해서 일관성 있게 사용
```

### 2.2 토큰 종류

#### 1. Primitive Tokens (원시 토큰)

**직접 값**을 가진 토큰:

```
color/gray/50     = #F9FAFB
color/gray/900    = #111827
color/primary/500 = #00C76C

spacing/4  = 16px
radius/lg  = 8px
```

#### 2. Semantic Tokens (의미 토큰)

**역할**을 나타내는 토큰 (Primitive 참조):

```
background/primary   = {color/gray/50}
text/primary         = {color/gray/900}
border/focus         = {color/primary/500}
```

### 2.3 프로젝트 토큰 목록

#### 색상 토큰

| 카테고리 | 토큰 이름 | Light | Dark | 용도 |
|---------|----------|-------|------|------|
| Background | `background/primary` | #F9FAFB | #030712 | 메인 배경 |
| Background | `background/secondary` | #F3F4F6 | #111827 | 보조 배경 |
| Background | `background/hover` | #E5E7EB | #1F2937 | Hover 상태 |
| Text | `text/primary` | #111827 | #F9FAFB | 주요 텍스트 |
| Text | `text/secondary` | #4B5563 | #9CA3AF | 보조 텍스트 |
| Border | `border/default` | #E5E7EB | #1F2937 | 기본 테두리 |
| Border | `border/focus` | #00C76C | #00C76C | Focus 상태 |
| Primary | `color/primary/500` | #00C76C | #00C76C | Primary 색상 |
| Primary | `color/primary/600` | #00A35A | #00A35A | Primary (진함) |
| Primary | `color/primary/700` | #008047 | #008047 | Primary Hover |

#### 타이포그래피 토큰

| 토큰 이름 | 값 | 용도 |
|----------|-----|------|
| `font/size/xs` | 12px | 작은 텍스트 |
| `font/size/sm` | 14px | 보조 텍스트 |
| `font/size/base` | 16px | 본문 |
| `font/size/lg` | 18px | 부제목 |
| `font/size/xl` | 20px | 제목 |
| `font/size/2xl` | 24px | 큰 제목 |

| 토큰 이름 | 값 |
|----------|-----|
| `font/weight/normal` | 400 |
| `font/weight/medium` | 500 |
| `font/weight/semibold` | 600 |
| `font/weight/bold` | 700 |

#### Spacing 토큰 (4px 기반)

| 토큰 이름 | 값 | 사용 예시 |
|----------|-----|----------|
| `spacing/1` | 4px | 아이콘 여백 |
| `spacing/2` | 8px | 버튼 내부 간격 |
| `spacing/3` | 12px | 요소 간 간격 |
| `spacing/4` | 16px | 카드 내부 padding |
| `spacing/6` | 24px | 섹션 간 간격 |
| `spacing/8` | 32px | 큰 섹션 간격 |

#### Border Radius 토큰

| 토큰 이름 | 값 | 사용 예시 |
|----------|-----|----------|
| `radius/sm` | 2px | 작은 요소 |
| `radius/md` | 6px | Input, Badge |
| `radius/lg` | 8px | Button, Card |
| `radius/xl` | 12px | Modal |
| `radius/2xl` | 16px | 큰 카드 |
| `radius/full` | 9999px | 원형 (Avatar) |

---

## 3. 컴포넌트 디자인 가이드

### 3.1 Button 컴포넌트 예시

#### Variants

```
Button
├── Variant
│   ├── Primary    (배경: primary-600, 텍스트: white)
│   ├── Secondary  (배경: gray-100, 텍스트: gray-900)
│   ├── Outline    (테두리만, 배경 투명)
│   ├── Ghost      (배경 투명, hover시 gray-100)
│   └── Link       (밑줄, 배경 없음)
├── Size
│   ├── SM   (h: 32px, padding: 12px, font: 14px, radius: 6px)
│   ├── MD   (h: 40px, padding: 16px, font: 16px, radius: 8px)
│   └── LG   (h: 48px, padding: 24px, font: 18px, radius: 12px)
└── State
    ├── Default
    ├── Hover   (primary-700)
    ├── Active  (primary-800)
    └── Disabled (opacity: 50%)
```

#### Auto Layout 설정

```
Button Frame
├── Direction: Horizontal
├── Gap: 8px (아이콘 + 텍스트 간격)
├── Padding: 16px (좌우), 10px (상하)
├── Align: Center
└── Justify: Center
```

### 3.2 Input 컴포넌트 예시

#### 구조

```
Input Container (Vertical, gap: 8)
├── Label (optional)
│   └── Text + Required Mark(*)
├── Input Frame (Horizontal, gap: 12)
│   ├── Left Icon (optional)
│   ├── Text Input (fill)
│   └── Right Icon (optional)
└── Helper Text / Error (optional)
```

#### Variants

```
Input
├── State
│   ├── Default   (border: gray-200)
│   ├── Focus     (border: primary-500, ring)
│   ├── Error     (border: red-600)
│   └── Disabled  (background: gray-100, opacity: 50%)
└── Size
    ├── SM (h: 32px, padding: 8px)
    ├── MD (h: 40px, padding: 12px)
    └── LG (h: 48px, padding: 16px)
```

### 3.3 Card 컴포넌트 예시

```
Card (Vertical, gap: 16, padding: 24)
├── Header (Horizontal, gap: 12)
│   ├── Icon/Image
│   └── Title + Subtitle (Vertical, gap: 4)
├── Content (Vertical, gap: 12)
│   └── Description
└── Footer (Horizontal, gap: 8, justify: space-between)
    ├── Secondary Info
    └── Action Button
```

---

## 4. 개발자와 협업하기

### 4.1 토큰 변경 요청 프로세스

#### 새로운 토큰이 필요한 경우

**토큰 변경 요청서** 작성:

```
📝 디자인 토큰 변경 요청

작성자: [디자이너 이름]
날짜: 2026-01-19

컴포넌트: Alert 컴포넌트
필요한 토큰:
  - 색상: 경고 배경색
  - 제안 값: #FEF3C7 (노란색 계열)
  - 기존 토큰 사용 가능?: ❌
  - 새 토큰 제안 이름: color/warning/100

사유: 
Alert 컴포넌트의 warning 상태 배경색으로 사용.
현재 프로젝트에 warning 관련 색상 토큰이 없음.

참고 이미지: [Figma 링크]
```

#### 요청 방법

1. **Slack** 채널에 요청서 공유
2. 또는 **이슈 트래커**에 등록
3. 또는 **PR 코멘트**로 요청

#### 개발자 응답 예상

```
✅ 승인: "추가 완료. globals.css에 반영됨"
🔄 수정 제안: "기존 color/yellow/100 재사용 가능"
❌ 거절: "디자인 일관성 위해 기존 토큰 사용"
```

### 4.2 디자인 → 개발 핸드오프

#### 전달해야 할 정보

```
[ ] Figma 링크 공유
[ ] 사용된 토큰 목록 명시
[ ] 컴포넌트 Variants 목록
[ ] 인터랙션 상태 (Hover, Active, Focus)
[ ] 반응형 동작 (Mobile / Tablet / Desktop)
[ ] 특수 동작 설명 (애니메이션, 조건부 표시 등)
```

#### Figma 링크 공유 시

```
✅ 올바른 예:
"새로운 Alert 컴포넌트 디자인 완료했습니다.
Figma: [링크]
- Variants: Info, Success, Warning, Error
- 사용 토큰: background/secondary, border/default
- Hover 시 border가 primary로 변경됨"

❌ 잘못된 예:
"Figma 확인 부탁드려요 [링크]"
(무엇을 확인해야 하는지 불명확)
```

### 4.3 디자인 QA (개발 완료 후)

#### 체크 항목

```
[ ] 색상이 디자인과 일치하는가?
[ ] 간격(spacing)이 정확한가?
[ ] 폰트 크기와 굵기가 맞는가?
[ ] Hover/Focus 상태가 구현되었는가?
[ ] 다크모드가 정상 작동하는가?
[ ] 모바일/태블릿에서 정상인가?
```

#### 피드백 방법

```
✅ 구체적인 피드백:
"Button primary hover 색상이 #008047이 아닌 #00A35A로 보입니다."

❌ 모호한 피드백:
"버튼 색상이 이상해요."
```

---

## 5. 토큰 동기화

### 5.1 코드 → Figma 동기화

**현재 프로젝트 방식**: Code as Single Source of Truth

```
globals.css (코드)
    ↓
개발자가 npm run export:tokens-studio 실행
    ↓
tokens-studio.json 생성
    ↓
디자이너가 Figma에 Import
```

### 5.2 Figma에 토큰 Import 하기

#### Step 1: Tokens Studio 플러그인 설치

1. Figma에서 `Plugins` → `Find more plugins`
2. "**Tokens Studio**" 검색 및 설치
3. 플러그인 링크: https://www.figma.com/community/plugin/843461159747178978

#### Step 2: JSON 파일 받기

개발자에게 요청:

```
"최신 토큰 JSON 파일 부탁드려요!"

→ 개발자가 tokens-studio.json 전달
```

또는 GitHub에서 직접 다운로드:

```
프로젝트/tokens-studio.json
```

#### Step 3: Import

1. Figma에서 **Tokens Studio** 플러그인 실행
2. **Load from file/preset** 클릭
3. `tokens-studio.json` 파일 선택
4. **Import** 클릭
5. 완료!

### 5.3 Import 후 작업

#### Variables 확인

```
Figma → Local Variables
└── Design Tokens
    ├── Light mode
    │   ├── color/primary/500 = #00C76C
    │   ├── background/primary = #F9FAFB
    │   └── ...
    └── Dark mode
        ├── background/primary = #030712
        └── ...
```

#### 컴포넌트에 적용

1. 기존 하드코딩된 색상 제거
2. Variables로 교체

```
변경 전: Fill = #00C76C (하드코딩)
변경 후: Fill = {color/primary/500} (Variable)
```

### 5.4 토큰 업데이트 시

```
1. 개발자가 코드에서 토큰 변경
2. 개발자가 새 JSON 파일 생성
3. 디자이너에게 전달 (Slack / GitHub)
4. 디자이너가 Figma에 다시 Import
5. Variables 자동 업데이트 ✅
```

---

## 6. 체크리스트

### 6.1 디자인 시작 전

```
[ ] 프로젝트 토큰 목록 확인
[ ] 기존 컴포넌트 확인 (재사용 가능한가?)
[ ] 새 토큰 필요 여부 확인
```

### 6.2 디자인 중

```
[ ] Auto Layout 적용
[ ] 토큰만 사용 (하드코딩 금지)
[ ] 컴포넌트화 (반복 요소)
[ ] Variants 정의
[ ] 네이밍 규칙 준수
[ ] 모든 상태 디자인 (Default, Hover, Active, Disabled)
```

### 6.3 핸드오프 전

```
[ ] Figma 링크 공유
[ ] 사용 토큰 명시
[ ] Variants 목록 작성
[ ] 인터랙션 설명
[ ] 반응형 동작 명시
[ ] 특수 동작 설명
```

### 6.4 개발 완료 후 QA

```
[ ] 색상 일치 확인
[ ] 간격 정확성 확인
[ ] 폰트 크기/굵기 확인
[ ] Hover/Focus 상태 확인
[ ] 다크모드 확인
[ ] 반응형 확인
```

---

## 7. 자주 묻는 질문 (FAQ)

### Q1: 토큰에 없는 색상을 쓰고 싶어요

**A**: 
1. **먼저 기존 토큰 재사용 검토**
2. 정말 필요하면 "토큰 변경 요청서" 작성
3. 개발자와 협의 후 추가

### Q2: Figma Variables를 직접 수정하면 안 되나요?

**A**: 
- ❌ **안 됩니다**
- 이 프로젝트는 **코드가 진실의 원천**
- Figma Variables는 **참고용**
- 변경이 필요하면 개발자에게 요청

### Q3: Auto Layout이 왜 필요한가요?

**A**:
- ✅ 반응형 디자인 가능
- ✅ 콘텐츠 변화에 자동 대응
- ✅ 개발 구현이 정확해짐
- ✅ 유지보수가 쉬워짐

### Q4: 컴포넌트 이름은 어떻게 정하나요?

**A**:
- **명확하고 구체적으로**
- 예: `Button/Primary/MD/Default`
- 피하기: `버튼1`, `NewButton`, `Button Copy`

### Q5: 다크모드는 어떻게 디자인하나요?

**A**:
1. Semantic 토큰 사용 (`background/primary`, `text/primary`)
2. Figma Variables의 Mode 전환으로 자동 대응
3. Primitive 토큰 직접 사용 시 다크모드 별도 작업 필요

---

## 8. 요약

### 핵심 원칙

```
1. Auto Layout 사용
2. 토큰만 사용 (하드코딩 금지)
3. 컴포넌트화
4. 개발자와 협업
5. 코드가 진실의 원천
```

### 데일리 워크플로우

```
1. 토큰 확인 (있으면 사용)
2. 없으면 토큰 요청
3. Auto Layout으로 디자인
4. 컴포넌트 Variants 정의
5. 핸드오프 (Figma 링크 + 설명)
6. 개발 완료 후 QA
```

### 성공 기준

- ✅ 모든 요소에 Auto Layout 적용
- ✅ 토큰만 사용 (하드코딩 0개)
- ✅ 반복 요소는 모두 컴포넌트화
- ✅ 모든 상태 디자인 완료
- ✅ 개발자와 원활한 소통

---

**관련 문서**:
- [개발자용 가이드](./DESIGN_SYSTEM_FOR_DEVELOPERS.md)
- [전체 토큰 목록](../src/app/globals.css)
- [Tokens Studio 플러그인](https://www.figma.com/community/plugin/843461159747178978)
