import {readPreferences} from "../../../../../lib/preferences";
import Link from "next/link";
import {notFound} from "next/navigation";
import {requireScope} from "../../../../../lib/session";
import {course,progress} from "../../../../../lib/learning";
import {LessonPlayer} from "../../../../../components/lesson-player";
export default async function Page({params}:{params:Promise<{id:string;lesson:string}>}){const pref=await readPreferences();const s=await requireScope(),{id,lesson}=await params;const c=await course(s,id),l=c.lessons.find(x=>x.id===lesson);if(!c.enrolled||!c.prerequisitesVerified||!l?.contentId)notFound();const p=await progress(s,id);return <section><Link href={"/courses/"+id}>بازگشت به دوره</Link><h1>{l.title}</h1><LessonPlayer locale={pref.locale} key={s.tenant+s.center+id+lesson} tenant={s.tenant} center={s.center} course={id} lesson={lesson} initialPercent={p.items.find(x=>x.lessonId===lesson)?.percent??0}/></section>}
