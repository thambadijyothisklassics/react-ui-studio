import { useState } from "react";
import "./design13.css";
const base = `${import.meta.env.BASE_URL}images/heroes/`;
export default function HeroDesign13() {
 const [notice,setNotice]=useState("");
 const action=(label:string)=>setNotice(`${label} — UI preview`);
 return (<section className="h13"><div className="panel"><nav><strong>untlip</strong><div><a href="#" onClick={e=>{e.preventDefault();action("Product");}}>Product</a><a href="#" onClick={e=>{e.preventDefault();action("Features");}}>Features</a><a href="#" onClick={e=>{e.preventDefault();action("Pricing");}}>Pricing</a><a href="#" onClick={e=>{e.preventDefault();action("Blog");}}>Blog</a></div><button type="button" onClick={()=>action("Log in") }>Log in</button></nav><div className="split"><div><small>✦ WE KEEP THE TERMS SIMPLE</small><h1>Our team's<br/> ideas on what<br/> to hunt.</h1></div><img src={base+"untlip.png"} alt="Illustrated community member"/></div><div className="bottom split"><div><small>BUG HUNTER COMMUNITY</small><h2>Grow with the<br/> community.</h2></div><div><p>Use Bug Hunter to access top tips, start your bug hunting learning or simply brush up on your skills.</p><button onClick={()=>action("Unlock All Features")}>Unlock All Features →</button></div></div></div><p className="notice" role="status">{notice}</p></section>);
}
