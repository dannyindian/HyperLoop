
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../store';
import { InvoiceType } from '../types';
import { FileText, Search, MapPin, Download, CheckCircle2, History } from 'lucide-react';
import { UTIILogo } from '../App';

const InvoiceGenerator = () => {
  const { orders, invoices, addInvoiceLog } = useApp();
  const location = useLocation();
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [invoiceType, setInvoiceType] = useState<InvoiceType>(InvoiceType.ORIGINAL);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const orderId = params.get('orderId');
    if (orderId) {
      setSelectedOrderId(orderId);
    }
  }, [location]);

  const selectedOrder = orders.find(o => o.id === selectedOrderId);

  const filteredOrders = orders.filter(o => {
    const num = o.orderNumber || '';
    const name = o.clientName || '';
    return num.toLowerCase().includes(searchTerm.toLowerCase()) ||
           name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handlePrint = async () => {
    if (!selectedOrder) return;
    
    await addInvoiceLog(selectedOrder, invoiceType);

    const originalTitle = document.title;
    document.title = `${invoiceType}_Invoice_${selectedOrder.orderNumber}_uTII_Solutions`;
    
    window.print();
    
    setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Invoice Terminal</h1>
          <p className="text-slate-500 font-medium">Dynamic PDF generation with cloud transaction logging.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={`px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all ${showHistory ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
          >
            <History size={18} /> {showHistory ? 'Back to Editor' : 'Audit Logs'}
          </button>
          {!showHistory && (
            <>
              <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
                {Object.values(InvoiceType).map(t => (
                  <button 
                    key={t}
                    onClick={() => setInvoiceType(t)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${invoiceType === t ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button 
                disabled={!selectedOrder}
                onClick={handlePrint}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-indigo-100 transition-all active:scale-95"
              >
                <Download size={18} /> Generate & Download
              </button>
            </>
          )}
        </div>
      </div>

      {showHistory ? (
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden no-print">
          <div className="p-8 border-b border-slate-100">
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Invoice Generation History (Firestore)</h3>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Transaction ID</th>
                <th className="px-8 py-4">Order #</th>
                <th className="px-8 py-4">Client</th>
                <th className="px-8 py-4">Type</th>
                <th className="px-8 py-4 text-right">Generated Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="px-8 py-4 text-xs font-mono text-slate-400">{inv.id}</td>
                  <td className="px-8 py-4 font-black text-slate-900">{inv.orderNumber}</td>
                  <td className="px-8 py-4 font-bold text-slate-600">{inv.clientName}</td>
                  <td className="px-8 py-4">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-[10px] font-black uppercase">{inv.type}</span>
                  </td>
                  <td className="px-8 py-4 text-right text-slate-500 text-sm">
                    {inv.generatedAt?.toDate?.() ? inv.generatedAt.toDate().toLocaleString() : 'Processing...'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6 no-print">
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-5">
              <h3 className="font-black text-slate-800 flex items-center gap-2 text-sm uppercase tracking-widest">Order Directory</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search orders..."
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                {filteredOrders.map(order => (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrderId(order.id)}
                    className={`w-full text-left p-4 rounded-2xl transition-all border ${
                      selectedOrderId === order.id ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="font-black text-slate-900 text-sm mb-1">{order.orderNumber}</div>
                    <div className="text-xs font-bold text-slate-500 mb-2 truncate">{order.clientName}</div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-black text-slate-900">${(order.totalAmount ?? 0).toLocaleString()}</span>
                      <span className={`text-[9px] font-black uppercase ${order.status === 'Completed' ? 'text-emerald-600' : 'text-indigo-600'}`}>{order.status}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {selectedOrder ? (
              <div className="invoice-container bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100 min-h-[1100px] print:p-0 print:shadow-none print:border-none">
                {invoiceType !== InvoiceType.ADDRESS_SLIP ? (
                  <>
                    <div className="flex justify-between items-start mb-16">
                      <div className="flex items-center gap-4">
                        <UTIILogo className="w-16 h-16 rounded-xl shadow-xl" />
                        <div>
                          <h1 className="text-2xl font-black text-slate-900 leading-none">UTII SOLUTIONS</h1>
                          <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mt-1">Enterprise Division</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <h2 className="text-5xl font-black text-slate-900 mb-1 opacity-10 leading-none uppercase">{invoiceType}</h2>
                        <div className="text-lg font-black text-indigo-600">ID: #{selectedOrder.orderNumber}</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Issued: {selectedOrder.invoiceDate}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12 mb-12 py-8 border-y border-slate-100">
                      <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Recipient Information</h4>
                        <p className="font-black text-xl text-slate-900">{selectedOrder.clientName}</p>
                        <p className="text-slate-600 text-sm font-medium whitespace-pre-line leading-relaxed">{selectedOrder.clientAddress}</p>
                        {selectedOrder.clientGstin && <p className="mt-2 text-indigo-600 font-bold text-xs">GSTIN: {selectedOrder.clientGstin}</p>}
                      </div>
                      <div className="text-right">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Transaction Details</h4>
                        <p className="text-slate-900 font-black">Payment: <span className="text-indigo-600">{selectedOrder.paymentMode}</span></p>
                        <p className="text-slate-500 font-bold text-xs mt-1 uppercase tracking-widest">Order Date: {selectedOrder.date}</p>
                        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full">
                           <CheckCircle2 size={12} className="text-emerald-500" />
                           <span className="text-slate-900 font-black uppercase text-[10px] tracking-widest">Status: {selectedOrder.status}</span>
                        </div>
                      </div>
                    </div>

                    <table className="w-full mb-12">
                      <thead>
                        <tr className="border-b-2 border-slate-900 text-left">
                          <th className="py-4 font-black text-[10px] uppercase tracking-widest text-slate-400">Item Description</th>
                          <th className="py-4 px-6 font-black text-[10px] uppercase tracking-widest text-slate-400 text-center">Qty</th>
                          <th className="py-4 px-6 font-black text-[10px] uppercase tracking-widest text-slate-400 text-right">Rate</th>
                          <th className="py-4 px-6 font-black text-[10px] uppercase tracking-widest text-slate-400 text-right">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedOrder.items.map((item, idx) => (
                          <tr key={idx}>
                            <td className="py-5 pr-6">
                              <div className="font-black text-slate-800">{item.name}</div>
                            </td>
                            <td className="py-5 px-6 text-center text-slate-700 font-bold">{item.quantity}</td>
                            <td className="py-5 px-6 text-right text-slate-600">${(item.price ?? 0).toLocaleString()}</td>
                            <td className="py-5 pl-6 text-right font-black text-slate-900">${(item.total ?? 0).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <div className="flex justify-end pt-8 border-t border-slate-100">
                      <div className="w-72 space-y-4">
                        <div className="flex justify-between items-center text-3xl font-black text-indigo-600 border-t-2 border-indigo-50 pt-4">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Net Amount Due</span>
                          <span>${(selectedOrder.totalAmount ?? 0).toLocaleString()}</span>
                        </div>
                        <div className="pt-12 flex flex-col items-end">
                           <div className="w-40 h-px bg-slate-200 mb-2"></div>
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Authorized Signatory</p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center border-4 border-slate-900 p-20 rounded-[50px] print:border-8">
                     <MapPin size={64} className="text-slate-900 mb-8" />
                     <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">ADDRESS SLIP</h1>
                     <div className="w-full h-1 bg-slate-900 mb-12"></div>
                     <div className="space-y-6">
                        <div className="text-left bg-slate-50 p-10 rounded-[40px] border-2 border-slate-900 inline-block max-w-xl mx-auto print:bg-white">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Shipment To:</p>
                          <h2 className="text-4xl font-black text-slate-900 mb-4">{selectedOrder.clientName}</h2>
                          <p className="text-2xl text-slate-700 font-bold leading-tight whitespace-pre-line">{selectedOrder.clientAddress}</p>
                        </div>
                        <div className="mt-12 text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ORDER REF: #{selectedOrder.orderNumber}</p>
                          <p className="text-xl font-black text-slate-900 tracking-tighter">UTII SOLUTIONS</p>
                        </div>
                     </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white p-24 rounded-[40px] border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-300 min-h-[600px] no-print">
                <FileText size={80} className="mb-8 opacity-10" />
                <h3 className="text-2xl font-black text-slate-800 mb-3 uppercase tracking-widest">Select an Order</h3>
                <p className="text-sm font-bold text-slate-400">Choose an order from the directory to generate a professional PDF.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceGenerator;
