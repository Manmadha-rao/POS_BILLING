/****import React, { useEffect, useState } from 'react';
import { fetchCategories, fetchItems, saveBill } from '../api';
import TopBar from '../components/TopBar';
import ItemsGrid from '../components/ItemsGrid';
import BillingPanel from '../components/BillingPanel';

export default function POSHome({ onLogout }) {
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('');
  const [items, setItems] = useState([]);
  const [billItems, setBillItems] = useState([]);
  const token = localStorage.getItem('pos_token');
  const cashierName = localStorage.getItem('pos_name') || 'Cashier';

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (activeCat) fetchItems(activeCat).then(setItems).catch(console.error);
    else fetchItems('').then(setItems).catch(console.error);
  }, [activeCat]);

  function addToBill(item) {
    setBillItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function updateQty(id, qty) { setBillItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p)); }
  function removeItem(id) { setBillItems(prev => prev.filter(p => p.id !== id)); }
  function clearBill() { setBillItems([]); }***/

  /****async function handlePrintAndSave() {
    if (!billItems.length) return alert('No items in bill');
    const total = billItems.reduce((s, it) => s + it.qty * parseFloat(it.price), 0).toFixed(2);
    try {
      const saved = await saveBill(token, { items: billItems, total });
      const printWindow = window.open('', '_blank');
      const billNumber = saved.bill_number;
      const html = `<html><head><title>Receipt</title><style>
        body{font-family: monospace;}
        .receipt{width:58mm;padding:6px}
        .center{text-align:center}
        table{width:100%}
      </style></head><body><div class="receipt">
      <h3 class="center">4 AM Biryani</h3>
      <div class="center">Bill No: ${billNumber}</div>
      <hr/>
      <table>` +
        billItems.map(it => `<tr><td>${it.name} x${it.qty}</td><td style="text-align:right">₹${(it.qty*it.price).toFixed(2)}</td></tr>`).join('') +
        `</table><hr/><div style="text-align:right">Total: ₹${total}</div><div class="center">Thank you!</div></div></body></html>`;
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.onafterprint = () => { printWindow.close(); clearBill(); };
    } catch (err) {
      console.error(err);
      alert('Failed to save bill: ' + err.message);
    }
  }***/

  /***async function handlePrintAndSave() {
    if (!billItems.length) return alert('No items in bill');
    const total = billItems
      .reduce((s, it) => s + it.qty * parseFloat(it.price), 0)
      .toFixed(2);
  
    try {
      const saved = await saveBill(token, { items: billItems, total });
      setLastBill({
        billNumber: saved.bill_number,
        items: billItems,
        total
      });
      setShowReceipt(true);
  
      setTimeout(() => {
        window.print();
      }, 300);
  
      // After print, reset
      window.onafterprint = () => {
        setShowReceipt(false);
        clearBill();
      };
    } catch (err) {
      console.error(err);
      alert('Failed to save bill: ' + err.message);
    }
  }
  
  return (
    <div style={{padding:16}}>
      <TopBar categories={categories} active={activeCat} setActive={setActiveCat} cashierName={cashierName} onLogout={onLogout} />
      <div style={{display:'flex',gap:12,marginTop:12}}>
        <div style={{flex:7}}><ItemsGrid items={items} addToBill={addToBill} /></div>
        <div style={{flex:5}}><BillingPanel items={billItems} updateQty={updateQty} removeItem={removeItem} onPrint={handlePrintAndSave} onNew={clearBill} /></div>
      </div>
    </div>
  );
}

***/


/////it was working fine don not touch it

