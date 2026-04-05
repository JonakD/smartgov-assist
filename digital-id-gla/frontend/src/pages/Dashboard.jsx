import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SchemeCard from '../components/SchemeCard';
import { Sparkles, FileText, Activity } from 'lucide-react';

function Dashboard({ user }) {
  const [recommendedSchemes, setRecommendedSchemes] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyMessage, setApplyMessage] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [schemesRes, appsRes] = await Promise.all([
          api.get(`/schemes/recommended/${user._id}`),
          api.get(`/applications/user/${user._id}`)
        ]);
        setRecommendedSchemes(schemesRes.data);
        setApplications(appsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user._id]);

  const handleApply = async (scheme) => {
    try {
      await api.post('/applications', { userId: user._id, schemeId: scheme._id });
      setApplyMessage(`Successfully applied for ${scheme.title}!`);
      // Refresh applications
      const appsRes = await api.get(`/applications/user/${user._id}`);
      setApplications(appsRes.data);
      setTimeout(() => setApplyMessage(''), 3000);
    } catch (err) {
      setApplyMessage(err.response?.data?.message || 'Failed to apply');
      setTimeout(() => setApplyMessage(''), 3000);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading Dashboard...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, {user.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Here is your scheme eligibility and application status.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '200px' }}>
              <div style={{ padding: '0.75rem', background: 'var(--primary)', color: 'white', borderRadius: '50%' }}>
                <FileText size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Total Applications</p>
                <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{applications.length}</h3>
              </div>
           </div>
        </div>
      </div>

      {applyMessage && (
        <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} /> {applyMessage}
        </div>
      )}

      {/* Smart Suggestion Section */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', borderRadius: 'var(--radius-xl)', padding: '2rem', color: 'white', marginBottom: '3rem', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Sparkles size={24} color="#fbbf24" />
          <h2 style={{ color: 'white', margin: 0 }}>Smart Suggestions</h2>
        </div>
        <p style={{ color: '#bfdbfe', marginBottom: '2rem', maxWidth: '600px' }}>
          Based on your profile (Age: {user.age}, Income: ₹{user.income}, Occupation: {user.occupation}), our AI engine recommends the following schemes that you have highest eligibility for:
        </p>

        <div className="grid-cols-3">
          {recommendedSchemes.filter(s => !applications.find(a => a.scheme._id === s._id)).slice(0, 3).map(scheme => (
            <div key={scheme._id} style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', transition: 'transform 0.2s' }}>
              <h3 style={{ color: 'white', fontSize: '1.125rem', marginBottom: '0.5rem' }}>{scheme.title}</h3>
              <p style={{ color: '#e2e8f0', fontSize: '0.875rem', marginBottom: '1rem', height: '40px', overflow: 'hidden' }}>{scheme.description}</p>
              <button onClick={() => handleApply(scheme)} className="btn" style={{ background: 'white', color: 'var(--primary)', width: '100%', fontWeight: 600 }}>Quick Apply</button>
            </div>
          ))}
          {recommendedSchemes.filter(s => !applications.find(a => a.scheme._id === s._id)).length === 0 && (
             <p style={{ color: '#bfdbfe' }}>No new recommendations at this time.</p>
          )}
        </div>
      </div>

      <h2>Your Applications</h2>
      {applications.length > 0 ? (
        <div className="grid-cols-3" style={{ marginTop: '1.5rem' }}>
          {applications.map(app => (
            <SchemeCard 
              key={app._id} 
              scheme={app.scheme} 
              appliedStatus={app.status} 
            />
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <FileText size={48} style={{ opacity: 0.2, margin: '0 auto 1rem auto' }} />
          <p>You haven't applied for any schemes yet.</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
