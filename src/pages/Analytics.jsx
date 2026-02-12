import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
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
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { useCases } from '../hooks/useRaksha';
import { Card, PageHeader, Badge } from '../components/UI';
import { TrendingUp, Users, Map as MapIcon, Calendar } from 'lucide-react';

const Analytics = () => {
  const { cases } = useCases();

  const statusData = useMemo(() => [
    { name: 'Missing', value: cases.filter(c => c.status === 'missing').length },
    { name: 'Found', value: cases.filter(c => c.status === 'found').length },
    { name: 'Investigating', value: cases.filter(c => c.status === 'investigating').length },
  ], [cases]);

  const priorityData = useMemo(() => [
    { name: 'High', value: cases.filter(c => c.priority === 'high').length },
    { name: 'Medium', value: cases.filter(c => c.priority === 'medium').length },
    { name: 'Low', value: cases.filter(c => c.priority === 'low').length },
  ], [cases]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  const trendData = [
    { month: 'Jan', cases: 12 },
    { month: 'Feb', cases: 19 },
    { month: 'Mar', cases: 15 },
    { month: 'Apr', cases: 22 },
    { month: 'May', cases: 30 },
    { month: 'Jun', cases: 25 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <PageHeader 
        title="Predictive Analytics" 
        subtitle="Data-driven insights into missing person trends and recovery success rates."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-8 h-[400px]">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-600" />
            Monthly Case Trends
          </h3>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Area type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCases)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-8 h-[400px]">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
             <MapIcon size={20} className="text-emerald-600" />
             Case Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={8}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ borderRadius: '12px', border: 'none' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4">
            {statusData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs font-bold text-slate-600">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="p-8">
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-slate-900">Priority Breakdown</h3>
              <Badge>Real-time</Badge>
           </div>
           <ResponsiveContainer width="100%" height={250}>
            <BarChart data={priorityData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 600}} />
              <Tooltip 
                 cursor={{fill: 'transparent'}}
                 contentStyle={{ borderRadius: '12px', border: 'none' }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.name === 'High' ? '#ef4444' : entry.name === 'Medium' ? '#f59e0b' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-8 bg-blue-600 text-white border-none text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
            <Users size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-2">Social Impact</h3>
          <p className="text-blue-100 mb-6">Cases recovered through Raksha biometric matching algorithm</p>
          <div className="text-5xl font-extrabold text-white">
            84%
          </div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-blue-200 mt-4">Average Recovery Rate</p>
        </Card>

        <Card className="p-8">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Calendar size={18} className="text-blue-600" />
            System Activity
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Database Sync', status: 'Optimal', val: '0.4ms' },
              { label: 'Match Confidence', status: '92%', val: 'Avg' },
              { label: 'Daily Reports', status: 'Rising', val: '+14%' },
            ].map(item => (
              <div key={item.label} className="p-4 bg-slate-50 rounded-xl flex justify-between items-center">
                <span className="text-sm font-bold text-slate-600">{item.label}</span>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{item.status}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;
