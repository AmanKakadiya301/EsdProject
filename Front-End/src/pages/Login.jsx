import React, { useEffect } from 'react';
import './Login.css';
import useLogin from '../hooks/useLogin';
import { MdEmail, MdLock } from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';

function Login() {
  const { email, setEmail, password, setPassword, handleSubmit, loading, error } = useLogin();

  useEffect(() => {
    // Check for token in URL (from OAuth redirect)
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');

    if (token) {
      localStorage.setItem('jwtToken', token);  // Store without JSON.stringify
      window.location.href = '/courses';
    }
  }, []);

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  };

  return (
    <div className="login-page animated-gradient-bg">
      <div className="sparkles-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="star"></div>
        ))}
      </div>
      <div className="snowflakes" aria-hidden="true">
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
      </div>
      <div className="glass-login-card">
        <form onSubmit={handleSubmit}>
          <h1 className="login-title">Login</h1>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <div className="input-container">
              <MdEmail className="input-icon" />
              <input
                type="email"
                className="pill-input"
                id="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-container">
              <MdLock className="input-icon" />
              <input
                type="password"
                className="pill-input"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="pill-button" style={{ marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="google-button" onClick={handleGoogleLogin}>
            <FcGoogle className="google-icon" />
            Sign in with Google
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;