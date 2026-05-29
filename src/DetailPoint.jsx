import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { routeData } from './data/routeData';
import './DetailPoint.css'; 

function DetailPoint() {
  const { id } = useParams();
  const point = routeData[id];

  // State untuk menyimpan status checklist interaktif
  const [checkedItems, setCheckedItems] = useState({});

  // Reset checkbox jika ID point berubah
  useEffect(() => {
    setCheckedItems({});
  }, [id]);

  if (!point) {
    return (
      <div className="not-found-container">
        <h2>Poin Tidak Ditemukan 📍</h2>
        <p>Silakan scan kembali QR Code resmi di jalur pendakian.</p>
      </div>
    );
  }

  // Nomor WhatsApp Basecamp / Ranger
  const WHATSAPP_NUMBER = "6281234567890"; 
  const emergencyMessage = encodeURIComponent(
    `DARURAT! Saya memerlukan bantuan di Jalur Kemal Muluk.\n📍 Titik Lokasi: ${point.title}\n⛰️ Ketinggian: ${point.elevation}\n🧭 Koordinat: ${point.coordinates ? `${point.coordinates.latitude}, ${point.coordinates.longitude}` : 'Tidak terdeteksi'}`
  );
  const waEmergencyLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${emergencyMessage}`;

  // Fungsi pembantu warna tingkat kesulitan
  const getDifficultyColor = (level) => {
    if (level === "Mudah") return "#10b981"; 
    if (level === "Sedang") return "#f59e0b"; 
    return "#ef4444"; 
  };

  // Handler toggle checklist
  const handleToggleCheck = (index) => {
    setCheckedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="detail-container">
      
      {/* 1. HERO IMAGE WITH PREMIUM GRADIENT */}
      <div className="hero-wrapper">
        <img src={point.image} alt={point.title} className="hero-image" />
        <div className="hero-gradient" />
        
        {/* Badge Tingkat Kesulitan */}
        <div 
          className="difficulty-badge" 
          style={{ backgroundColor: getDifficultyColor(point.difficulty) }}
        >
          🏃‍♂️ {point.difficulty}
        </div>
      </div>

      {/* INDENTASI KONTEN */}
      <div className="content-body">
        
        {/* JUDUL UTAMA */}
        <div className="subtitle">Ranger Digital Guide</div>
        <h1 className="main-title">{point.title}</h1>

        {/* 2. DASHBOARD STATISTIK UTAMA (4 GRID) */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Altitud</div>
            <div className="stat-value">⛰️ {point.elevation}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-label">Sinyal Seluler</div>
            <div className="stat-value">📶 {point.signalStrength}</div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Camp Area</div>
            <div 
              className="stat-value" 
              style={{ color: point.isCampSite ? '#10b981' : '#ef4444' }}
            >
              ⛺ {point.isCampSite ? "Diizinkan" : "Tidak Diizinkan"}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Koordinat GPS</div>
            <div className="stat-value-small">
              📍 {point.coordinates ? `${point.coordinates.latitude}, ${point.coordinates.longitude}` : '-'}
            </div>
          </div>
        </div>

        {/* 3. ESTIMASI BERJALAN */}
        <div className="eta-banner">
          <span className="eta-icon">⏱️</span>
          <div>
            <div className="stat-label" style={{ textTransform: 'uppercase' }}>Target Trekking Selanjutnya</div>
            <div className="eta-text">{point.eta}</div>
          </div>
        </div>

        {/* 4. RISK ALERT BANNER */}
        {point.riskAlert && (
          <div className="risk-banner">
            <strong className="risk-title">🚨 Peringatan Bahaya Jalur:</strong>
            {point.riskAlert}
          </div>
        )}

        {/* 5. DESKRIPSI MEDAN */}
        <div style={{ marginBottom: '24px' }}>
          <h4 className="section-title">Informasi Medan & Navigasi</h4>
          <p className="section-description">{point.description}</p>
        </div>

        {/* 6. INFO LINGKUNGAN (MATA AIR) */}
        <div className="info-box">
          <h4 className="info-box-title">🌿 Geografis & Mata Air Pos</h4>
          <div className="info-item">
            <span className="info-icon">💧</span>
            <div>
              <strong className="info-label">Mata Air:</strong>
              <span className="info-text">{point.waterSource}</span>
            </div>
          </div>
        </div>

        {/* --- PENYESUAIAN BARU: GALERI BIODIVERSITAS --- */}
        {point.biodiversity && Array.isArray(point.biodiversity) && point.biodiversity.length > 0 && (
          <div className="biodiversity-section">
            <h4 className="section-title">📸 Flora & Fauna Teramati</h4>
            <div className="biodiversity-grid">
              {point.biodiversity.map((bio, index) => (
                <div key={index} className="biodiversity-card">
                  <div className="bio-image-wrapper">
                    <img src={bio.image} alt={bio.name} className="bio-image" />
                    <span className={`bio-badge ${bio.type.toLowerCase()}`}>
                      {bio.type === "Flora" ? "🌿 Flora" : "🦊 Fauna"}
                    </span>
                  </div>
                  <div className="bio-info">
                    <span className="bio-name">{bio.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. CHECKLIST INTERAKTIF */}
        <div className="info-box">
          <h4 className="checklist-title">📋 Protokol Poin Pendaki:</h4>
          <div className="checklist-group">
            {point.checklist && point.checklist.map((item, index) => (
              <label 
                key={index} 
                className="checklist-label"
                style={{ 
                  color: checkedItems[index] ? '#6b7280' : '#d1d5db',
                  textDecoration: checkedItems[index] ? 'line-through' : 'none',
                  backgroundColor: checkedItems[index] ? 'rgba(31, 41, 55, 0.3)' : 'rgba(31, 41, 55, 0.6)',
                }}
              >
                <input 
                  type="checkbox" 
                  checked={!!checkedItems[index]} 
                  onChange={() => handleToggleCheck(index)}
                  className="checklist-checkbox"
                />
                <span className="checklist-text">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 8. RANGER NOTES */}
        <div className="ranger-box">
          <strong className="ranger-title">🥾 Ranger Notes:</strong>
          {point.tips}
        </div>

        {/* 9. NAVIGATION BUTTON */}
        {point.mapsLink && (
          <a href={point.mapsLink} target="_blank" rel="noopener noreferrer" className="maps-btn">
            Sinkronkan Google Maps 🗺️
          </a>
        )}

        {/* FOOTER */}
        <div className="footer-container">
          <p className="footer-margin">Salam Lestari • Jaga Kebersihan Jalur Kemal Muluk</p>
          <p className="footer-text">© 2026 KKN Sukadana • Universitas Mataram</p>
        </div>

      </div>

      {/* 10. FLOATING STICKY EMERGENCY SOS BUTTON (WHATSAPP) */}
      <div className="floating-container">
        <a href={waEmergencyLink} target="_blank" rel="noopener noreferrer" className="sos-btn">
          <span>🚨</span> HUBUNGI BASECAMP (SOS)
        </a>
      </div>

    </div>
  );
}

export default DetailPoint;