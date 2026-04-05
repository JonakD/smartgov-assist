import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SchemeCard from '../components/SchemeCard';
import { Search } from 'lucide-react';

function SchemesList({ user }) {
  const [schemes, setSchemes] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [applyMessage, setApplyMessage] = useState('');

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const [schemesRes, appsRes] = await Promise.all([
          api.get('/schemes'),
          api.get(`/applications/user/${user._id}`)
        ]);
        setSchemes(schemesRes.data);
        setApplications(appsRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, [user._id]);

  const handleApply = async (scheme) => {
    try {
      await api.post('/applications', { userId: user._id, schemeId: scheme._id });
      setApplyMessage(`Successfully applied for ${scheme.title}!`);
      const appsRes = await api.get(`/applications/user/${user._id}`);
      setApplications(appsRes.data);
      setTimeout(() => setApplyMessage(''), 3000);
    } catch (err) {
      setApplyMessage(err.response?.data?.message || 'Failed to apply');
      setTimeout(() => setApplyMessage(''), 3000);
    }
  };

  const filteredSchemes = schemes.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }}>Loading Schemes...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Government Schemes</h1>
          <p style={{ color: 'var(--text-muted)' }}>Browse and apply for schemes you are eligible for.</p>
        </div>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search schemes..." 
            className="input-control" 
            style={{ paddingLeft: '2.5rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {applyMessage && (
        <div style={{ background: 'var(--success-bg)', color: 'var(--success)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
          {applyMessage}
        </div>
      )}

      <div className="grid-cols-3">
        {filteredSchemes.map(scheme => {
          const application = applications.find(a => a.scheme._id === scheme._id);
          return (
            <SchemeCard 
              key={scheme._id} 
              scheme={scheme} 
              onApply={handleApply}
              appliedStatus={application ? application.status : null}
            />
          );
        })}
      </div>
    </div>
  );
}

export default SchemesList;
