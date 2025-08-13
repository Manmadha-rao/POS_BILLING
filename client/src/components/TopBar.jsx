/**import React from 'react';

export default function TopBar({ categories, active, setActive, cashierName, onLogout }) {
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:'#fff',padding:12,borderRadius:6,boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{width:46,height:46,background:'#111',borderRadius:6,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}}>4AM</div>
        <div style={{fontWeight:700}}>4 AM Biryani</div>
      </div>
      <div>
        <select value={active} onChange={e => setActive(e.target.value)} style={{padding:8,borderRadius:6}}>
          <option value=''>All</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div>{cashierName}</div>
        <button onClick={onLogout} style={{padding:'6px 10px',background:'#ef4444',color:'#fff',border:0,borderRadius:6}}>Logout</button>
      </div>
    </div>
  );
}*/

import React from 'react';

export default function TopBar({ categories, active, setActive, cashierName, onLogout }) {
  const mainButtons = [
    { label: "All", value: "" },
    { label: "Biryani", value: "Biryani" },
    { label: "Starters", value: "Starters" },
    { label: "Drinks", value: "Drinks" },
  ];

  return (
    <div
      style={{
        position: 'sticky', // keeps it at the top while scrolling
        top: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#fff',
        padding: '8px 12px',
        borderRadius: 6,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        userSelect: 'none',
        gap: 12,
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 46,
            height: 46,
            background: '#111',
            borderRadius: 6,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: 16,
            userSelect: 'none',
          }}
        >
          4AM
        </div>
        <div style={{ fontWeight: 700, fontSize: 18, whiteSpace: 'nowrap' }}>4 AM Biryani</div>
      </div>

      {/* Main category buttons (center) */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          scrollbarWidth: 'thin',
          scrollbarColor: '#a1a1aa transparent',
          flex: '1',
          justifyContent: 'center',
        }}
      >
        {mainButtons.map((btn) => (
          <button
            key={btn.value}
            onClick={() => setActive(btn.value)}
            style={{
              flex: '0 0 auto',
              padding: '8px 16px',
              borderRadius: 20,
              border: '1.5px solid',
              borderColor: active === btn.value ? '#16a34a' : '#d1d5db',
              backgroundColor: active === btn.value ? '#dcfce7' : '#fff',
              color: active === btn.value ? '#15803d' : '#374151',
              cursor: 'pointer',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              transition: 'all 0.3s ease',
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Cashier & Logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontWeight: 600, color: '#374151' }}>{cashierName}</div>
        <button
          onClick={onLogout}
          style={{
            padding: '6px 12px',
            background: '#ef4444',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'background-color 0.3s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#dc2626')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ef4444')}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
