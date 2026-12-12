import {useState} from "react";
import "./design1.css";
const base = import.meta.env.BASE_URL + "images/";
export default function Design(){
 const [open,setOpen]=useState(false);
 return (<section className="arch"><div><small>ARCHITECTURE — INTERIORS — LANDSCAPES</small><h1>Spaces<br/>That Inspire</h1><p>We design meaningful spaces that blend architecture, nature and modern living.</p><button onClick={()=>setOpen(!open)}>Explore our work →</button>{open && <p>Featured project: The Horizon Villa</p>}</div><aside><img src={base+"architecture-project.png"}/><strong>The Horizon Villa</strong><span>250+ projects · 120+ clients</span></aside></section>);
}
