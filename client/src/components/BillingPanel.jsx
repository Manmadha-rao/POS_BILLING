/***import React from 'react';

export default function BillingPanel({ items, updateQty, removeItem, onPrint, onNew }) {
  const subtotal = items.reduce((s, it) => s + it.qty * parseFloat(it.price), 0);
  return (
    <div style={{background:'#fff',padding:12,borderRadius:8}}>
      <h3 style={{marginTop:0}}>Billing</h3>
      <div style={{maxHeight:320,overflow:'auto'}}>
        {items.length === 0 && <div style={{color:'#6b7280'}}>No items</div>}
        {items.map(it => (
          <div key={it.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #e5e7eb',padding:'8px 0'}}>
            <div>
              <div style={{fontWeight:600}}>{it.name}</div>
              <div style={{color:'#6b7280'}}>₹{(it.price).toFixed(2)} x {it.qty}</div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <input type="number" value={it.qty} min={1} onChange={e => updateQty(it.id, Math.max(1, Number(e.target.value)))} style={{width:56,padding:6}} />
              <div style={{width:80,textAlign:'right'}}>₹{(it.qty * it.price).toFixed(2)}</div>
              <button onClick={() => removeItem(it.id)} style={{padding:'6px 8px',background:'#ef4444',color:'#fff',border:0,borderRadius:6}}>X</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <div style={{display:'flex',justifyContent:'space-between',fontWeight:700}}>Subtotal <div>₹{subtotal.toFixed(2)}</div></div>
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button onClick={onPrint} style={{flex:1,padding:10,background:'#0ea5a4',color:'#fff',border:0,borderRadius:6}}>Print Receipt</button>
          <button onClick={onNew} style={{padding:'10px 12px',background:'#e5e7eb',border:0,borderRadius:6}}>New Bill</button>
        </div>
      </div>
    </div>
  );
}***/





///                                                                   it was working not delete




/**import React from 'react';

export default function BillingPanel({ items, updateQty, removeItem, onPrint, onNew }) {
  const subtotal = items.reduce((s, it) => s + it.qty * Number(it.price), 0);
  
  return (
    <div style={{background:'#fff',padding:12,borderRadius:8}}>
      <h3 style={{marginTop:0}}>Billing</h3>
      <div style={{maxHeight:320,overflow:'auto'}}>
        {items.length === 0 && <div style={{color:'#6b7280'}}>No items</div>}
        {items.map(it => (
          <div key={it.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #e5e7eb',padding:'8px 0'}}>
            <div>
              <div style={{fontWeight:600}}>{it.name}</div>
              <div style={{color:'#6b7280'}}>₹{Number(it.price).toFixed(2)} x {it.qty}</div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <input
                type="number"
                value={it.qty}
                min={1}
                onChange={e => updateQty(it.id, Math.max(1, Number(e.target.value)))}
                style={{width:56,padding:6}}
              />
              <div style={{width:80,textAlign:'right'}}>₹{(it.qty * Number(it.price)).toFixed(2)}</div>
              <button onClick={() => removeItem(it.id)} style={{padding:'6px 8px',background:'#ef4444',color:'#fff',border:0,borderRadius:6}}>X</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <div style={{display:'flex',justifyContent:'space-between',fontWeight:700}}>
          Subtotal <div>₹{subtotal.toFixed(2)}</div>
        </div>
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button onClick={onPrint} style={{flex:1,padding:10,background:'#0ea5a4',color:'#fff',border:0,borderRadius:6}}>Print Receipt</button>
          <button onClick={onNew} style={{padding:'10px 12px',background:'#e5e7eb',border:0,borderRadius:6}}>New Bill</button>
        </div>
      </div>
    </div>
  );
}*/


//do not delete it was working without csh qr code and return amount not added 

