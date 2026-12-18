import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Flower2, LayoutDashboard, Menu, Phone, Scissors, Sparkles, Users, X, Trash2, CheckCircle2, Instagram, MapPin, Home as HomeIcon, CreditCard, Wallet, Calculator, Sun, Moon, UserRound, Mail, BriefcaseBusiness, Pencil, Plus, Save, ShieldCheck } from 'lucide-react';
import { services, specialists, initialBookings, money } from './data';
import { APP_CONFIG, BOOKING_TIMES, BOOKING_STATUSES } from './config';
import { safeReadStorage, safeWriteStorage, validateBooking } from './utils/booking';
import ServiceExplorer from './components/ServiceExplorer';
import { Login, Register } from './pages/AuthPages';
import { Dashboard, MyBookings, StaffDashboard } from './pages/AccountPages';
import { AuthProvider, useAuth } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import { createBookingId, getLocalDate } from './utils/booking';

const Store = createContext(null);
const useStore = () => useContext(Store);


function AppContent() {
  const [bookings, setBookings] = useState(() => safeReadStorage(APP_CONFIG.bookingStorageKey, initialBookings));
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('maison-theme') || 'light'; } catch { return 'light'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('maison-theme', theme); } catch {}
  }, [theme]);
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark');
  useEffect(() => { safeWriteStorage(APP_CONFIG.bookingStorageKey, bookings); }, [bookings]);
  const value = useMemo(() => ({ bookings, setBookings }), [bookings]);
  return <AuthProvider><Store.Provider value={value}>
    <div className="app-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} theme={theme} toggleTheme={toggleTheme}/>
      <SideDrawer open={menuOpen} onClose={()=>setMenuOpen(false)} theme={theme} toggleTheme={toggleTheme}/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/booking" element={<Booking/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<ProtectedRoute><RoleRoute allowedRoles={['customer','staff','admin']}><Dashboard/></RoleRoute></ProtectedRoute>}/>
        <Route path="/my-bookings" element={<ProtectedRoute><RoleRoute allowedRoles={['customer']}><MyBookings bookings={bookings} setBookings={setBookings}/></RoleRoute></ProtectedRoute>}/>
        <Route path="/staff" element={<ProtectedRoute><RoleRoute allowedRoles={['staff','admin']}><StaffDashboard bookings={bookings}/></RoleRoute></ProtectedRoute>}/>
        <Route path="/admin" element={<ProtectedRoute><RoleRoute allowedRoles={['admin']}><Admin/></RoleRoute></ProtectedRoute>}/>
        <Route path="*" element={<Home/>}/>
      </Routes>
      <Footer/>
    </div>
  </Store.Provider></AuthProvider>;
}

function Header({menuOpen,setMenuOpen,theme,toggleTheme}) {
  return <header className="header">
    <NavLink to="/" className="brand" onClick={()=>setMenuOpen(false)}><span className="brand-mark"><Flower2 size={21}/></span><span>MAISON <i>BEAUTY</i><small>BEAUTY STUDIO</small></span></NavLink>
    <button className="mobile-menu sidebar-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Хажуугийн цэс нээх" aria-expanded={menuOpen}><Menu size={21}/><span>Цэс</span></button>
    <nav className="nav">
      <NavLink to="/#services" onClick={()=>setMenuOpen(false)}>Үйлчилгээ</NavLink><NavLink to="/#team" onClick={()=>setMenuOpen(false)}>Мэргэжилтнүүд</NavLink><NavLink to="/#about" onClick={()=>setMenuOpen(false)}>Бидний тухай</NavLink>
      <NavLink to="/login" onClick={()=>setMenuOpen(false)}>Нэвтрэх</NavLink><NavLink to="/dashboard" onClick={()=>setMenuOpen(false)}>Миний хэсэг</NavLink><NavLink to="/admin" onClick={()=>setMenuOpen(false)}>Админ</NavLink>
      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Гэрэлтэй горим" : "Харанхуй горим"} title={theme === "dark" ? "Гэрэлтэй горим" : "Харанхуй горим"}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}<span>{theme === "dark" ? "Light" : "Dark"}</span></button><NavLink className="nav-cta" to="/booking" onClick={()=>setMenuOpen(false)}>Цаг захиалах <ArrowRight size={16}/></NavLink>
    </nav>
  </header>;
}

