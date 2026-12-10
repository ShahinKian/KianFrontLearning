import "server-only";
import {api,guid,requireScope} from "./session";
import {course} from "./learning";
import {notFound,redirect} from "next/navigation";
type Scope=Awaited<ReturnType<typeof requireScope>>;
export type Classroom={id:string;title:string;mode:"Online"|"Physical"|"Hybrid";startsUtc:string;endsUtc:string;capacity:number;status:string;reserved:boolean;venue:string|null};
export async function classrooms(s:Scope,id:string,page:number):Promise<Classroom[]>{const c=await course(s,id);if(!c.enrolled)notFound();const r=await api("/tenants/"+s.tenant+"/learning/courses/"+id+"/sessions?page="+page+"&size=25","GET",undefined,s.session.access);if(r.status===401)redirect("/renew");if(!r.ok)throw Error("Classrooms unavailable");const a=await r.json();if(!Array.isArray(a)||a.length>25||!a.every(x=>x&&guid(x.id)&&typeof x.title==="string"&&["Online","Physical","Hybrid"].includes(x.mode)&&typeof x.startsUtc==="string"&&typeof x.endsUtc==="string"&&Number.isFinite(Date.parse(x.startsUtc))&&Date.parse(x.endsUtc)>Date.parse(x.startsUtc)&&Number.isInteger(x.capacity)&&x.capacity>0&&typeof x.status==="string"&&typeof x.reserved==="boolean"&&(x.venue===null||typeof x.venue==="string")))throw Error("Invalid classroom data");return a}
