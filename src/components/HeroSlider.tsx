"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
import {ArrowLeft,ChevronLeft,ChevronRight,Pause,Play} from "lucide-react";
export type Banner={src:string;alt:string;active:boolean;href:string;title:string;subtitle:string};
export const defaultBanners:Banner[]=[
 {src:"/images/fashion-hero.jpg",alt:"کالکشن پوشاک کدخدا",active:true,href:"#products",title:"استایل ماندگار، انتخاب کدخدا",subtitle:"کالکشن پوشاک زنانه"},
 {src:"/images/fashion-hero.jpg",alt:"پوشاک رسمی و روزمره",active:true,href:"#products",title:"ظرافت در هر انتخاب",subtitle:"از مانتو تا کت و شلوار"},
];
export default function HeroSlider({banners=defaultBanners}:{banners?:Banner[]}){
 const slides=banners.filter(b=>b.active);const[index,setIndex]=useState(0);const[animate,setAnimate]=useState(false);const[paused,setPaused]=useState(false);const[hover,setHover]=useState(false);
 useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setAnimate(!media.matches);sync();media.addEventListener("change",sync);return ()=>media.removeEventListener("change",sync)},[]);
 useEffect(()=>{if(!animate||paused||hover||slides.length<2)return;const id=setInterval(()=>{if(!document.hidden)setIndex(v=>(v+1)%slides.length)},5000);return ()=>clearInterval(id)},[animate,paused,hover,slides.length]);
 if(!slides.length)return null;const current=index%slides.length;const move=(n:number)=>setIndex(v=>(v+n+slides.length)%slides.length);
 return <section aria-label="بنرهای فروشگاه" className="container pb-6 pt-4 sm:pt-6" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
 <div className="relative isolate min-h-[310px] overflow-hidden rounded-[20px] border border-line bg-[#f5f1eb] shadow-[0_12px_35px_rgba(11,31,77,.08)] sm:min-h-[360px] lg:aspect-[3/1] lg:min-h-[380px] lg:rounded-[28px]">
 {slides.map((slide,i)=><div key={i} aria-hidden={i!==current} className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${i===current?"opacity-100":"pointer-events-none opacity-0"}`}>
 <div className="absolute inset-y-0 left-0 w-full sm:w-[65%]"><Image src={slide.src} alt={slide.alt} fill priority={i===0} sizes="(min-width:768px) 65vw,100vw" className="object-cover object-center"/></div>
 <div className="absolute inset-0 bg-gradient-to-l from-[#f9f6f0] via-[#f9f6f0]/85 to-[#f9f6f0]/20"/>
 <div className="relative flex h-full max-w-[520px] flex-col items-start justify-center px-7 pb-16 pt-8 sm:px-12 lg:px-16"><p className="mb-3 text-xs font-bold text-[#8a6934] sm:text-sm">KADKHODA COLLECTION</p><h1 className="text-2xl font-black leading-relaxed text-[#0b1f4d] sm:text-4xl">{slide.title}</h1><p className="mt-3 text-sm text-[#34405a]">{slide.subtitle}</p><a href={slide.href} tabIndex={i===current?0:-1} className="mt-6 flex items-center gap-2 rounded-xl bg-[#0b1f4d] px-5 py-3 text-sm font-bold text-white hover:bg-[#243b6b]">مشاهده محصولات<ArrowLeft size={17}/></a></div>
 </div>)}
 {slides.length>1&&<div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-center gap-3"><button onClick={()=>move(-1)} aria-label="اسلاید قبلی" className="grid size-10 place-items-center rounded-full bg-white text-[#0b1f4d] shadow-sm"><ChevronRight size={20}/></button><div className="hero-dots flex items-center gap-2">{slides.map((s,i)=><button key={i} aria-label={`اسلاید ${i+1}`} aria-current={i===current} onClick={()=>setIndex(i)}/>)}</div><button onClick={()=>move(1)} aria-label="اسلاید بعدی" className="grid size-10 place-items-center rounded-full bg-white text-[#0b1f4d] shadow-sm"><ChevronLeft size={20}/></button>{animate&&<button onClick={()=>setPaused(v=>!v)} aria-label={paused?"پخش اسلاید":"توقف اسلاید"} className="grid size-10 place-items-center rounded-full bg-white text-[#0b1f4d]">{paused?<Play size={16}/>:<Pause size={16}/>}</button>}</div>}
 </div></section>;
}