// src/pages/POSHome.jsx
/**import React, { useEffect, useState } from 'react';
import { fetchCategories, fetchItems, saveBill } from '../api';
import TopBar from '../components/TopBar';
import ItemsGrid from '../components/ItemsGrid';
import BillingPanel from '../components/BillingPanel';

export default function POSHome({ onLogout }) {
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('');
  const [items, setItems] = useState([]);
  const [billItems, setBillItems] = useState([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastBill, setLastBill] = useState(null);

  const token = localStorage.getItem('pos_token');
  const cashierName = localStorage.getItem('pos_name') || 'Cashier';

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (activeCat) fetchItems(activeCat).then(setItems).catch(console.error);
    else fetchItems('').then(setItems).catch(console.error);
  }, [activeCat]);

  function addToBill(item) {
    setBillItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      // ensure price is numeric
      return [...prev, { ...item, qty: 1, price: Number(item.price) }];
    });
  }

  function updateQty(id, qty) { setBillItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p)); }
  function removeItem(id) { setBillItems(prev => prev.filter(p => p.id !== id)); }
  function clearBill() { setBillItems([]); }

  async function handlePrintAndSave() {
    if (!billItems.length) return alert('No items in bill');
  
    const totalNum = billItems.reduce((s, it) => s + it.qty * Number(it.price), 0);
    const total = totalNum.toFixed(2);
  
    try {
      const saved = await saveBill(token, { items: billItems, total });
  
      const itemsForReceipt = billItems.map(it => ({ ...it, price: Number(it.price) }));
  
      // build receipt HTML
      const receiptHtml = `
        <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: monospace; margin: 0; padding: 6px; }
            .center { text-align: center; }
            table { width: 100%; font-size: 12px; }
            hr { border: none; border-top: 1px dashed #000; margin: 6px 0; }
          </style>
        </head>
        <body>
          <div style="width:58mm; margin:auto;">
            <h3 class="center">4 AM Biryani</h3>
            <div class="center">Bill No: ${saved.bill_number}</div>
            <div class="center">${new Date().toLocaleString()}</div>
            <hr/>
            <table>
              ${itemsForReceipt.map(it => `
                <tr>
                  <td>${it.name} x${it.qty}</td>
                  <td style="text-align:right">₹${(it.qty * it.price).toFixed(2)}</td>
                </tr>
              `).join('')}
            </table>
            <hr/>
            <div style="text-align:right;font-weight:700">Total: ₹${total}</div>
            <div class="center" style="margin-top:6px">Thank you!</div>
          </div>
        </body>
        </html>
      `;
  
      // open print window without touching main DOM
      const printWindow = window.open('', '_blank', 'width=600,height=600');
      printWindow.document.open();
      printWindow.document.write(receiptHtml);
      printWindow.document.close();
  
      // trigger print when ready
      printWindow.onload = () => {
        printWindow.print();
        printWindow.onafterprint = () => {
          printWindow.close();
          clearBill(); // clear only after printing
        };
      };
  
    } catch (err) {
      console.error(err);
      alert('Failed to save bill: ' + (err.message || err));
    }
  }
  
  // subtotal for display (safe numeric)
  const subtotal = billItems.reduce((s, it) => s + it.qty * Number(it.price), 0);

  return (
    <div style={{ padding: 16 }}>
      <TopBar categories={categories} active={activeCat} setActive={setActiveCat} cashierName={cashierName} onLogout={onLogout} />

      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <div style={{ flex: 7 }}><ItemsGrid items={items} addToBill={addToBill} /></div>
        <div style={{ flex: 5 }}>
          <BillingPanel
            items={billItems}
            updateQty={updateQty}
            removeItem={removeItem}
            onPrint={handlePrintAndSave}
            onNew={clearBill}
          />
        </div>
      </div>*/

      {/* Inline receipt — only rendered when showReceipt is true */}
     //{showReceipt && lastBill && (
        //<div id="receipt-section" style={{ padding: 6, fontFamily: 'monospace', display: 'none' }}>
          {/* The print CSS will make this visible during printing */}
          /**<div style={{ width: '58mm' }}>
            <h3 style={{ textAlign: 'center', margin: '6px 0' }}>4 AM Biryani</h3>
            <div style={{ textAlign: 'center' }}>Bill No: {lastBill.billNumber}</div>
            <div style={{ textAlign: 'center', fontSize: 12 }}>{new Date().toLocaleString()}</div>
            <hr />
            <table style={{ width: '100%', fontSize: 12 }}>
              <tbody>
                {lastBill.items.map(it => (
                  <tr key={it.id}>
                    <td>{it.name} x{it.qty}</td>
                    <td style={{ textAlign: 'right' }}>₹{(it.qty * Number(it.price)).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <hr />
            <div style={{ textAlign: 'right', fontWeight: 700 }}>Total: ₹{Number(lastBill.total).toFixed(2)}</div>
            <div style={{ textAlign: 'center', marginTop: 6 }}>Thank you!</div>
          </div>
        </div>
      )}
    </div>
  );
}*/



