import React from 'react';
import { MapPin, Phone } from 'lucide-react';

function HelpCenters() {
  const centers = [
    { name: 'City Civil Service Center', address: '123 Main Street, Block A, GLA City District', phone: '+91 9876543210', distance: '2.4 km' },
    { name: 'Regional Panchayat Office', address: '45 Gram Sabha Path, Rural Area Sector 4', phone: '+91 8765432109', distance: '5.1 km' },
    { name: 'Digital Seva Kendra (CSC)', address: 'Shop 12, Market Complex, North Avenue', phone: '+91 7654321098', distance: '1.2 km' }
  ];

  return (
    <div>
       <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Nearby Help Centers</h1>
       <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Get in-person assistance for document verification and application processing.</p>

       <div className="grid-cols-3">
         {centers.map((center, idx) => (
           <div key={idx} className="card">
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ padding: '0.5rem', background: '#fee2e2', color: '#ef4444', borderRadius: '50%' }}>
                  <MapPin size={24} />
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>{center.name}</h3>
             </div>
             
             <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', minHeight: '40px' }}>
               {center.address}
             </p>
             
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-main)' }}>
                 <Phone size={14} color="var(--primary)" /> {center.phone}
               </div>
               <span className="badge badge-info">{center.distance}</span>
             </div>
           </div>
         ))}
       </div>
    </div>
  );
}

export default HelpCenters;
