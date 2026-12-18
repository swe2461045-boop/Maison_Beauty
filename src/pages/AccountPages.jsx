import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useContext } from 'react';
import { services, money } from '../data';
import { createContext } from 'react';
import { useState } from 'react';

// Захиалгын мэдээллийг үндсэн App-ийн Store Context-оос props хэлбэрээр авна.
export function Dashboard() {
  const { user, logout, updateUser } = useAuth(); const navigate = useNavigate();
  const [form,setForm]=useState({name:user.name||'',phone:user.phone||'',email:user.email||''}); const [notice,setNotice]=useState('');
  const leave = () => { logout(); navigate('/'); };
  const save = e => { e.preventDefault(); const result=updateUser(user.id,{name:form.name.trim(),phone:form.phone.trim(),email:form.email.trim().toLowerCase()}); setNotice(result.success?'Мэдээлэл амжилттай хадгалагдлаа.':result.message); };
  return <main className="account-wrap"><div className="account-welcome"><div><span className="auth-kicker">MY MAISON · PERSONAL SPACE</span><h1>Тавтай морил, <em>{user.name}</em></h1><p>Таны захиалга болон хувийн мэдээлэл нэг дор.</p></div><div className="account-avatar">{(user.name||'M').slice(0,1).toUpperCase()}</div></div><div className="account-dashboard-grid"><section className="account-card"><h2>Хувийн мэдээлэл</h2>{notice&&<p role="status" className="auth-success">{notice}</p>}<form className="profile-form" onSubmit={save}><label>Овог нэр<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Имэйл<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Утас<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><button className="auth-submit">Мэдээлэл хадгалах</button></form></section><section className="account-card account-quick-links"><h2>Миний боломжууд</h2><Link to="/booking">Шинэ цаг захиалах <span>→</span></Link><Link to="/my-bookings">Захиалгын түүх харах <span>→</span></Link><button onClick={leave}>Системээс гарах <span>↗</span></button></section></div></main>;
}
export function StaffDashboard({ bookings = [] }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const assigned = bookings.filter(b => !b.specialist || b.specialist === user.name);
  return <main style={wrap}><h1>Ажилтны самбар</h1><p>Сайн байна уу, {user.name}. Танд хуваарилагдсан захиалгын мэдээлэл.</p><section style={card}><h2>Хуваарилагдсан захиалга: {assigned.length}</h2>{assigned.slice(0,12).map(b=><p key={b.id}>{b.date} · {b.time} — {b.customer} — {b.service} ({b.status})</p>)}{!assigned.length && <p>Одоогоор танд хуваарилагдсан захиалга алга.</p>}</section><button style={linkBtn} onClick={()=>{logout();navigate('/')}}>Системээс гарах</button></main>;
}
export function MyBookings({ bookings = [], setBookings }) {
  const { user } = useAuth();
  const mine = bookings.filter(b => b.phone === user.phone || b.customer === user.name);
  const cancelBooking = (id) => {
    if (!window.confirm('Энэ захиалгыг цуцлах уу?')) return;
    setBookings?.(current => current.map(item => item.id === id && item.status === 'Хүлээгдэж буй' ? { ...item, status: 'Цуцалсан' } : item));
  };
  return <main className="account-wrap"><h1>Миний захиалгууд</h1><p>{user.name}</p><section className="account-card">{mine.map(b=><article key={b.id} className="account-booking"><div><b>{b.service}</b><p>{b.date} · {b.time} · {b.specialist}</p><p>{money(b.price)} · <span className={'status '+(b.status==='Баталгаажсан'?'confirmed':b.status==='Цуцалсан'?'cancelled':'pending')}>{b.status}</span></p></div>{b.status === 'Хүлээгдэж буй' && <button className="account-cancel" onClick={()=>cancelBooking(b.id)}>Захиалга цуцлах</button>}</article>)}{!mine.length && <p>Таны бүртгэлтэй захиалга одоогоор алга байна. <Link to="/booking">Цаг захиалах</Link></p>}</section><Link to="/dashboard">← Самбар руу буцах</Link></main>;
}
const wrap={maxWidth:900,margin:'55px auto',padding:'0 22px',minHeight:'48vh'};
const card={background:'#fff',border:'1px solid #eee7e2',borderRadius:16,padding:24,margin:'22px 0'};
const linkBtn={display:'inline-block',padding:'12px 18px',border:0,borderRadius:10,background:'#8a6256',color:'#fff',textDecoration:'none',cursor:'pointer',font:'inherit'};
