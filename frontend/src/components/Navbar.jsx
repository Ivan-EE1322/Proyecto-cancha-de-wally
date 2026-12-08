import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth();
  return <header className="nav"><Link className="brand" to="/">🏐 WALLY RESERVAS</Link>
    <nav><Link to="/">Canchas</Link>{user && <Link to="/reservas">Mis reservas</Link>}
      {user?.role === 'admin' && <Link to="/admin">Administración</Link>}
      {user ? <><span className="welcome">Hola, {user.name}</span><button className="btn small" onClick={logout}>Salir</button></>
        : <><Link to="/login">Ingresar</Link><Link className="btn small" to="/registro">Registrarse</Link></>}
    </nav></header>;
}
