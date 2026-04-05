import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalContext, API_BASE_URL } from '../context/GlobalContext';
import { Upload, CheckCircle, AlertCircle, File, Trash2, ArrowRight, Loader } from 'lucide-react';

const REQUIRED_DOCS = [
  { id: 'aadhaar', label: 'Aadhaar Card' },
  { id: 'incomeCert', label: 'Income Certificate' },
  { id: 'casteCert', label: 'Caste Certificate' },
  { id: 'bankPassbook', label: 'Bank Passbook' }
];

const DocumentUpload = () => {
  const navigate = useNavigate();
  const { documents, setDocuments } = useGlobalContext();
  const fileInputRef = useRef(null);
  const [activeDoc, setActiveDoc] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleUploadClick = (docId) => {
    setActiveDoc(docId);
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !activeDoc) return;
    
    setIsUploading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await fetch(`${API_BASE_URL}/documents/upload/${activeDoc}`, {
        method: 'POST',
        body: formData
      });
      
      const data = await res.json();
      if (res.ok) {
        setDocuments(prev => ({ ...prev, [activeDoc]: { name: data.filename, path: data.filename } }));
      } else {
         setError(`Failed to upload ${activeDoc}`);
      }
    } catch (err) {
      setError("Network error during file upload.");
    } finally {
      setIsUploading(false);
      e.target.value = '';
      setActiveDoc(null);
    }
  };

  const handleRemove = (docId) => {
    setDocuments({ ...documents, [docId]: null });
  };

  const uploadedCount = Object.values(documents).filter(Boolean).length;
  const totalCount = REQUIRED_DOCS.length;
  const progressPercent = (uploadedCount / totalCount) * 100;

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2>Document Upload</h2>
        <p className="text-muted">Please upload clear copies of the following documents.</p>
        {error && <div style={{ color: 'var(--danger-red)', margin: '1rem 0' }}>{error}</div>}
        
        <div style={{ marginTop: '1.5rem', background: 'var(--bg-main)', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 600 }}>Upload Progress</div>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>{uploadedCount} of {totalCount} documents uploaded</div>
          </div>
          <div style={{ width: '100px', background: 'var(--border-color)', height: '8px', borderRadius: '4px' }}>
            <div style={{ background: progressPercent === 100 ? 'var(--primary-green)' : 'var(--primary-blue)', height: '100%', borderRadius: '4px', width: `${progressPercent}%`, transition: 'width 0.4s ease' }}></div>
          </div>
        </div>
      </div>

      <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />

      <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
        {REQUIRED_DOCS.map((doc) => {
          const isUploaded = !!documents[doc.id];
          const isCurrentlyUploading = isUploading && activeDoc === doc.id;
          return (
            <div key={doc.id} style={{
                border: `1px solid ${isUploaded ? 'var(--primary-green)' : 'var(--danger-red)'}`,
                borderRadius: '8px', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: isUploaded ? 'rgba(46, 204, 113, 0.05)' : 'var(--light-danger)'
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {isUploaded ? <CheckCircle color="var(--primary-green)" /> : <AlertCircle color="var(--danger-red)" />}
                <div>
                  <div style={{ fontWeight: 500 }}>{doc.label}</div>
                  {isUploaded ? (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><File size={12} /> {documents[doc.id].name}</div>
                  ) : (
                    <div style={{ fontSize: '0.85rem', color: 'var(--danger-red)' }}>Missing required document</div>
                  )}
                </div>
              </div>
              
              <div>
                {isUploaded ? (
                  <button onClick={() => handleRemove(doc.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: '0.5rem' }}>
                    <Trash2 size={18} />
                  </button>
                ) : (
                  <button className="btn btn-outline" onClick={() => handleUploadClick(doc.id)} disabled={isCurrentlyUploading} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    {isCurrentlyUploading ? <Loader size={16} className="animate-spin" /> : <Upload size={16} />} Upload
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <button className="btn btn-primary" onClick={() => navigate('/verify')} disabled={isUploading}>
          Verify Documents <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default DocumentUpload;
