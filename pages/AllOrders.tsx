
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { OrderStatus } from '../types';
import { 
  Search, 
  Filter, 
  Calendar, 
  User, 
  CheckCircle2,
  Clock,
  Truck,
  Package,
  XCircle,
  FileText,
  ListOrdered
} from 'lucide-react';

const AllOrders = () => {
  const { orders, updateOrderStatus } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'All'>('All');
  const [dateFilter, setDateFilter] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const name = order.clientName || '';
      const num = order.orderNumber || '';
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          num.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const matchesDate = !dateFilter || order.date === dateFilter;
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [orders, searchTerm, statusFilter, dateFilter]);

  const handleStatusChange = (id: string, newStatus: OrderStatus) => {
    if (confirm(`Change status of order ${orders.find(o => o.id === id)?.orderNumber} to ${newStatus}?`)) {
      updateOrderStatus(id, newStatus);
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return <CheckCircle2 size={14} className="text-emerald-500" />;
      case OrderStatus.PENDING: return <Clock size={14} className="text-amber-500" />;
      case OrderStatus.IN_TRANSIT: return <Truck size={14} className="text-blue-500" />;
      case OrderStatus.DELIVERABLE: return <Package size={14} className="text-indigo-500" />;
      case OrderStatus.CANCELLED: return <XCircle size={14} className="text-red-500" />;
      default: return null;
    }
  };

  const getStatusClasses = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case OrderStatus.PENDING: return "bg-amber-50 text-amber-700 border-amber-100";
      case OrderStatus.IN_TRANSIT: return "bg-blue-50 text-blue-700 border-blue-100";
      case OrderStatus.DELIVERABLE: return "bg-indigo-50 text-indigo-700 border-indigo-100";
      case OrderStatus.CANCELLED: return "bg-red-50 text-red-700 border-red-100";
    }
  };

  const handleInvoiceNavigate = (orderId: string) => {
    navigate(`/invoices?orderId=${orderId}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Order Management</h1>
          <p className="text-slate-500 font-medium">Global view and control of all uTII Solutions transactions.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by client or order #..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-semibold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none font-bold text-slate-700"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="All">All Statuses</option>
              {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="date" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold text-slate-700"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Order Details</th>
                <th className="px-8 py-4">Client</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4 text-right">Total Amount</th>
                <th className="px-8 py-4 text-center">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-300">
                      <ListOrdered size={48} className="mb-4 opacity-10" />
                      <p className="font-bold text-lg">No orders matching your criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-black text-slate-900">{order.orderNumber}</div>
                      <div className="text-[10px] text-slate-400 font-bold">INV #{order.orderNumber}</div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"><User size={14} /></div>
                        <div>
                          <div className="font-bold text-slate-800 text-sm leading-none">{order.clientName}</div>
                          <div className="text-[10px] text-slate-400 truncate max-w-[150px]">{order.clientAddress}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-sm font-bold text-slate-600">{order.date}</div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="font-black text-slate-900">${(order.totalAmount ?? 0).toLocaleString()}</div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="inline-flex items-center">
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                          className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all cursor-pointer outline-none focus:ring-2 focus:ring-indigo-500/20 ${getStatusClasses(order.status)}`}
                        >
                          {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <div className="ml-2">{getStatusIcon(order.status)}</div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <button 
                         onClick={() => handleInvoiceNavigate(order.id)}
                         className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all flex items-center gap-2 text-xs font-black uppercase tracking-widest"
                         title="Generate Invoice PDF"
                       >
                          <FileText size={18} /> Invoice
                       </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllOrders;
