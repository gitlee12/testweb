# 디자인 트렌드 피드

매주 5분, 7개 디자인 매체의 최신 글을 한 화면에서.

## 설치 (처음 한 번)

```bash
cd trend-feed
npm install
```

## 매주 사용

```bash
npm run fetch
```

그 다음 `index.html` 더블클릭 (이미 열려있으면 새로고침).

## 번역 방법 3가지 (무료)

**1. 카드별 번역 (가장 편함)**
각 카드 오른쪽 위 **KO** 버튼 누르면 그 카드만 즉시 한국어로 바뀜. 다시 누르면 영문으로 돌아옴.

**2. 전체 페이지 한 번에**
브라우저에서 우클릭 → "한국어로 번역" 누르면 페이지 전체 자동 번역.

**3. 원문 가서 읽기**
카드 클릭 → 원문 페이지 → 브라우저가 자동 번역해줌.

## 매체

- The Dieline (패키지 디자인 전문)
- Core77 (산업 디자인)
- Design Milk (제품/리빙)
- Designboom (디자인 일반)
- Dezeen (건축/디자인)
- AIGA Eye on Design (브랜딩)
- Creative Boom (그래픽/디자인)

## 매체 추가하기

`fetch.js` 상단 `SOURCES` 배열에 추가:

```js
{ name: '매체 이름', url: 'https://example.com/feed/', category: 'packaging' }
```

## 비용

**0원.** API 사용 없음. 번역은 Google Translate 무료 endpoint 이용.

## 폴더 구조

```
trend-feed/
├── fetch.js       # RSS 수집 (수정 OK)
├── index.html     # 뷰어 (수정 OK)
├── feeds.js       # 데이터 (자동 생성)
└── package.json
```
