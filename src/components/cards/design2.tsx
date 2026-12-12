import {useState} from "react";
import "./design2.css";
const base = import.meta.env.BASE_URL + "images/";
export default function Design(){
 const [open,setOpen]=useState(false);
 return (<section className="service-demo"><article><img src={base+"cleaning-hero.png"} alt="Home cleaning"/><div><small>HOME SERVICES</small><h2>Professional Cleaning</h2><p>A cleaner home, a happier you.</p><button onClick={()=>setOpen(!open)}>{open?"Request selected ✓":"Book a cleaning →"}</button></div></article></section>);
}