function SideDrawer({open,onClose,theme,toggleTheme}) {
  return <>
    {open && <button className="drawer-scrim" aria-label="Цэс хаах" onClick={onClose}/>}
    <aside className={`site-drawer ${open?'is-open':''}`} aria-hidden={!open}>
      <div className="drawer-head"><div className="brand"><span className="brand-mark"><Flower2 size={21}/></span><span>MAISON <i>BEAUTY</i><small>BEAUTY STUDIO</small></span></div><button className="drawer-close" onClick={onClose} aria-label="Хаах"><X/></button></div>
      <div className="drawer-caption">ҮНДСЭН ЦЭС</div><button className="drawer-theme-toggle" type="button" onClick={toggleTheme}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>} {theme === "dark" ? "Гэрэлтэй горим" : "Харанхуй горим"}</button>
      <NavLink to="/" onClick={onClose}><HomeIcon size={18}/> Нүүр хуудас</NavLink>
      <NavLink to="/#services" onClick={onClose}><Sparkles size={18}/> Үйлчилгээнүүд</NavLink>
      <NavLink to="/#team" onClick={onClose}><Users size={18}/> Мэргэжилтнүүд</NavLink>
      <NavLink to="/booking" onClick={onClose}><CalendarDays size={18}/> Цаг захиалга</NavLink>
      <NavLink to="/login" onClick={onClose}><LayoutDashboard size={18}/> Нэвтрэх</NavLink>
      <NavLink to="/dashboard" onClick={onClose}><Users size={18}/> Миний хэсэг</NavLink>
      <NavLink to="/admin" onClick={onClose}><LayoutDashboard size={18}/> Админ самбар</NavLink>
      <div className="drawer-promo"><span><CreditCard size={18}/></span><b>Төлбөрөө урьдчилан тооцоолоорой</b><p>Үйлчилгээгээ сонгоод нийт үнийн дүнгээ шууд харах боломжтой.</p><NavLink to="/booking" onClick={onClose}>Тооцоолох <ArrowRight size={15}/></NavLink></div>
      <div className="drawer-foot"><span><MapPin size={14}/> Улаанбаатар хот</span><span><Phone size={14}/> +976 7700 1122</span></div>
    </aside>
  </>;
}

