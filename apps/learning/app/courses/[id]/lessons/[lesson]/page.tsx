import {tr,direction} from "../../../../../lib/localization";
import {orderedLessons} from "../../../../../lib/course-navigation";
import {neighbors} from "../../../../../lib/study-view";
import {StudyOutline} from "../../../../../components/study-outline";
import {readPreferences} from "../../../../../lib/preferences";
import Link from "next/link";
import {notFound} from "next/navigation";
import {requireScope} from "../../../../../lib/session";
import {course,progress} from "../../../../../lib/learning";
import {LessonPlayer} from "../../../../../components/lesson-player";
export default async function Page({params}:{params:Promise<{id:string;lesson:string}>}){const pref=await readPreferences();const s=await requireScope(),{id,lesson}=await params;const c=await course(s,id),l=c.lessons.find(x=>x.id===lesson);if(!c.enrolled||!c.prerequisitesVerified||!l?.contentId)notFound();const p=await progress(s,id),t=(f:string,e:string,a:string)=>tr(pref.locale,f,e,a),nav=neighbors(orderedLessons(c.modules,c.lessons),lesson,c.enrolled&&c.prerequisitesVerified);return <section lang={pref.locale} dir={direction(pref.locale)}><nav className="study-breadcrumb"><Link href="/">{t("دوره‌ها","Courses","الدورات")}</Link><span>/</span><Link href={"/courses/"+id}>{c.title}</Link></nav><div className="study-layout"><div className="study-main"><span className="learning-eyebrow">{t("محیط مطالعه","Study room","غرفة الدراسة")}</span><h1>{l.title}</h1><LessonPlayer locale={pref.locale} key={s.tenant+s.center+id+lesson} tenant={s.tenant} center={s.center} course={id} lesson={lesson} initialPercent={p.items.find(x=>x.lessonId===lesson)?.percent??0}/><nav className="study-nav">{nav.previous&&<Link className="theme-btn" href={"/courses/"+id+"/lessons/"+nav.previous.id}>{t("درس قبلی","Previous lesson","الدرس السابق")} · {nav.previous.title}</Link>}{nav.next&&<Link className="theme-btn" href={"/courses/"+id+"/lessons/"+nav.next.id}>{t("درس بعدی","Next lesson","الدرس التالي")} · {nav.next.title}</Link>}</nav></div><StudyOutline course={c} lesson={lesson} items={p.items} p={pref}/></div></section>}