//it is working exordnay don not delete 

/**import React, { useEffect, useState } from 'react';
import { fetchCategories, fetchItems, saveBill } from '../api';
import TopBar from '../components/TopBar';
import ItemsGrid from '../components/ItemsGrid';
import BillingPanel from '../components/BillingPanel';

export default function POSHome({ onLogout }) {
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('');
  const [items, setItems] = useState([]);
  const [billItems, setBillItems] = useState([]);

  const token = localStorage.getItem('pos_token');
  const cashierName = localStorage.getItem('pos_name') || 'Cashier';

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (activeCat) fetchItems(activeCat).then(setItems).catch(console.error);
    else fetchItems('').then(setItems).catch(console.error);
  }, [activeCat]);

  function addToBill(item) {
    setBillItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...item, qty: 1, price: Number(item.price) }];
    });
  }

  function updateQty(id, qty) { setBillItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p)); }
  function removeItem(id) { setBillItems(prev => prev.filter(p => p.id !== id)); }
  function clearBill() { setBillItems([]); }

  async function handlePrintAndSave() {
    if (!billItems.length) return alert('No items in bill');

    const totalNum = billItems.reduce((s, it) => s + it.qty * Number(it.price), 0);
    const total = totalNum.toFixed(2);

    try {
      const saved = await saveBill(token, { items: billItems, total });

      const itemsForReceipt = billItems.map(it => ({ ...it, price: Number(it.price) }));

      const receiptHtml = `
        <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: monospace; margin: 0; padding: 6px; }
            .center { text-align: center; }
            table { width: 100%; font-size: 12px; }
            hr { border: none; border-top: 1px dashed #000; margin: 6px 0; }
          </style>
        </head>
        <body>
          <div style="width:58mm; margin:auto;">
            <h3 class="center">4 AM Biryani</h3>
            <div class="center">Bill No: ${saved.bill_number}</div>
            <div class="center">${new Date().toLocaleString()}</div>
            <hr/>
            <table>
              ${itemsForReceipt.map(it => `
                <tr>
                  <td>${it.name} x${it.qty}</td>
                  <td style="text-align:right">₹${(it.qty * it.price).toFixed(2)}</td>
                </tr>
              `).join('')}
            </table>
            <hr/>
            <div style="text-align:right;font-weight:700">Total: ₹${total}</div>
            <div class="center" style="margin-top:6px">Thank you!</div>
          </div>
        </body>
        </html>
      `;

      const printWindow = window.open('', '_blank', 'width=600,height=600');
      printWindow.document.open();
      printWindow.document.write(receiptHtml);
      printWindow.document.close();

      printWindow.onload = () => {
        printWindow.print();
        printWindow.onafterprint = () => {
          printWindow.close();
          clearBill();
        };
      };

    } catch (err) {
      console.error(err);
      alert('Failed to save bill: ' + (err.message || err));
    }
  }

  return (
    <div style={{ padding: 16, minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <TopBar
        categories={categories}
        active={activeCat}
        setActive={setActiveCat}
        cashierName={cashierName}
        onLogout={onLogout}
      />

      <div style={{
        display: 'flex',
        gap: 12,
        flex: 1,
        flexWrap: 'wrap',
      }}>
        <div style={{ flex: '1 1 60%', minWidth: 280, maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
          <ItemsGrid items={items} addToBill={addToBill} />
        </div>
        <div style={{ flex: '1 1 35%', minWidth: 280, maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
          <BillingPanel
            items={billItems}
            updateQty={updateQty}
            removeItem={removeItem}
            onPrint={handlePrintAndSave}
            onNew={clearBill}
          />
        </div>
      </div>
    </div>
  );
}
**/


///new modificaton added compare to above code just add the print recipt update like cash or online


