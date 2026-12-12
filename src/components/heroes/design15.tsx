import { useState } from "react";
import "./design15.css";
const base = `${import.meta.env.BASE_URL}images/heroes/`;
export default function HeroDesign15() {
 const [notice,setNotice]=useState("");
 const action=(label:string)=>setNotice(`${label} — UI preview`);
 return (<section className="h15"><img className="photo" src={base+"charity.png"} alt="Volunteers distributing food"/><nav><strong>♥ Brighter Tomorrow</strong><div><a href="#" onClick={e=>{e.preventDefault();action("Our Work");}}>Our Work</a><a href="#" onClick={e=>{e.preventDefault();action("Get Involved");}}>Get Involved</a><a href="#" onClick={e=>{e.preventDefault();action("About");}}>About</a><a href="#" onClick={e=>{e.preventDefault();action("Stories");}}>Stories</a><a href="#" onClick={e=>{e.preventDefault();action("Contact");}}>Contact</a></div><button type="button" onClick={()=>action("♡ Donate Now") }>♡ Donate Now</button></nav><div className="copy"><em>People Helping People —</em><h1>Stronger<br/> Communities<br/><span>Brighter Tomorrows</span></h1><p>We bring people, resources, and opportunities together<br/> to create lasting change in communities around the world.</p><div className="actions"><button onClick={()=>action("Donate Now")}>♥ Donate Now →</button><button onClick={()=>action("Volunteer With Us")}>Volunteer With Us →</button></div><div className="stats"><div><b>50K+</b><small>People Supported</small></div><div><b>120+</b><small>Community Programs</small></div><div><b>25+</b><small>Countries Reached</small></div></div></div><p className="notice" role="status">{notice}</p></section>);
}
