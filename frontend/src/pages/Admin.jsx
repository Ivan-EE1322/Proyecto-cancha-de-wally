import React from 'react';
import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Admin() {
 const [courts,setCourts]=useState([]);const [form,setForm]=useState({name:'',location:'',description:''});const [msg,setMsg]=useState('');const [error,setError]=useState('');
 const load=()=>api.get('/courts').then(r=>setCourts(r.data));useEffect(()=>{load();},[]);
 const submit=async e=>{e.preventDefault();setError('');setMsg('');try{await api.post('/courts',form);setForm({name:'',location:'',description:''});setMsg('Cancha registrada.');load();}catch(e){setError(e.response?.data?.message||'Error al crear.');}};
 const toggle=async c=>{try{await api.put(`/courts/${c.id}`,{...c,active:!c.active});load();}catch(e){setError(e.response?.data?.message||'No se pudo actualizar.');}};
 return <section><p className="eyebrow">PANEL DE CONTROL</p><h1>Administración de canchas</h1><div className="admin-layout"><form className="card admin-form" onSubmit={submit}><h2>Registrar cancha</h2><label>Nombre<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Ubicación<input required value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label><label>Descripción<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><button className="btn">Guardar cancha</button>{msg&&<p className="success">{msg}</p>}{error&&<p className="error">{error}</p>}</form><div className="card admin-list"><h2>Canchas registradas</h2>{courts.map(c=><div className="admin-court" key={c.id}><div><b>{c.name}</b><p>{c.location}</p><span className={c.active?'status':'status off'}>{c.active?'Activa':'Desactivada'}</span></div><button className="text-btn" onClick={()=>toggle(c)}>{c.active?'Desactivar':'Activar'}</button></div>)}</div></div></section>;
}
