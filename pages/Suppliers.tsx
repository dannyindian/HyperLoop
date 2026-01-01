
import React, { useState } from 'react';
import { useApp } from '../store';
import { Supplier } from '../types';
import { Truck, Phone, Mail, Plus, Search, X, Building2, Package, Save } from 'lucide-react';

const SupplierManagement = () => {
  const { suppliers, addSupplier } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSupplier, setNewSupplier] = useState<Omit<Supplier, 'id'>>({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    productsSupplied: [],
    notes: ''
  });
  const [productInput, setProductInput] = useState('');

  const filteredSuppliers = suppliers.filter(s => {
    const name = s.name || '';
    const company = s.companyName || '';
    return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           company.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    addSupplier(newSupplier);
    setNewSupplier({ name: '', companyName: '', phone: '', email: '', productsSupplied: [], notes: '' });
    setIsModalOpen(false);
  };

  const addProductTag = () => {
    if (productInput.trim()) {
      setNewSupplier({
        ...newSupplier,
        productsSupplied: [...newSupplier.productsSupplied, productInput.trim()]
      });
      setProductInput('');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Supplier Directory</h1>
          <p className="text-slate-500">Manage vendor relationships and track supply chain contacts.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-100"
        >
          <Plus size={20} /> Add Supplier
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by supplier name or company..."
          className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredSuppliers.length === 0 ? (
        <div className="bg-white rounded-[40px] border-2 border-dashed border-slate-200 p-20 text-center flex flex-col items-center justify-center">
          <Truck size={64} className="text-slate-200 mb-6" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">No Suppliers Found</h3>
          <p className="text-slate-500 max-w-sm">Start building your supply chain by adding your first vendor.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredSuppliers.map(s => (
             <div key={s.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Building2 size={32} />
                   </div>
                   <div>
                      <h3 className="font-bold text-slate-900">{s.name}</h3>
                      <p className="text-sm text-slate-500">{s.companyName}</p>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="flex items-center gap-3 text-slate-600">
                      <Phone size={16} />
                      <span className="text-sm">{s.phone}</span>
                   </div>
                   <div className="flex items-center gap-3 text-slate-600">
                      <Mail size={16} />
                      <span className="text-sm">{s.email}</span>
                   </div>
                   <div className="pt-4 border-t border-slate-50">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Supplied Categories</p>
                      <div className="flex flex-wrap gap-2">
                         {s.productsSupplied.map(p => (
                           <span key={p} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold">{p}</span>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
           ))}
        </div>
      )}

      {/* Add Supplier Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black text-slate-900">Add New Supplier</h3>
                <p className="text-slate-500 text-sm">Register a new vendor in your directory.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddSupplier} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Contact Person</label>
                  <input required type="text" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newSupplier.name} onChange={e => setNewSupplier({...newSupplier, name: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Company Name</label>
                  <input required type="text" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newSupplier.companyName} onChange={e => setNewSupplier({...newSupplier, companyName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email</label>
                  <input required type="email" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newSupplier.email} onChange={e => setNewSupplier({...newSupplier, email: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Phone</label>
                  <input required type="text" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newSupplier.phone} onChange={e => setNewSupplier({...newSupplier, phone: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Supplied Products (Hit Enter to add)</label>
                  <div className="flex gap-2 mb-2">
                    <input 
                      type="text" 
                      className="flex-1 px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
                      value={productInput}
                      onChange={e => setProductInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addProductTag())}
                    />
                    <button type="button" onClick={addProductTag} className="px-4 bg-slate-100 rounded-2xl text-slate-600 font-bold hover:bg-slate-200">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {newSupplier.productsSupplied.map((p, idx) => (
                      <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold flex items-center gap-2">
                        {p} <button type="button" onClick={() => setNewSupplier({...newSupplier, productsSupplied: newSupplier.productsSupplied.filter((_, i) => i !== idx)})}><X size={12}/></button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl">Cancel</button>
                <button type="submit" className="px-10 py-3 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 flex items-center gap-2">
                  <Save size={18} /> Save Supplier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupplierManagement;
