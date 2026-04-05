import React, { useState } from 'react';
import api from '../services/api';
import { User, FileText, CheckCircle2, UploadCloud } from 'lucide-react';

function Profile({ user, onUpdateUser }) {
  const [file, setFile] = useState(null);
  const [documentType, setDocumentType] = useState('Aadhaar');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);
    formData.append('documentType', documentType);

    setUploading(true);
    try {
      const res = await api.post(`/users/${user._id}/documents`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage('Document uploaded and verified via Mock Digital Locker!');
      // Update global user state with new documents
      onUpdateUser(res.data.user);
      setFile(null);
      setTimeout(() => setMessage(''), 4000);
    } catch (err) {
      setMessage('Upload failed.');
      setTimeout(() => setMessage(''), 4000);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="grid-cols-2" style={{ gap: '2rem' }}>
      {/* Profile Overview */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <div style={{ background: 'var(--background)', padding: '1rem', borderRadius: '50%', color: 'var(--primary)' }}>
            <User size={32} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{user.name}</h2>
            <p style={{ color: 'var(--text-muted)' }}>{user.email}</p>
          </div>
        </div>

        <div className="grid-cols-2" style={{ gap: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Age</p>
            <p style={{ fontWeight: 500 }}>{user.age} Years</p>
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Gender</p>
            <p style={{ fontWeight: 500 }}>{user.gender}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Annual Income</p>
            <p style={{ fontWeight: 500 }}>₹{user.income}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Occupation</p>
            <p style={{ fontWeight: 500 }}>{user.occupation}</p>
          </div>
        </div>
      </div>

      {/* Document Locker */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <FileText size={24} color="var(--primary)" />
          <h2 style={{ margin: 0 }}>Digital Locker</h2>
        </div>
        
        {message && <div style={{ padding: '0.75rem', background: 'var(--success-bg)', color: 'var(--success)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.875rem' }}>{message}</div>}

        <form onSubmit={handleUpload} style={{ background: 'var(--background)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Upload New Document</h3>
          <div className="input-group">
            <label>Document Type</label>
            <select className="input-control" value={documentType} onChange={e => setDocumentType(e.target.value)}>
               <option value="Aadhaar">Aadhaar Card</option>
               <option value="PAN">PAN Card</option>
               <option value="Ration Card">Ration Card</option>
            </select>
          </div>
          <div className="input-group">
            <label>File</label>
            <input type="file" className="input-control" onChange={e => setFile(e.target.files[0])} required style={{ background: 'white' }} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={uploading}>
            {uploading ? 'Uploading...' : <><UploadCloud size={16} style={{marginRight: '0.5rem'}}/> Upload</>}
          </button>
        </form>

        <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Uploaded Documents</h3>
        {user.documents && user.documents.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {user.documents.map((doc, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <div style={{ padding: '0.5rem', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)' }}>
                     <FileText size={16} />
                   </div>
                   <div>
                     <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{doc.type}</p>
                     <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{doc.filename}</p>
                   </div>
                </div>
                {doc.verified && <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CheckCircle2 size={12}/> Verified</span>}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No documents uploaded yet.</p>
        )}
      </div>
    </div>
  );
}

export default Profile;
