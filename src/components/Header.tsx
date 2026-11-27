"use client";
import Link from "next/link";
import Image from "next/image";
const pages = [["#home","صفحه اصلی"],["#categories","دسته‌بندی‌ها"],["#products","محصولات"],["#contact","تماس با ما"]] as const;
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, Grid2X2, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { CategoryMegaMenu, MobileCategoryMenu } from "./CategoryMegaMenu";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/core/accordion";
import { ChevronRight } from "lucide-react";
import { AnimatedBackground } from "@/components/core/animated-background";

const action = "inline-flex min-h-11 min-w-9 items-center justify-center gap-2 rounded-xl transition hover:bg-panel hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";
function SearchForm({ focus = false, close, query, setQuery }: { focus?: boolean; close?: () => void; query:string; setQuery:(value:string)=>void }) {
  return <form role="search" onSubmit={e=>{e.preventDefault();close?.();document.getElementById("products")?.scrollIntoView();}}
    className="group flex min-h-14 items-center gap-2 rounded-2xl border border-line bg-page p-1.5 shadow-inner transition focus-within:border-accent/80 focus-within:ring-2 focus-within:ring-accent/15">
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Search size={19}/></span>
    <input name="q" type="search" value={query} onChange={e=>setQuery(e.target.value)} autoFocus={focus} aria-label="جست‌وجوی کالا"
      placeholder="نام محصول یا دسته‌بندی را جست‌وجو کنید…"
      className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-content outline-none placeholder:text-muted"/>
    <button aria-label="اجرای جست‌وجو" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-accent px-3 text-sm font-extrabold text-on-accent transition hover:brightness-110">
      <span className="hidden sm:inline">جست‌وجو</span><ArrowLeft size={17}/>
    </button>
  </form>;
}
export default function Header({query,setQuery,selectCategory}: {query:string;setQuery:(value:string)=>void;selectCategory:(value:string)=>void}) {
  const siteLogo = "/images/kadkhoda-logo.png";
  const searchDialog = useRef<HTMLDialogElement>(null);
  const noticeDialog = useRef<HTMLDialogElement>(null);
  const [notice,setNotice] = useState("");
  const showNotice = (value:string)=>{setNotice(value);noticeDialog.current?.showModal();};
  const count = "۰";
  const [open, setOpen] = useState<"categories" | null>(null);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const categoryButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape" && open) {
      categoryButton.current?.focus(); setOpen(null);
    }};
    const breakpoint = matchMedia("(min-width: 80rem)");
    const reset = () => { drawer.current?.close(); setOpen(null); };
    breakpoint.addEventListener("change", reset);
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { breakpoint.removeEventListener("change", reset); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  const close = () => { setOpen(null); drawer.current?.close(); };
  const navLinks = pages.map(([href, label]) => <Link key={href} href={href} data-id={href} onClick={close}
    className="relative px-1 py-3 transition-colors hover:text-accent aria-[current=page]:text-accent">{label}</Link>);
  return <header ref={header} className="sticky top-0 z-50 shrink-0 border-b border-line bg-header/95 text-sm backdrop-blur-xl shadow-[0_5px_24px_rgba(11,31,77,.06)]">
    <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-4 sm:px-8 xl:flex xl:justify-between xl:gap-4">
      <button className={action + " justify-self-start xl:hidden"} aria-label="باز کردن منو" onClick={() => { if (!drawer.current?.open) drawer.current?.showModal(); }}><Menu/></button>
      <Link href="#home" onClick={close} aria-label="کدخدا، صفحه اصلی"><Image unoptimized src={siteLogo} alt="KADKHODA" width={112} height={112} priority className="h-16 w-28 object-contain sm:h-20 sm:w-40 xl:h-24 xl:w-48"/></Link>
      <nav aria-label="منوی اصلی" className="hidden items-center gap-4 xl:flex xl:gap-7">
        <div className="relative">
          <button ref={categoryButton} aria-expanded={open === "categories"} onClick={() => setOpen(open === "categories" ? null : "categories")} className={action + " px-3 text-accent"}><Grid2X2 size={17}/>دسته‌بندی کالا<ChevronDown size={15}/></button>
          {open === "categories" && <div className="absolute right-0 top-full mt-3 rounded-[26px] shadow-[0_24px_70px_rgba(11,31,77,.12)]"><CategoryMegaMenu close={close} selectCategory={selectCategory}/></div>}
        </div>
        <AnimatedBackground enableHover transition={{ type: "spring", bounce: 0.2, duration: 0.3 }} className="rounded-xl bg-[#f9f2e4]">
          {navLinks}
        </AnimatedBackground>
      </nav>
      <div className="flex items-center justify-self-end gap-1 xl:ms-auto">
        <button aria-label="باز کردن جست‌وجو" className={action} onClick={()=>searchDialog.current?.showModal()}><Search size={21}/></button>
        <button aria-label="ورود یا ثبت‌نام" className={action + " border border-line px-2 text-accent"} onClick={()=>showNotice("ورود و ثبت‌نام در نسخه فرانت‌اند هنوز فعال نیست.")}><UserRound size={21}/></button>
        <button aria-label="سبد خرید" className={action + " border border-line px-2 text-accent"} onClick={()=>showNotice("سبد خرید در این نسخه نمایشی خالی است.")}><ShoppingBag size={19}/><span>{count}</span></button>
      </div>
    </div>
    <dialog ref={drawer} aria-labelledby="menu-title" className="fixed inset-y-0 start-0 m-0 h-dvh max-h-dvh w-[min(25rem,90vw)] max-w-none overflow-y-auto border-e border-line bg-panel p-5 text-content shadow-2xl backdrop:bg-black/60" onClick={e => { if (e.target === drawer.current) {const r=e.currentTarget.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right) close();} }}>
      <div className="mb-5 flex items-center justify-between"><strong id="menu-title" className="text-accent">منوی فروشگاه</strong><button className={action} onClick={close} aria-label="بستن منو"><X/></button></div>
      <SearchForm close={close} query={query} setQuery={setQuery}/>
      <nav aria-label="منوی موبایل" className="mt-5 flex flex-col gap-2">
        <Accordion transition={{ type: "spring", stiffness: 120, damping: 20 }} variants={{ expanded: { opacity: 1, scale: 1 }, collapsed: { opacity: 0, scale: .7 } }}><AccordionItem value="mobile-categories" className="border-b border-line pb-3"><AccordionTrigger className="flex min-h-12 w-full items-center gap-2 py-3 text-right font-bold text-accent"><ChevronRight data-accordion-chevron size={17}/> دسته‌بندی کالاها</AccordionTrigger><AccordionContent className="origin-right"><div className="pt-3"><MobileCategoryMenu close={close} selectCategory={selectCategory}/></div></AccordionContent></AccordionItem></Accordion>
        {navLinks}
        <button className={action} onClick={()=>{close();showNotice("ورود و ثبت‌نام هنوز فعال نیست.");}}><UserRound size={21}/> ورود / ثبت‌نام</button>
      </nav>
    </dialog>
    <dialog ref={searchDialog} className="fixed inset-0 m-auto w-[min(32rem,calc(100vw-2rem))] rounded-3xl border border-line bg-white p-5 text-content shadow-xl backdrop:bg-black/40">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold text-accent">جست‌وجو در کدخدا</h2><button className={action} aria-label="بستن" onClick={()=>searchDialog.current?.close()}><X/></button></div>
      <SearchForm focus query={query} setQuery={setQuery} close={()=>searchDialog.current?.close()}/>
    </dialog>
    <dialog ref={noticeDialog} className="fixed inset-0 m-auto w-[min(25rem,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-5 text-content shadow-xl backdrop:bg-black/40"><p>{notice}</p><button className={action} onClick={()=>noticeDialog.current?.close()}>بستن</button></dialog>
  </header>;
}
