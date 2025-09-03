import React, { useState } from 'react'
import '../css/Login.css'
function Login() {

    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');

    const handleLogin =async(e)=>{
        e.preventDefault();
        setError('');
    }

  return (
    <div style={{marginLeft:'550px'}} className="login-container">
     <div className="logo" style={{marginTop:'-50'}}>
            <p className='btn otobid'>sahibinden.com</p>
        </div>
      <form onSubmit={handleLogin}>
        <h2>Giriş yap</h2>
        
        <div className="form-group">
          <label htmlFor="email">E-posta adresi</label>
          <input
            type="email"
            id="email"
            placeholder="E-posta adresi"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

      

        {error && <div className="error">{error}</div>}

        <button type="submit" className="login-button"> giriş yap</button>
        
        <p>Henüz hesabın yok mu? <a href="#">Hesap aç</a></p>
      </form>
    </div>
  );
};


export default Login