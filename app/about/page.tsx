"use client";

import Link from 'next/link';

export default function AboutPage() {
  const menuLinks = [
    { label: 'Home', path: '/' },
    { label: 'Catalog', path: '/catalog' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <div style={{ 
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif', 
      background: '#ffffff', // Pure white page background
      color: '#1e293b', 
      minHeight: '100vh',
      padding: '0 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      overflowX: 'hidden',
      boxSizing: 'border-box'
    }}>
      
      {/* Mobile-Friendly Navigation Bar */}
      <header style={{ 
        maxWidth: '1200px', 
        width: '100%', 
        margin: '0 auto', 
        padding: '20px 0', 
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'wrap', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        gap: '15px', 
        borderBottom: '1px solid #e2e8f0',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {/* Logo Built Directly into the Code */}
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            border: '4px solid #00469c', 
            borderRightColor: 'transparent',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            position: 'relative',
            boxSizing: 'border-box'
          }}>
            <span style={{ color: '#00469c', fontWeight: '900', fontSize: '18px', marginLeft: '-2px' }}>S</span>
            <div style={{ position: 'absolute', right: '-8px', top: '7px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div style={{ width: '5px', height: '5px', background: '#0080ff' }}></div>
              <div style={{ width: '5px', height: '5px', background: '#0080ff' }}></div>
              <div style={{ width: '5px', height: '5px', background: '#0080ff' }}></div>
            </div>
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '19px', color: '#00469c', letterSpacing: '0.5px' }}>SonicResume Group</span>
        </div>

        {/* Dynamic Navigation Menu */}
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '14px', fontWeight: '500' }}>
          {menuLinks.map((link, idx) => (
            <Link key={idx} href={link.path} style={{ color: link.label === 'About' ? '#00469c' : '#475569', textDecoration: 'none', fontWeight: link.label === 'About' ? 'bold' : '500', padding: '6px 0' }}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Main Content Layout Container */}
      <main style={{ maxWidth: '1200px', width: '100%', margin: '30px auto', boxSizing: 'border-box' }}>
        <div style={{ marginBottom: '30px', textAlign: 'left' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '10px', color: '#0f172a' }}>About SonicResume Group</h1>
          <p style={{ color: '#475569', fontSize: '15px', maxWidth: '700px', lineHeight: '1.6' }}>
            Evolving from career-focused solutions into a broader group delivering integrated technology, automation, and modern digital services.
          </p>
        </div>
        {/* BLUE AND WHITE HIGH-CONTRAST DATA BLOCK */}
        <div style={{ 
          background: '#00469c', // Corporate brand blue panel background
          padding: '35px 25px', 
          borderRadius: '16px', 
          boxShadow: '0 10px 25px rgba(0, 70, 156, 0.15)',
          boxSizing: 'border-box',
          textAlign: 'left'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0 0 15px 0', color: '#ffffff' }}>Ecosystem & Vision</h2>
          <p style={{ color: '#ffffff', fontSize: '14px', lineHeight: '1.6', margin: '0 0 20px 0', opacity: '0.95' }}>
            SonicResume Group brings speed, intelligence, and continuity together. We build our applications using modern, reliable technologies, with Python and Node.js at the core. Python powers our background intelligence, analysis, and deep file processing, while Node.js handles fast runtime APIs, real-time automation, and secure system integrations.
          </p>
          <p style={{ color: '#ffffff', fontSize: '14px', lineHeight: '1.6', margin: 0, opacity: '0.9' }}>
            Our applications are explicitly designed to operate as a completely connected network of services rather than isolated software pieces. Components naturally share internal environment data, context parameter layers, and data paths so your systems stay in sync and automation occurs smoothly across local files or active global cloud clusters.
          </p>
        </div>

      </main>

      {/* Mobile-Friendly Footer */}
      <footer style={{ maxWidth: '1200px', width: '100%', margin: '30px auto 0 auto', padding: '30px 0', borderTop: '1px solid #e2e8f0', color: '#64748b', fontSize: '12px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <p style={{ fontWeight: 'bold', color: '#475569', margin: '0 0 5px 0' }}>SonicResume Group</p>
            <p style={{ margin: '0', fontSize: '11px', color: '#94a3b8' }}>Proudly powered by Noah a Division of SonicResume Group</p>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms & Conditions</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
