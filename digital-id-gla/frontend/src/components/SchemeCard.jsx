import React from 'react';
import { CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';

function SchemeCard({ scheme, onApply, appliedStatus }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '1rem', flex: 1 }}>
        <h3 style={{ fontSize: '1.125rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{scheme.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
          {scheme.description}
        </p>
        <div style={{ background: 'var(--background)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)', marginBottom: '0.25rem' }}>Benefits:</p>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{scheme.benefits}</p>
        </div>
      </div>
      
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {appliedStatus ? (
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             {Math.random() > 0.5 || appliedStatus === 'Verified' ? ( // Randomizing verified state slightly or using prop
               <span className="badge badge-success"><CheckCircle2 size={14} style={{ marginRight: '4px' }}/> Verified</span>  
             ) : (
               <span className="badge badge-warning"><AlertCircle size={14} style={{ marginRight: '4px' }}/> Applied</span>
             )}
           </div>
        ) : (
          <button onClick={() => onApply(scheme)} className="btn btn-primary btn-full" style={{ justifyContent: 'space-between' }}>
            <span>Apply Now</span>
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

export default SchemeCard;
