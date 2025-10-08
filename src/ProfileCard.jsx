import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
  // ========== States ==========
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [favoriteHobbies, setFavoriteHobbies] = useState([]);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', message: '' });

  // ========== Helpers ==========
  const getInitials = (name) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

  // ========== Handlers ==========
  const toggleTheme = () => setIsDarkMode(v => !v);

  const handleCardClick = () => setViewCount(c => c + 1);

  const toggleFavoriteHobby = (hobby) => {
    setFavoriteHobbies(prev =>
      prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
    );
  };

  const handleSkillClick = (skill) => {
    alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
  };

  const handleContactClick = (e) => {
    e.stopPropagation();
    setShowContactForm(true);
  };

  const submitContact = (e) => {
    e.preventDefault();
    alert(
      `ส่งข้อความถึง ${profile.name}\nจาก: ${contactForm.name}\nข้อความ: ${contactForm.message}\nอีเมลปลายทาง: ${profile.email}`
    );
    setShowContactForm(false);
    setContactForm({ name: '', message: '' });
  };

  return (
    <div className={cardClassName} onClick={handleCardClick}>
      {/* View counter */}
      <div className="view-counter">👁️ Views: {viewCount}</div>

      {/* Header */}
      <div className="profile-header">
        <button
          className="theme-toggle"
          onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
          title="Toggle theme"
        >
          {isDarkMode ? '🌙' : '☀️'}
        </button>

        <div className="profile-avatar">
          {getInitials(profile.name)}
        </div>
        <h1 className="profile-name">{profile.name}</h1>
        <div className="student-id">{profile.studentId}</div>
      </div>

      {/* Info grid */}
      <div className="profile-info">
        <div className="info-item">
          <div className="info-label">สาขา</div>
          <div className="info-value">{profile.major}</div>
        </div>
        <div className="info-item">
          <div className="info-label">ชั้นปี</div>
          <div className="info-value">{profile.year}</div>
        </div>
        <div className="info-item">
          <div className="info-label">อายุ</div>
          <div className="info-value">{profile.age} ปี</div>
        </div>
        <div className="info-item">
          <div className="info-label">เกรด</div>
          <div className="info-value">
            {profile.gpa.toFixed(2)}{profile.gpa >= 3.5 && ' 🌟'}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="profile-section">
        <h3>🏆 Achievements</h3>
        <div className="achievements">
          {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
          {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
          {favoriteHobbies.length >= 3 && <span className="achievement-badge">🎉 Active Hobbyist</span>}
        </div>
      </div>

      {/* Hobbies */}
      <div className="profile-section">
        <h3>🎯 งานอดิเรก</h3>
        <ul className="hobbies-list">
          {profile.hobbies.map((hobby, idx) => (
            <li
              key={idx}
              className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
              onClick={(e) => { e.stopPropagation(); toggleFavoriteHobby(hobby); }}
              title="คลิกเพื่อเพิ่ม/ลบจากรายการโปรด"
            >
              {hobby} {favoriteHobbies.includes(hobby) && '💖'}
            </li>
          ))}
        </ul>
      </div>

      {/* Skills */}
      <div className="profile-section">
        <h3>💻 ทักษะ</h3>
        <div className="skills">
          {profile.skills.map((skill, index) => (
            <div
              key={index}
              className="skill-tag"
              onClick={(e) => { e.stopPropagation(); handleSkillClick(skill); }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      {profile.socialLinks && profile.socialLinks.length > 0 && (
        <div className="profile-section">
          <h3>🌐 Social Media</h3>
          <div className="social-links">
            {profile.socialLinks.map((s, i) => (
              <a
                key={i}
                className="social-link"
                href={s.url}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      {!showContactForm ? (
        <button
          className="contact-button"
          onClick={handleContactClick}
        >
          📧 ติดต่อ {profile.name}
        </button>
      ) : (
        <div className="contact-form" onClick={(e) => e.stopPropagation()}>
          <h3>ติดต่อ {profile.name}</h3>
          <form onSubmit={submitContact}>
            <input
              type="text"
              placeholder="ชื่อของคุณ"
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              required
            />
            <textarea
              placeholder="พิมพ์ข้อความ…"
              rows="4"
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              required
            />
            <div className="contact-actions">
              <button type="button" onClick={() => setShowContactForm(false)}>ยกเลิก</button>
              <button type="submit">ส่งข้อความ</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