function Home() {
  return <main className="home-layout">
    <aside className="home-sidebar">
      <div className="home-side-brand"><span className="brand-mark"><Flower2 size={19}/></span><b>MAISON<br/><i>BEAUTY</i></b></div>
      <small>EXPLORE</small>
      <a className="home-side-link active" href="#home-top"><HomeIcon size={17}/> Нүүр хуудас</a>
      <a className="home-side-link" href="#services"><Sparkles size={17}/> Үйлчилгээнүүд</a>
      <a className="home-side-link" href="#team"><Users size={17}/> Мэргэжилтнүүд</a>
      <a className="home-side-link" href="#about"><Flower2 size={17}/> Бидний тухай</a>
      <div className="home-side-spacer"/>
      <NavLink className="home-side-book" to="/booking"><CalendarDays size={17}/> Цаг захиалах <ArrowRight size={15}/></NavLink>
      <NavLink className="home-side-account" to="/login"><UserRound size={16}/> Нэвтрэх / Бүртгүүлэх</NavLink>
      <div className="home-side-contact"><span><MapPin size={13}/> Улаанбаатар</span><span><Phone size={13}/> 7700 1122</span></div>
    </aside>
    <div className="home-content">
    <div id="home-top"/>
    <section className="hero">
      <div className="hero-copy reveal">
        <div className="eyebrow"><span/> YOUR BEAUTY, OUR PASSION</div>
        <h1>Өөртөө цаг<br/>гаргах <em>цаг.</em></h1>
        <p>Таны гоо сайхан, өөртөө итгэх итгэлийг нэмэх мэргэжлийн үйлчилгээ. Өөрт тохирсон үйлчилгээгээ сонгоод цагаа онлайнаар захиалаарай.</p>
        <div className="hero-actions"><NavLink className="btn primary" to="/booking">Цаг захиалах <ArrowRight size={17}/></NavLink><a className="text-link" href="#services">Үйлчилгээ үзэх <ArrowRight size={16}/></a></div>
        <div className="hero-meta"><div><strong>4.9/5</strong><span>Үйлчлүүлэгчдийн үнэлгээ</span></div><div className="meta-line"/><div><strong>1,200+</strong><span>Сэтгэл хангалуун үйлчлүүлэгч</span></div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-image" role="img" aria-label="Гоо сайхны салон"><div className="image-caption">MAISON BEAUTY STUDIO <span>— ULAANBAATAR</span></div></div>
        <div className="floating-note"><span className="note-icon"><Sparkles size={18}/></span><div><b>Таны мөч.</b><small>Таны гоо сайхан.</small></div></div>
        <div className="round-stamp">BEAUTY<br/>BEGINS<br/>WITH YOU</div>
      </div>
    </section>
    <section className="trust-strip"><span>✦ МЭРГЭЖЛИЙН ҮЙЛЧИЛГЭЭ</span><span>✦ ЧАНАРТАЙ БҮТЭЭГДЭХҮҮН</span><span>✦ ТАВ ТУХТАЙ ОРЧИН</span><span>✦ ЦАГИЙН УЯН ХАТАН БАЙДАЛ</span></section>
    <section className="section services-section" id="services">
      <div className="section-heading"><div><div className="eyebrow">OUR SERVICES</div><h2>Танд зориулсан<br/><em>үйлчилгээ.</em></h2></div><p>Өдөр тутмын арчилгаанаас онцгой өдрийн төгс төрх хүртэл — өөртөө тохирох үйлчилгээгээ сонгоорой.</p></div>
      <ServiceExplorer />
    </section>
    <section className="team-section" id="team"><div className="section-heading"><div><div className="eyebrow">MEET OUR EXPERTS</div><h2>Таны гоо сайхны<br/><em>мэргэжилтнүүд.</em></h2></div><p>Туршлагатай, ур чадвартай хамт олон таны хүссэн үр дүнг бүтээнэ.</p></div>
      <div className="team-grid">{specialists.map((p,i)=><div className="person-card" key={p.id}><div className={'person-photo photo-'+i}><span>{p.initials}</span></div><div className="person-info"><div><h3>{p.name}</h3><p>{p.role}</p></div><span className="rating">★ {p.rating}</span></div></div>)}</div>
    </section>
    <section className="about-banner" id="about"><div className="about-icon"><Flower2 size={32}/></div><div><div className="eyebrow">A LITTLE ABOUT US</div><h2>Гоо сайхан бол<br/><em>өөртөө өгөх бэлэг.</em></h2><p>Maison Beauty Studio — таныг тайвшруулж, өөртөө итгэх итгэлийг тань гэрэлтүүлэх орон зай.</p></div><NavLink className="btn light" to="/booking">Өнөөдөр цаг авах <ArrowRight size={17}/></NavLink></section>
    </div>
  </main>;
}
function Booking() {
  const {bookings,setBookings}=useStore(), navigate=useNavigate();
  const [service,setService]=useState(''), [person,setPerson]=useState(''), [date,setDate]=useState(''), [time,setTime]=useState(''), [name,setName]=useState(''), [phone,setPhone]=useState(''), [done,setDone]=useState(false), [extras,setExtras]=useState([]), [payment,setPayment]=useState('Бэлнээр');
  const chosen=services.find(s=>s.name===service);
  const extraOptions=[{id:'mask',name:'Тэжээлийн маск',price:18000},{id:'care',name:'Нэмэлт арчилгаа',price:25000},{id:'design',name:'Дизайн / чимэглэл',price:12000}];
  const extraTotal=extraOptions.filter(x=>extras.includes(x.id)).reduce((sum,x)=>sum+x.price,0);
  const subtotal=(chosen?.price||0)+extraTotal;
  const discount=subtotal>=APP_CONFIG.discountThreshold?Math.round(subtotal*APP_CONFIG.discountRate):0;
  const total=subtotal-discount;
  const deposit=Math.round(total*APP_CONFIG.depositRate);
  const times = BOOKING_TIMES;
  const unavailable=bookings.filter(b=>b.date===date && b.specialist===person && b.status !== 'Цуцалсан').map(b=>b.time);
  const [formError, setFormError] = useState('');
  const [bookingId, setBookingId] = useState('');
  const submit=e=>{e.preventDefault();const error=validateBooking({service:chosen?.name,person,date,time,name,phone},bookings);if(error){setFormError(error);return;}setFormError('');const id=createBookingId();setBookingId(id);setBookings(current=>[{id,customer:name.trim(),phone,service,specialist:person,date,time,status:'Хүлээгдэж буй',price:total,payment},...current]);setDone(true);};
  if(done)return <main className="booking-wrap"><div className="success-card"><div className="success-icon"><Check size={34}/></div><div className="eyebrow">BOOKING RECEIVED</div><h1>Захиалга<br/><em>амжилттай!</em></h1><p>Таны хүсэлтийг хүлээн авлаа. Салон захиалгыг баталгаажуулсны дараа тантай холбогдоно.</p><div className="receipt"><div><span>Үйлчилгээ</span><b>{service}</b></div><div><span>Мэргэжилтэн</span><b>{person}</b></div><div><span>Огноо, цаг</span><b>{date} · {time}</b></div><div><span>Төлбөр</span><b>{money(total)} · {payment}</b></div><div><span>Захиалгын дугаар</span><b>{bookingId}</b></div></div><button className="btn primary full" onClick={()=>navigate('/')}>Нүүр хуудас руу буцах <ArrowRight size={17}/></button></div></main>;
  return <main className="booking-wrap"><div className="booking-intro"><div className="eyebrow">BOOK YOUR MOMENT</div><h1>Цагаа <em>захиалах.</em></h1><p>Доорх мэдээллийг бөглөөд өөртөө зориулсан цагийг баталгаажуулаарай.</p><div className="booking-help"><Phone size={17}/><span>Асуух зүйл байвал: <b>{APP_CONFIG.phone}</b></span></div></div>
    <form className="booking-form" onSubmit={submit}>
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <div className="form-step"><span>01</span><div><h3>Үйлчилгээ сонгох</h3><p>Танд хэрэгтэй үйлчилгээг сонгоно уу.</p></div></div>
      <div className="choice-grid">{services.map(s=><button type="button" key={s.id} className={service===s.name?'choice selected':'choice'} onClick={()=>setService(s.name)}><span>{s.icon}</span><b>{s.name}</b><small>{s.duration} мин · {money(s.price)}</small></button>)}</div>
      <div className="form-divider"/>
      <div className="form-step"><span>02</span><div><h3>Мэргэжилтэн сонгох</h3><p>Үйлчилгээгээ хэнээр хийлгэх вэ?</p></div></div>
      <div className="select-wrap"><select value={person} onChange={e=>setPerson(e.target.value)} required><option value="">Мэргэжилтэн сонгох</option>{specialists.map(p=><option key={p.id} value={p.name}>{p.name} — {p.role}</option>)}</select><ChevronDown size={17}/></div>
      <div className="form-divider"/>
      <div className="form-step"><span>03</span><div><h3>Өдөр, цаг сонгох</h3><p>Танд тохиромжтой өдөр болон сул цагаа сонгоно уу.</p></div></div>
      <label className="field-label">Огноо<input type="date" min={getLocalDate()} value={date} onChange={e=>{setDate(e.target.value);setTime('')}} required/></label>
      <label className="field-label">Боломжит цаг</label><div className="time-grid">{times.map(t=><button type="button" key={t} disabled={!date||unavailable.includes(t)} className={time===t?'time-slot active':'time-slot'} onClick={()=>setTime(t)}>{t}</button>)}</div>
      <div className="form-divider"/>
      <div className="form-step"><span>04</span><div><h3>Таны мэдээлэл</h3><p>Захиалгыг баталгаажуулахад ашиглана.</p></div></div>
      <div className="input-grid"><label className="field-label">Овог, нэр<input value={name} onChange={e=>setName(e.target.value)} placeholder="Таны нэр" required/></label><label className="field-label">Утасны дугаар<input value={phone} onChange={e=>setPhone(e.target.value.replace(/[^0-9]/g,''))} placeholder="99112233" minLength="8" maxLength="8" required/></label></div>
      {chosen&&<section className="calculator-card">
        <div className="calculator-title"><span className="calculator-icon"><Calculator size={18}/></span><div><b>Төлбөрийн тооцоолуур</b><small>Нэмэлт үйлчилгээг сонгоод үнийг шинэчлээрэй</small></div></div>
        <div className="extras-list">{extraOptions.map(x=><label className="extra-option" key={x.id}><input type="checkbox" checked={extras.includes(x.id)} onChange={e=>setExtras(e.target.checked?[...extras,x.id]:extras.filter(id=>id!==x.id))}/><span>{x.name}</span><b>+{money(x.price)}</b></label>)}</div>
        <div className="calc-lines"><div><span>Үндсэн үйлчилгээ</span><b>{money(chosen.price)}</b></div><div><span>Нэмэлт үйлчилгээ</span><b>{money(extraTotal)}</b></div><div><span>Хөнгөлөлт {discount>0?'(10%)':'(150,000₮-өөс дээш)'}</span><b className="discount-value">−{money(discount)}</b></div></div>
        <div className="calc-grand"><span>Төлөх нийт дүн</span><strong>{money(total)}</strong></div>
        <div className="deposit-row"><span><Wallet size={15}/> Урьдчилгаа (30%)</span><b>{money(deposit)}</b></div>
        <div className="payment-choice"><span>Төлбөрийн хэлбэр</span><div><label><input type="radio" name="payment" checked={payment==='Бэлнээр'} onChange={()=>setPayment('Бэлнээр')}/> Бэлнээр</label><label><input type="radio" name="payment" checked={payment==='Картаар'} onChange={()=>setPayment('Картаар')}/> Картаар</label></div></div>
      </section>}
      <button className="btn primary full" type="submit">Захиалга илгээх <ArrowRight size={17}/></button>
      <p className="form-note">* Захиалга илгээсний дараа салон баталгаажуулна.</p>
    </form>
  </main>;
}

