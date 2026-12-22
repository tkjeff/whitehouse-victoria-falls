"use client";
import { useEffect, useState } from "react";
import Chatbot from "@/components/Chatbot";
const slides = [
  { img: "/images/falls.jpg", tag: "VICTORIA FALLS ? SIX SUITES ONLY", title: "Where African grandeur meets falls-side serenity.", text: "Six exclusive suites. One iconic address. Steps from the thunder of Mosi-oa-Tunya, without a single crowd in sight." },
  { img: "/images/exterior.jpg", tag: "A VILLA, NOT A HOTEL", title: "A private residence, minutes from the Falls.", text: "Tucked into a quiet corner of Victoria Falls, designed for travellers who want the Falls without the crowds." },
  { img: "/images/executive.jpg", tag: "EXECUTIVE SUITE", title: "Sleep deeply. Wake unhurried.", text: "Sleigh beds, tufted headboards, ceiling fans and air conditioning after a day at the Falls." },
  { img: "/images/dining-detail.jpg", tag: "BREAKFAST INCLUDED", title: "A table set for you, every morning.", text: "Breakfast included every stay. Lunch and dinner available on request when you book." },
];
const suites = [
  { img: "/images/executive.jpg", name: "Executive Suite", desc: "Tufted headboard, sleigh bed styling, air conditioning, ceiling fan and lounge seating." },
  { img: "/images/twin.jpg", name: "Twin Suite", desc: "Two sleigh beds, wardrobe space, dressing mirror and air conditioning. Ideal for friends or family." },
  { img: "/images/double.jpg", name: "Garden Suite", desc: "Terracotta floors, crisp white linen and quiet garden-side calm." },
  { img: "/images/bathroom.jpg", name: "Spa-Style Bathroom", desc: "Jacuzzi bath, walk-in shower and private toilet. Arrive with nothing, want for nothing." },
];
const places = [["Mosi-oa-Tunya Falls","10 min drive"],["Victoria Falls Bridge","2 miles"],["Lion Encounter","20 min walk"],["Elephant's Walk Village","1 mile"],["Town Centre","5 min drive"],["Victoria Falls Airport","16 miles"]];
export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % slides.length), 5000); return () => clearInterval(t); }, [i]);
  const s = slides[i];
  return <main className="bg-[#fbfaf7] text-slate-900">
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/20 bg-black/25 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-3"><img src="/images/icon.png" alt="" className="h-10 w-10 rounded-full bg-white object-contain p-1" /><span className="leading-none"><span className="font-display block text-2xl">The White House</span><span className="text-xs font-bold tracking-widest text-emerald-200">OF VICTORIA FALLS</span></span></a>
        <nav className="hidden gap-8 text-sm font-medium lg:flex"><a href="#story">Story</a><a href="#rooms">Suites</a><a href="#gallery">Gallery</a><a href="#dining">Dining</a><a href="#location">Location</a></nav>
        <a href="#book" className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white green-flicker">Book Direct</a>
      </div>
    </header>
    <section className="relative min-h-screen overflow-hidden bg-emerald-950 text-white">
      {slides.map((slide, idx) => <img key={slide.img} src={slide.img} alt={slide.tag} className={"absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 " + (idx === i ? "hero-bg opacity-100" : "opacity-0")} />)}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-14 pt-40">
        <div key={i} className="max-w-3xl">
          <p className="fade-up text-xs font-bold tracking-widest text-emerald-200">{s.tag}</p>
          <h1 className="fade-up delay-1 font-display mt-5 text-6xl font-medium leading-none md:text-8xl">{s.title}</h1>
          <p className="fade-up delay-2 mt-6 max-w-xl text-lg leading-8 text-slate-100">{s.text}</p>
          <div className="fade-up delay-3 mt-8 flex flex-wrap gap-3"><a href="#book" className="rounded-full bg-emerald-500 px-7 py-3.5 font-bold text-white green-flicker">Check Availability</a><a href="#rooms" className="rounded-full border border-white/50 px-7 py-3.5 font-semibold backdrop-blur">View Suites</a></div>
        </div>
        <div className="mt-14 grid gap-3 border-t border-white/25 pt-6 md:grid-cols-4">{slides.map((slide, idx) => <button key={slide.tag} onClick={() => setI(idx)} className="text-left"><span className={"text-xs font-bold tracking-widest " + (idx === i ? "text-emerald-200" : "text-white/60")}>{slide.tag}</span><span className="mt-2 block h-1 rounded-full bg-white/25"><span className={"block h-full rounded-full bg-emerald-400 transition-all duration-1000 " + (idx === i ? "w-full" : "w-0")} /></span></button>)}</div>
      </div>
    </section>
    <section id="story" className="px-5 py-24"><div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
      <div className="relative"><img src="/images/exterior.jpg" alt="The White House exterior" className="h-full w-full rounded-3xl object-cover" /><div className="absolute -bottom-6 left-6 rounded-3xl bg-emerald-950 p-6 text-white shadow-2xl"><p className="font-display text-5xl">06</p><p className="text-sm text-emerald-100">Private suites only<br />No crowds. No queues.</p></div></div>
      <div><p className="text-xs font-bold tracking-widest text-emerald-700">OUR STORY</p><h2 className="font-display mt-4 text-5xl font-medium leading-tight text-emerald-950 md:text-6xl">A villa, not a hotel.</h2><p className="mt-6 text-lg leading-8 text-slate-600">Warm terracotta tiling and sun-drenched lounges give every stay the feel of a private residence rather than a hotel room. Africa's most iconic waterfall, experienced unhurried, personal and beautifully understated.</p>
      <div className="mt-10 grid grid-cols-3 border-y border-slate-200 py-7 text-center">{[["6","Suites"],["10 min","To Falls"],["4.9/5","Guest rating"]].map(x => <div key={x[1]}><p className="font-display text-4xl text-emerald-950">{x[0]}</p><p className="text-sm text-slate-500">{x[1]}</p></div>)}</div></div>
    </div></section>
    <section id="rooms" className="bg-white px-5 py-24"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold tracking-widest text-emerald-700">SUITES AND AMENITIES</p><h2 className="font-display mt-4 text-5xl font-medium text-emerald-950 md:text-6xl">Six suites. Zero compromises.</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">{suites.map(suite => <article key={suite.name} className="group overflow-hidden rounded-3xl bg-[#fbfaf7] ring-1 ring-slate-200"><div className="overflow-hidden"><img src={suite.img} alt={suite.name} className="h-80 w-full object-cover transition duration-700 group-hover:scale-105" /></div><div className="p-7"><h3 className="font-display text-3xl text-emerald-950">{suite.name}</h3><p className="mt-2 leading-7 text-slate-600">{suite.desc}</p><a href="#book" className="mt-4 inline-block font-bold text-emerald-700">Check rates -&gt;</a></div></article>)}</div>
    </div></section>
    <section id="gallery" className="px-5 py-24"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold tracking-widest text-emerald-700">THE GALLERY</p><h2 className="font-display mt-4 text-5xl font-medium text-emerald-950">Every corner, considered.</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-3">{[["/images/falls.jpg","Mosi-oa-Tunya"],["/images/driveway.jpg","Arrival"],["/images/dining.jpg","Dining Room"],["/images/executive.jpg","Executive Suite"],["/images/bathroom.jpg","Spa Bathroom"],["/images/exterior.jpg","Villa Exterior"]].map(x => <figure key={x[1]} className="group relative overflow-hidden rounded-3xl"><img src={x[0]} alt={x[1]} className="h-80 w-full object-cover transition duration-700 group-hover:scale-110" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-black/55 px-4 py-2 text-sm font-bold text-white backdrop-blur">{x[1]}</figcaption></figure>)}</div>
    </div></section>
    <section id="dining" className="bg-emerald-950 px-5 py-24 text-white"><div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
      <div><p className="text-xs font-bold tracking-widest text-emerald-300">DINING</p><h2 className="font-display mt-4 text-5xl font-medium leading-tight md:text-6xl">Breakfast included, every stay.</h2><p className="mt-6 text-lg leading-8 text-slate-200">Start each morning with breakfast. Lunch and dinner are available on request and can be added when you book. Nearby, The Buffalo Bar serves authentic African dishes a short stroll away.</p><a href="#book" className="mt-8 inline-block rounded-full bg-emerald-500 px-7 py-3.5 font-bold green-flicker">Add Dining When You Book</a></div>
      <img src="/images/dining-detail.jpg" alt="Dining at The White House" className="h-full w-full rounded-3xl object-cover" />
    </div></section>
    <section id="location" className="px-5 py-24"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
      <div><p className="text-xs font-bold tracking-widest text-emerald-700">LOCATION</p><h2 className="font-display mt-4 text-5xl font-medium leading-tight text-emerald-950">Everything Victoria Falls, minutes away.</h2><p className="mt-5 leading-8 text-slate-600">Facing Victoria Falls National Park, close enough to reach it all, far enough to feel away from it.</p></div>
      <div>{places.map(p => <div key={p[0]} className="flex items-center justify-between border-t border-slate-200 py-5"><span className="font-semibold text-emerald-950">{p[0]}</span><span className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-800">{p[1]}</span></div>)}</div>
    </div></section>
    <section id="book" className="relative overflow-hidden px-5 py-28 text-white"><img src="/images/falls.jpg" alt="Victoria Falls" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-black/60" />
      <div className="relative mx-auto max-w-3xl text-center"><p className="text-xs font-bold tracking-widest text-emerald-200">RESERVE YOUR STAY</p><h2 className="font-display mt-4 text-6xl font-medium">Your falls-side escape awaits.</h2><p className="mt-5 text-lg text-slate-100">Only six suites means every stay feels reserved just for you. Book direct for the best rate.</p><p className="mt-4 text-sm text-slate-200">Use the green assistant below, it will ask dates, guests, suite and dining, then send your request on WhatsApp.</p></div>
    </section>
    <footer className="bg-emerald-950 px-5 py-12 text-slate-300"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><div><p className="font-display text-3xl text-white">The White House</p><p className="text-xs font-bold tracking-widest text-emerald-300">OF VICTORIA FALLS</p></div><p className="text-sm">Demo redesign by SamuEl Holdings.Ai ? Pictures and information from whitehouse.co.zw</p></div></footer>
    <Chatbot />
  </main>;
}


