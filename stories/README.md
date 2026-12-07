# Stories — 개별 경험 및 기록
공개가 승인된 실제 경험만 게시한다. 분류는 기존 china-life(중국 생활), language-culture(언어·문화), memories(개인 기록)를 유지한다. 하나의 이야기마다 stories/{slug}.html 상세 문서 하나를 만든다. 제목, 실제 본문, 분류, 목록 링크를 기본으로 하며 날짜, 사진, 요약, 소제목, 회고는 선택이다. 긴 글이나 일정한 목차를 강제하지 않는다.

## 목록 카드 예시 (실제 콘텐츠 아님)
```html
<article class="content-card grid-card story-card" data-category="china-life">
  <div class="story-meta"><span class="tag">중국 생활</span></div>
  <h3><a href="./stories/approved-slug.html?v=s21-01">실제 제목</a></h3>
  <!-- Optional approved image, summary or verified date. -->
</article>
```
현재 릴리스 ID를 사용한다. 첫 글 발행 시 정적 카운트를 갱신하고 #stories-empty에 hidden을 추가한다. 실제 상세페이지가 있을 때만 연결한다. 기본 순서는 최신 발행순이며 확인된 경험 시점과 발행일은 구분한다. JS 없이도 정적 목록과 링크가 작동해야 한다.

## 상세 템플릿
_template.html을 복사하여 고유한 소문자 하이픈 slug를 사용한다. 템플릿 안내, 제목, 분류, 본문, 메타데이터와 breadcrumb를 실제 승인된 내용으로 바꾼다. 사진이 없으면 이미지 영역을 만들지 않는다. 실제 사진과 AI 재현 이미지 및 참고 이미지를 구별하고 AI 재현에는 눈에 보이는 캡션을 추가한다. 제3자 초상권과 개인정보를 검토한다. 승인 후 canonical/OG 메타데이터를 추가하고 noindex 정책을 검토한다. ../assets/ 경로, data-page="stories", data-detail="stories", 공통 셸과 목록 복귀 링크 유지. 템플릿은 공개 저장소에 존재하므로 비공개 초안 보관용이 아니다.
