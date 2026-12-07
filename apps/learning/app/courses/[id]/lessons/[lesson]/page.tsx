import Link from "next/link";
import {notFound} from "next/navigation";
import {requireScope} from "../../../../../lib/session";
import {course} from "../../../../../lib/learning";
export default async function Page({params}:{params:Promise<{id:string;lesson:string}>}){const s=await requireScope(),{id,lesson}=await params;const c=await course(s,id),l=c.lessons.find(x=>x.id===lesson);if(!c.enrolled||!c.prerequisitesVerified||!l?.contentId)notFound();return <section><Link href={"/courses/"+id}>بازگشت به دوره</Link><h1>{l.title}</h1><p>مجوز مشاهده درس از سامانه آموزشی دریافت شد. اتصال نشست رسانه آموزشی در بسته بعدی فعال می‌شود.</p></section>}
