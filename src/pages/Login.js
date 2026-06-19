import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleLogin = () => {
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    // TODO: replace with your real API call
    // e.g. axios.post('/api/login', form).then(...)
    alert('Login successful! Connect your backend here.');
    navigate('/');
  };

  return (
    <div className="login-page">

      {/* Left — branding */}
      <div className="login-left">
        <div className="ll-logo" onClick={() => navigate('/')}>Zest<span>ify</span></div>
        <h1>Welcome back!</h1>
        <p>Log in to continue shopping your favourite products at the best prices.</p>
        <div className="ll-perks">
          <div className="perk">🚚 Free delivery on orders above ₹499</div>
          <div className="perk">🔒 100% secure checkout</div>
          <div className="perk">↩️ Easy 30-day returns</div>
        </div>
      </div>

      {/* Right — form */}
      <div className="login-right">
        <div className="login-card">
          <h2>Log in</h2>
          <p className="sub">
            Don't have an account?{' '}
            <span onClick={() => navigate('/')}>Sign up</span>
          </p>

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
          />

          <div className="forgot"><span>Forgot password?</span></div>

          {error && <div className="error-box">{error}</div>}

          <button className="login-btn" onClick={handleLogin}>Log in →</button>

          <div className="divider"><span>or continue with</span></div>

          <div className="social">
            <button className="social-btn">🇬 Google</button>
            <button className="social-btn">📘 Facebook</button>
          </div>

          <p className="back-home" onClick={() => navigate('/')}>← Back to Home</p>
        </div>
      </div>

    </div>
  );
}

export default Login;
