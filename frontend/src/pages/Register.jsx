import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function Register() {
  const [form,setForm] = useState({name:'',email:'',password:''}); const [error,setError] = useState('');
  const {login} = useAuth(); const navigate = useNavigate();
  const submit = async e => { e.preventDefault(); setError(''); try { const {data}=await api.post('/auth/register',form); login(data); navigate('/'); } catch(err) { setError(err.response?.data?.message || 'No se pudo registrar.'); } };
  return <section className="auth card"><h1>Crear cuenta</h1><form onSubmit={submit}>
    <label>Nombre completo<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Correo electrónico<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Contraseña (mínimo 6 caracteres)<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    {error && <p className="error">{error}</p>}<button className="btn">Registrarme</button></form><p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p></section>;
}
