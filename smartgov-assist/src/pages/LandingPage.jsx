import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Loader } from 'lucide-react';
import { useGlobalContext, API_BASE_URL } from '../context/GlobalContext';

const LandingPage = () => {
  const navigate = useNavigate();
  const { setUserId } = useGlobalContext();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId, password: password })
      });
      
      const data = await response.json();
      
      if (response.ok && data.status === 'success') {
        setUserId(data.user_id);
        navigate('/profile');
      } else {
        setError('Login failed. Please verify credentials.');
      }
    } catch (err) {
      setError('Network error connecting to backend.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="landing-container animate-fade-in" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh'
    }}>
      <div className="card" style={{ maxWidth: '450px', width: '100%', textAlign: 'center' }}>
        <div style={{ marginBottom: '2rem' }}>
          <ShieldCheck size={64} color="var(--primary-blue)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
          <h1>Welcome to SmartGov</h1>
          <p className="text-muted">Your intelligent assistant for government schemes and digital identification.</p>
        </div>

        {error && <div style={{ color: 'var(--danger-red)', marginBottom: '1rem' }}>{error}</div>}

        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label className="form-label">Aadhaar ID or Phone Number</label>
            <input type="text" className="form-control" placeholder="Enter your ID" value={loginId} onChange={e => setLoginId(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }} disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" size={18} /> : <>Login & Continue <ArrowRight size={18} /></>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LandingPage;
