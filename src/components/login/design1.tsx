import {useState} from 'react';
import './design1.css';
export default function Design() {
 const [show,setShow]=useState(false); const [message,setMessage]=useState('');
 return <section className="login1"><div className="login1-art"><span>✦ STUDIO</span><h2>Good to see you again.</h2><p>A better digital experience, designed for you.</p></div><form onSubmit={e=>{e.preventDefault();setMessage('Demo only — no account data was sent.')}}><small>GET STARTED</small><h2>Welcome back</h2><p>Enter your details to continue.</p><label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Password<input type={show?"text":"password"} name="password" autoComplete="current-password" required minLength={8} placeholder="At least 8 characters" /></label><label className="login1-check"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)}/> Show password</label><button type="submit">Sign in →</button><p role="status">{message}</p></form></section>;
}
