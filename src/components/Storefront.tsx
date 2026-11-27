"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Heart, ArrowLeft, SlidersHorizontal, MapPin } from "lucide-react";
import { categories, products } from "@/lib/catalog";

import Header from "./Header";
import HeroSlider from "./HeroSlider";

function Categories({selectCategory}:{selectCategory:(value:string)=>void}) {
  return <section id="categories" className="container pt-7 md:pt-8">
    <div className="category-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:justify-between md:gap-3">
      {categories.map(({name,Icon})=><a key={name} href="#products" onClick={()=>selectCategory(name)} className="group flex w-[91px] shrink-0 snap-start flex-col items-center gap-2 md:w-[112px]">
        <span className="category-ring relative grid h-[82px] w-[82px] place-items-center rounded-full border-2 border-[#d6dce8] bg-white transition duration-300 group-hover:-translate-y-1 group-hover:border-[var(--navy)] md:h-[94px] md:w-[94px]">
          <span className="absolute inset-[5px] rounded-full bg-[#f4f6fa]"/><span className="absolute bottom-2 left-2 h-8 w-8 rounded-full bg-[#dce4f2]"/><Icon className="relative z-10 text-[var(--navy)]" size={34} strokeWidth={1.35}/>
        </span><span className="text-center text-[12px] font-medium text-[#25314a] md:text-sm">{name}</span>
      </a>)}
    </div>
  </section>;
}

function ProductArt({shape,tone}:{shape:string;tone:string}) {
  return <div className={`product-image relative grid h-[205px] place-items-center overflow-hidden rounded-xl md:h-[245px]`}>
    <div className={`absolute h-40 w-40 rounded-full opacity-70 ${tone==="navy"?"bg-[#cbd4e4]":tone==="olive"?"bg-[#dce0d0]":tone==="stone"?"bg-[#e0ddd8]":"bg-[#e9ded2]"}`}/>
    <div className={`relative h-[150px] w-[88px] rounded-t-[30px] border border-black/10 shadow-xl md:h-[180px] md:w-[105px] ${tone==="navy"?"bg-[#1d2c49]":tone==="olive"?"bg-[#7c8069]":tone==="stone"?"bg-[#a7a19a]":"bg-[#b99c7e]"}`}>
      <div className="absolute left-1/2 top-0 h-8 w-9 -translate-x-1/2 rounded-b-xl border-x border-b border-black/10 bg-white/15"/><div className="absolute left-1/2 top-10 h-20 w-px -translate-x-1/2 bg-white/25"/><div className="absolute bottom-0 left-2 h-14 w-7 -skew-x-6 border-l border-white/15"/><div className="absolute bottom-0 right-2 h-14 w-7 skew-x-6 border-r border-white/15"/>
      {shape==="rain"&&<div className="absolute left-1/2 top-12 h-24 w-px -translate-x-1/2 rotate-[22deg] bg-[#e9e2d7]"/>}
    </div>
    <span className="absolute bottom-3 right-3 text-[9px] tracking-[.25em] text-[#7b8493]">KADKHODA</span>
  </div>;
}

