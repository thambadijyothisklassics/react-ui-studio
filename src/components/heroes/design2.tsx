import {useState} from "react";
import "./design2.css";
const base = import.meta.env.BASE_URL + "images/";
export default function Design(){
 const [open,setOpen]=useState(false);
 return (<section className="edu"><div className="edu-copy"><b>◉ myEdLink</b><small>Solusi Pembelajaran #1 di Indonesia</small><h1>Kuliah semakin mudah tanpa terkendala jarak dan waktu.</h1><p>Solusi platform Pembelajaran Jarak Jauh (PJJ) lengkap dengan video conference, kuis interaktif, serta terintegrasi oleh SIAKAD.</p><p>✓ Tenaga Pendidik　✓ Mahasiswa　✓ Orang Tua</p><button onClick={()=>setOpen(!open)}>Coba gratis! →</button>{open && <p>Welcome to the learning demo.</p>}<div className="edu-community"><img src={base+"edlink-avatars.png"}/> Bergabung bersama 1200+ mahasiswa</div></div><img className="edu-art" src={base+"edlink-visual.png"} alt="Learning community"/></section>);
}
