import { createContext, useState, useContext } from 'react';

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

// Natively configured API URL
export const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const GlobalProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: '',
    dob: '',
    caste: '',
    address: '',
    income: '',
    occupation: ''
  });

  const [documents, setDocuments] = useState({
    aadhaar: null,
    incomeCert: null,
    casteCert: null,
    bankPassbook: null
  });

  const [verificationResult, setVerificationResult] = useState(null);

  const value = {
    userId,
    setUserId,
    userProfile,
    setUserProfile,
    documents,
    setDocuments,
    verificationResult,
    setVerificationResult,
    isVerifying,
    setIsVerifying
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
};