/***import React from 'react';

export default function BillingPanel({ items, updateQty, removeItem, onPrint, onNew }) {
  const subtotal = items.reduce((s, it) => s + it.qty * Number(it.price), 0);

  return (
    <div style={{
      background: '#fff',
      padding: 12,
      borderRadius: 8,
      boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      maxHeight: '600px',
    }}>
      <h3 style={{ marginTop: 0, marginBottom: 12, fontWeight: 700, fontSize: 20 }}>Billing</h3>
      <div style={{
        flex: 1,
        overflowY: 'auto',
        borderTop: '1px solid #e5e7eb',
        borderBottom: '1px solid #e5e7eb',
        paddingTop: 8,
        paddingBottom: 8,
      }}>
        {items.length === 0 ? (
          <div style={{color: '#6b7280', fontStyle: 'italic'}}>No items</div>
        ) : (
          items.map(it => (
            <div
              key={it.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #e5e7eb',
                padding: '8px 0',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div style={{flex: '1 1 60%'}}>
                <div style={{fontWeight: 600}}>{it.name}</div>
                <div style={{color: '#6b7280'}}>
                  ₹{Number(it.price).toFixed(2)} x {it.qty}
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flex: '1 1 35%',
                justifyContent: 'flex-end',
              }}>
                <input
                  type="number"
                  value={it.qty}
                  min={1}
                  onChange={e => updateQty(it.id, Math.max(1, Number(e.target.value)))}
                  style={{
                    width: 56,
                    padding: 6,
                    borderRadius: 6,
                    border: '1px solid #ccc',
                    textAlign: 'center',
                    fontSize: 14,
                  }}
                />
                <div style={{ width: 80, textAlign: 'right', fontWeight: 600 }}>
                  ₹{(it.qty * Number(it.price)).toFixed(2)}
                </div>
                <button
                  onClick={() => removeItem(it.id)}
                  style={{
                    padding: '6px 10px',
                    background: '#ef4444',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                  title="Remove item"
                >
                  X
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16 }}>
          Subtotal <div>₹{subtotal.toFixed(2)}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button
            onClick={onPrint}
            style={{
              flex: '1 1 auto',
              padding: 12,
              background: '#0ea5a4',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#089ca0')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0ea5a4')}
          >
            Print Receipt
          </button>
          <button
            onClick={onNew}
            style={{
              flex: '0 0 auto',
              padding: '12px 20px',
              background: '#e5e7eb',
              border: 'none',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
              color: '#374151',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d1d5db')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e5e7eb')}
          >
            New Bill
          </button>
        </div>
      </div>
    </div>
  );
}
**/



import React, { useState, useEffect } from 'react';

