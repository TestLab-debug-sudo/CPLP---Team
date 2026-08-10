import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../data/translation';
import { Award, Calendar, ExternalLink, Download, X, Printer } from 'lucide-react';

const Certificates = () => {
  const { certificates, language } = useContext(AppContext);
  const t = translations[language] || translations.en;

  const [activeCert, setActiveCert] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="certificates-view fade-in">
      <section className="certificates-header glass-card">
        <h2>Earned Credentials</h2>
        <p>Review and download certificates received by passing assessments with score &ge; 80% or finishing courses.</p>
      </section>

      {certificates.length === 0 ? (
        <div className="glass-card empty-certs-card">
          <Award className="empty-award-icon" />
          <h3>No Certificates Earned Yet</h3>
          <p>Complete courses or pass advanced assessments with a score of 80% or higher to earn official certificates of achievement.</p>
        </div>
      ) : (
        <div className="grid-2 certificates-grid">
          {certificates.map(cert => (
            <div key={cert.id} className="glass-card certificate-card">
              <div className="cert-left">
                <Award className="cert-badge-icon" />
              </div>
              <div className="cert-right">
                <span className="badge badge-accent">Verified Achievement</span>
                <h3>{cert.courseName}</h3>
                <p className="cert-meta">
                  <span>📅 Date: {cert.date}</span>
                  <span>🔑 ID: {cert.id}</span>
                </p>
                <button className="btn btn-secondary btn-sm" onClick={() => setActiveCert(cert)}>
                  View & Download <ExternalLink size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Certificate SVG Modal */}
      {activeCert && (
        <div className="cert-modal-overlay fade-in">
          <div className="cert-modal-card glass-card">
            <div className="modal-header-row">
              <h3>Certificate Viewer</h3>
              <div className="btn-group-sm">
                <button className="btn btn-secondary btn-sm" onClick={handlePrint}><Printer size={14} /> Print Certificate</button>
                <button className="btn btn-secondary btn-icon" onClick={() => setActiveCert(null)}><X size={18} /></button>
              </div>
            </div>

            {/* Printable Frame Area */}
            <div className="print-certificate-frame" id="printable-cert">
              <svg viewBox="0 0 800 550" className="diploma-svg">
                {/* Borders */}
                <rect x="15" y="15" width="770" height="520" rx="10" fill="none" stroke="#f59e0b" strokeWidth="6" />
                <rect x="25" y="25" width="750" height="500" rx="6" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
                
                {/* Background Details */}
                <circle cx="0" cy="0" r="180" fill="rgba(147, 51, 234, 0.05)" />
                <circle cx="800" cy="550" r="220" fill="rgba(6, 182, 212, 0.04)" />

                {/* Content */}
                <text x="400" y="80" textAnchor="middle" fill="#9333ea" fontSize="16" fontWeight="bold" letterSpacing="6">AURACODE ACADEMY</text>
                <text x="400" y="140" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="800" letterSpacing="2">CERTIFICATE OF ACHIEVEMENT</text>
                
                <text x="400" y="200" textAnchor="middle" fill="#9ca3af" fontSize="16" fontStyle="italic">This is proudly presented to</text>
                <text x="400" y="250" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="bold" textDecoration="underline">{activeCert.studentName}</text>
                
                <text x="400" y="300" textAnchor="middle" fill="#9ca3af" fontSize="15">for successfully mastering the curriculum constraints of</text>
                <text x="400" y="340" textAnchor="middle" fill="#22d3ee" fontSize="24" fontWeight="700">{activeCert.courseName}</text>
                
                <text x="400" y="380" textAnchor="middle" fill="#9ca3af" fontSize="14">with a passing score of {activeCert.score}</text>

                {/* Footer Signatures & Stamp */}
                <line x1="150" y1="460" x2="300" y2="460" stroke="#4b5563" strokeWidth="1" />
                <text x="225" y="480" textAnchor="middle" fill="#9ca3af" fontSize="12">Aura AI Registrar</text>
                
                <line x1="500" y1="460" x2="650" y2="460" stroke="#4b5563" strokeWidth="1" />
                <text x="575" y="480" textAnchor="middle" fill="#9ca3af" fontSize="12">Dean of Engineering</text>

                {/* Seal sticker */}
                <g transform="translate(400, 460)">
                  <polygon points="0,-25 7,-7 25,-7 10,5 15,23 0,12 -15,23 -10,5 -25,-7 -7,-7" fill="#f59e0b" />
                  <circle cx="0" cy="0" r="16" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="30" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold">VERIFIED</text>
                </g>

                {/* Hash code */}
                <text x="40" y="505" fill="#6b7280" fontSize="10" fontFamily="monospace">VERIFICATION CODE: {activeCert.hash}</text>
                <text x="760" y="505" textAnchor="end" fill="#6b7280" fontSize="10">ISSUED ON: {activeCert.date}</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .certificates-view {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .certificates-header {
          padding: 20px 24px;
        }

        .empty-certs-card {
          padding: 60px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .empty-award-icon {
          width: 60px;
          height: 60px;
          color: var(--text-muted);
        }

        /* Certificate List Grid Cards */
        .certificates-grid {
          gap: 24px;
        }

        .certificate-card {
          padding: 20px;
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .cert-left {
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          padding: 16px;
          border-radius: var(--radius-sm);
          color: #f59e0b;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .cert-badge-icon {
          width: 36px;
          height: 36px;
        }

        .cert-right {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          flex: 1;
        }

        .cert-right h3 {
          font-size: 1.15rem;
          margin-bottom: 2px;
          color: var(--text-primary);
        }

        .cert-meta {
          display: flex;
          gap: 16px;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        /* Modal popup stylesheets */
        .cert-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
        }

        .cert-modal-card {
          width: 860px;
          max-width: 100%;
          padding: 0;
          overflow: hidden;
          background: var(--bg-secondary);
          border-color: var(--color-accent);
        }

        .modal-header-row {
          padding: 16px 24px;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header-row h3 {
          margin-bottom: 0;
        }

        .print-certificate-frame {
          padding: 24px;
          background: #0f101f;
        }

        .diploma-svg {
          width: 100%;
          height: auto;
          background: #0f101f;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }

        /* Custom print stylesheet rules */
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-cert, #printable-cert * {
            visibility: visible;
          }
          #printable-cert {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: #fff !important;
            padding: 0;
          }
          .diploma-svg {
            background: #fff !important;
            box-shadow: none !important;
          }
          .diploma-svg text {
            fill: #000000 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Certificates;
