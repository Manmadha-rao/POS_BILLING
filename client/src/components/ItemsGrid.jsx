/*import React from 'react';

export default function ItemsGrid({ items, addToBill }) {
  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
      {items.map(it => (
        <div key={it.id} style={{background:'#fff',padding:12,borderRadius:8,display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div>
            <div style={{fontWeight:600}}>{it.name}</div>
            <div style={{color:'#6b7280'}}>₹{parseFloat(it.price).toFixed(2)}</div>
          </div>
          <button onClick={() => addToBill(it)} style={{marginTop:8,padding:8,background:'#16a34a',color:'#fff',border:0,borderRadius:6}}>Add</button>
        </div>
      ))}
    </div>
  );
}
*/



//it was okay wihout images

/***import React from 'react';

export default function ItemsGrid({ items, addToBill }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
      gap: 12,
    }}>
      {items.map(it => (
        <div
          key={it.id}
          style={{
            background: '#fff',
            padding: 12,
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgb(0 0 0 / 0.1)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onClick={() => addToBill(it)}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div>
            <div style={{fontWeight: 600, fontSize: 14}}>{it.name}</div>
            <div style={{color: '#6b7280', marginTop: 4}}>₹{Number(it.price).toFixed(2)}</div>
          </div>
          <button
            onClick={e => {
              e.stopPropagation();
              addToBill(it);
            }}
            style={{
              marginTop: 8,
              padding: 8,
              background: '#16a34a',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#15803d'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#16a34a'}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}*/


import React from 'react';

export default function ItemsGrid({ items, addToBill }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 12,
      }}
    >
      {items.map((it) => (
        <div
          key={it.id}
          style={{
            background: '#fff',
            padding: 12,
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgb(0 0 0 / 0.1)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onClick={() => addToBill(it)}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {/* Product image */}
          {it.image_url && (
            <img
              src={it.image_url}
              alt={it.name}
              style={{
                width: '100%',
                height: 100,
                objectFit: 'cover',
                borderRadius: 6,
                marginBottom: 8,
              }}
            />
          )}

          {/* Product details */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{it.name}</div>
            <div style={{ color: '#6b7280', marginTop: 4 }}>
              ₹{Number(it.price).toFixed(2)}
            </div>
          </div>

          {/* Add button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToBill(it);
            }}
            style={{
              marginTop: 8,
              padding: 8,
              background: '#16a34a',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#15803d')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#16a34a')
            }
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}
