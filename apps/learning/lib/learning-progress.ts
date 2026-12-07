export function creditPercent(credit:unknown,duration:number){return typeof credit==="number"&&Number.isFinite(credit)&&credit>=0&&Number.isInteger(duration)&&duration>0?Math.min(100,Math.floor(credit*100/duration)):0}
export function updateKind(previous:number,next:number,elapsed:number,playing:boolean){return !playing||next<previous||next-previous>elapsed+1?"seek":"progress"}
