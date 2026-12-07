# Works — 개별 작업물
공개가 승인된 실무 작업물과 직무 샘플만 게시한다. 기존 professional(실무 프로젝트), sample(직무 샘플) 분류를 유지한다. 샘플은 실제 고객 의뢰 또는 상업 성과로 표시하지 않는다. 하나의 작업물마다 works/{slug}.html 상세 문서 하나를 만든다. 제목, 유형, 실제 작업물 또는 설명, 목록 링크가 기본이다. 역할은 실제 기여를 구별할 필요가 있을 때 명시한다. 과정, 성과, 기간, 이미지, 도구, 소제목, 목차는 필요한 경우만 추가한다. 팀 결과물을 개인 성과로 오인시키지 않는다.

## 목록 카드 예시 (실제 콘텐츠 아님)
```html
<article class="content-card grid-card work-card" data-type="sample">
  <div class="work-meta"><span class="tag">직무 샘플</span></div>
  <h3><a href="./works/approved-slug.html?v=s22-01">실제 제목</a></h3>
  <!-- Optional approved image or short description. -->
</article>
```
현재 릴리스 ID를 사용한다. 첫 작업물 발행 시 정적 카운트 갱신 및 #works-empty에 hidden 추가. 실제 상세페이지가 존재할 때만 링크를 등록한다. 승인된 이미지나 파일에 접근 가능한 링크와 필요한 alt 및 크기를 제공한다. 기본은 최근 발행순 또는 명시된 대표 작업물 순서. JS 없이도 목록과 링크가 작동해야 한다.

## 상세 템플릿
_template.html을 복사하여 고유한 소문자 하이픈 slug를 사용한다. 템플릿 안내, 제목, 유형, 본문, metadata와 breadcrumb를 실제 승인된 내용으로 대체한다. 사용하지 않는 섹션은 추가하지 않는다. 고객 정보, 기밀, 개인정보, 저작권 및 공개 권한을 검토하고 승인된 결과물만 게시한다. 가짜 고객, 성과, 지표는 추가하지 않는다. 승인 후 canonical/OG metadata와 noindex 정책을 검토한다. ../assets/ 경로, data-page="works", data-detail="works", 공통 셸 및 목록 복귀 링크 유지. 템플릿은 공개 저장소에 존재하므로 비공개 초안 보관용이 아니다. 개인 실험 및 서비스 개발은 Lab으로 분류한다.
