
import React, { useState } from 'react';
import { useApp } from '../store';
import { Product } from '../types';
import { 
  Search, 
  Plus, 
  Filter, 
  Download, 
  Upload, 
  Edit2, 
  Trash2, 
  AlertTriangle,
  PackageCheck,
  TrendingUp,
  X
} from 'lucide-react';

const ProductCatalog = () => {
  const { products, addProduct, softDelete } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    stockAvailable: 0,
    stockInTransit: 0,
    stockIn: 0,
    status: 'Active'
  });

  const filteredProducts = products.filter(p => {
    const name = p.name || '';
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct(newProduct as Omit<Product, 'id' | 'salesCount'>);
    setIsModalOpen(false);
    setNewProduct({
      name: '', price: 0, stockAvailable: 0, stockInTransit: 0, stockIn: 0, status: 'Active'
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Global Inventory</h1>
          <p className="text-slate-500">Manage your SKU list, stock levels, and pricing for UTII SOLUTIONS.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-100"
          >
            <Plus size={20} /> Add SKU
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <PackageCheck size={24} />
          </div>
          <div>
            <p className="text-indigo-600 text-sm font-semibold uppercase tracking-widest text-[10px]">Total Value</p>
            <h4 className="text-2xl font-black text-indigo-900">
              ${(products.reduce((acc, p) => acc + ((p.price ?? 0) * (p.stockAvailable ?? 0)), 0) ?? 0).toLocaleString()}
            </h4>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-amber-600 text-sm font-semibold uppercase tracking-widest text-[10px]">Low Stock</p>
            <h4 className="text-2xl font-black text-amber-900">
              {products.filter(p => p.stockAvailable < 10).length} SKU
            </h4>
          </div>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-emerald-600 text-sm font-semibold uppercase tracking-widest text-[10px]">Active SKUs</p>
            <h4 className="text-2xl font-black text-emerald-900">{products.length}</h4>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or ID..."
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Item Identification</th>
                <th className="px-8 py-4 text-right">Unit Price</th>
                <th className="px-8 py-4 text-center">Available Stock</th>
                <th className="px-8 py-4 text-center">Status</th>
                <th className="px-8 py-4 text-center">Sales Performance</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="font-black text-slate-900">{product.name}</div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">SKU: {product.id}</div>
                  </td>
                  <td className="px-8 py-6 text-right font-black text-slate-900">${(product.price ?? 0).toLocaleString()}</td>
                  <td className="px-8 py-6 text-center">
                    <span className={`font-black ${product.stockAvailable < 10 ? 'text-red-500' : 'text-slate-800'}`}>
                      {product.stockAvailable}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      product.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center text-slate-600 font-bold">{product.salesCount ?? 0} Units</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 rounded-xl transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => softDelete('product', product.id)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-2xl font-black text-slate-900">Add Inventory SKU</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Product Description</label>
                  <input required type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                    value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Unit Price ($)</label>
                  <input required type="number" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                    value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Opening Stock</label>
                  <input required type="number" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                    value={newProduct.stockAvailable} onChange={e => setNewProduct({...newProduct, stockAvailable: Number(e.target.value)})} />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-3 text-slate-600 font-bold">Cancel</button>
                <button type="submit" className="px-10 py-3 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-100">Create SKU</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;
