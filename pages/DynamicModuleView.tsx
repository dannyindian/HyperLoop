
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../store';
import { 
  Database, Plus, Search, Filter, Trash2, Edit2, X, Check, 
  Calendar, Hash, ToggleLeft, MoreVertical, FileText, ArrowRight
} from 'lucide-react';
import { collection, onSnapshot, query, where, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { db } from '../firebaseConfig';
import { DynamicDocument } from '../types';

const DynamicModuleView = () => {
  const { moduleName } = useParams();
  const { moduleDefinitions, addDynamicData, updateDynamicData, softDelete } = useApp();
  const [data, setData] = useState<DynamicDocument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});

  const definition = moduleDefinitions.find(m => m.name === moduleName);

  useEffect(() => {
    if (!moduleName) return;
    
    const q = query(
      collection(db, moduleName), 
      where('isDeleted', '==', false),
      orderBy('createdAt', 'desc')
    );

    const unsub = onSnapshot(q, (snap) => {
      setData(snap.docs.map(d => ({ id: d.id, ...d.data() } as DynamicDocument)));
    });

    return () => unsub();
  }, [moduleName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleName) return;

    if (editingId) {
      await updateDynamicData(moduleName, editingId, formData);
    } else {
      await addDynamicData(moduleName, formData);
    }

    setIsModalOpen(false);
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (item: DynamicDocument) => {
    setEditingId(item.id);
    setFormData(item);
    setIsModalOpen(true);
  };

  if (!definition) return <div>Module not found</div>;

  const filteredData = data.filter(item => {
    return Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-indigo-600 rounded-[24px] flex items-center justify-center text-white shadow-xl shadow-indigo-100">
            <Database size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{definition.label}</h1>
            <p className="text-slate-500 font-medium">Managing records in <span className="text-indigo-600 font-bold">/{definition.name}</span></p>
          </div>
        </div>
        <button 
          onClick={() => { setFormData({}); setEditingId(null); setIsModalOpen(true); }}
          className="px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
        >
          <Plus size={20} /> Add New Entry
        </button>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder={`Search ${definition.label.toLowerCase()} records...`}
              className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                {definition.fields.map(f => (
                  <th key={f.name} className="px-8 py-5">{f.label}</th>
                ))}
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={definition.fields.length + 1} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-300">
                      <FileText size={48} className="mb-4 opacity-10" />
                      <p className="font-bold">No records found in this module</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    {definition.fields.map(f => (
                      <td key={f.name} className="px-8 py-5">
                        {f.type === 'boolean' ? (
                          <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${item[f.name] ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-400'}`}>
                            {item[f.name] ? 'Yes' : 'No'}
                          </span>
                        ) : (
                          <span className="text-sm font-bold text-slate-700">{String(item[f.name] || '—')}</span>
                        )}
                      </td>
                    ))}
                    <td className="px-8 py-5 text-right">
                       <div className="flex justify-end gap-2">
                         <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"><Edit2 size={16} /></button>
                         <button onClick={() => softDelete(moduleName!, item.id)} className="p-2 text-slate-400 hover:text-red-500 rounded-xl transition-all"><Trash2 size={16} /></button>
                       </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[48px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black text-slate-900">{editingId ? 'Edit Record' : 'Create New Record'}</h3>
                <p className="text-slate-500 font-medium">Entry for {definition.label}</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {definition.fields.map(f => (
                  <div key={f.name} className={`space-y-1 ${f.type === 'boolean' ? 'flex items-center gap-4 space-y-0 pt-4' : ''}`}>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{f.label}</label>
                    
                    {f.type === 'text' && (
                      <input 
                        type="text" 
                        required={f.required}
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        value={formData[f.name] || ''}
                        onChange={e => setFormData({...formData, [f.name]: e.target.value})}
                      />
                    )}

                    {f.type === 'number' && (
                      <input 
                        type="number" 
                        required={f.required}
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        value={formData[f.name] || ''}
                        onChange={e => setFormData({...formData, [f.name]: Number(e.target.value)})}
                      />
                    )}

                    {f.type === 'date' && (
                      <input 
                        type="date" 
                        required={f.required}
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        value={formData[f.name] || ''}
                        onChange={e => setFormData({...formData, [f.name]: e.target.value})}
                      />
                    )}

                    {f.type === 'boolean' && (
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, [f.name]: !formData[f.name]})}
                        className={`w-12 h-6 rounded-full transition-all relative ${formData[f.name] ? 'bg-indigo-600' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData[f.name] ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-3.5 text-slate-600 font-bold hover:bg-slate-100 rounded-2xl transition-all">Discard</button>
                <button type="submit" className="px-10 py-3.5 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2">
                  <Check size={20} /> {editingId ? 'Update Data' : 'Commit Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicModuleView;
