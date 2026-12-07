"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {copy,href,menus,type Locale} from "../lib/content";
export default function SiteShell({locale,children}:{locale:Locale;children:React.ReactNode}){
 const pathname=usePathname(); const t=copy[locale]; const alternate=locale==="ko"?"zh":"ko";
 const alternatePath=pathname.replace(/^\/(ko|zh)(?=\/|$)/,"/"+alternate);
 return <div className="site"><a className="skip" href="#main">{t.skip}</a><header className="site-header"><div className="container header-inner"><Link className="brand" href={href(locale,"Home")}>DANBI KIM</Link><nav className="nav" aria-label={t.menu}>{menus.map(menu=>{const url=href(locale,menu);const active=menu==="Home"?pathname===url:pathname===url||pathname.startsWith(url+"/");return <Link key={menu} href={url} className={active?"active":""} aria-current={active?"page":undefined}>{menu}</Link>})}</nav><div className="languages" aria-label={t.language}><Link href={locale==="ko"?pathname:alternatePath} lang="ko" aria-current={locale==="ko"?"true":undefined}>KR</Link><span aria-hidden="true">/</span><Link href={locale==="zh"?pathname:alternatePath} lang="zh" aria-current={locale==="zh"?"true":undefined}>中文</Link></div></div></header><main id="main" className="container main">{children}</main><footer className="site-footer"><div className="container footer-inner"><div><Link className="brand" href={href(locale,"Home")}>DANBI KIM</Link><p className="caption">© 2026 DANBI KIM</p></div><Link href={href(locale,"Contact")}>Contact / Resume</Link></div></footer></div>;
}
