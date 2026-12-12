import { useState } from "react";
import "./design16.css";
const base = `${import.meta.env.BASE_URL}images/heroes/`;
export default function HeroDesign16() {
 const [notice,setNotice]=useState("");
 const action=(label:string)=>setNotice(`${label} — UI preview`);
 return (<section className="h16"><img className="side left" src={base+"purespace-left.png"} alt="Professional cleaner"/><img className="side right" src={base+"purespace-right.png"} alt="Clean green living room"/><nav><strong>◒ PureSpace</strong><div><a href="#" onClick={e=>{e.preventDefault();action("Home");}}>Home</a><a href="#" onClick={e=>{e.preventDefault();action("Services");}}>Services</a><a href="#" onClick={e=>{e.preventDefault();action("About");}}>About</a><a href="#" onClick={e=>{e.preventDefault();action("Reviews");}}>Reviews</a><a href="#" onClick={e=>{e.preventDefault();action("Contact");}}>Contact</a></div><button type="button" onClick={()=>action("Get a Free Quote →") }>Get a Free Quote →</button></nav><div className="copy"><small>PROFESSIONAL CLEANING SERVICES</small><h1>CLEAN SPACES<br/><span>HEALTHY LIVES</span></h1><em>A cleaner home. A fresher mind.</em><p>Reliable, eco-friendly cleaning services<br/> for your home and office.</p><button onClick={()=>action("Get a Free Quote")}>Get a Free Quote →</button><div className="features">{["Eco-Friendly Products","Trusted & Insured","Residential & Commercial","100% Satisfaction Guarantee"].map((s,i)=><div key={s}><b>{["♧","◇","⌂","✧"][i]}</b><small>{s}</small></div>)}</div></div><p className="notice" role="status">{notice}</p></section>);
}
