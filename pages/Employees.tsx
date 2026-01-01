
import React, { useState, useRef } from 'react';
import { useApp } from '../store';
import { Employee } from '../types';
import { 
  Users, 
  Mail, 
  Phone, 
  Briefcase, 
  Plus, 
  Star, 
  X, 
  Trash2, 
  Edit3,
  Search,
  Loader2,
  UserPlus,
  Image as ImageIcon,
  DollarSign,
  Upload,
  Camera,
  MoreVertical
} from 'lucide-react';

const EmployeeManagement = () => {
  const { employees, addEmployee, softDelete, loading } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newEmp, setNewEmp] = useState<Omit<Employee, 'id'>>({
    name: '',
    role: '',
    assignedBrand: 'HYPER Loop',
    phone: '',
    email: '',
    photoUrl: '',
    salary: 0
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredEmployees = employees.filter(e => {
    const name = e.name || '';
    const role = e.role || '';
    return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           role.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("File size exceeds 2MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewEmp({ ...newEmp, photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setNewEmp({ ...newEmp, photoUrl: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addEmployee({ ...newEmp });
      setNewEmp({ name: '', role: '', assignedBrand: 'HYPER Loop', phone: '', email: '', photoUrl: '', salary: 0 });
      setIsModalOpen(false);
    } catch (err) {
      alert("Failed to add employee");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("🚨 DELETE CONFIRMATION: Are you sure you want to remove this employee? This will perform a soft delete and the record will be moved to the Recycle Bin.")) {
      try {
        await softDelete('employee', id);
      } catch (err) {
        alert("Failed to delete employee");
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Human Capital Management</h1>
          <p className="text-slate-500 font-medium">Manage team roles, brand assignments, and performance.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-xl shadow-indigo-100 active:scale-95"
        >
          <UserPlus size={20} /> Onboard Employee
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search employees by name or role..."
          className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-semibold"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 className="animate-spin mb-4" size={48} />
          <p className="font-black text-xs uppercase tracking-widest">Syncing Hub...</p>
        </div>
      ) : filteredEmployees.length === 0 ? (
        <div className="bg-white rounded-[40px] border-2 border-dashed border-slate-200 p-20 text-center flex flex-col items-center justify-center">
          <Users className="text-slate-200 mb-6" size={64} />
          <h3 className="text-xl font-black text-slate-800 mb-2 uppercase tracking-widest">No Employees</h3>
          <p className="text-slate-500 max-w-sm font-medium">Start building your team by onboarding your first professional staff member.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredEmployees.map(e => (
            <div key={e.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden group">
               <div className="flex items-center justify-between mb-8">
                  <div className="w-20 h-20 rounded-[32px] bg-slate-100 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
                    {e.photoUrl ? (
                      <img src={e.photoUrl} className="w-full h-full object-cover" alt={e.name} />
                    ) : (
                      <div className="text-slate-400 font-black text-2xl uppercase">{e.name ? e.name.charAt(0) : '?'}</div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-2xl transition-all" title="Edit Profile">
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(e.id)}
                      className="p-3 bg-rose-50 text-rose-400 hover:text-white hover:bg-rose-500 rounded-2xl transition-all"
                      title="Delete Employee"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
               </div>

               <div className="mb-8">
                  <h3 className="font-black text-slate-900 text-2xl leading-tight tracking-tight">{e.name}</h3>
                  <div className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mt-2 border border-indigo-100">
                    {e.role}
                  </div>
               </div>

               <div className="space-y-4">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400"><Mail size={18} /></div>
                   <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Email Address</span>
                      <span className="font-bold text-slate-800 text-sm">{e.email}</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400"><Phone size={18} /></div>
                   <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Contact Phone</span>
                      <span className="font-bold text-slate-800 text-sm">{e.phone}</span>
                   </div>
                 </div>
               </div>

               <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                     <div className={`w-2 h-2 rounded-full bg-emerald-500 animate-pulse`}></div>
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Status</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Salary Tier</span>
                    <span className="font-black text-slate-900 tracking-tight">${(e.salary ?? 0).toLocaleString()}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Onboarding Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[48px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 border border-white/20">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Personnel Onboarding</h3>
                <p className="text-slate-500 font-medium">Register professional credentials in the HYPER Loop cluster.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8">
              <div className="flex flex-col md:flex-row gap-10">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-44 h-44 rounded-[48px] bg-slate-100 border-4 border-white shadow-2xl overflow-hidden flex items-center justify-center relative group">
                    {newEmp.photoUrl ? (
                      <>
                        <img src={newEmp.photoUrl} className="w-full h-full object-cover" alt="Preview" />
                        <button 
                          type="button" 
                          onClick={removePhoto}
                          className="absolute inset-0 bg-rose-500/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={32} />
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center text-slate-300">
                        <Camera size={48} className="mb-3" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Employee Photo</span>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  <button 
                    type="button" 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-200 transition-all flex items-center gap-2"
                  >
                    <Upload size={14} /> Upload Image
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Legal Full Name</label>
                    <input required type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold transition-all"
                      value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Designation</label>
                    <input required type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold transition-all"
                      value={newEmp.role} onChange={e => setNewEmp({...newEmp, role: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Salary Tier</label>
                    <input type="number" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold transition-all"
                      value={newEmp.salary} onChange={e => setNewEmp({...newEmp, salary: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Email ID</label>
                    <input required type="email" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold transition-all"
                      value={newEmp.email} onChange={e => setNewEmp({...newEmp, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Mobile Contact</label>
                    <input required type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold transition-all"
                      value={newEmp.phone} onChange={e => setNewEmp({...newEmp, phone: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-10 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-10 py-4 text-slate-500 font-black hover:bg-slate-50 rounded-2xl transition-colors uppercase text-xs tracking-widest">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="px-12 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 flex items-center gap-3">
                  {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : <UserPlus size={24} />} Commit Onboarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;
