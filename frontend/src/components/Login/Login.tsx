import React, { useState } from 'react';
import './Login.css';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulación de login
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="login-container">
      {/* Fondo con video */}
      <div className="login-background">
        <div className="background-overlay"></div>
        <video 
          autoPlay 
          muted 
          loop 
          className="background-video"
          poster="/drone-poster.jpg"
        >
          <source src="/drone.mp4" type="video/mp4" />
          {/* Fallback */}
          <div className="background-image"></div>
        </video>
      </div>

      {/* Header con logo */}
      <header className="login-header">
        <div className="logo">
          <span className="logo-text">
            <span className="logo-agro">Agro</span>
            <span className="logo-segure">Segure</span>
          </span>
          <span className="logo-beta">IA</span>
        </div>
      </header>

      {/* Card de login */}
      <div className="login-card">
        <h1>Iniciar Sesión</h1>
        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <input
              type="email"
              placeholder="Email o usuario"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
                Iniciando Sesión...
              </div>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        <div className="login-helpers">
          <div className="remember-me">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Recuérdame</label>
          </div>
          <a href="#" className="help-link">¿Necesitas ayuda?</a>
        </div>

        <div className="signup-section">
          <p>¿Primera vez en AgroSegure? <a href="#" className="signup-link">Regístrate ahora</a>.</p>
        </div>

        <div className="demo-credentials">
          <p className="demo-text">Demo: usuario: admin | contraseña: admin</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
