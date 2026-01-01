
import React from 'react';
import { useApp } from '../store';
import { OrderStatus } from '../types';
import { 
  Package, 
  ShoppingCart, 
  DollarSign, 
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  PlusCircle,
  BarChart3,
  Calendar,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ label, value, icon: Icon, trend, color, subValue }: any) => (
  <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group">
    <div className="flex justify-between items-start mb-6">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110 duration-500`}>
        <Icon size={28} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {trend > 0 ? <TrendingUp size={12} /> : null}
          {trend > 0 ? '+' : ''}{trend}%
        </div>
      )}
    </div>
    <div>
      <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1.5">{label}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-black text-slate-900 tracking-tight">{value}</span>
      </div>
      {subValue && (
        <div className="flex items-center gap-1.5 mt-3">
          <Clock size={12} className="text-slate-300" />
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{subValue}</span>
        </div>
      )}
    </div>
  </div>
);

const Dashboard = () => {
  const { products, orders } = useApp();
  const navigate = useNavigate();

  const totalRevenue = orders
    .filter(o => o.status === OrderStatus.COMPLETED)
    .reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
  const lowStockProducts = products.filter(p => p.stockAvailable < 10);
  
  const orderStats = {
    completed: orders.filter(o => o.status === OrderStatus.COMPLETED).length,
    pending: orders.filter(o => o.status === OrderStatus.PENDING).length,
    cancelled: orders.filter(o => o.status === OrderStatus.CANCELLED).length,
    inTransit: orders.filter(o => o.status === OrderStatus.IN_TRANSIT).length,
    deliverable: orders.filter(o => o.status === OrderStatus.DELIVERABLE).length,
  };

  const pieData = [
    { name: 'Completed', value: orderStats.completed, color: '#6366f1' },
    { name: 'Pending', value: orderStats.pending, color: '#f59e0b' },
    { name: 'In Transit', value: orderStats.inTransit, color: '#0ea5e9' },
    { name: 'Cancelled', value: orderStats.cancelled, color: '#f43f5e' },
  ];

  const recentOrders = orders.slice(0, 6);

  // Mock revenue chart data
  const chartData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 },
    { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Enterprise Overview</h1>
          <p className="text-slate-500 font-medium mt-1">Real-time metrics for UTII SOLUTIONS operations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all text-sm shadow-sm">
            <Calendar size={18} /> Last 30 Days
          </button>
          <button 
            onClick={() => navigate('/orders')}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-black hover:bg-indigo-700 transition-all flex items-center gap-2 text-sm shadow-xl shadow-indigo-200"
          >
            <PlusCircle size={18} /> New Sales Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Revenue" 
          value={`$${(totalRevenue ?? 0).toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-indigo-600" 
          trend={12.5}
          subValue="Updated just now"
        />
        <StatCard 
          label="Inventory Value" 
          value={products.length} 
          icon={Package} 
          color="bg-slate-900" 
          subValue="Active stock SKUs"
        />
        <StatCard 
          label="Pending Sales" 
          value={orders.filter(o => o.status !== OrderStatus.COMPLETED).length} 
          icon={ShoppingCart} 
          color="bg-blue-500" 
          trend={-2.4}
          subValue="Orders in pipeline"
        />
        <StatCard 
          label="Low Stock Alert" 
          value={lowStockProducts.length} 
          icon={AlertCircle} 
          color="bg-orange-500"
          subValue="Action required"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <BarChart3 size={22} className="text-indigo-600" /> Revenue Performance
              </h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Weekly Transaction Analysis</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
                <span className="text-[10px] font-black text-slate-500 uppercase">Sales</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#6366f1" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col">
          <div className="mb-8">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 size={22} className="text-emerald-500" /> Distribution
            </h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Order Status Lifecycle</p>
          </div>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  cornerRadius={10}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-black text-slate-900 leading-none">{orders.length}</span>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">Units Total</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: d.color}}></div>
                <span className="text-[10px] font-black text-slate-500 uppercase truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-black text-slate-900">Recent Transactions</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Latest system updates</p>
          </div>
          <button 
            onClick={() => navigate('/all-orders')} 
            className="px-4 py-2 text-indigo-600 text-xs font-black uppercase tracking-widest hover:bg-indigo-50 rounded-xl transition-all flex items-center gap-2"
          >
            View Full Ledger <ExternalLink size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">Reference</th>
                <th className="px-8 py-5">Customer Profile</th>
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">Financials</th>
                <th className="px-8 py-5">Fulfillment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-10 text-center text-slate-300 font-black uppercase text-xs">No Recent Data Found</td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="font-black text-slate-900">{order.orderNumber}</div>
                      <div className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">Verified Order</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="font-bold text-slate-700">{order.clientName}</div>
                      <div className="text-[10px] text-slate-400 font-medium truncate max-w-[150px]">{order.clientAddress}</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="text-sm font-bold text-slate-600">{order.date}</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="font-black text-slate-900">${(order.totalAmount ?? 0).toLocaleString()}</div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border ${
                        order.status === OrderStatus.COMPLETED ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        order.status === OrderStatus.PENDING ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        order.status === OrderStatus.IN_TRANSIT ? 'bg-sky-50 text-sky-600 border-sky-100' :
                        order.status === OrderStatus.DELIVERABLE ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                        'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {order.status}
                      </span>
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

export default Dashboard;
