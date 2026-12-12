import {useState} from "react";
import "./design1.css";
const base = import.meta.env.BASE_URL + "images/";
export default function Design(){
 const [open,setOpen]=useState(false);
 return (<section className="product-demo"><article><img src={base+"salad.png"} alt="Fresh salad"/><small>FRESH & HEALTHY</small><h2>Garden Salad</h2><p>Fresh greens, grilled chicken and seasonal vegetables.</p><strong>$12.50</strong><button onClick={()=>setOpen(!open)}>{open?"Added ✓":"Add to cart +"}</button></article></section>);
}
