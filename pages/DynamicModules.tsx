
import React, { useState } from 'react';
import { useApp } from '../store';
import { ModuleDefinition, ModuleField, FieldType } from '../types';
import { Layers, Plus, Database, X, Trash2, Info, CheckCircle2, AlertCircle } from 'lucide-react';

const DynamicModules = () => {
  const { moduleDefinitions, addModuleDefinition, deleteModuleDefinition } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newModule, setNewModule] = useState<Partial<ModuleDefinition>>({
    label: '',
    name: '',
    fields: []
  });
  const [newField, setNewField] = useState<ModuleField>({
    name: '',
    label: '',
    type: 'text',
    required: false
  });

  const handleAddField = () => {
    if (!newField.name || !newField.label) return;
    const slug = newField.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    setNewModule(prev => ({
      ...prev,
      fields: [...(prev.fields || []), { ...newField, name: slug }]
    }));
    setNewField({ name: '', label: '', type: 'text', required: false });
  };

  const handleSaveModule = async () => {
    if (!newModule.label || !newModule.fields?.length) return;
    const collectionName = newModule.label.toLowerCase().replace(/[^a-z0-9]/g, '_');
    
    // Check if already exists
    if (moduleDefinitions.some(m => m.name === collectionName)) {
      alert("A module with this name already exists.");
      return;
    }

    await addModuleDefinition({
      label: newModule.label,
      name: collectionName,
      icon: 'Database',
      fields: newModule.fields as ModuleField[]
    });

    setIsModalOpen(false);
    setNewModule({ label: '', name: '', fields: [] });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Data Module Factory</h1>
          <p className="text-slate-500 font-medium mt-1">Design and deploy custom database structures instantly.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
        >
          <Plus size={20} /> Create New Data Module
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {moduleDefinitions.map(def => (
          <div key={def.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                <Database size={28} />
              </div>
              {!def.isSystem && (
                <button 
                  onClick={() => deleteModuleDefinition(def.id)}
                  className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-1">{def.label}</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Collection: {def.name}</p>
              
              <div className="space-y-2 mt-6">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Defined Fields</p>
                <div className="flex flex-wrap gap-2">
                  {def.fields.map(f => (
                    <span key={f.name} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600">
                      {f.label} ({f.type})
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {def.isSystem && (
              <div className="mt-8 flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100 w-fit">
                <CheckCircle2 size={12} className="text-emerald-500" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">System Core</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 border border-indigo-100 p-10 rounded-[48px] flex gap-8 items-start">
        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-indigo-600 shadow-lg shrink-0">
          <Info size={32} />
        </div>
        <div className="space-y-2">
          <h4 className="text-xl font-black text-slate-900 tracking-tight">Dynamic Scalability</h4>
          <p className="text-slate-600 font-medium leading-relaxed max-w-2xl">
            UTII SOLUTIONS supports arbitrary data modules. When you create a module, a dedicated Firestore collection is auto-generated. This allows your business to track Expenses, Leads, or Logs without requiring any code changes.
          </p>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[48px] w-full max-w-4xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Architect New Module</h3>
                <p className="text-slate-500 font-medium">Define your schema and UI behavior.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Module Label (e.g., Marketing Leads)</label>
                <input 
                  type="text" 
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[24px] text-lg font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                  placeholder="Module Display Name"
                  value={newModule.label}
                  onChange={e => setNewModule({...newModule, label: e.target.value})}
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight">Field Definitions</h4>
                  <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{newModule.fields?.length || 0} Fields Configured</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Field Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm outline-none"
                      placeholder="e.g., Lead Source"
                      value={newField.label}
                      onChange={e => setNewField({...newField, label: e.target.value, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Data Type</label>
                    <select 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm outline-none"
                      value={newField.type}
                      onChange={e => setNewField({...newField, type: e.target.value as FieldType})}
                    >
                      <option value="text">Textual Data</option>
                      <option value="number">Numeric Value</option>
                      <option value="date">Date Picker</option>
                      <option value="boolean">Switch (Yes/No)</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button 
                      onClick={handleAddField}
                      className="w-full h-[46px] bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                    >
                      <Plus size={16} /> Add Field
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {newModule.fields?.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black">{i + 1}</div>
                        <div>
                          <p className="font-black text-slate-900 text-sm">{f.label}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{f.type}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setNewModule(prev => ({ ...prev, fields: prev.fields?.filter((_, idx) => idx !== i) }))}
                        className="text-slate-300 hover:text-red-500 p-2"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                  {(!newModule.fields || newModule.fields.length === 0) && (
                    <div className="p-10 border-2 border-dashed border-slate-100 rounded-[32px] text-center">
                       <p className="text-slate-400 font-bold">No fields added yet. Modules require at least one field.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-10 border-t border-slate-100 flex justify-end gap-4 bg-slate-50/50">
              <button onClick={() => setIsModalOpen(false)} className="px-10 py-4 text-slate-600 font-bold hover:bg-slate-100 rounded-2xl transition-all">Cancel</button>
              <button 
                disabled={!newModule.label || !newModule.fields?.length}
                onClick={handleSaveModule}
                className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 shadow-2xl shadow-indigo-100 transition-all disabled:opacity-50"
              >
                Deploy Module
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicModules;
