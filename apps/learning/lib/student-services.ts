import "server-only";
import {api,requireScope} from "./session";
import {course} from "./learning";
import {isId,date,integer,currency,amount} from "./student-validation";
import {notFound,redirect} from "next/navigation";
export type Scope=Awaited<ReturnType<typeof requireScope>>;
export type Exam={id:string;title:string;status:string;passPercent:number;durationMinutes:number};
export type ExamDetail=Exam&{startedUtc:string|null;deadlineUtc:string|null;questions:{id:string;prompt:string;options:string[]}[];result:{scorePercent:number;passed:boolean;submittedUtc:string}|null};
export type Offer={currency:string;amount:number;accessDays:number};
export type Order={id:string;courseId:string;currency:string;amount:number;accessDays:number;status:string;createdUtc:string;expiresUtc:string;fulfilledUtc:string|null};
export type Certificate={id:string;courseId:string;courseTitle:string;culture:string;completedUtc:string;issuedUtc:string;valid:boolean;revokedUtc:string|null;evidence:string};
export type PathItem={id:string;centerId:string;title:string;culture:string;published:boolean};
export const examValid=(x:any):x is Exam=>x&&isId(x.id)&&typeof x.title==="string"&&x.status==="Published"&&integer(x.passPercent,1,100)&&integer(x.durationMinutes,0,180);
export async function read(s:Scope,path:string){const r=await api("/tenants/"+s.tenant+"/learning"+path,"GET",undefined,s.session.access);if(r.status===401)redirect("/renew");if(r.status===404||r.status===403)notFound();if(!r.ok)throw Error("Learning service unavailable");return r.json()}
function list<T>(x:any,max:number,valid:(v:any)=>boolean):T[]{if(!Array.isArray(x)||x.length>max||!x.every(valid))throw Error("Invalid student data");return x}
export async function exams(s:Scope,id:string):Promise<Exam[]>{const c=await course(s,id);if(!c.enrolled)notFound();const x=await read(s,"/courses/"+id+"/assessments");if(!Array.isArray(x?.items)||x.items.length>50)throw Error("Invalid assessments");return list<Exam>(x.items.filter((v:any)=>v?.status==="Published"),50,examValid)}
export async function exam(s:Scope,id:string,eid:string):Promise<ExamDetail>{if(!isId(eid))notFound();const c=await course(s,id);if(!c.enrolled)notFound();const x=await read(s,"/courses/"+id+"/assessments/"+eid);if(!examValid(x)||x.id!==eid)notFound();const d=x as unknown as ExamDetail;if(!(d.startedUtc===null||date(d.startedUtc))||!(d.deadlineUtc===null||date(d.deadlineUtc))||!(d.result===null||(d.result&&integer(d.result.scorePercent,0,100)&&typeof d.result.passed==="boolean"&&date(d.result.submittedUtc))))throw Error("Invalid exam");const q=list<ExamDetail["questions"][number]>(d.questions,50,v=>v&&isId(v.id)&&typeof v.prompt==="string"&&Array.isArray(v.options)&&v.options.length>=2&&v.options.length<=10&&v.options.every((o:unknown)=>typeof o==="string"));return {...d,questions:q.map(v=>({id:v.id,prompt:v.prompt,options:v.options}))}}
export async function offers(s:Scope,id:string){await course(s,id);return list<Offer>(await read(s,"/courses/"+id+"/offers"),32,x=>x&&currency(x.currency)&&amount(x.amount)&&integer(x.accessDays,1,366))}
export async function orders(s:Scope,page:number){return list<Order>(await read(s,"/orders?page="+page+"&size=25"),25,x=>x&&isId(x.id)&&isId(x.courseId)&&currency(x.currency)&&amount(x.amount)&&integer(x.accessDays,1,366)&&typeof x.status==="string"&&date(x.createdUtc)&&date(x.expiresUtc)&&(x.fulfilledUtc===null||date(x.fulfilledUtc)))}
export async function certificates(s:Scope,page:number){return list<Certificate>(await read(s,"/certificates?page="+page+"&size=25"),25,x=>x&&isId(x.id)&&isId(x.courseId)&&typeof x.courseTitle==="string"&&typeof x.culture==="string"&&date(x.completedUtc)&&date(x.issuedUtc)&&typeof x.valid==="boolean"&&(x.revokedUtc===null||date(x.revokedUtc))&&x.evidence==="HumanReviewedCompletion")}
export async function paths(s:Scope,page:number){return list<PathItem>(await read(s,"/centers/"+s.center+"/paths?page="+page+"&size=25"),25,x=>x&&isId(x.id)&&x.centerId===s.center&&typeof x.title==="string"&&typeof x.culture==="string"&&typeof x.published==="boolean").filter(x=>x.published)}
