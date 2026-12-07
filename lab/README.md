# Lab — 개별 프로젝트
공개 승인된 개인 프로젝트와 실험만 게시한다. 기존 분야 ai( AI 활용·실험), web(웹·서비스 개발), other(기타 개인 프로젝트) 및 상태 planning(기획 중), in-progress(진행 중), released(공개·운영 중), completed(완료), paused(중단·보류)를 유지한다. 각 프로젝트에 실제 분야와 상태를 하나씩 지정한다. 한 프로젝트당 lab/{slug}.html 하나를 만든다. 제목, 분야, 진행 상태, 실제 내용 및 목록 복귀 링크가 기본이다. 이미지, 기술, 과정, 날짜, 업데이트, 계획, 목차는 필요할 때만 추가한다. 업데이트는 해당 프로젝트 상세에 기록할 수 있으며 별도 공통 업데이트 섹션을 강제하지 않는다.

## 목록 카드 예시 (실제 콘텐츠 아님)
```html
<article class="content-card grid-card lab-card" data-category="web" data-status="in-progress">
  <div class="lab-meta"><span class="tag">웹·서비스 개발</span><span class="lab-project-status">진행 중</span></div>
  <h3><a href="./lab/approved-slug.html?v=s23-01">실제 제목</a></h3>
  <!-- Optional approved image or description. -->
</article>
```
현재 릴리스 ID 사용. 첫 게시 시 정적 카운트 갱신 및 #lab-empty에 hidden 추가. 실제 상세페이지가 존재할 때만 연결한다. 분야/상태 필터의 교집합 기능과 JS 없는 정적 목록을 유지한다.

## 상세 템플릿
_template.html을 복사하고 소문자 하이픈 slug를 사용한다. 안내, 제목, 분야, 상태, 본문, 메타데이터 및 breadcrumb를 승인 내용으로 바꾼다. 현재 구현과 미래 계획을 구분한다. 실제 공개가 확인된 데모 및 저장소 링크만 등록한다. 개인정보, 토큰, 비공개 데이터 및 기밀을 공개하지 않는다. 승인 후 canonical/OG와 noindex 정책을 검토한다. ../assets/ 경로, data-page="lab", data-detail="lab", 공통 셸과 목록 링크 유지. 템플릿은 공개 저장소에 존재하므로 비공개 초안 보관용이 아니다. 아람글 등 별도 프로젝트 저장소는 이 홈페이지 작업의 변경 대상이 아니다.
