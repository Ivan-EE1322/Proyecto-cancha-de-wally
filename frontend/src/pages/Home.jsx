import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function Home() {
  const [courts,setCourts]=useState([]); const [error,setError]=useState('');
  const {user}=useAuth();
  useEffect(()=>{ api.get('/courts').then(r=>setCourts(r.data.filter(c=>c.active))).catch(()=>setError('No se pudieron cargar las canchas.')); },[]);
  return <><section className="hero"><div><p className="eyebrow">TU PARTIDO COMIENZA AQUÍ</p><h1>Reserva tu cancha<br/><span>de Wally</span></h1><p>Encuentra un horario disponible y organiza tu próximo partido con tus amigos.</p></div><div className="ball">🏐</div></section>
    <div className="section-head"><div><p className="eyebrow">ESPACIOS DEPORTIVOS</p><h2>Nuestras canchas</h2></div><span>{courts.length} disponibles</span></div>
    {error && <p className="error">{error}</p>}<div className="grid">{courts.map(c=><article className="court card" key={c.id}><div className="court-art">🏐</div><div className="court-body"><span className="tag">WALLY</span><h3>{c.name}</h3><p>📍 {c.location}</p><p>{c.description}</p>{user ? <Link className="btn" to={`/reservar/${c.id}`}>Reservar horario</Link> : <Link className="btn" to="/login">Ingresar para reservar</Link>}</div></article>)}</div>
  </>;
}
