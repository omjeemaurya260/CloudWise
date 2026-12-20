"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { BarChart,Bar,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis,PieChart,Pie,Cell,Legend } from "recharts";
import { Activity,Cloud,IndianRupee,Landmark,Plus,Scale } from "lucide-react";
const colors=["#4f46e5","#7c3aed","#22c55e"];
export default function DashboardPage(){
 const [scenarios,setScenarios]=useState<any[]>([]);
 useEffect(()=>{fetch("/api/scenarios").then(r=>r.json()).then(setScenarios).catch(()=>setScenarios([]))},[]);
 const latest=scenarios[0]?.result;
 const metrics=[
  {label:"Saved scenarios",value:String(scenarios.length),note:"Persisted in PostgreSQL",icon:Landmark},
  {label:"Recommended model",value:latest?.recommendation?.serviceModel??"PaaS",note:"Latest workload recommendation",icon:Cloud},
  {label:"Estimated monthly cost",value:latest?.cheapest?`₹${Math.round(latest.cheapest.breakdown.total).toLocaleString("en-IN")}`:"₹—",note:"Cheapest feasible option",icon:IndianRupee},
  {label:"Scaling efficiency",value:latest?.scaling?`₹${Math.round(latest.scaling.savings).toLocaleString("en-IN")}`:"₹—",note:"Potential monthly savings",icon:Scale},
 ];
 const costData=latest?.costs?.map((o:any)=>({name:o.name,value:o.breakdown.total}))??[{name:"On-demand",value:0},{name:"Reserved",value:0},{name:"PaaS",value:0},{name:"SaaS",value:0},{name:"On-premise",value:0}];
 const distribution=[{name:"IaaS",value:scenarios.filter(s=>s.result?.recommendation?.serviceModel==="IaaS").length},{name:"PaaS",value:scenarios.filter(s=>s.result?.recommendation?.serviceModel==="PaaS").length},{name:"SaaS",value:scenarios.filter(s=>s.result?.recommendation?.serviceModel==="SaaS").length}];
 return <>
  <div className="section-head"><div><h2>Cloud overview</h2><p>Make Smarter Cloud Decisions.</p></div><Link className="button" href="/analyzer"><Plus size={16}/>New workload</Link></div>
  <div className="grid grid-4">{metrics.map((m)=>{const Icon=m.icon;return <div className="card" key={m.label}><div style={{display:"flex",justifyContent:"space-between"}}><span className="metric-label">{m.label}</span><Icon size={18} color="#4f46e5"/></div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></div>})}</div>
  <div className="grid grid-2" style={{marginTop:"16px"}}>
   <div className="card"><h3>Monthly cost comparison</h3><div style={{height:"280px",marginTop:"12px"}}><ResponsiveContainer width="100%" height="100%"><BarChart data={costData}><CartesianGrid strokeDasharray="3 3" stroke="#e8edf5"/><XAxis dataKey="name" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/><Tooltip/><Bar dataKey="value" fill="#4f46e5" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
   <div className="card"><h3>Service model distribution</h3><div style={{height:"280px",marginTop:"12px"}}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={distribution} dataKey="value" nameKey="name" innerRadius={65} outerRadius={95} paddingAngle={4}>{distribution.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div></div>
  </div>
  <div className="grid grid-2" style={{marginTop:"16px"}}>
   <div className="card"><div style={{display:"flex",justifyContent:"space-between"}}><h3>Recent scenarios</h3><Link href="/scenarios" className="metric-label">View all</Link></div>{scenarios.length?<div className="table-wrap" style={{marginTop:"12px"}}><table className="table"><thead><tr><th>Application</th><th>Model</th><th>Cost</th></tr></thead><tbody>{scenarios.slice(0,5).map(s=><tr key={s.id}><td><Link href={`/scenario/${s.id}`}><strong>{s.applicationName}</strong></Link></td><td>{s.result?.recommendation?.serviceModel??"—"}</td><td>{s.result?.cheapest?`₹${Math.round(s.result.cheapest.breakdown.total).toLocaleString("en-IN")}`:"—"}</td></tr>)}</tbody></table></div>:<div className="empty"><div><strong>No saved scenarios yet</strong><Link className="button" href="/analyzer">Analyze a workload</Link></div></div>}</div>
   <div className="card"><h3>Quick actions</h3><div style={{display:"grid",gap:"10px",marginTop:"12px"}}><Link className="button" href="/analyzer"><Plus size={16}/>Create new workload</Link><Link className="button secondary" href="/simulator"><Activity size={16}/>Open scaling simulator</Link></div></div>
  </div>
 </>;
}
