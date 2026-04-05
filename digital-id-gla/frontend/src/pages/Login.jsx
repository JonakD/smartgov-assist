import React, { useState } from 'react';
import api from '../services/api';
import { UserPlus, LogIn, HeartHandshake } from 'lucide-react';

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', age: '', gender: 'Male', income: '', occupation: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isRegister) {
        const res = await api.post('/auth/register', formData);
        onLogin(res.data.user);
      } else {
        const res = await api.post('/auth/login', { email: formData.email, password: formData.password });
        onLogin(res.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ maxWidth: '450px', width: '100%', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', color: 'white', marginBottom: '1rem' }}>
            <HeartHandshake size={32} />
          </div>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>
            {isRegister ? 'Create an Account' : 'Welcome Back'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            {isRegister ? 'Register to apply for government schemes.' : 'Login to access your dashboard.'}
          </p>
        </div>

        {error && <div style={{ background: 'var(--error-bg)', color: 'var(--error)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" name="name" className="input-control" required onChange={handleChange} />
              </div>
              <div className="grid-cols-2" style={{ gap: '1rem' }}>
                <div className="input-group">
                  <label>Age</label>
                  <input type="number" name="age" className="input-control" required onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Gender</label>
                  <select name="gender" className="input-control" onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="grid-cols-2" style={{ gap: '1rem' }}>
                <div className="input-group">
                  <label>Annual Income (₹)</label>
                  <input type="number" name="income" className="input-control" required onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Occupation</label>
                  <input type="text" name="occupation" className="input-control" required onChange={handleChange} placeholder="e.g. Farmer, Student" />
                </div>
              </div>
            </>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <input type="email" name="email" className="input-control" required onChange={handleChange} />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" name="password" className="input-control" required onChange={handleChange} />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '1rem', padding: '0.75rem' }} disabled={loading}>
            {loading ? 'Processing...' : (isRegister ? <><UserPlus size={18} style={{marginRight: '0.5rem'}}/> Register</> : <><LogIn size={18} style={{marginRight: '0.5rem'}}/> Login</>)}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button 
            type="button" 
            onClick={() => setIsRegister(!isRegister)}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', marginLeft: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}
          >
            {isRegister ? 'Login' : 'Register now'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
