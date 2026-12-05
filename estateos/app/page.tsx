"use client";

import { useState } from "react";
import { Activity, AlertTriangle, ArrowUpRight, Bell, Building2, CalendarDays, Check, ChevronDown, CircleDollarSign, ClipboardList, Clock3, FileText, Home, LayoutDashboard, Menu, Package, Plus, Search, Settings, ShieldCheck, Users, Wrench, X } from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Visitors", icon: Users },
  { label: "Residents", icon: Home },
  { label: "Security & patrols", icon: ShieldCheck },
  { label: "Payments & dues", icon: CircleDollarSign },
  { label: "Maintenance", icon: Wrench },
  { label: "Deliveries", icon: Package },
  { label: "Community", icon: Building2 }
];

const visitors = [
  { initials: "AY", name: "Ademola Yusuf", resident: "Mrs. Bello · A12", time: "10:24 AM", status: "Inside" },
  { initials: "FO", name: "Fatima Okafor", resident: "Mr. James · B04", time: "10:12 AM", status: "Expected" },
  { initials: "KM", name: "Kelechi Musa", resident: "Dr. Ade · C08", time: "09:48 AM", status: "Inside" },
  { initials: "JO", name: "James Ojo", resident: "Mrs. Cole · A03", time: "09:31 AM", status: "Denied" }
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [notice, setNotice] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [house, setHouse] = useState("");

  function createPass(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!visitorName.trim() || !house.trim()) return;
    setNotice(`Demo pass prepared for ${visitorName} · ${house}. Connect Supabase to persist and issue real passes.`);
    setShowPass(false);
    setVisitorName("");
    setHouse("");
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="hidden min-h-screen flex-col gap-7 bg-[#21183a] p-5 text-white lg:flex">
        <Brand />
        <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm">⌂ &nbsp; Greenview Estate <ChevronDown className="float-right h-4 w-4" /></div>
        <Nav active={active} onSelect={setActive} />
        <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5"><Avatar initials="TA" /><div><b className="text-sm">Tunde A.</b><p className="text-xs text-violet-200/70">Estate administrator</p></div></div>
      </aside>

      <main className="min-w-0 px-4 pb-24 pt-5 sm:px-7 lg:px-9 lg:pb-10 lg:pt-7">
        <header className="mb-7 flex items-center justify-between">
          <div className="flex items-center gap-3"><button className="rounded-xl border border-[#ece9f5] bg-white p-2 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button><p className="text-xs text-[#827d98]">Greenview Estate <span className="px-1">/</span><b className="text-[#302747]">{active}</b></p></div>
          <div className="flex items-center gap-2"><button aria-label="Search" className="rounded-xl border border-[#ece9f5] bg-white p-2.5"><Search size={17}/></button><button aria-label="Notifications" className="relative rounded-xl border border-[#ece9f5] bg-white p-2.5"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#743cff]"/></button><div className="hidden items-center gap-2 sm:flex"><Avatar initials="TA"/><span className="text-sm font-bold">Tunde A.</span></div></div>
        </header>

        {menuOpen && <div className="mb-5 rounded-2xl bg-[#21183a] p-3 text-white lg:hidden"><Nav active={active} onSelect={(v) => {setActive(v);setMenuOpen(false);}} /></div>}

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="mb-1 text-[11px] font-extrabold uppercase tracking-[1.4px] text-[#743cff]">Saturday, 5 December 2026</p><h1 className="font-display text-2xl font-bold sm:text-3xl">Good morning, Tunde ✨</h1><p className="mt-1 text-sm text-[#827d98]">Here’s what’s happening around your estate today.</p></div><button className="flex items-center gap-2 rounded-xl border border-[#ece9f5] bg-white px-3 py-2.5 text-xs font-semibold"><CalendarDays size={15}/> Today <ChevronDown size={14}/></button></div>

        <section className="relative mb-5 flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#7138ef] via-[#8b51f7] to-[#ae83ff] p-5 text-white shadow-lg shadow-violet-200 sm:p-6">
          <div className="relative z-10"><h2 className="font-display text-xl font-bold">Your estate, in sync.</h2><p className="mt-1 max-w-md text-sm text-violet-100">Keep visitors moving, residents informed and operations on track.</p></div>
          <button onClick={() => setShowPass(true)} className="relative z-10 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#7138ef]"><Plus size={16}/> Create visitor pass</button>
          <div className="absolute -right-8 -top-24 h-64 w-64 rounded-full border border-white/20 shadow-[0_0_0_28px_rgba(255,255,255,.05),0_0_0_58px_rgba(255,255,255,.04)]"/>
        </section>

        {notice && <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-violet-200 bg-violet-50 p-3 text-sm text-violet-900"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}

        <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Stat label="Visitors inside" value="18" note="↑ 12% vs yesterday" icon={<Users/>} />
          <Stat label="Expected today" value="24" note="Across 16 households" icon={<Clock3/>} />
          <Stat label="Open incidents" value="02" note="Needs attention" icon={<AlertTriangle/>} />
          <Stat label="Outstanding dues" value="₦1.3m" note="Across 12 households" icon={<CircleDollarSign/>} />
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
          <article className="rounded-2xl border border-[#ece9f5] bg-white p-4 shadow-soft sm:p-5"><PanelTitle title="Recent gate activity" subtitle="Visitor movement across your gates" action="View all"/> 
            <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[530px] text-left text-xs"><thead className="text-[10px] uppercase tracking-wider text-[#9690a5]"><tr><th className="pb-3">Visitor</th><th className="pb-3">Resident / House</th><th className="pb-3">Time</th><th className="pb-3">Status</th></tr></thead><tbody>{visitors.map(v=><tr key={v.name} className="border-t border-[#f1eff6]"><td className="py-3"><div className="flex items-center gap-2.5 font-bold"><Avatar initials={v.initials}/>{v.name}</div></td><td className="py-3 text-[#827d98]">{v.resident}</td><td className="py-3 text-[#827d98]">{v.time}</td><td className="py-3"><Status value={v.status}/></td></tr>)}</tbody></table></div>
          </article>
          <article className="rounded-2xl border border-[#ece9f5] bg-white p-4 shadow-soft sm:p-5"><PanelTitle title="Estate pulse" subtitle="What’s happening right now" action="Activity log"/><div className="mt-5 space-y-5"><Feed icon={<Check/>} title="Visitor checked in" detail="Ademola Yusuf · House A12 · 10:24 AM"/><Feed icon={<AlertTriangle/>} title="New incident reported" detail="Streetlight outage · Block C · 9:56 AM"/><Feed icon={<CircleDollarSign/>} title="Payment received" detail="Service charge · House B06 · 9:20 AM"/><Feed icon={<Activity/>} title="Patrol checkpoint scanned" detail="Main gate · Officer Musa · 9:05 AM"/></div></article>
        </section>

        <section className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">{[{icon:<ClipboardList/>,title:"Visitor passes",desc:"Generate and manage access"},{icon:<Users/>,title:"Residents",desc:"Households and profiles"},{icon:<Wrench/>,title:"Report an issue",desc:"Track estate maintenance"},{icon:<FileText/>,title:"Record payment",desc:"Manage dues and levies"}].map(item=><button key={item.title} onClick={()=>setActive(item.title)} className="rounded-2xl border border-[#ece9f5] bg-white p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-violet-200"><span className="text-[#743cff]">{item.icon}</span><b className="mt-3 block text-xs">{item.title}</b><span className="mt-1 block text-[11px] text-[#827d98]">{item.desc}</span></button>)}</section>
        <p className="mt-7 text-center text-[11px] text-[#a19bb0]">EstateOS · Estate operations, made simpler.</p>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-[#ece9f5] bg-white/95 px-1 pb-[max(9px,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden">{[{name:"Overview",icon:<Home/>},{name:"Visitors",icon:<Users/>},{name:"Payments & dues",icon:<CircleDollarSign/>},{name:"Maintenance",icon:<Wrench/>},{name:"More",icon:<Menu/>}].map(item=><button key={item.name} onClick={()=>setActive(item.name==="More"?"Community":item.name)} className={`flex min-w-0 flex-col items-center gap-1 px-2 text-[9px] ${active===item.name?"font-extrabold text-[#743cff]":"text-[#827d98]"}`}><span>{item.icon}</span>{item.name==="Payments & dues"?"Payments":item.name}</button>)}</nav>

      {showPass && <div className="fixed inset-0 z-50 grid place-items-center bg-[#17102499] p-4"><form onSubmit={createPass} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-[#743cff]">Visitor access</p><h2 className="mt-1 font-display text-xl font-bold">Create a visitor pass</h2></div><button type="button" onClick={()=>setShowPass(false)} className="rounded-lg bg-[#f4f1fa] p-2"><X size={17}/></button></div><label className="mb-1 block text-xs font-bold">Visitor’s full name</label><input required value={visitorName} onChange={e=>setVisitorName(e.target.value)} placeholder="e.g. Ada Okafor" className="mb-4 w-full rounded-xl border border-[#e8e3f1] px-3 py-3 text-sm outline-none focus:border-[#743cff]"/><label className="mb-1 block text-xs font-bold">Resident house / unit</label><input required value={house} onChange={e=>setHouse(e.target.value)} placeholder="e.g. Block A, House 12" className="mb-5 w-full rounded-xl border border-[#e8e3f1] px-3 py-3 text-sm outline-none focus:border-[#743cff]"/><p className="mb-4 text-xs text-[#827d98]">Prototype only. Real pass issuance will require authenticated resident approval and secure server-side token generation.</p><button className="w-full rounded-xl bg-[#743cff] py-3 text-sm font-bold text-white">Prepare demo pass</button></form></div>}
    </div>
  );
}

function Brand(){return <div className="flex items-center gap-3 px-2"><div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#a878ff] to-[#6b35f5] text-xl">⌂</div><span className="font-display text-xl font-bold">EstateOS</span></div>}
function Nav({active,onSelect}:{active:string;onSelect:(v:string)=>void}){return <div className="space-y-1"><p className="mb-2 px-3 text-[10px] font-bold tracking-[1.5px] text-violet-200/60">WORKSPACE</p>{navigation.map(item=><button key={item.label} onClick={()=>onSelect(item.label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${active===item.label?"bg-[#7945ee] text-white":"text-violet-100/75 hover:bg-white/10 hover:text-white"}`}><item.icon size={17}/>{item.label}</button>)}<p className="mb-2 mt-7 px-3 pt-3 text-[10px] font-bold tracking-[1.5px] text-violet-200/60">MANAGE</p><button onClick={()=>onSelect("Reports")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-violet-100/75 hover:bg-white/10"><FileText size={17}/>Reports</button><button onClick={()=>onSelect("Settings")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-violet-100/75 hover:bg-white/10"><Settings size={17}/>Settings</button></div>}
function Avatar({initials}:{initials:string}){return <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eee7ff] text-[10px] font-extrabold text-[#7038e9]">{initials}</span>}
function Stat({label,value,note,icon}:{label:string;value:string;note:string;icon:React.ReactNode}){return <article className="rounded-2xl border border-[#ece9f5] bg-white p-4 shadow-soft"><div className="flex items-center justify-between text-xs text-[#827d98]"><span>{label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f1eaff] text-[#743cff]">{icon}</span></div><strong className="mt-3 block font-display text-2xl font-bold">{value}</strong><p className="mt-1 text-[10px] text-[#827d98]">{note}</p></article>}
function PanelTitle({title,subtitle,action}:{title:string;subtitle:string;action:string}){return <div className="flex items-start justify-between gap-2"><div><h2 className="font-display text-base font-bold">{title}</h2><p className="mt-1 text-[11px] text-[#827d98]">{subtitle}</p></div><button className="shrink-0 text-xs font-bold text-[#743cff]">{action} →</button></div>}
function Status({value}:{value:string}){const cls=value==="Inside"?"bg-[#e5f8ef] text-[#168555]":value==="Expected"?"bg-[#fff4df] text-[#a96b08]":"bg-[#ffebef] text-[#c53e57]";return <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${cls}`}>{value}</span>}
function Feed({icon,title,detail}:{icon:React.ReactNode;title:string;detail:string}){return <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f0eaff] text-[#743cff]">{icon}</span><div><b className="block text-xs">{title}</b><span className="mt-1 block text-[10px] text-[#827d98]">{detail}</span></div></div>}
