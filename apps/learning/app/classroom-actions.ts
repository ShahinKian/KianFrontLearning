"use server";
import {revalidatePath} from "next/cache";
import {api,guid,requireScope} from "../lib/session";
import {course} from "../lib/learning";
export async function reserveSeat(_: {error:string;success:string},f:FormData){
 const s=await requireScope(),id=f.get("course"),session=f.get("session"),op=f.get("op");
 const fail=(error:string)=>({error,success:""});
 if(!guid(id)||!guid(session)||(op!=="reserve"&&op!=="release")||f.get("tenant")!==s.tenant||f.get("center")!==s.center)return fail("Invalid scope / درخواست نامعتبر");
 const c=await course(s,id);if(!c.enrolled)return fail("Enrollment required / ثبت‌نام الزامی است");
 try{const r=await api("/tenants/"+s.tenant+"/learning/courses/"+id+"/sessions/"+session+"/seat",op==="reserve"?"PUT":"DELETE",undefined,s.session.access);if(r.status!==204)return fail(r.status===409?"Capacity or schedule conflict / ظرفیت یا زمان‌بندی نامعتبر":"Operation rejected / عملیات انجام نشد");}catch{return fail("Uncertain response; refresh before retry / پاسخ نامشخص؛ صفحه را تازه‌سازی کنید")}
 revalidatePath("/courses/"+id+"/classrooms");return {error:"",success:"Saved / ثبت شد"};
}