function Admin() {
  const {bookings,setBookings}=useStore();
  const {users, updateUser, createStaff}=useAuth();
  const [filter,setFilter]=useState('Бүгд');
  const [tab,setTab]=useState('Захиалгууд');
  const [selectedStaff,setSelectedStaff]=useState(null);
  const [notice,setNotice]=useState('');
  const [staffForm,setStaffForm]=useState({name:'',email:'',phone:'',password:'123456',specialty:'',experience:'',bio:''});
  const [editing,setEditing]=useState(false);
  const staff=users.filter(u=>u.role==='staff');
  const visible=bookings.filter(b=>filter==='Бүгд'||b.status===filter);
  const revenue=bookings.filter(b=>b.status==='Баталгаажсан').reduce((a,b)=>a+b.price,0);
  const update=(id,status)=>{if(!BOOKING_STATUSES.includes(status))return;setBookings(current=>current.map(b=>b.id===id?{...b,status}:b));};
  const remove=id=>{if(window.confirm('Энэ захиалгыг устгах уу?'))setBookings(current=>current.filter(b=>b.id!==id));};
  const beginEdit = person => { setSelectedStaff(person.id); setStaffForm({name:person.name||'',email:person.email||'',phone:person.phone||'',password:person.password||'123456',specialty:person.specialty||person.title||'',experience:person.experience||'',bio:person.bio||''}); setEditing(true); setNotice(''); };
  const saveStaff = e => { e.preventDefault(); if(editing && selectedStaff){ const result=updateUser(selectedStaff,{name:staffForm.name.trim(),email:staffForm.email.trim().toLowerCase(),phone:staffForm.phone.trim(),password:staffForm.password,specialty:staffForm.specialty.trim(),experience:staffForm.experience.trim(),bio:staffForm.bio.trim()}); if(!result.success){setNotice(result.message);return;} setNotice('Ажилтны мэдээлэл шинэчлэгдлээ.'); } else { const result=createStaff(staffForm); if(!result.success){setNotice(result.message);return;} setNotice('Шинэ ажилтан амжилттай нэмэгдлээ.'); } setEditing(false); setSelectedStaff(null); };
  const changeStaffStatus = person => updateUser(person.id,{active:person.active===false?true:false});
  return <main className="admin-wrap"><aside className="admin-side"><div className="admin-logo"><span className="brand-mark"><Flower2/></span><b>MAISON <i>ADMIN</i></b></div><small>WORKSPACE</small><button className={tab==='Захиалгууд'?'side-link active':'side-link'} onClick={()=>setTab('Захиалгууд')}><CalendarDays size={17}/> Захиалгууд</button><button className={tab==='Үйлчилгээ'?'side-link active':'side-link'} onClick={()=>setTab('Үйлчилгээ')}><Scissors size={17}/> Үйлчилгээ</button><button className={tab==='Ажилтнууд'?'side-link active':'side-link'} onClick={()=>{setTab('Ажилтнууд');setEditing(false);}}><Users size={17}/> Ажилтнууд</button><button className={tab==='Хэрэглэгчид'?'side-link active':'side-link'} onClick={()=>setTab('Хэрэглэгчид')}><UserRound size={17}/> Хэрэглэгчид</button><button className={tab==='Тооцоо'?'side-link active':'side-link'} onClick={()=>setTab('Тооцоо')}><Wallet size={17}/> Тооцоо</button><div className="admin-side-bottom"><span>MAISON BEAUTY STUDIO</span><NavLink to="/">← Сайт руу буцах</NavLink></div></aside>
    <section className="admin-main"><div className="admin-top"><div><div className="eyebrow">OVERVIEW / ADMIN</div><h1>Сайн байна уу, <em>Админ.</em></h1><p>Салоны үйл ажиллагаагаа эндээс удирдаарай.</p></div><div className="admin-avatar">A</div></div>
      <div className="stats-grid"><Stat icon={<CalendarDays/>} label="Нийт захиалга" value={bookings.length}/><Stat icon={<Clock3/>} label="Хүлээгдэж буй" value={bookings.filter(b=>b.status==='Хүлээгдэж буй').length}/><Stat icon={<CheckCircle2/>} label="Баталгаажсан" value={bookings.filter(b=>b.status==='Баталгаажсан').length}/><Stat icon={<span>₮</span>} label="Баталгаажсан орлого" value={money(revenue)}/></div>
      <div className="admin-panel"><div className="panel-head"><div><h2>{tab}</h2><p>{tab==='Захиалгууд'?'Үйлчлүүлэгчдийн цаг захиалгыг удирдах':tab==='Ажилтнууд'?'Ажилтны хувийн мэдээлэл, эрх болон төлөвийг удирдах':`${tab} мэдээлэл`}</p></div>{tab==='Захиалгууд'&&<select value={filter} onChange={e=>setFilter(e.target.value)}><option>Бүгд</option><option>Хүлээгдэж буй</option><option>Баталгаажсан</option><option>Цуцалсан</option></select>}{tab==='Ажилтнууд'&&<button className="staff-add-btn" onClick={()=>{setSelectedStaff(null);setStaffForm({name:'',email:'',phone:'',password:'123456',specialty:'',experience:'',bio:''});setEditing(false);setNotice('');}}><Plus size={15}/> Шинэ ажилтан</button>}</div>
      {tab==='Тооцоо'?<div className="finance-view"><div className="finance-summary"><div><small>Баталгаажсан нийт орлого</small><strong>{money(revenue)}</strong></div><div><small>Баталгаажсан захиалга</small><strong>{bookings.filter(b=>b.status==='Баталгаажсан').length}</strong></div><div><small>Хүлээгдэж буй дүн</small><strong>{money(bookings.filter(b=>b.status==='Хүлээгдэж буй').reduce((a,b)=>a+(Number(b.price)||0),0))}</strong></div></div><div className="table-scroll"><table><thead><tr><th>ОГНОО</th><th>ҮЙЛЧЛҮҮЛЭГЧ</th><th>ҮЙЛЧИЛГЭЭ</th><th>ТӨЛӨВ</th><th>ДҮН</th></tr></thead><tbody>{bookings.map(b=><tr key={b.id}><td>{b.date}<small>{b.time}</small></td><td>{b.customer}</td><td>{b.service}</td><td><span className={'status '+(b.status==='Баталгаажсан'?'confirmed':b.status==='Цуцалсан'?'cancelled':'pending')}>{b.status}</span></td><td><b>{money(Number(b.price)||0)}</b></td></tr>)}</tbody></table>{!bookings.length&&<div className="empty">Одоогоор тооцооны мэдээлэл алга байна.</div>}</div></div>:tab==='Хэрэглэгчид'?<div className="table-scroll"><table><thead><tr><th>ХЭРЭГЛЭГЧ</th><th>ИМЭЙЛ</th><th>УТАС</th><th>ЭРХ</th><th>ТӨЛӨВ</th><th>УДИРДЛАГА</th></tr></thead><tbody>{users.filter(person=>person.role==='customer').map(person=><tr key={person.id}><td><b>{person.name}</b></td><td>{person.email}</td><td>{person.phone||'—'}</td><td>Үйлчлүүлэгч</td><td><span className={'staff-state '+(person.active===false?'inactive':'')}>{person.active===false?'Идэвхгүй':'Идэвхтэй'}</span></td><td><div className="row-actions"><button title="Эрх идэвхжүүлэх/идэвхгүй болгох" onClick={()=>updateUser(person.id,{active:person.active===false?true:false})}><ShieldCheck size={16}/></button></div></td></tr>)}</tbody></table>{!users.some(person=>person.role==='customer')&&<div className="empty">Бүртгэлтэй хэрэглэгч алга байна.</div>}</div>:tab==='Захиалгууд'?<div className="table-scroll"><table><thead><tr><th>ЗАХИАЛГА</th><th>ҮЙЛЧЛҮҮЛЭГЧ</th><th>ҮЙЛЧИЛГЭЭ</th><th>ОГНОО / ЦАГ</th><th>ТӨЛӨВ</th><th>ҮЙЛДЭЛ</th></tr></thead><tbody>{visible.map(b=><tr key={b.id}><td><b>{b.id}</b></td><td>{b.customer}<small>{b.phone}</small></td><td>{b.service}<small>{b.specialist}</small></td><td>{b.date}<small>{b.time}</small></td><td><span className={'status '+(b.status==='Баталгаажсан'?'confirmed':b.status==='Цуцалсан'?'cancelled':'pending')}>{b.status}</span></td><td><div className="row-actions">{b.status!=='Баталгаажсан'&&<button title="Батлах" onClick={()=>update(b.id,'Баталгаажсан')}><Check size={16}/></button>}{b.status!=='Цуцалсан'&&<button title="Цуцлах" onClick={()=>update(b.id,'Цуцалсан')}><X size={16}/></button>}<button title="Устгах" onClick={()=>remove(b.id)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{visible.length===0&&<div className="empty">Одоогоор захиалга алга байна.</div>}</div>:tab==='Үйлчилгээ'?<div className="management-list">{services.map(x=><div key={x.id}><span>{x.icon||'✦'} {x.name}</span><small>{x.desc||''}</small></div>)}</div>:<div className="staff-management">
        <div className="staff-list"><div className="staff-list-title"><b>Бүртгэлтэй ажилтнууд</b><span>{staff.length} ажилтан</span></div>{staff.map(person=><article className={'staff-row '+(selectedStaff===person.id?'selected':'')} key={person.id}><div className="staff-avatar">{(person.name||'A').slice(0,1).toUpperCase()}</div><div className="staff-summary"><b>{person.name}</b><small>{person.specialty||'Мэргэжил тодорхойгүй'} · {person.email}</small><small>{person.phone||'Утас бүртгэлгүй'}</small></div><span className={'staff-state '+(person.active===false?'inactive':'')}>{person.active===false?'Идэвхгүй':'Идэвхтэй'}</span><div className="staff-actions"><button title="Мэдээлэл засах" onClick={()=>beginEdit(person)}><Pencil size={15}/></button><button title="Эрх идэвхжүүлэх/идэвхгүй болгох" onClick={()=>changeStaffStatus(person)}><ShieldCheck size={15}/></button></div></article>)}{!staff.length&&<p className="empty">Ажилтан бүртгэгдээгүй байна.</p>}</div>
        <form className="staff-editor" onSubmit={saveStaff}><div className="staff-editor-head"><div><b>{editing?'Ажилтны мэдээлэл засах':'Шинэ ажилтан бүртгэх'}</b><small>Админ ажилтны мэдээллийг хянаж, шинэчилнэ.</small></div><UserRound size={20}/></div>{notice&&<p className="staff-notice" role="status">{notice}</p>}
          <label>Овог нэр<input required value={staffForm.name} onChange={e=>setStaffForm({...staffForm,name:e.target.value})} placeholder="Ажилтны нэр"/></label>
          <label>Имэйл хаяг<input required type="email" value={staffForm.email} onChange={e=>setStaffForm({...staffForm,email:e.target.value})} placeholder="staff@maison.mn"/></label>
          <label>Утасны дугаар<input required value={staffForm.phone} onChange={e=>setStaffForm({...staffForm,phone:e.target.value})} placeholder="99112233"/></label>
          <label>Нууц үг<input required minLength="6" value={staffForm.password} onChange={e=>setStaffForm({...staffForm,password:e.target.value})} /></label>
          <label>Албан тушаал / Мэргэжил<input value={staffForm.specialty} onChange={e=>setStaffForm({...staffForm,specialty:e.target.value})} placeholder="Үсчин, маникюр артист..."/></label>
          <label>Ажлын туршлага<input value={staffForm.experience} onChange={e=>setStaffForm({...staffForm,experience:e.target.value})} placeholder="Жишээ: 4 жил"/></label>
          <label>Танилцуулга<textarea rows="3" value={staffForm.bio} onChange={e=>setStaffForm({...staffForm,bio:e.target.value})} placeholder="Ажилтны товч танилцуулга"/></label>
          <div className="staff-editor-actions"><button type="submit" className="staff-save-btn"><Save size={15}/> {editing?'Өөрчлөлт хадгалах':'Ажилтан нэмэх'}</button><button type="button" className="staff-cancel-btn" onClick={()=>{setEditing(false);setSelectedStaff(null);}}>Цэвэрлэх</button></div>
        </form>
      </div>}
      </div>
      <div className="admin-disclaimer">Демо хувилбар · Мэдээлэл энэ төхөөрөмжийн LocalStorage-д хадгалагдана. Бодит системд серверийн эрхийн хамгаалалт шаардлагатай.</div>
    </section></main>;
}
function Stat({icon,label,value}){return <div className="stat-card"><span className="stat-icon">{icon}</span><small>{label}</small><strong>{value}</strong></div>}
function Footer(){return <footer className="footer"><div className="footer-brand"><span className="brand-mark"><Flower2/></span><b>MAISON <i>BEAUTY</i></b></div><p>Өөртөө цаг гарга. Өөрийнхөөрөө гэрэлт.</p><div className="footer-links"><span><MapPin size={14}/> Улаанбаатар хот</span><span><Phone size={14}/> +976 7700 1122</span><span><Instagram size={14}/> @maison.beauty</span></div><small>© 2026 MAISON BEAUTY STUDIO · ALL RIGHTS RESERVED</small></footer>}

export default function App() { return <AppContent/>; }