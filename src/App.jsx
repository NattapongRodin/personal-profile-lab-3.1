import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "นัฐพงศ์ รอดอินทร์",
        studentId: "67543210020-3",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 19,
        gpa: 3.25,
        email: "nattapong_ro67@live.rmutl.ac.th",
        hobbies: [
            "เล่นบาส",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "ร้องเพลง"
        ],
        skills: [
            "JavaScript",
            "HTML/CSS",
            "Python",
            "Node.js"
        ],
        socialLinks: [
        { platform: "GitHub", url: "https://github.com/NattapongRodin" },
        { platform: "Instagram", url: "https://www.instagram.com/mmmmntp._/" },
    ]
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;