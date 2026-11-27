"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, ShoppingBag, UserRound, Phone, ChevronDown, Menu, X, Heart, ArrowLeft, SlidersHorizontal, Sparkles, MapPin } from "lucide-react";
import { categories, products } from "@/lib/catalog";

const navItems = categories.map(c => c.name);

function Header({query, setQuery, selectCategory}: {query:string; setQuery:(value:string)=>void; selectCategory:(value:string)=>void}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="top-shell">
    <div className="container">
      <div className="flex items-center gap-2 py-4 sm:gap-5 md:gap-8">
        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] text-[var(--navy)] xl:hidden" aria-label="باز کردن منو">{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
        <a href="#home" className="relative block h-[48px] w-[120px] shrink-0 sm:w-[155px] md:order-3 md:mr-auto md:h-[58px] md:w-[205px]" aria-label="کدخدا">
          <Image src="/images/kadkhoda-logo.png" alt="لوگوی کدخدا" fill priority className="object-contain" sizes="205px" />
        </a>
        <div className="hidden min-w-0 flex-1 md:order-2 md:block">
          <label className="flex h-[58px] items-center gap-3 rounded-full bg-[#f5f6f8] px-6 text-[#8b93a2] transition focus-within:ring-2 focus-within:ring-[var(--navy)]/15">
            <Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} className="search-input w-full bg-transparent text-sm text-[#26334d] outline-none" placeholder="جستجوی محصول ..." />
          </label>
        </div>
        <div className="hidden shrink-0 items-center gap-3 md:order-1 md:flex">
          <button className="flex items-center gap-2 rounded-lg bg-[var(--navy)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--navy-deep)]"><UserRound size={18}/> ورود / عضویت</button>
          <button className="flex flex-col items-center gap-0.5 px-2 text-[var(--navy)]"><span className="relative"><ShoppingBag size={24}/><span className="absolute -left-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#c7a56a] text-[10px] text-white">۰</span></span><span className="text-xs">سبد خرید</span></button>
        </div>
        <div className="mr-auto flex items-center gap-3 md:hidden">
          <button className="relative text-[var(--navy)]" aria-label="سبد خرید"><ShoppingBag size={23}/><span className="absolute -left-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#c7a56a] text-[10px] text-white">۰</span></button>
          <button className="text-[var(--navy)]" aria-label="ورود"><UserRound size={22}/></button>
        </div>
      </div>
      <div className="pb-3 md:hidden">
        <label className="flex h-11 items-center gap-3 rounded-full bg-[#f5f6f8] px-4 text-[#8b93a2]"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} className="search-input w-full bg-transparent text-sm outline-none" placeholder="جستجوی محصول ..."/></label>
      </div>
      <div className="hidden items-center justify-between border-t border-[#f1f2f5] py-4 xl:flex">
        <nav className="flex items-center gap-5 text-[13px] font-medium text-[#303746] lg:gap-7">{navItems.map((item,i)=><a key={item} href="#products" onClick={()=>selectCategory(item)} className="flex items-center gap-1 whitespace-nowrap transition hover:text-[var(--navy)]">{item}{i<6&&<ChevronDown size={13} className="text-[#8e96a5]"/>}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-2 text-sm text-[#4b5563]"><Phone size={17}/><span>اطلاعات تماس</span><span className="mr-2 text-[#9aa1ad]">|</span><a href="#contact" className="hover:text-[var(--navy)]">تماس با ما</a></div>
      </div>
    </div>
    <AnimatePresence>{menuOpen&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-[var(--line)] xl:hidden"><nav className="container grid grid-cols-2 gap-1 py-3">{navItems.map(item=><a onClick={()=>{setMenuOpen(false);selectCategory(item)}} key={item} href="#products" className="rounded-lg px-3 py-3 text-sm text-[#34405a] hover:bg-[#f5f6f8]">{item}</a>)}<button className="col-span-2 mt-2 rounded-xl bg-[var(--navy)] py-3 text-sm font-semibold text-white">ورود / عضویت</button></nav></motion.div>}</AnimatePresence>
  </header>;
}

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

function Hero() {
  const [slide,setSlide]=useState(0);
  const headlines=[{eyebrow:"کالکشن تازه کدخدا",title:"استایل ماندگار، انتخاب هوشمندانه",desc:"برای روزهای خاص و لحظه‌های هر روزت",cta:"مشاهده محصولات"},{eyebrow:"انتخاب فصل",title:"جزئیاتی که استایل تو را می‌سازند",desc:"از مانتوهای روزمره تا کت‌وشلوارهای رسمی",cta:"کالکشن جدید"},{eyebrow:"پیشنهادهای ویژه",title:"با خیال راحت، خوش‌پوش باش",desc:"کیفیت و ظرافت در انتخاب‌های کدخدا",cta:"دیدن پیشنهادها"}];
  return <section className="container mt-5 md:mt-7">
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2.1fr)_minmax(260px,1fr)]">
      <div className="hero-image relative flex min-h-[245px] overflow-hidden rounded-2xl bg-[#e8e1d8] md:min-h-[285px] lg:order-2 lg:min-h-[300px]">
        <div className="absolute inset-0 bg-gradient-to-l from-white/5 via-white/15 to-[#f7f4ef]/95 md:to-[#f7f4ef]/90"/>
        <AnimatePresence mode="wait"><motion.div key={slide} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.35}} className="relative z-10 flex w-full flex-col justify-center px-6 py-8 md:w-[60%] md:px-10 lg:px-14">
          <span className="mb-3 text-xs font-bold tracking-wide text-[var(--navy-soft)] md:text-sm">{headlines[slide].eyebrow}</span>
          <h1 className="max-w-[460px] text-[23px] leading-[1.7] font-extrabold text-[#17213a] md:text-[30px] lg:text-[35px]">{headlines[slide].title}</h1>
          <p className="mt-2 text-xs text-[#5e6470] md:text-sm">{headlines[slide].desc}</p>
          <a href="#products" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[var(--navy)]/15 transition hover:-translate-y-0.5 hover:bg-[var(--navy-deep)]">{headlines[slide].cta}<ArrowLeft size={15}/></a>
        </motion.div></AnimatePresence>
        <span className="absolute bottom-4 left-5 z-10 hidden rounded-full border border-white/70 bg-white/70 px-3 py-1 text-[10px] text-[#6b5c4d] backdrop-blur md:block">KADKHODA COLLECTION</span>
      </div>
      <div className="relative flex min-h-[170px] flex-col justify-center overflow-hidden rounded-2xl border border-[#e9edf4] bg-[#f5f7fa] p-6 md:min-h-[190px] lg:order-1 lg:min-h-[300px] lg:p-7">
        <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full border-[22px] border-white/80"/><div className="absolute -bottom-12 -right-10 h-44 w-44 rounded-full bg-[#e7ecf4]"/>
        <div className="relative z-10"><span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-[var(--navy)]"><Sparkles size={12}/> انتخاب کدخدا</span><h2 className="mt-3 text-xl font-extrabold text-[var(--navy)] md:text-2xl">استایل تو، امضای تو</h2><p className="mt-2 max-w-[260px] text-xs leading-6 text-[#687286]">کالکشن‌های منتخب پوشاک زنانه را با دقت و سلیقه ببین.</p><a href="#categories" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[var(--navy)]">دسته‌بندی‌ها <ArrowLeft size={14}/></a></div>
        <div className="absolute bottom-3 left-5 text-[10px] tracking-[.2em] text-[#a3adbf]">KADKHODA / STYLE</div>
      </div>
    </div>
    <div className="hero-dots mt-4 flex items-center justify-center gap-2">{headlines.map((h,i)=><button key={h.title} aria-label={`اسلاید ${i+1}`} aria-current={slide===i} onClick={()=>setSlide(i)}/>)}</div>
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
  return <><Header query={query} setQuery={value=>{setQuery(value);setFilter("همه");}} selectCategory={selectCategory}/><main id="home"><Categories selectCategory={selectCategory}/><Hero/><FeaturedProducts filter={filter} setFilter={setFilter} query={query}/><section className="container pb-12"><div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[var(--navy)] p-6 text-white md:flex-row md:items-center md:p-9"><div><span className="text-xs text-[#d8c39f]">KADKHODA MEMBERSHIP</span><h2 className="mt-2 text-xl font-bold">از تازه‌ترین کالکشن‌ها باخبر شو</h2><p className="mt-2 text-xs text-white/65">به خانواده کدخدا بپیوند و پیشنهادهای ویژه را از دست نده.</p></div><div className="flex w-full max-w-md gap-2"><input placeholder="شماره موبایل یا ایمیل" className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-xs text-[#26334d] outline-none placeholder:text-[#9aa1ad]"/><button className="shrink-0 rounded-xl bg-[#d1b47f] px-5 py-3 text-xs font-bold text-[#142342]">عضویت</button></div></div></section></main><footer id="contact" className="border-t border-[var(--line)] bg-[#fafbfc] py-8"><div className="container flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-right"><div className="relative h-10 w-36"><Image src="/images/kadkhoda-logo.png" alt="کدخدا" fill className="object-contain"/></div><p className="text-xs text-[#8992a3]">کدخدا؛ انتخابی برای استایل ماندگار شما</p><div className="flex items-center gap-2 text-xs text-[#697386]"><MapPin size={15}/> همراه شما در انتخابی بهتر</div></div></footer></>;
}
