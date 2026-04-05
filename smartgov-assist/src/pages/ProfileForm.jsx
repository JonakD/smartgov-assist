import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalContext, API_BASE_URL } from '../context/GlobalContext';
import { ArrowRight, ArrowLeft, Loader } from 'lucide-react';

const ProfileForm = () => {
  const navigate = useNavigate();
  const { userId, userProfile, setUserProfile } = useGlobalContext();
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setUserProfile({ ...userProfile, [e.target.name]: e.target.value });
  };

  const submitProfile = async () => {
    if (!userId) {
      setError('User not authenticated.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      // Clean data formats
      const payload = {
        name: userProfile.name,
        age: userProfile.age ? parseInt(userProfile.age) : null,
        dob: userProfile.dob,
        caste: userProfile.caste,
        address: userProfile.address,
        income: userProfile.income ? parseFloat(userProfile.income) : null,
        occupation: userProfile.occupation
      };

      const res = await fetch(`${API_BASE_URL}/profile/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        navigate('/upload');
      } else {
        const errData = await res.json();
        setError(`Failed to save profile: ${errData.detail || 'Server error'}`);
      }
    } catch (err) {
      setError('Network error saving profile data.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else submitProfile();
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2>Complete Your Profile</h2>
        <p className="text-muted">Step {step} of {totalSteps}</p>
        <div style={{ background: 'var(--border-color)', height: '6px', borderRadius: '3px', marginTop: '1rem' }}>
          <div style={{ 
            background: 'var(--primary-blue)', width: `${(step / totalSteps) * 100}%`, height: '100%', transition: 'width 0.3s ease'
          }}></div>
        </div>
      </div>
      
      {error && <div style={{ color: 'var(--danger-red)', marginBottom: '1rem', padding: '0.5rem', background: 'var(--light-danger)', borderRadius: '4px' }}>{error}</div>}

      <div style={{ minHeight: '280px' }}>
        {step === 1 && (
          <div className="animate-fade-in">
            <h3>Basic Information</h3>
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={userProfile.name} onChange={handleChange} className="form-control" placeholder="As per Aadhaar" />
            </div>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input type="number" name="age" value={userProfile.age} onChange={handleChange} className="form-control" placeholder="Years" />
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              <input type="date" name="dob" value={userProfile.dob} onChange={handleChange} className="form-control" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h3>Demographics</h3>
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Caste Category</label>
              <select name="caste" value={userProfile.caste} onChange={handleChange} className="form-control">
                <option value="">Select Category</option>
                <option value="General">General</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <textarea name="address" value={userProfile.address} onChange={handleChange} className="form-control" placeholder="House No, Street, City, State" rows="3"></textarea>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <h3>Financial Details</h3>
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Annual Income (₹)</label>
              <input type="number" name="income" value={userProfile.income} onChange={handleChange} className="form-control" placeholder="e.g. 250000" />
            </div>
            <div className="form-group">
              <label className="form-label">Occupation</label>
              <select name="occupation" value={userProfile.occupation} onChange={handleChange} className="form-control">
                <option value="">Select Occupation</option>
                <option value="Farmer">Farmer</option>
                <option value="Student">Student</option>
                <option value="Salaried">Salaried</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Unemployed">Unemployed</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <button className="btn btn-outline" onClick={handlePrev} disabled={step === 1 || isLoading} style={{ opacity: step === 1 ? 0.5 : 1 }}>
          <ArrowLeft size={18} /> Back
        </button>
        <button className="btn btn-primary" onClick={handleNext} disabled={isLoading}>
          {isLoading ? <Loader className="animate-spin" size={18} /> : <>{step === totalSteps ? 'Save Profile' : 'Next'} <ArrowRight size={18} /></>}
        </button>
      </div>
    </div>
  );
};

export default ProfileForm;
