import type {Metadata} from "next";
import Link from "next/link";
import "@fontsource-variable/vazirmatn";
import "@kian/ui/styles.css";
import "@kian/player/styles.css";
import "./globals.css";
import {readSession} from "../lib/session";
import {logout} from "./actions";
export const metadata:Metadata={title:"کیان آموزش",description:"سامانه یادگیری کیان"};
export default async function Layout({children}:{children:React.ReactNode}){const s=await readSession();return <html lang="fa" dir="rtl"><body><header><Link href="/">کیان آموزش</Link><nav><Link href="/">دوره‌ها</Link>{s?<><Link href="/centers">انتخاب مرکز</Link><span>{s.displayName}</span><form action={logout}><button>خروج</button></form></>:<Link href="/login">ورود</Link>}</nav></header><main>{children}</main><footer>سامانه یکپارچه کیان آموزش</footer></body></html>}