export default function BillingPanel({ items, updateQty, removeItem, onPrint, onNew }) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashGiven, setCashGiven] = useState('');

  const subtotal = items.reduce((s, it) => s + it.qty * Number(it.price), 0);

  const change = paymentMethod === 'cash' && cashGiven
    ? Number(cashGiven) - subtotal
    : 0;

  /***const handlePrint = () => {
    const paymentDetails = {
      method: paymentMethod,
      cashGiven: paymentMethod === 'cash' ? Number(cashGiven) : null,
      change: paymentMethod === 'cash' ? change : null,
    };
    onPrint(paymentDetails);
  };*/

  const handlePrint = () => {
    // Validate payment method
    if (!paymentMethod) {
      alert("Please select a payment method before printing.");
      return;
    }
  
    if (paymentMethod === "cash") {
      if (!cashGiven) {
        alert("Please enter the cash given amount.");
        return;
      }
  
      if (Number(cashGiven) < subtotal) {
        const proceed = window.confirm(
          `Pending amount: ₹${Math.abs(change).toFixed(2)}. Do you want to continue?`
        );
        if (!proceed) return;
      }
    }
  
    const paymentDetails = {
      method: paymentMethod,
      cashGiven: paymentMethod === "cash" ? Number(cashGiven) : null,
      change: paymentMethod === "cash" ? change : null,
    };
  
    onPrint(paymentDetails);
  };
    

  // Reset payment fields when items are cleared
  useEffect(() => {
    if (items.length === 0) {
      setPaymentMethod('cash');
      setCashGiven('');
    }
  }, [items]);

  return (
    <div style={{
      background: '#fff',
      padding: 12,
      borderRadius: 8,
      boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      maxHeight: '600px',
    }}>
      <h3 style={{ marginTop: 0, marginBottom: 12, fontWeight: 700, fontSize: 20 }}>Billing</h3>

      {/* Items list */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        borderTop: '1px solid #e5e7eb',
        borderBottom: '1px solid #e5e7eb',
        paddingTop: 8,
        paddingBottom: 8,
      }}>
        {items.length === 0 ? (
          <div style={{ color: '#6b7280', fontStyle: 'italic' }}>No items</div>
        ) : (
          items.map(it => (
            <div
              key={it.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #e5e7eb',
                padding: '8px 0',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ flex: '1 1 60%' }}>
                <div style={{ fontWeight: 600 }}>{it.name}</div>
                <div style={{ color: '#6b7280' }}>
                  ₹{Number(it.price).toFixed(2)} x {it.qty}
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flex: '1 1 35%',
                justifyContent: 'flex-end',
              }}>
                <input
                  type="number"
                  value={it.qty}
                  min={1}
                  onChange={e => updateQty(it.id, Math.max(1, Number(e.target.value)))}
                  style={{
                    width: 56,
                    padding: 6,
                    borderRadius: 6,
                    border: '1px solid #ccc',
                    textAlign: 'center',
                    fontSize: 14,
                  }}
                />
                <div style={{ width: 80, textAlign: 'right', fontWeight: 600 }}>
                  ₹{(it.qty * Number(it.price)).toFixed(2)}
                </div>
                <button
                  onClick={() => removeItem(it.id)}
                  style={{
                    padding: '6px 10px',
                    background: '#ef4444',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                  title="Remove item"
                >
                  X
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Subtotal */}
      <div style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16 }}>
          Subtotal <div>₹{subtotal.toFixed(2)}</div>
        </div>

        {/* Payment method */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 10 }}>
          <label style={{ fontWeight: 600 }}>Payment Method:</label>
          <select
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value)}
            style={{
              padding: 6,
              borderRadius: 6,
              border: '1px solid #ccc',
              fontSize: 14,
            }}
          >
            <option value="cash">Cash</option>
            <option value="qr">QR Code</option>
          </select>
        </div>

        {/* Cash given input */}
        {paymentMethod === 'cash' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 10 }}>
              <label style={{ fontWeight: 600 }}>Cash Given:</label>
              <input
                type="number"
                value={cashGiven}
                onChange={e => setCashGiven(e.target.value)}
                placeholder="Enter amount"
                style={{
                  padding: 6,
                  borderRadius: 6,
                  border: '1px solid #ccc',
                  fontSize: 14,
                  width: 120,
                }}
              />
            </div>
            <div style={{
              marginTop: 6,
              fontWeight: 600,
              color: change < 0 ? '#dc2626' : '#16a34a'
            }}>
              {change >= 0
                ? `Change to Return: ₹${change.toFixed(2)}`
                : `Pending Amount: ₹${Math.abs(change).toFixed(2)}`}
            </div>
          </>
        )}

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button
            onClick={handlePrint}
            style={{
              flex: '1 1 auto',
              padding: 12,
              background: '#0ea5a4',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#089ca0')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0ea5a4')}
          >
            Print Receipt
          </button>
          <button
            onClick={onNew}
            style={{
              flex: '0 0 auto',
              padding: '12px 20px',
              background: '#e5e7eb',
              border: 'none',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 16,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
              color: '#374151',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d1d5db')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e5e7eb')}
          >
            New Bill
          </button>
        </div>
      </div>
    </div>
  );
}
