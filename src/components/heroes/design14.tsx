import { useState } from "react";
import "./design14.css";
const base = `${import.meta.env.BASE_URL}images/heroes/`;
export default function HeroDesign14() {
 const [notice,setNotice]=useState("");
 const action=(label:string)=>setNotice(`${label} — UI preview`);
 return (<section className="h14"><div className="panel"><nav><strong>📖 Learn Hub</strong><div><a href="#" onClick={e=>{e.preventDefault();action("Home");}}>Home</a><a href="#" onClick={e=>{e.preventDefault();action("About");}}>About</a><a href="#" onClick={e=>{e.preventDefault();action("Courses");}}>Courses</a><a href="#" onClick={e=>{e.preventDefault();action("Page");}}>Page</a><a href="#" onClick={e=>{e.preventDefault();action("Blog");}}>Blog</a></div><button type="button" onClick={()=>action("Sign Up ↗") }>Sign Up ↗</button></nav><div className="split"><div><div className="intro"><small>Online Platform</small><h1>Start Your Learning Journey Today</h1><p>Join a vibrant community of learners and transform your aspirations into achievements, starting today.</p><button onClick={()=>action("Get Started")}>Get Started ↗</button></div><div className="stats"><div><b>20+　108k+　723+</b><p>Partners　Students　Instructor</p></div><div><b>4.9 <span>★★★★★</span></b><p>100k+ Student Reviews</p></div></div></div><img src={base+"learnhub.png"} alt="Smiling student holding books"/></div><h2>Trusted Company</h2><div className="brands">Google　 zoom　 Slack　 coursera　 facebook　 Udemy　 Dropbox</div></div><p className="notice" role="status">{notice}</p></section>);
}
