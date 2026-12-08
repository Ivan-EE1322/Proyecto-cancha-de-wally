import React from 'react';
import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function MyReservations() {
 const [rows,setRows]=useState([]);const [error,setError]=useState('');const {user}=useAuth();
 const load=()=>api.get('/reservations').then(r=>setRows(r.data)).catch(()=>setError('No se pudieron cargar las reservas.'));
 useEffect(()=>{load();},[]);
 const cancel=async id=>{if(!confirm('¿Cancelar esta reserva?'))return;try{await api.patch(`/reservations/${id}/cancel`);load();}catch(e){setError(e.response?.data?.message||'No se pudo cancelar.');}};
 return <section><div className="section-head"><div><p className="eyebrow">AGENDA</p><h1>{user?.role==='admin'?'Todas las reservas':'Mis reservas'}</h1></div></div>{error&&<p className="error">{error}</p>}
 <div className="table-wrap card"><table><thead><tr><th>Cancha</th>{user?.role==='admin'&&<th>Usuario</th>}<th>Fecha</th><th>Horario</th><th>Estado</th><th>Acción</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.court_name}</td>{user?.role==='admin'&&<td>{r.user_name}</td>}<td>{r.date}</td><td>{r.start_time} - {r.end_time}</td><td><span className={r.status==='active'?'status':'status off'}>{r.status==='active'?'Activa':'Cancelada'}</span></td><td>{r.status==='active'&&<button className="text-btn" onClick={()=>cancel(r.id)}>Cancelar</button>}</td></tr>)}</tbody></table>{!rows.length&&<p className="empty">Todavía no hay reservas registradas.</p>}</div></section>;
}
