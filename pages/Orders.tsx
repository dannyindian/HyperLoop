
import React, { useState, useMemo } from 'react';
import { useApp } from '../store';
import { Order, OrderItem, OrderStatus, Product, PaymentMode } from '../types';
import { Plus, Trash2, ShoppingCart, Receipt, CheckCircle, Package, Hash, CreditCard } from 'lucide-react';

const Orders = () => {
  const { products, addOrder } = useApp();
  const [step, setStep] = useState(1);
  const [orderMeta, setOrderMeta] = useState({
    clientName: '',
    clientAddress: '',
    clientGstin: '',
    paymentMode: PaymentMode.UPI,
    orderNumber: `ORD-${Date.now().toString().slice(-4)}`,
    date: new Date().toISOString().split('T')[0],
    invoiceDate: new Date().toISOString().split('T')[0],
    gstPercentage: 18
  });
  
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([]);
  const [manualQuantities, setManualQuantities] = useState<Record<string, number>>({});

  const addItem = (product: Product) => {
    const qtyToAdd = manualQuantities[product.id] || 1;
    setSelectedItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        const newQty = existing.quantity + qtyToAdd;
        return prev.map(item => item.productId === product.id 
          ? { ...item, quantity: newQty, total: newQty * item.price }
          : item
        );
      }
      return [...prev, {
        productId: product.id,
        name: product.name,
        quantity: qtyToAdd,
        price: product.price,
        total: product.price * qtyToAdd
      }];
    });
    setManualQuantities({ ...manualQuantities, [product.id]: 1 });
  };

  const removeItem = (id: string) => {
    setSelectedItems(prev => prev.filter(item => item.productId !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    setSelectedItems(prev => prev.map(item => item.productId === id 
      ? { ...item, quantity: Math.max(1, qty), total: Math.max(1, qty) * item.price }
      : item
    ));
  };

  const totals = useMemo(() => {
    const subtotal = selectedItems.reduce((acc, curr) => acc + curr.total, 0);
    const gst = (subtotal * orderMeta.gstPercentage) / 100;
    return { subtotal, gst, total: subtotal + gst };
  }, [selectedItems, orderMeta.gstPercentage]);

  const handleSubmitOrder = () => {
    // Fixed: Simplified to let store handle ID generation as per store.tsx implementation
    const orderData = {
      ...orderMeta,
      items: selectedItems,
      totalAmount: totals.total,
      status: OrderStatus.PENDING
    };

    addOrder(orderData as Omit<Order, 'id'>);
    setStep(1);
    setSelectedItems([]);
    setOrderMeta({
      clientName: '',
      clientAddress: '',
      clientGstin: '',
      paymentMode: PaymentMode.UPI,
      orderNumber: `ORD-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split('T')[0],
      invoiceDate: new Date().toISOString().split('T')[0],
      gstPercentage: 18
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">New Sales Order</h1>
          <p className="text-slate-500">Global UTII SOLUTIONS Order Management.</p>
        </div>
        <div className="flex gap-2">
           {[1, 2, 3].map(s => (
             <div key={s} className={`w-12 h-2 rounded-full transition-all duration-300 ${s <= step ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {step === 1 && (
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Receipt className="text-indigo-600" size={24} /> Comprehensive Client Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Client Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-semibold"
                    placeholder="Full name"
                    value={orderMeta.clientName}
                    onChange={e => setOrderMeta({...orderMeta, clientName: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Client GSTIN (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-semibold"
                    placeholder="GST Number"
                    value={orderMeta.clientGstin}
                    onChange={e => setOrderMeta({...orderMeta, clientGstin: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Client Address</label>
                  <textarea 
                    rows={3}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-semibold"
                    placeholder="Complete billing address"
                    value={orderMeta.clientAddress}
                    onChange={e => setOrderMeta({...orderMeta, clientAddress: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Payment Mode</label>
                  <select 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-slate-700"
                    value={orderMeta.paymentMode}
                    onChange={e => setOrderMeta({...orderMeta, paymentMode: e.target.value as PaymentMode})}
                  >
                    {Object.values(PaymentMode).map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Ordering Date</label>
                  <input 
                    type="date" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-semibold"
                    value={orderMeta.date}
                    onChange={e => setOrderMeta({...orderMeta, date: e.target.value})}
                  />
                </div>
              </div>
              <button 
                disabled={!orderMeta.clientName || !orderMeta.clientAddress}
                onClick={() => setStep(2)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-xl shadow-indigo-100"
              >
                Next: Select Products
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Package className="text-indigo-600" size={24} /> Select Inventory Items
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {products.map(p => (
                    <div key={p.id} className="p-5 border border-slate-100 rounded-3xl hover:border-indigo-200 transition-all bg-slate-50/50 group">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-black text-slate-900 leading-tight">{p.name}</h4>
                          <p className="text-sm font-bold text-indigo-600">${p.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <input 
                            type="number" 
                            className="w-16 px-2 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={manualQuantities[p.id] || 1}
                            onChange={e => setManualQuantities({...manualQuantities, [p.id]: parseInt(e.target.value) || 1})}
                          />
                          <button onClick={() => addItem(p)} className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all">
                            <Plus size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <button onClick={() => setStep(1)} className="px-8 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl">Back</button>
                <button 
                  disabled={selectedItems.length === 0}
                  onClick={() => setStep(3)}
                  className="px-12 py-3 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                >
                  Review Summary ({selectedItems.length})
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
               <div className="flex justify-between items-end border-b border-slate-100 pb-6">
                 <div>
                   <h3 className="text-2xl font-black text-slate-900">Final Order Verification</h3>
                   <p className="text-slate-500 font-medium">Verify all details for the generated order.</p>
                 </div>
                 <div className="text-right">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order Ref</p>
                   <p className="text-xl font-black text-indigo-600">{orderMeta.orderNumber}</p>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-12 text-sm">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-slate-400 uppercase font-black text-[10px] tracking-widest mb-2">Billing To</p>
                    <p className="text-slate-900 font-black text-lg">{orderMeta.clientName}</p>
                    <p className="text-slate-600 font-bold whitespace-pre-line">{orderMeta.clientAddress}</p>
                    {orderMeta.clientGstin && <p className="mt-2 text-indigo-600 font-black">GST: {orderMeta.clientGstin}</p>}
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-slate-400 uppercase font-black text-[10px] tracking-widest mb-2">Transaction Details</p>
                    <p className="text-slate-900 font-bold flex items-center gap-2">Mode: <span className="text-indigo-600 font-black">{orderMeta.paymentMode}</span></p>
                    <p className="text-slate-600 font-bold">Ordered: {orderMeta.date}</p>
                  </div>
               </div>
               
               <div className="flex gap-4 pt-6">
                 <button onClick={() => setStep(2)} className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-2xl font-black">Modify Items</button>
                 <button onClick={handleSubmitOrder} className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg hover:bg-emerald-700 shadow-xl shadow-emerald-100">
                   <CheckCircle size={24} className="mr-2 inline" /> Place Order
                 </button>
               </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm sticky top-24 max-h-[calc(100vh-120px)] flex flex-col">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ShoppingCart size={24} className="text-indigo-600" /> Current Basket
            </h3>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 mb-6 custom-scrollbar">
              {selectedItems.length === 0 ? (
                <div className="py-20 flex flex-col items-center text-slate-300">
                  <ShoppingCart size={48} className="mb-4 opacity-10" />
                  <p className="text-sm font-bold text-center">Empty basket</p>
                </div>
              ) : (
                selectedItems.map(item => (
                  <div key={item.productId} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-black text-slate-800">{item.name}</span>
                      <button onClick={() => removeItem(item.productId)} className="text-red-400 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400">{item.quantity} x ${item.price}</span>
                      <span className="text-sm font-black text-slate-900">${item.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex justify-between items-end mb-1">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Running Total</span>
                <span className="text-2xl font-black text-slate-900">${totals.subtotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
