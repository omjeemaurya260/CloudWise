"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, Cloud, GitCompareArrows, Home, Layers3, Menu, Moon, Network, Scale, Settings2, Sun, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { href:"/",label:"Dashboard",icon:Home },
  { href:"/analyzer",label:"Workload Analyzer",icon:Activity },
  { href:"/recommendations",label:"Cloud Recommendation",icon:Cloud },
  { href:"/cost-comparison",label:"Cost Comparison",icon:BarChart3 },
  { href:"/simulator",label:"Auto-Scaling Simulator",icon:Scale },
  { href:"/scenarios",label:"Saved Scenarios",icon:Layers3 },
  { href:"/compare",label:"Scenario Comparison",icon:GitCompareArrows },
  { href:"/how-we-decide",label:"How We Decide",icon:Settings2 },
  { href:"/architecture",label:"Architecture",icon:Network },
  { href:"/about",label:"About",icon:Cloud },
];

export default function AppShell({children}:{children:React.ReactNode}) {
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  const [dark,setDark]=useState(false);
  return (
    <div className={dark?"app dark-app":"app"}>
      <aside className={`sidebar ${open?"sidebar-open":""}`}>
        <div className="brand">
          <div className="brand-mark"><Cloud size={20}/></div>
          <div><strong>CloudWise</strong><span>Cloud cost advisor</span></div>
          <button className="icon-button sidebar-close" onClick={()=>setOpen(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <nav>{nav.map((item)=>{
          const Icon=item.icon;
          const active=pathname===item.href||(item.href!=="/"&&pathname.startsWith(item.href));
          return <Link key={item.href} href={item.href} className={active?"nav-item active":"nav-item"} onClick={()=>setOpen(false)}><Icon size={18}/><span>{item.label}</span></Link>;
        })}</nav>
      </aside>
      {open&&<button className="sidebar-overlay" aria-label="Close navigation" onClick={()=>setOpen(false)} />}
      <main className="main">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
          <div><p className="eyebrow">ABES Cloud Hackathon 2026</p><h1>{nav.find((item)=>pathname===item.href||(item.href!=="/"&&pathname.startsWith(item.href)))?.label??"CloudWise"}</h1></div>
          <button className="icon-button" onClick={()=>setDark(v=>!v)} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
