"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { Trash2 } from "lucide-react";
export default function ScenariosPage(){
 const [scenarios,setScenarios]=useState<any[]>([]);
 const load=()=>fetch("/api/scenarios").then(r=>r.json()).then(setScenarios).catch(()=>setScenarios([]));
 useEffect(()=>{load()},[]);
 const remove=async(id:string)=>{if(!confirm("Delete this scenario?"))return;await fetch(`/api/scenarios/${id}`,{method:"DELETE"});load()};
 return <><div className="section-head"><div><h2>Saved scenarios</h2><p>Persistent workload and result records.</p></div><Link className="button" href="/analyzer">New scenario</Link></div><div className="card">{scenarios.length?<div className="table-wrap"><table className="table"><thead><tr><th>Application</th><th>Users</th><th>Storage</th><th>Service</th><th>Deployment</th><th>Monthly cost</th><th></th></tr></thead><tbody>{scenarios.map(s=><tr key={s.id}><td><Link href={`/scenario/${s.id}`}><strong>{s.applicationName}</strong></Link></td><td>{s.data.users}</td><td>{s.data.storageGB} GB</td><td>{s.result?.recommendation?.serviceModel??"—"}</td><td>{s.result?.recommendation?.deploymentModel??"—"}</td><td>{s.result?.cheapest?`₹${Math.round(s.result.cheapest.breakdown.total).toLocaleString("en-IN")}`:"—"}</td><td><button className="icon-button" aria-label="Delete" onClick={()=>remove(s.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div>:<div className="empty"><div><strong>No scenarios saved</strong><p>Configure a database URL and save an analyzed workload.</p></div></div>}</div></>;
}
