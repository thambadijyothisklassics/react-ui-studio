import {useState} from 'react';
import './design2.css';
export default function Design() {
 const [show,setShow]=useState(false); const [message,setMessage]=useState('');
 return <section className="registration2"><div className="registration2-art"><span>✦ STUDIO</span><h2>Your next chapter starts here.</h2><p>A better digital experience, designed for you.</p></div><form onSubmit={e=>{e.preventDefault();setMessage('Demo only — no account data was sent.')}}><small>GET STARTED</small><h2>Create your account</h2><p>Join our community today.</p><label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label><label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Password<input type={show?"text":"password"} name="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" /></label><label className="registration2-check"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)}/> Show password</label><button type="submit">Create account →</button><p role="status">{message}</p></form></section>;
}
