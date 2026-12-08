import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';
export default function Booking() {
 const {id}=useParams(); const [court,setCourt]=useState(null); const [form,setForm]=useState({date:'',start_time:'18:00',end_time:'19:00'}); const [msg,setMsg]=useState(''); const [error,setError]=useState(''); const nav=useNavigate();
 useEffect(()=>{api.get('/courts').then(r=>setCourt(r.data.find(c=>String(c.id)===id)));},[id]);
 const submit=async e=>{e.preventDefault();setError('');setMsg('');try{const r=await api.post('/reservations',{court_id:Number(id),...form});setMsg(r.data.message);setTimeout(()=>nav('/reservas'),700);}catch(err){setError(err.response?.data?.message||'No se pudo reservar.');}};
 if(!court)return <p>Cargando cancha...</p>;
 return <section className="auth card wide"><p className="eyebrow">NUEVA RESERVA</p><h1>{court.name}</h1><p>📍 {court.location}</p><form onSubmit={submit}>
 <label>Fecha<input type="date" min={new Date().toISOString().slice(0,10)} required value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
 <div className="form-row"><label>Hora de inicio<input type="time" required value={form.start_time} onChange={e=>setForm({...form,start_time:e.target.value})}/></label><label>Hora de finalización<input type="time" required value={form.end_time} onChange={e=>setForm({...form,end_time:e.target.value})}/></label></div>
 <p className="hint">La reserva se confirmará únicamente si el horario está libre.</p>{error&&<p className="error">{error}</p>}{msg&&<p className="success">{msg}</p>}<button className="btn">Confirmar reserva</button></form></section>;
}
