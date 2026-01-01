
import React, { useState } from 'react';
import { useApp } from '../store';
import { Trash2, RotateCcw, ShieldAlert, Package, ShoppingCart, Truck, Users, Clock, AlertCircle, Trash, Database } from 'lucide-react';

const RecycleBinPage = () => {
  const { recycleBin, restore, permanentDelete, moduleDefinitions } = useApp();
  const [activeTab, setActiveTab] = useState<string>('orders');

  const handleDelete = (type: string, id: string) => {
    if (confirm("🚨 WARNING: This item will be permanently erased. This action CANNOT be undone. Proceed?")) {
      permanentDelete(type, id);
    }
  };

  const coreTabs = [
    { id: 'orders', label: 'Orders', icon: ShoppingCart, count: recycleBin.orders.length },
    { id: 'products', label: 'Products', icon: Package, count: recycleBin.products.length },
    { id: 'suppliers', label: 'Suppliers', icon: Truck, count: recycleBin.suppliers.length },
    { id: 'employees', label: 'Employees', icon: Users, count: recycleBin.employees.length }
  ];

  const dynamicTabs = moduleDefinitions.map(def => ({
    id: def.name,
    label: def.label,
    icon: Database,
    count: recycleBin.dynamic[def.name]?.length || 0
  }));

  const allTabs = [...coreTabs, ...dynamicTabs];

  const getCurrentItems = () => {
    if (coreTabs.some(t => t.id === activeTab)) {
      return (recycleBin as any)[activeTab] || [];
    }
    return recycleBin.dynamic[activeTab] || [];
  };

  const currentItems = getCurrentItems();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-4">
            <Trash2 className="text-red-500" size={32} /> Administrative Archive
          </h1>
          <p className="text-slate-500 font-medium mt-1">Safe-delete vault for all enterprise data modules.</p>
        </div>
        <div className="flex flex-wrap bg-slate-100 p-1.5 rounded-[24px] border border-slate-200 gap-1">
           {allTabs.map(tab => (
             <button 
               key={tab.id}
               onClick={() => setActiveTab(tab.id)}
               className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                 activeTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
               }`}
             >
               <tab.icon size={14} /> {tab.label}
               {tab.count > 0 && <span className="ml-1 bg-indigo-500 text-white px-1.5 py-0.5 rounded-full text-[8px]">{tab.count}</span>}
             </button>
           ))}
        </div>
      </div>

      <div className="bg-white rounded-[48px] border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
        {currentItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[500px] text-slate-300">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Trash size={48} className="opacity-10" />
             </div>
             <h3 className="text-xl font-black text-slate-800 uppercase tracking-widest">Vault Empty</h3>
             <p className="text-slate-400 font-medium mt-2">No deleted records found for <span className="text-indigo-600">{activeTab}</span>.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                   <th className="px-10 py-6">Record Identity</th>
                   <th className="px-10 py-6">Purge Date</th>
                   <th className="px-10 py-6">Origin Module</th>
                   <th className="px-10 py-6 text-right">Recovery Protocol</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {currentItems.map((item: any) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-10 py-6">
                          <div className="font-black text-slate-900">{item.name || item.orderNumber || item.companyName || item.label || 'Unnamed Record'}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">HEX_ID: {item.id.substring(0,8)}...</div>
                       </td>
                       <td className="px-10 py-6">
                          <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                             <Clock size={14} />
                             {item.deletedAt ? new Date(item.deletedAt).toLocaleString() : 'N/A'}
                          </div>
                       </td>
                       <td className="px-10 py-6">
                          <div className="flex items-center gap-2">
                             <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center text-[10px] font-black uppercase tracking-tighter">
                                {activeTab.substring(0,1)}
                             </div>
                             <span className="text-sm font-black text-slate-500 uppercase tracking-widest">{activeTab}</span>
                          </div>
                       </td>
                       <td className="px-10 py-6">
                          <div className="flex justify-end gap-3">
                             <button 
                               onClick={() => restore(activeTab, item.id)}
                               className="px-6 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-black hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2 shadow-sm shadow-indigo-100"
                             >
                                <RotateCcw size={14} /> Restore
                             </button>
                             <button 
                               onClick={() => handleDelete(activeTab, item.id)}
                               className="px-6 py-2.5 bg-red-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-600 hover:text-white transition-all flex items-center gap-2 shadow-sm shadow-red-100"
                             >
                                <Trash2 size={14} /> Purge
                             </button>
                          </div>
                       </td>
                    </tr>
                  ))}
               </tbody>
             </table>
          </div>
        )}
      </div>

      <div className="bg-amber-50 border border-amber-100 p-10 rounded-[48px] flex gap-8 items-start">
         <div className="w-16 h-16 bg-amber-500 rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-amber-200">
            <ShieldAlert size={32} />
         </div>
         <div className="space-y-2">
            <h4 className="text-amber-800 font-black uppercase tracking-widest">Enterprise Retention Policy</h4>
            <p className="text-amber-700/80 font-medium leading-relaxed max-w-4xl">
               Administrative recovery protocol is active for all dynamic and core modules. Records moved to this archive are strictly isolated from operational logic. Purging a record is a <b>terminal event</b> and will remove all associated metadata from the global cluster.
            </p>
         </div>
      </div>
    </div>
  );
};

export default RecycleBinPage;
