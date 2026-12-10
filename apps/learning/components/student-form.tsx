"use client";
import {useActionState} from "react";
import {studentAction} from "../app/student-actions";
export function StudentForm({fields,label,children,confirm}:{fields:Record<string,string>;label:string;children?:React.ReactNode;confirm?:string}){const [state,action,pending]=useActionState(studentAction,{error:"",success:""});return <form action={action} className="kian-form" onSubmit={e=>{if(confirm&&!window.confirm(confirm))e.preventDefault()}}>{Object.entries(fields).map(([k,v])=><input type="hidden" name={k} value={v} key={k}/>)}{children}<button disabled={pending||!!state.success}>{label}</button>{state.error&&<p role="alert">{state.error}</p>}{state.success&&<p role="status">{state.success}</p>}</form>}
