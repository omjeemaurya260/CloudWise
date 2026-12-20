"use client";
import { useEffect,useState } from "react";
import { AlertTriangle,CheckCircle2 } from "lucide-react";
export default function RecommendationsPage(){
 const [result,setResult]=useState<any>(null);
 useEffect(()=>{const raw=sessionStorage.getItem("cloudwise:last-estimate");if(raw)setResult(JSON.parse(raw))},[]);
 if(!result)return <div className="card empty"><div><strong>No recommendation yet</strong><p>Run the workload analyzer to generate one.</p><a className="button" href="/analyzer">Open analyzer</a></div></div>;
 const r=result.recommendation;
 return <><div className="section-head"><div><h2>Cloud recommendation</h2><p>Transparent, rule-based decisions for your workload.</p></div></div><div className="grid grid-2"><div className="card"><span className="metric-label">Service model</span><div className="metric-value">{r.serviceModel}</div><h3 style={{marginTop:"18px"}}>Advantages</h3>{r.advantages.map((v:string)=><p key={v} style={{color:"var(--muted)"}}><CheckCircle2 size={14} style={{display:"inline",marginRight:"6px",color:"#16a34a"}}/> {v}</p>)}</div><div className="card"><span className="metric-label">Deployment model</span><div className="metric-value" style={{fontSize:"21px"}}>{r.deploymentModel}</div><h3 style={{marginTop:"18px"}}>Disadvantages</h3>{r.disadvantages.map((v:string)=><p key={v} style={{color:"var(--muted)"}}><AlertTriangle size={14} style={{display:"inline",marginRight:"6px",color:"#d97706"}}/> {v}</p>)}</div></div><div className="card" style={{marginTop:"16px"}}><h3>Why this was selected</h3>{r.triggeredRules.map((v:string)=><p key={v} style={{color:"var(--muted)"}}>{v}</p>)}<p><strong>Alternatives:</strong> {r.alternatives.join(", ")}</p></div></>;
}
