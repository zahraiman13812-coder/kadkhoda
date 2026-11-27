"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Boxes, ChevronLeft, Grid2X2, Sparkles } from "lucide-react";
import { categories as catalog } from "@/lib/catalog";
const categories = catalog.map(c => [c.name, c.name] as const);
const categoryBrands: Record<string, readonly (readonly [string,string])[]> = {};
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/core/accordion";

type CategoryKey = string;
type Entry={slug:string;label:string;brands:{slug:string;label:string}[]};
type BrandPair = readonly [string, string];
const allBrands = categoryBrands as Record<string, readonly BrandPair[]>;

export function CategoryMegaMenu({ close, entries, selectCategory }: { close: () => void; entries?:Entry[]; selectCategory: (value:string)=>void }) {
  const [active, setActive] = useState<CategoryKey>(entries?.[0]?.slug ?? categories[0][0]);
  const selected=entries??categories.map(([slug,label])=>({slug,label,brands:(allBrands[slug]??[]).map(([s,l])=>({slug:s,label:l}))}));
  const current=selected.find(item=>item.slug===active);
  const brands=(current?.brands??[]).map(b=>[b.slug,b.label] as const);
  return (
    <div className="w-[min(920px,calc(100vw-3rem))] overflow-hidden rounded-[26px] border border-[#d9e0ec]/70 bg-[#ffffff] shadow-[0_28px_85px_rgba(11,31,77,.14)]" dir="rtl">
      <div className="flex items-center justify-between gap-4 border-b border-[#e8ebf1] bg-gradient-to-l from-[#f9f2e4]/65 to-[#ffffff] px-5 py-4">
        <span className="flex items-center gap-2 text-sm font-black text-[#0b1f4d]"><Sparkles size={18}/> دسته‌بندی محصولات</span>
        <Link href="#products" onClick={()=>{selectCategory("همه");close();}} className="flex items-center gap-2 text-xs font-bold text-[#0b1f4d] hover:text-[#0b1f4d]">نمایش همه محصولات <ArrowLeft size={14}/></Link>
      </div>
      <div className="grid grid-cols-[235px_minmax(0,1fr)]">
        <div className="max-h-[min(67vh,550px)] overflow-y-auto border-l border-[#e8ebf1] bg-[#f8fafc] p-3" aria-label="دسته‌های اصلی">
          {selected.map(({slug:key,label}) => <button key={key} type="button" onMouseEnter={()=>setActive(key)} onFocus={()=>setActive(key)} onClick={()=>setActive(key)} aria-pressed={active===key}
            className={`mb-1 flex min-h-12 w-full items-center justify-between gap-2 rounded-xl px-3 text-right text-sm font-bold transition ${active===key?'border border-[#c7a56a] bg-gradient-to-l from-[#f9f2e4] to-[#ffffff] text-[#0b1f4d] shadow-[inset_3px_0_0_#c7a56a]':'border border-transparent text-[#34405a] hover:bg-[#edf1f7] hover:text-[#0b1f4d]'}`}>
            <span>{label}</span><ChevronLeft size={16} className="shrink-0 opacity-70"/>
          </button>)}
        </div>
        <section className="max-h-[min(67vh,550px)] min-h-72 overflow-y-auto p-5" aria-live="polite">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e8ebf1] pb-4">
            <h3 className="flex items-center gap-2 text-lg font-black text-[#0b1f4d]"><Grid2X2 size={19} className="text-[#b28d4c]"/>{current?.label}</h3>
            <Link href="#products" onClick={()=>{selectCategory(active);close();}} className="rounded-full border border-[#d9e0ec] bg-[#f8fafc] px-4 py-2 text-xs font-bold text-[#0b1f4d] hover:border-[#c7a56a]">همه محصولات این دسته</Link>
          </div>
          {brands.length ? <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {brands.map(([slug,label]) => <Link key={slug} href="#products" onClick={()=>{selectCategory(active);close();}} className="group flex min-h-[64px] items-center justify-between gap-2 rounded-2xl border border-[#e8ebf1] bg-[#ffffff] px-3 py-3 text-sm font-bold text-[#34405a] transition hover:-translate-y-0.5 hover:border-[#c7a56a] hover:bg-[#edf1f7] hover:text-[#0b1f4d] focus-visible:outline-2 focus-visible:outline-[#0b1f4d]">
              <span>{label}</span><ArrowLeft size={15} className="shrink-0 text-[#b28d4c] transition group-hover:-translate-x-1"/>
            </Link>)}
          </div> : <div className="grid min-h-[180px] place-items-center gap-3 rounded-2xl border border-dashed border-[#d9e0ec] p-6 text-center"><Boxes size={27} className="text-[#0b1f4d]"/><p className="text-sm text-[#667085]">برای دیدن محصولات این دسته وارد فروشگاه شوید.</p><Link href="#products" onClick={()=>{selectCategory(active);close();}} className="text-sm font-bold text-[#0b1f4d]">مشاهده محصولات</Link></div>}
        </section>
      </div>
    </div>
  );
}

export function MobileCategoryMenu({ close, entries, selectCategory }: { close: () => void; entries?:Entry[]; selectCategory: (value:string)=>void }) {
  const selected=entries??categories.map(([slug,label])=>({slug,label,brands:(allBrands[slug]??[]).map(([s,l])=>({slug:s,label:l}))}));
  return <Accordion className="space-y-2" dir="rtl" transition={{ type: "spring", stiffness: 120, damping: 20 }}
    variants={{ expanded: { opacity: 1, scale: 1 }, collapsed: { opacity: 0, scale: .7 } }}>
    {selected.map(({slug:key,label,brands:brandEntries}) => {
      const brands = brandEntries.map(b=>[b.slug,b.label] as const);
      return <AccordionItem key={key} value={key} className="overflow-hidden rounded-xl border border-[#e8ebf1] bg-[#ffffff] data-[expanded=true]:border-[#c7a56a]">
        <AccordionTrigger className="flex min-h-12 w-full items-center justify-between gap-2 px-4 text-right font-extrabold text-[#0b1f4d]">
          {label}<ChevronLeft data-accordion-chevron size={16} />
        </AccordionTrigger>
        <AccordionContent className="origin-right">
          <div className="space-y-1 border-t border-[#e8ebf1] px-3 py-2">
            <Link href="#products" onClick={()=>{selectCategory(key);close();}} className="block rounded-lg bg-[#f9f2e4]/65 px-3 py-3 font-bold text-[#0b1f4d]">همه محصولات {label}</Link>
            {brands.map(([slug,name]) => <Link key={slug} href="#products" onClick={()=>{selectCategory(key);close();}} className="block rounded-lg px-3 py-3 text-sm text-[#34405a] hover:bg-[#edf1f7] hover:text-[#0b1f4d]">{name}</Link>)}
          </div>
        </AccordionContent>
      </AccordionItem>;
    })}
  </Accordion>;
}
