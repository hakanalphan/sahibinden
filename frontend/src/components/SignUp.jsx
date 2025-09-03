import React, { useState } from 'react'
import '../css/Login.css'
function SignUp() {

    const [email,setEmail]=useState('');
    const [name,setName]=useState('');

    const [password,setPassword]=useState('');
    const [error,setError]=useState('');

    const handleSignUp =async(e)=>{
        e.preventDefault();
        setError('');
    }

  return (
    <div  style={{marginLeft:'550px'}} className="login-container">
 
     
     <div className="logo">
            <p className='btn otobid'>sahibinden.com</p>
        </div> 
      <form onSubmit={handleSignUp}>
        <h2>üye ol</h2>
        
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
          <label htmlFor="email">Adınız soyadınız</label>
          <input
            type="name"
            id="name"
            placeholder="adınız soyadınız"
            value={name}
            onChange={(e) => setName(e.target.value)}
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

        <button type="submit" className="login-button">üye ol</button>
        
        <p>Henüz hesabın var mı? <a href="#">giriş yap</a></p>
      </form>
    </div>
  );
};


export default SignUp