import React, { useEffect, useState } from 'react';
import { fetchCategories, fetchItems, saveBill } from '../api';
import TopBar from '../components/TopBar';
import ItemsGrid from '../components/ItemsGrid';
import BillingPanel from '../components/BillingPanel';

export default function POSHome({ onLogout }) {
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState('');
  const [items, setItems] = useState([]);
  const [billItems, setBillItems] = useState([]);

  const token = localStorage.getItem('pos_token');
  const cashierName = localStorage.getItem('pos_name') || 'Cashier';

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (activeCat) fetchItems(activeCat).then(setItems).catch(console.error);
    else fetchItems('').then(setItems).catch(console.error);
  }, [activeCat]);

  function addToBill(item) {
    setBillItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...item, qty: 1, price: Number(item.price) }];
    });
  }

  function updateQty(id, qty) { setBillItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p)); }
  function removeItem(id) { setBillItems(prev => prev.filter(p => p.id !== id)); }
  function clearBill() { setBillItems([]); }

  async function handlePrintAndSave(paymentDetails) {
    if (!billItems.length) return alert('No items in bill');
  
    const totalNum = billItems.reduce((s, it) => s + it.qty * Number(it.price), 0);
    const total = totalNum.toFixed(2);
  
    try {
      const saved = await saveBill(token, {
        items: billItems,
        total,
        payment_method: paymentDetails.method,
        cash_given: paymentDetails.cashGiven ?? 0,
        amount_returned: paymentDetails.change ?? 0
      });
  
      const itemsForReceipt = billItems.map(it => ({ ...it, price: Number(it.price) }));
  
      const receiptHtml = `
        <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: monospace; margin: 0; padding: 6px; }
            .center { text-align: center; }
            table { width: 100%; font-size: 12px; }
            hr { border: none; border-top: 1px dashed #000; margin: 6px 0; }
          </style>
        </head>
        <body>
          <div style="width:58mm; margin:auto;">
            <h3 class="center">4 AM Biryani</h3>
            <div class="center">Bill No: ${saved.bill_number}</div>
            <div class="center">${new Date().toLocaleString()}</div>
            <hr/>
            <table>
              ${itemsForReceipt.map(it => `
                <tr>
                  <td>${it.name} x${it.qty}</td>
                  <td style="text-align:right">₹${(it.qty * it.price).toFixed(2)}</td>
                </tr>
              `).join('')}
            </table>
            <hr/>
            <div style="text-align:right;font-weight:700">Total: ₹${total}</div>
            <div style="margin-top:4px;">Payment Method: ${paymentDetails.method.toUpperCase()}</div>
            ${paymentDetails.method === 'cash' ? `
              <div>Cash Given: ₹${paymentDetails.cashGiven?.toFixed(2)}</div>
              <div>Change: ₹${paymentDetails.change?.toFixed(2)}</div>
            ` : ''}
            <div class="center" style="margin-top:6px">Thank you!</div>
          </div>
        </body>
        </html>
      `;
  
      const printWindow = window.open('', '_blank', 'width=600,height=600');
      printWindow.document.open();
      printWindow.document.write(receiptHtml);
      printWindow.document.close();
  
      printWindow.onload = () => {
        printWindow.print();
        printWindow.onafterprint = () => {
          printWindow.close();
          clearBill();
        };
      };
  
    } catch (err) {
      console.error(err);
      alert('Failed to save bill: ' + (err.message || err));
    }
  }
  
  
  return (
    <div style={{ padding: 16, minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <TopBar
        categories={categories}
        active={activeCat}
        setActive={setActiveCat}
        cashierName={cashierName}
        onLogout={onLogout}
      />

      <div style={{
        display: 'flex',
        gap: 12,
        flex: 1,
        flexWrap: 'wrap',
      }}>
        <div style={{ flex: '1 1 60%', minWidth: 280, maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
          <ItemsGrid items={items} addToBill={addToBill} />
        </div>
        <div style={{ flex: '1 1 35%', minWidth: 280, maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
          <BillingPanel
            items={billItems}
            updateQty={updateQty}
            removeItem={removeItem}
            onPrint={handlePrintAndSave}
            onNew={clearBill}
          />
        </div>
      </div>
    </div>
  );
}