function FeaturedProducts({filter,setFilter,query}:{filter:string;setFilter:(value:string)=>void;query:string}) {
  const [liked,setLiked]=useState<number[]>([]);
  const filtered=useMemo(()=>products.filter(p=>(filter==="همه"||p.category===filter)&&`${p.title} ${p.category}`.includes(query.trim())),[filter,query]);
  return <section id="products" className="container py-10 md:py-14">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><span className="text-xs font-bold text-[var(--accent)]">CURATED FOR YOU</span><h2 className="mt-1 text-xl font-extrabold text-[var(--navy)] md:text-2xl">منتخب کدخدا</h2><p className="mt-1 text-xs text-[#8b93a2]">انتخاب‌هایی برای استایل هر روز تو</p></div><a href="#categories" className="flex items-center gap-2 text-xs font-bold text-[var(--navy)]">مشاهده همه <ArrowLeft size={15}/></a></div>
    <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1">{["همه",...categories.map(c=>c.name)].map(name=><button onClick={()=>setFilter(name)} key={name} className={`shrink-0 rounded-full border px-4 py-2 text-xs transition ${filter===name?"border-[var(--navy)] bg-[var(--navy)] text-white":"border-[var(--line)] bg-white text-[#667085] hover:border-[var(--navy)] hover:text-[var(--navy)]"}`}>{name}</button>)}<span className="mr-auto hidden items-center gap-1 text-xs text-[#8b93a2] md:flex"><SlidersHorizontal size={14}/> فیلتر محصولات</span></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
      {filtered.map((p,i)=><motion.article layout key={p.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.05}} className="group min-w-0 rounded-2xl border border-[#edf0f4] bg-white p-2 transition hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(11,31,77,.08)] md:p-3">
        <div className="relative"><ProductArt shape={p.shape} tone={p.tone}/>{p.tag&&<span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold text-[var(--navy)] shadow-sm">{p.tag}</span>}<button onClick={()=>setLiked(old=>old.includes(p.id)?old.filter(x=>x!==p.id):[...old,p.id])} className="absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[var(--navy)] shadow-sm" aria-label="افزودن به علاقه‌مندی‌ها"><Heart size={16} fill={liked.includes(p.id)?"#0b1f4d":"none"}/></button></div>
        <div className="px-1 pb-1 pt-3"><span className="text-[10px] text-[#9299a7]">{p.category}</span><h3 className="mt-1 min-h-10 text-xs leading-5 font-semibold text-[#28344b] md:text-sm">{p.title}</h3><div className="mt-3 flex flex-wrap items-center justify-between gap-1"><span className="text-xs font-extrabold text-[var(--navy)] md:text-sm">{p.price} <small className="text-[9px] font-normal">تومان</small></span>{p.oldPrice!=="—"&&<del className="text-[10px] text-[#a5aab4]">{p.oldPrice}</del>}</div><button className="mt-3 w-full rounded-lg border border-[var(--navy)] py-2 text-[10px] font-bold text-[var(--navy)] transition hover:bg-[var(--navy)] hover:text-white">مشاهده محصول</button></div>
      </motion.article>)}
    </div>
    {filtered.length===0&&<p className="rounded-xl bg-[#f7f8fb] py-8 text-center text-sm text-[#778196]">در این دسته هنوز محصولی ثبت نشده است.</p>}
  </section>;
}

export default function Storefront() {
  const [filter,setFilter]=useState("همه");
  const [query,setQuery]=useState("");
  const selectCategory=(value:string)=>{setFilter(value);setQuery("");};
  return <><Header query={query} setQuery={value=>{setQuery(value);setFilter("همه");}} selectCategory={selectCategory}/><main id="home"><Categories selectCategory={selectCategory}/><HeroSlider/><FeaturedProducts filter={filter} setFilter={setFilter} query={query}/><section className="container pb-12"><div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[var(--navy)] p-6 text-white md:flex-row md:items-center md:p-9"><div><span className="text-xs text-[#d8c39f]">KADKHODA MEMBERSHIP</span><h2 className="mt-2 text-xl font-bold">از تازه‌ترین کالکشن‌ها باخبر شو</h2><p className="mt-2 text-xs text-white/65">به خانواده کدخدا بپیوند و پیشنهادهای ویژه را از دست نده.</p></div><div className="flex w-full max-w-md gap-2"><input placeholder="شماره موبایل یا ایمیل" className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-xs text-[#26334d] outline-none placeholder:text-[#9aa1ad]"/><button className="shrink-0 rounded-xl bg-[#d1b47f] px-5 py-3 text-xs font-bold text-[#142342]">عضویت</button></div></div></section></main><footer id="contact" className="border-t border-[var(--line)] bg-[#fafbfc] py-8"><div className="container flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-right"><div className="relative h-10 w-36"><Image src="/images/kadkhoda-logo.png" alt="کدخدا" fill className="object-contain"/></div><p className="text-xs text-[#8992a3]">کدخدا؛ انتخابی برای استایل ماندگار شما</p><div className="flex items-center gap-2 text-xs text-[#697386]"><MapPin size={15}/> همراه شما در انتخابی بهتر</div></div></footer></>;
}
