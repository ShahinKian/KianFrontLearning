export const isId=(v:unknown):v is string=>typeof v==="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v)&&v!=="00000000-0000-0000-0000-000000000000";
export const date=(v:unknown):v is string=>typeof v==="string"&&Number.isFinite(Date.parse(v));
export const integer=(v:unknown,min:number,max:number):v is number=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=min&&v<=max;
export const currency=(v:unknown):v is string=>typeof v==="string"&&/^[A-Z]{3}$/.test(v);
export const amount=(v:unknown):v is number=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1e14;
export function answersFrom(form:FormData,questions:{id:string;options:string[]}[]){if(!questions.length||questions.length>50||new Set(questions.map(q=>q.id)).size!==questions.length)return null;const answers=[];for(const q of questions){const raw=form.getAll("answer-"+q.id);if(!isId(q.id)||raw.length!==1||typeof raw[0]!=="string"||! /^(0|[1-9][0-9]*)$/.test(raw[0]))return null;const n=Number(raw[0]);if(!integer(n,0,q.options.length-1))return null;answers.push({questionId:q.id,optionIndex:n})}return answers}
