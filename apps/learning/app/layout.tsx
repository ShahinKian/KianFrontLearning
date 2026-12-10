import {readPreferences} from "../lib/preferences";
import {direction,tr} from "../lib/localization";
import {LocalePicker} from "../components/locale-picker";
import type {Metadata} from "next";
import Link from "next/link";
import {GraduationCap} from "lucide-react";
import "@fontsource-variable/vazirmatn";
import "@kian/ui/styles.css";
import "@kian/player/styles.css";
import "./globals.css";
import {readSession} from "../lib/session";
import {logout} from "./actions";
export const metadata:Metadata={title:"کیان آموزش",description:"سامانه یادگیری کیان"};
export default async function Layout({children}:{children:React.ReactNode}){const [s,p]=await Promise.all([readSession(),readPreferences()]);const t=(fa:string,en:string,ar:string)=>tr(p.locale,fa,en,ar);return <html lang={p.locale} dir={direction(p.locale)}><body data-kian-product="learning"><a className="learning-skip" href="#learning-main">{t("رفتن به محتوای اصلی","Skip to main content","انتقل إلى المحتوى الرئيسي")}</a><header className="learning-header"><Link className="learning-brand" href="/"><GraduationCap size={28}/>{t("کیان آموزش","Kian Learning","كيان للتعليم")}</Link><nav><Link href="/">{t("دوره‌ها","Courses","الدورات")}</Link>{s?<>{s.tenant&&s.center&&<><Link href="/paths">{t("مسیرها","Paths","المسارات")}</Link><Link href="/certificates">{t("گواهینامه‌ها","Certificates","الشهادات")}</Link><Link href="/orders">{t("سفارش‌ها","Orders","الطلبات")}</Link></>}<Link href="/centers">{t("انتخاب مرکز","Select center","اختر المركز")}</Link><span>{s.displayName}</span><form action={logout}><button>{t("خروج","Sign out","خروج")}</button></form></>:<Link href="/login">{t("ورود","Sign in","دخول")}</Link>}</nav></header><div className="kian-locale-wrap"><LocalePicker value={p} sampleUtc={new Date().toISOString()}/></div><main id="learning-main" tabIndex={-1} lang="fa-IR" dir="rtl">{children}</main><footer>{t("سامانه یکپارچه کیان آموزش","Kian integrated learning platform","منصة كيان التعليمية المتكاملة")}</footer></body></html>}
