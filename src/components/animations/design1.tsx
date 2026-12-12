import {useState} from "react";
import "./design1.css";
export default function Design(){
 const [open,setOpen]=useState(false);
 return (<section className="orbit-demo"><div className={open?"orbit paused":"orbit"}><i/><i/><i/></div><h2>Orbit Loader</h2><button onClick={()=>setOpen(!open)}>{open?"Resume":"Pause"}</button></section>);
}
