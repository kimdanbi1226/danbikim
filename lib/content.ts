export const menus = ["Home","About","Stories","Works","Lab","Contact"] as const;
export type Menu = typeof menus[number];
export type Locale = "ko" | "zh";
export type Section = "Stories" | "Works" | "Lab";
export const sections: Section[] = ["Stories","Works","Lab"];
export const copy = {
ko:{intro:"안녕하세요, 김단비입니다.",subtitle:"언어와 문화, 경험과 가능성을 기록합니다.",skip:"본문 바로가기",menu:"주 메뉴",language:"언어 선택",all:"전체 보기",empty:"등록된 콘텐츠가 없습니다.",back:"목록으로 돌아가기",draft:"준비 중",descriptions:{Home:"개인 홈페이지",About:"나의 배경과 경험, 보유 역량",Stories:"중국 생활과 문화에 대한 이야기",Works:"실무 경험과 프로젝트",Lab:"AI와 디지털 기술을 활용한 개인 프로젝트",Contact:"채용 및 협업을 위한 연락처"},about:["프로필","자기소개","학력 및 경력","활동","자격 및 역량"],contact:["이메일","국문 이력서","중문 이력서","외부 링크"]},
zh:{intro:"你好，我是 DANBI KIM。",subtitle:"记录语言、文化、经历与可能性。",skip:"跳转至正文",menu:"主导航",language:"选择语言",all:"查看全部",empty:"暂无已发布内容。",back:"返回列表",draft:"准备中",descriptions:{Home:"个人网站",About:"个人背景、经历与能力",Stories:"在中国的生活与文化故事",Works:"工作经历与项目",Lab:"人工智能与数字技术个人项目",Contact:"招聘与合作联系方式"},about:["个人资料","个人简介","教育与工作经历","活动","资格与能力"],contact:["电子邮件","韩文简历","中文简历","外部链接"]}
};
export type Entry = {slug:string; section:Section; category:string; title:Record<Locale,string>; summary:Record<Locale,string>; body:Record<Locale,string[]>; featured:boolean; status:"draft"|"published"};
// Only approved public content belongs in this public repository.
export const entries: Entry[] = [];
export function href(locale:Locale,menu:Menu){return "/"+locale+(menu==="Home"?"":"/"+menu.toLowerCase());}
export function published(section:Section){return entries.filter(e=>e.section===section&&e.status==="published");}
