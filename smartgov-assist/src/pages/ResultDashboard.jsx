import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalContext, API_BASE_URL } from '../context/GlobalContext';
import { Award, Briefcase, Home, CheckCircle2, XCircle, ArrowRight, Loader } from 'lucide-react';

const iconMap = {
   'Agriculture': <Award size={24} color="#0f52ba" />,
   'Housing': <Home size={24} color="#2ecc71" />,
   'Education/Employment': <Briefcase size={24} color="#f39c12" />
};

const ResultDashboard = () => {
  const navigate = useNavigate();
  const { userId } = useGlobalContext();
  const [schemes, setSchemes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
     let mounted = true;
     const fetchSchemes = async () => {
         if (!userId) {
             setError('User not authenticated.');
             setIsLoading(false);
             return;
         }
         try {
             const res = await fetch(`${API_BASE_URL}/schemes/?user_id=${userId}`, {
                 method: 'GET'
             });
             
             if (!mounted) return;
             
             if (res.ok) {
                 const json = await res.json();
                 setSchemes(json.recommendations || []);
             } else {
                 setError('Failed to fetch schemes from engine.');
             }
         } catch (err) {
             if (mounted) setError('Network error fetching schemes from the API.');
         } finally {
             if (mounted) setIsLoading(false);
         }
     };
     fetchSchemes();
     return () => mounted = false;
  }, [userId]);

  if (error) {
     return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <XCircle size={48} color="var(--danger-red)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
          <h2 style={{ color: 'var(--danger-red)' }}>Error Fetching Schemes</h2>
          <p className="text-muted">{error}</p>
        </div>
     );
  }

  if (isLoading) {
      return (
         <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '4rem' }}>
           <Loader className="animate-spin" size={48} color="var(--primary-blue)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
           <h2>Analyzing Eligibility</h2>
           <p className="text-muted">Calling recommendation API engine...</p>
         </div>
      );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Recommended Schemes</h2>
          <p className="text-muted">Powered by real-time API filtering algorithms.</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/profile')}>
          Edit Profile Details
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {schemes.map((item, idx) => {
          const { scheme, evaluation } = item;
          return (
            <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', borderTop: `4px solid ${evaluation.is_eligible ? 'var(--primary-green)' : 'var(--danger-red)'}`}}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ background: 'var(--bg-main)', padding: '0.8rem', borderRadius: '12px' }}>
                  {iconMap[scheme.category] || <Award size={24} color="#0f52ba"/>}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{scheme.name}</h3>
                  <span style={{ fontSize: '0.8rem', background: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 500 }}>
                    {scheme.category}
                  </span>
                </div>
              </div>
              
              <div style={{ marginBottom: '1rem', flex: 1 }}>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>{scheme.description}</p>
                <div style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-dark)' }}>
                  Benefit: <span style={{ color: 'var(--primary-blue)' }}>{scheme.benefits}</span>
                </div>
              </div>
              
              {/* Eligibility Bar */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.85rem' }}>
                  <span>API Eligibility Match</span>
                  <span style={{ fontWeight: 600, color: evaluation.is_eligible ? 'var(--primary-green)' : 'var(--danger-red)' }}>
                    {evaluation.percentage}%
                  </span>
                </div>
                <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px' }}>
                  <div style={{ height: '100%', borderRadius: '4px', background: evaluation.is_eligible ? 'var(--primary-green)' : 'var(--danger-red)', width: `${evaluation.percentage}%` }}></div>
                </div>
              </div>

              {/* Reasons */}
              <div style={{ background: 'var(--bg-main)', padding: '1.2rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <h4 style={{ marginBottom: '0.8rem', fontSize: '0.95rem', color: evaluation.is_eligible ? 'var(--secondary-green)' : 'var(--danger-red)' }}>
                   {evaluation.is_eligible ? 'Why you are eligible:' : 'Why you are not eligible:'}
                </h4>
                
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {evaluation.reasons.map((r, i) => (
                    <li key={`reason-${i}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem' }}>
                      <CheckCircle2 size={16} color="var(--primary-green)" style={{ marginTop: '0.1rem', flexShrink: 0 }}/> 
                      <span style={{ color: 'var(--text-dark)' }}>{r}</span>
                    </li>
                  ))}
                  {evaluation.rejections.map((r, i) => (
                    <li key={`rej-${i}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.5rem' }}>
                      <XCircle size={16} color="var(--danger-red)" style={{ marginTop: '0.1rem', flexShrink: 0 }}/> 
                      <span style={{ color: 'var(--text-dark)' }}>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={evaluation.is_eligible ? "btn btn-success" : "btn btn-outline"} style={{ width: '100%', opacity: evaluation.is_eligible ? 1 : 0.5 }} disabled={!evaluation.is_eligible}>
                {evaluation.is_eligible ? 'Apply Now' : 'Not Eligible'} {evaluation.is_eligible && <ArrowRight size={16} />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultDashboard;
