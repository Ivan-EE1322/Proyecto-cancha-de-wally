import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const [form,setForm] = useState({email:'',password:''}); const [error,setError] = useState('');
  const {login} = useAuth(); const navigate = useNavigate();
  const submit = async e => { e.preventDefault(); setError(''); try { const {data}=await api.post('/auth/login',form); login(data); navigate('/'); } catch(err) { setError(err.response?.data?.message || 'No se pudo iniciar sesión.'); } };
  return <section className="auth card"><h1>Iniciar sesión</h1><p>Ingresa para reservar tu cancha de Wally.</p>
    <form onSubmit={submit}><label>Correo<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Contraseña<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    {error && <p className="error">{error}</p>}<button className="btn">Ingresar</button></form>
    <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p></section>;
}
