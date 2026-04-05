import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalContext, API_BASE_URL } from '../context/GlobalContext';
import { ShieldAlert, ShieldCheck, Check, X, ArrowRight, RefreshCw, Loader } from 'lucide-react';

const VerificationDashboard = () => {
  const navigate = useNavigate();
  const { userId, userProfile, setVerificationResult, verificationResult } = useGlobalContext();
  const [isVerifying, setIsVerifying] = useState(true);
  const [error, setError] = useState(null);
  const [verificationData, setVerificationData] = useState(null);

  useEffect(() => {
    let mounted = true;
    const runVerification = async () => {
      if (!userId) {
         if (mounted) {
            setError('User not authenticated.');
            setIsVerifying(false);
         }
         return;
      }
      try {
        const payload = {
          user_id: userId,
          user_profile: {
             name: userProfile.name,
             age: userProfile.age ? parseInt(userProfile.age) : null,
             dob: userProfile.dob,
             caste: userProfile.caste,
             address: userProfile.address,
             income: userProfile.income ? parseFloat(userProfile.income) : null,
             occupation: userProfile.occupation
          }
        };

        const res = await fetch(`${API_BASE_URL}/verify/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!mounted) return;
        const data = await res.json();
        
        if (res.ok) {
           setVerificationData(data);
           setVerificationResult({ 
               passed: data.verification_results.verification_passed, 
               score: data.verification_results.overall_match 
           });
        } else {
           setError('Backend verification failed to process documents.');
        }
      } catch (err) {
        if (mounted) setError('Network error reaching Verification API.');
      } finally {
        if (mounted) setIsVerifying(false);
      }
    };
    
    // Slight delay for UX
    const timer = setTimeout(runVerification, 1000);
    return () => { mounted = false; clearTimeout(timer); };
  }, [userId, userProfile, setVerificationResult]);


  if (error) {
     return (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}>
          <ShieldAlert size={48} color="var(--danger-red)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
          <h2 style={{ color: 'var(--danger-red)' }}>Verification Failed</h2>
          <p className="text-muted">{error}</p>
          <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={() => navigate('/upload')}>Go Back</button>
        </div>
     );
  }

  if (isVerifying || !verificationData) {
    return (
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}>
        <RefreshCw size={48} className="animate-spin" style={{ color: 'var(--primary-blue)', margin: '0 auto', marginBottom: '1rem', animation: 'spin 2s linear infinite' }} />
        <h2>Running Digital Verification</h2>
        <p className="text-muted">Comparing provided details with OCR extracted document data from API...</p>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const { verification_results, ocr_data } = verificationData;
  const passed = verification_results.verification_passed;

  const MatchScoreIndicator = ({ score }) => {
    const color = score >= 80 ? 'var(--primary-green)' : score >= 60 ? '#f39c12' : 'var(--danger-red)';
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color, fontWeight: 600, background: `${color}20`, padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.85rem' }}>
        {score}% Match
      </div>
    );
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="card" style={{ marginBottom: '2rem', textAlign: 'center', background: passed ? 'rgba(46, 204, 113, 0.05)' : 'var(--light-danger)', border: `2px solid ${passed ? 'var(--primary-green)' : 'var(--danger-red)'}` }}>
        {passed ? (
          <ShieldCheck size={64} color="var(--primary-green)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
        ) : (
          <ShieldAlert size={64} color="var(--danger-red)" style={{ margin: '0 auto', marginBottom: '1rem' }} />
        )}
        <h1 style={{ color: passed ? 'var(--secondary-green)' : 'var(--danger-red)', marginBottom: '1.5rem' }}>
          {passed ? 'Verification Passed' : 'Verification Failed'}
        </h1>
        
        <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 600 }}>
            <span>Overall Match Score</span>
            <span style={{ color: passed ? 'var(--primary-green)' : 'var(--danger-red)' }}>{verification_results.overall_match}%</span>
          </div>
          <div style={{ height: '10px', background: 'var(--border-color)', borderRadius: '5px', overflow: 'hidden' }}>
             <div style={{ 
               height: '100%', 
               width: `${verification_results.overall_match}%`, 
               background: verification_results.overall_match >= 80 ? 'var(--primary-green)' : verification_results.overall_match >= 60 ? '#f39c12' : 'var(--danger-red)',
               transition: 'width 1s ease-in-out'
             }}></div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Data Comparison</h3>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                <th style={{ padding: '0.5rem' }}>Field</th>
                <th style={{ padding: '0.5rem' }}>User Input</th>
                <th style={{ padding: '0.5rem' }}>API (OCR)</th>
                <th style={{ padding: '0.5rem' }}>Match</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Name', input: userProfile.name, res: verification_results.details.name },
                { label: 'DOB', input: userProfile.dob, res: verification_results.details.dob },
                { label: 'Address', input: userProfile.address, res: verification_results.details.address }
              ].map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{row.label}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                     <div style={{ background: 'var(--bg-main)', padding: '0.6rem 0.8rem', borderRadius: '6px', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                       {row.input || '-'}
                     </div>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                     <div style={{ 
                        background: row.res.status === 'error' ? 'var(--light-danger)' : 'rgba(46, 204, 113, 0.05)', 
                        padding: '0.6rem 0.8rem', borderRadius: '6px', fontSize: '0.9rem',
                        border: `1px solid ${row.res.status === 'error' ? 'var(--danger-red)' : 'rgba(46, 204, 113, 0.3)'}`,
                        color: row.res.status === 'error' ? 'var(--danger-red)' : 'var(--text-dark)',
                        display: 'flex', alignItems: 'center', gap: '0.5rem'
                      }}>
                        {row.res.status === 'error' ? <X size={14} color="var(--danger-red)" /> : <Check size={14} color="var(--primary-green)"/>}
                        {row.res.text}
                     </div>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <MatchScoreIndicator score={row.res.match} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Verification Metrics</h3>
           
           <div>
             <div className="form-label" style={{ marginBottom: '0.5rem' }}>Calculated Fraud Risk</div>
             <div style={{ 
               display: 'inline-block',
               fontSize: '1.1rem', fontWeight: 600,
               padding: '0.5rem 1.2rem',
               borderRadius: '8px',
               background: verification_results.fraud_risk === 'Low' ? 'rgba(46, 204, 113, 0.15)' : verification_results.fraud_risk === 'Medium' ? 'rgba(243, 156, 18, 0.15)' : 'rgba(231, 76, 60, 0.15)',
               color: verification_results.fraud_risk === 'Low' ? 'var(--primary-green)' : verification_results.fraud_risk === 'Medium' ? '#f39c12' : 'var(--danger-red)'
             }}>
               {verification_results.fraud_risk} Risk
             </div>
           </div>
           
           <div>
             <div className="form-label" style={{ marginBottom: '0.5rem' }}>Review Actions</div>
             <div style={{ 
                 background: passed ? 'rgba(46, 204, 113, 0.08)' : 'var(--light-danger)', 
                 padding: '1rem', borderRadius: '8px', borderLeft: `4px solid ${passed ? 'var(--primary-green)' : 'var(--danger-red)'}`,
                 fontSize: '0.95rem'
             }}>
               <strong style={{ color: passed ? 'var(--secondary-green)' : 'var(--danger-red)' }}>
                 {passed ? "Verification passed because:" : "Verification failed due to:"}
               </strong>
               <ul style={{ margin: '0.5rem 0 0 1.2rem', color: 'var(--text-dark)', padding: 0 }}>
                 {passed ? (
                    <>
                       <li style={{ marginBottom: '0.3rem' }}>Overall match score ({verification_results.overall_match}%) is above the acceptable threshold.</li>
                       <li style={{ marginBottom: '0.3rem' }}>Fraud risk was assessed as {verification_results.fraud_risk}, which is within safe limits.</li>
                       <li>Key identity details align with the submitted government documents.</li>
                    </>
                 ) : (
                    <>
                       <li style={{ marginBottom: '0.3rem' }}>Overall match score ({verification_results.overall_match}%) falls below the required threshold.</li>
                       {verification_results.fraud_risk === 'High' && <li style={{ marginBottom: '0.3rem' }}>High fraud risk pattern detected.</li>}
                       <li>Discrepancies found between user input and OCR data.</li>
                    </>
                 )}
               </ul>
             </div>
           </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
        {!passed && (
          <button className="btn btn-outline" onClick={() => navigate('/profile')}>
            Edit Profile
          </button>
        )}
        <button className="btn btn-primary" onClick={() => navigate('/results')} disabled={!passed && verification_results.fraud_risk === 'High'}>
          View Schemes <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
};

export default VerificationDashboard;
