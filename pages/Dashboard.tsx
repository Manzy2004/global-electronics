
import React, { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product, RequestReport, Activity } from '../types';

interface DashboardProps {
  onBack: () => void;
  canBack: boolean;
  requests: RequestReport[];
  activities: Activity[];
}

const Dashboard: React.FC<DashboardProps> = ({ onBack, canBack, requests, activities }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'products' | 'pricing'>('overview');
  
  // Inventory State
  const [localProducts, setLocalProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('gel_inventory');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Persistence for inventory
  useEffect(() => {
    localStorage.setItem('gel_inventory', JSON.stringify(localProducts));
  }, [localProducts]);

  // Request Sorting (Emergencies First, then by ID descending)
  const sortedRequests = useMemo(() => {
    return [...requests].sort((a, b) => {
      if (a.isEmergency && !b.isEmergency) return -1;
      if (!a.isEmergency && b.isEmergency) return 1;
      return b.id - a.id; 
    });
  }, [requests]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'mc2026') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Access Denied. Incorrect Passkey.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const openWhatsAppToCustomer = (request: RequestReport) => {
    const cleanPhone = request.phone.replace(/[^0-9]/g, '');
    const priorityText = request.isEmergency ? "🚨 EMERGENCY REQUEST" : "Standard Request";
    const subjectPrefix = request.category === 'Showroom Visit' ? "SHOWROOM VISIT BOOKING" : "SERVICE REQUEST";
    
    const message = encodeURIComponent(
      `*GLOBE ELECTRONICS - ${subjectPrefix}*\n` +
      `----------------------------------------\n` +
      `*ID:* #${request.id}\n` +
      `*Topic:* ${request.category}\n` +
      `*Client:* ${request.customerName}\n\n` +
      `Hello ${request.customerName}, we have received your booking. Our Blantyre team is confirming your details now.`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  const downloadPDFReport = async () => {
    const [{ jsPDF }, { default: autoTable }] = await Promise.all([
      import('jspdf'),
      import('jspdf-autotable')
    ]);
    const doc = new jsPDF();
    
    // Add Header Branding
    doc.setFillColor(220, 38, 38); // Red-600
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('GLOBE ELECTRONICS LTD', 15, 20);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('McCOY AUTHORIZED DEALER - BLANTYRE, MALAWI', 15, 28);
    doc.text(`REPORT GENERATED: ${new Date().toLocaleString()}`, 15, 34);

    // Submissions Table
    const tableData = sortedRequests.map(req => [
      `#${req.id.toString().slice(-4)}`,
      new Date(req.timestamp).toLocaleDateString(),
      req.customerName,
      req.category,
      req.phone,
      req.isEmergency ? 'EMERGENCY' : 'STANDARD'
    ]);

    autoTable(doc, {
      startY: 50,
      head: [['ID', 'DATE', 'CUSTOMER', 'CATEGORY', 'PHONE', 'PRIORITY']],
      body: tableData,
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      styles: { fontSize: 8, cellPadding: 4 },
      margin: { top: 50 }
    });

    doc.save(`Globe_Electronics_Report_${Date.now()}.pdf`);
  };

  const downloadWordReport = () => {
    // Simplified Word Export via HTML Blob (Minimal dependencies)
    const content = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Globe Electronics Report</title></head>
      <body style="font-family: Arial, sans-serif;">
        <h1 style="color: #dc2626;">GLOBE ELECTRONICS LTD</h1>
        <p><b>McCOY Authorized Dealer Report</b></p>
        <p>Generated: ${new Date().toLocaleString()}</p>
        <hr/>
        <table border="1" cellspacing="0" cellpadding="5" style="width: 100%; border-collapse: collapse;">
          <tr style="background-color: #0f172a; color: white;">
            <th>ID</th><th>Date</th><th>Customer</th><th>Category</th><th>Phone</th><th>Status</th>
          </tr>
          ${sortedRequests.map(req => `
            <tr>
              <td>#${req.id}</td>
              <td>${new Date(req.timestamp).toLocaleDateString()}</td>
              <td>${req.customerName}</td>
              <td>${req.category}</td>
              <td>${req.phone}</td>
              <td>${req.isEmergency ? 'Emergency' : 'Standard'}</td>
            </tr>
          `).join('')}
        </table>
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Globe_Report_${Date.now()}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isAuthenticated) {
    return (
      <div className="editorial-canvas max-w-7xl mx-auto px-4 py-20 min-h-[80vh] flex flex-col items-center justify-center animate-fade-in">
        <div className="editorial-card w-full max-w-md bg-white dark:bg-slate-900 p-10 md:p-12 border border-slate-200 dark:border-slate-800 text-center">
          <div className="w-20 h-20 bg-red-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-200 dark:shadow-none">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white mb-2">Security Check</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-8">Passkey required to view reports</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••" 
              className="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl outline-none transition-all font-black text-center tracking-[1em] text-2xl text-slate-900 dark:text-white border-slate-100 dark:border-slate-700 focus:border-red-600" 
              autoFocus
            />
            {error && <p className="text-red-600 text-xs font-bold uppercase tracking-tight">{error}</p>}
            <button type="submit" className="w-full py-6 rounded-2xl font-black uppercase tracking-[0.2em] transition-all bg-slate-900 dark:bg-red-600 text-white hover:bg-red-600 dark:hover:bg-white dark:hover:text-red-600 shadow-xl active:scale-95">
              Enter Dashboard
            </button>
          </form>
          
          {canBack && (
            <button onClick={onBack} className="mt-8 text-slate-400 hover:text-red-600 text-[10px] font-black uppercase tracking-widest transition-colors">
              Return to Website
            </button>
          )}
        </div>
      </div>
    );
  }

  const visitCount = requests.filter(r => r.category === 'Showroom Visit').length;
  const emergencyCount = requests.filter(r => r.isEmergency).length;

  return (
    <div className="editorial-canvas max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex gap-4">
          <button onClick={onBack} className="flex items-center gap-3 px-8 py-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:bg-red-600 hover:text-white transition-all font-black uppercase text-[10px] tracking-widest active:scale-95 shadow-md">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            Exit Dashboard
          </button>
          <button onClick={handleLogout} className="px-8 py-4 border-2 border-slate-100 dark:border-slate-800 rounded-full text-slate-400 hover:text-red-600 hover:border-red-600 transition-all font-black uppercase text-[10px] tracking-widest">
            Lock
          </button>
        </div>
        
        <div className="flex bg-white dark:bg-slate-900 p-1.5 rounded-full shadow-xl border border-slate-100 dark:border-slate-800 overflow-x-auto max-w-full">
          {(['overview', 'reports', 'products', 'pricing'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === tab ? 'bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-none' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up">
          <div className="bg-slate-900 dark:bg-slate-900 p-12 rounded-[3.5rem] text-white shadow-3xl col-span-1 md:col-span-2 relative overflow-hidden group border border-white/5">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-red-600 rounded-full blur-[120px] opacity-20"></div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-10 leading-none">REAL-TIME MONITOR</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="bg-white/5 p-8 rounded-3xl backdrop-blur-xl border border-white/5">
                  <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-50 mb-2">Total Submissions</p>
                  <p className="text-4xl font-black tracking-tighter">{requests.length}</p>
               </div>
               <div className="bg-white/5 p-8 rounded-3xl backdrop-blur-xl border border-white/5">
                  <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-50 mb-2">Showroom Bookings</p>
                  <p className="text-4xl font-black tracking-tighter text-blue-400">{visitCount}</p>
               </div>
               <div className={`p-8 rounded-3xl flex-grow shadow-2xl transition-all ${emergencyCount > 0 ? 'bg-red-600 animate-pulse' : 'bg-white/5 border border-white/5'}`}>
                  <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-80 mb-2 text-white">Emergencies</p>
                  <p className="text-4xl font-black tracking-tighter">{emergencyCount}</p>
               </div>
            </div>
          </div>
          <div className="editorial-card bg-white dark:bg-slate-900 p-10 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
            <h3 className="text-xl font-black uppercase tracking-tighter mb-6 border-b border-slate-50 dark:border-slate-800 pb-4 text-slate-900 dark:text-white">Website Activity</h3>
            <div className="space-y-4 overflow-y-auto max-h-[350px] pr-2 custom-scrollbar">
              {activities.length === 0 ? <p className="text-slate-400 text-xs text-center py-10 uppercase tracking-widest font-black">Waiting for traffic...</p> : 
                activities.map((act, i) => (
                  <div key={i} className="flex items-center gap-3 text-[10px] pb-3 border-b border-slate-50 dark:border-slate-800 last:border-0">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${act.type === 'REQUEST' ? 'bg-red-100 text-red-600' : 'bg-slate-100 dark:bg-slate-800'}`}>
                      {act.type === 'REQUEST' ? '🛎️' : '👤'}
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-slate-900 dark:text-white leading-tight">{act.description}</p>
                      <p className="text-slate-400 uppercase font-black mt-0.5 opacity-60">
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="space-y-8 animate-fade-in-up">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white">SUBMISSIONS LOG</h2>
            <div className="flex flex-wrap gap-4">
               <button 
                 onClick={downloadPDFReport}
                 className="bg-slate-950 dark:bg-slate-800 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-all shadow-xl active:scale-95 flex items-center gap-3"
               >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                 PDF Report
               </button>
               <button 
                 onClick={downloadWordReport}
                 className="bg-slate-100 dark:bg-slate-900 text-slate-950 dark:text-white border-2 border-slate-200 dark:border-slate-800 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:border-red-600 transition-all shadow-xl active:scale-95 flex items-center gap-3"
               >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                 Word Doc
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedRequests.length === 0 ? (
              <div className="col-span-full py-40 text-center bg-white dark:bg-slate-900 rounded-[3.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
                <p className="text-slate-400 text-lg font-black uppercase tracking-widest">No Submissions Recorded</p>
              </div>
            ) : sortedRequests.map((req) => (
              <div key={req.id} className={`relative bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border-2 transition-all group hover:scale-[1.02] shadow-xl ${req.isEmergency ? 'border-red-600 ring-4 ring-red-600/10' : (req.category === 'Showroom Visit' ? 'border-blue-500' : 'border-slate-100 dark:border-slate-800')}`}>
                
                {req.isEmergency && (
                  <div className="absolute -top-3 left-8 bg-red-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-xl flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                    Emergency Attendance
                  </div>
                )}

                {req.category === 'Showroom Visit' && (
                  <div className="absolute -top-3 left-8 bg-blue-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-xl">
                    SHOWROOM BOOKING
                  </div>
                )}
                
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black bg-slate-900 text-white px-3 py-1 rounded-lg">ID #{req.id.toString().slice(-4)}</span>
                  <span className="text-slate-400 text-[9px] font-black uppercase tracking-widest">
                    {new Date(req.timestamp).toLocaleDateString()}
                  </span>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight uppercase mb-1">{req.customerName}</h4>
                  <p className={`font-black uppercase text-[9px] tracking-[0.1em] ${req.category === 'Showroom Visit' ? 'text-blue-600' : 'text-red-600'}`}>
                    {req.category}
                  </p>
                </div>

                <div className={`mb-8 p-5 rounded-2xl text-[11px] leading-relaxed font-medium ${req.category === 'Showroom Visit' ? 'bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-300' : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400'}`}>
                  {req.details}
                </div>

                <div className="flex items-center justify-between gap-4 pt-6 border-t border-slate-50 dark:border-slate-800">
                  <div className="flex flex-col">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                    <p className="font-black text-sm text-slate-900 dark:text-white">{req.phone}</p>
                  </div>
                  <button 
                    onClick={() => openWhatsAppToCustomer(req)}
                    className={`text-white p-4 rounded-2xl hover:brightness-110 active:scale-90 transition-all shadow-lg ${req.category === 'Showroom Visit' ? 'bg-blue-600' : 'bg-[#25D366]'}`}
                    title="Acknowledge Receipt"
                  >
                    {req.category === 'Showroom Visit' ? (
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    ) : (
                       <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-8 animate-fade-in-up">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white">INVENTORY</h2>
            <button onClick={() => { setIsAddingNew(true); setEditingProduct({ id: `mccoy-${Date.now()}`, name: '', brand: 'McCOY', price: 0, currency: 'MWK', btu: 12000, energyRating: 5, type: 'Split', description: '', features: [], specs: {}, image: '', stock: 0 }); }} className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-900 transition-all shadow-xl active:scale-95">Add System</button>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/30">
                  <tr>
                    <th className="p-8 text-[9px] font-black uppercase tracking-widest text-slate-400">Unit Name</th>
                    <th className="p-8 text-[9px] font-black uppercase tracking-widest text-slate-400">BTU</th>
                    <th className="p-8 text-[9px] font-black uppercase tracking-widest text-slate-400">Price</th>
                    <th className="p-8 text-[9px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {localProducts.map(product => (
                    <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="p-8 font-black text-slate-900 dark:text-white uppercase tracking-tight">{product.name}</td>
                      <td className="p-8 font-black text-red-600 text-sm">{product.btu} BTU</td>
                      <td className="p-8 font-black text-slate-900 dark:text-white">{product.currency} {product.price.toLocaleString()}</td>
                      <td className="p-8 text-right">
                        <button onClick={() => { setEditingProduct(product); setIsAddingNew(false); }} className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-red-600 transition-colors underline underline-offset-4">Modify</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[11px] text-slate-400">
            Note: inventory edits are stored locally in this browser for demo purposes and do not update the public catalogue automatically.
          </p>
        </div>
      )}

      {activeTab === 'pricing' && (
        <div className="space-y-8 animate-fade-in-up">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white">SERVICE PRICING</h2>
            <p className="mt-2 text-sm text-slate-400">Reference pricing used on the public website. Confirm final scope with the customer before work begins.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-8 shadow-xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Standard rates</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Installation</span>
                  <span className="text-sm font-black text-red-600">MWK 150,000</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Repair (base)</span>
                  <span className="text-sm font-black text-red-600">MWK 50,000</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Maintenance visit</span>
                  <span className="text-sm font-black text-red-600">MWK 75,000</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Emergency surcharge</span>
                  <span className="text-sm font-black text-red-600">MWK 35,000</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-[2rem] border border-white/5 p-8 text-white shadow-xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Notes</p>
              <ul className="mt-6 space-y-3 text-sm text-white/70">
                <li>• Final quotes depend on site conditions, parts, and scope of work.</li>
                <li>• No online payment is collected through the website.</li>
                <li>• Confirm availability and appointment time before dispatch.</li>
                <li>• Use WhatsApp or phone to send formal confirmations to customers.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-fade-in" onClick={() => { setEditingProduct(null); setIsAddingNew(false); }}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-3xl overflow-hidden border border-slate-100 dark:border-slate-800 animate-fade-in-up">
            <div className="bg-slate-900 dark:bg-slate-950 p-10 text-white">
              <h3 className="text-2xl font-black uppercase tracking-tighter leading-none">{isAddingNew ? 'NEW' : 'EDIT'} <span className="text-red-600">SYSTEM.</span></h3>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsSaving(true); setTimeout(() => { if (isAddingNew) { setLocalProducts(p => [editingProduct, ...p]); } else { setLocalProducts(p => p.map(u => u.id === editingProduct.id ? editingProduct : u)); } setIsSaving(false); setEditingProduct(null); }, 600); }} className="p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required className="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl outline-none focus:border-red-600 transition-all font-bold text-slate-900 dark:text-white" placeholder="Product Name" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                <input required type="number" className="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl outline-none focus:border-red-600 transition-all font-bold text-slate-900 dark:text-white" placeholder="Price" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})} />
              </div>
              <textarea required rows={3} className="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl outline-none focus:border-red-600 transition-all font-bold text-slate-900 dark:text-white" placeholder="Description" value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
              <input required className="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl outline-none focus:border-red-600 transition-all font-bold text-slate-900 dark:text-white" placeholder="Image URL" value={editingProduct.image} onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} />
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => { setEditingProduct(null); setIsAddingNew(false); }} className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-400 py-6 rounded-2xl font-black uppercase tracking-[0.2em]">Close</button>
                <button type="submit" disabled={isSaving} className="flex-[2] bg-red-600 text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 active:scale-95 disabled:opacity-50">{isSaving ? 'Processing...' : 'Apply Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;