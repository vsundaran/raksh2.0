import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { useCases, useAlerts, useRaksha } from '../hooks/useRaksha';
import { Card, PageHeader, Badge, Button } from '../components/UI';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <Card className="p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-3xl font-bold mt-1">{value}</h3>
        {trend && (
          <div className="flex items-center gap-1 mt-2 text-emerald-600 text-xs font-bold">
            <TrendingUp size={12} />
            <span>{trend}% from last month</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} />
      </div>
    </div>
  </Card>
);

const Dashboard = () => {
  const { cases } = useCases();
  const { alerts } = useAlerts();
  const { userRole } = useRaksha();

  const stats = {
    total: cases.length,
    missing: cases.filter(c => c.status === 'missing').length,
    found: cases.filter(c => c.status === 'found').length,
    highPriority: cases.filter(c => c.priority === 'high').length,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader 
        title={userRole === 'officer' ? "Command Center" : "Community Portal"} 
        subtitle={userRole === 'officer' ? "Overview of missing person cases and real-time alerts." : "Public registry of missing person cases and community reports."}
        action={userRole === 'officer' && (
          <Link to="/report">
            <Button variant="primary">
              <Users size={18} />
              Register New Case
            </Button>
          </Link>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Reports" 
          value={stats.total} 
          icon={Users} 
          color="bg-blue-50 text-blue-600"
          trend="12"
        />
        <StatCard 
          title="Active Missing" 
          value={stats.missing} 
          icon={Clock} 
          color="bg-amber-50 text-amber-600"
        />
        <StatCard 
          title="Reunited" 
          value={stats.found} 
          icon={CheckCircle2} 
          color="bg-emerald-50 text-emerald-600"
        />
        {userRole === 'officer' && (
          <StatCard 
            title="High Priority" 
            value={stats.highPriority} 
            icon={AlertTriangle} 
            color="bg-red-50 text-red-600"
          />
        )}
      </div>

      <div className={`grid grid-cols-1 ${userRole === 'officer' ? 'lg:grid-cols-3' : ''} gap-8`}>
        <Card className={userRole === 'officer' ? 'lg:col-span-2' : ''}>
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Recent Activity</h3>
            <Link to="/database" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1">
              View All Records <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Person</th>
                  <th className="px-6 py-4">Status</th>
                  {userRole === 'officer' && <th className="px-6 py-4">Priority</th>}
                  <th className="px-6 py-4">Date Missing</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cases.slice(0, 5).map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={c.photo} alt={c.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                        <div>
                          <p className="text-sm font-bold text-slate-900">{c.name}</p>
                          <p className="text-xs text-slate-500">{c.age} years old</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={c.status === 'found' ? 'success' : c.status === 'missing' ? 'warning' : 'info'}>
                        {c.status}
                      </Badge>
                    </td>
                    {userRole === 'officer' && (
                      <td className="px-6 py-4">
                        <Badge variant={c.priority === 'high' ? 'error' : c.priority === 'medium' ? 'warning' : 'neutral'}>
                          {c.priority}
                        </Badge>
                      </td>
                    )}
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(c.dateMissing).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={`/case/${c.id}`}>
                        <Button variant="ghost" className="text-xs py-1 px-3">View Details</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
                {cases.length === 0 && (
                  <tr>
                    <td colSpan={userRole === 'officer' ? "5" : "4"} className="px-6 py-12 text-center text-slate-400 italic">
                      No cases registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {userRole === 'officer' && (
          <Card>
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Internal Alerts</h3>
            </div>
            <div className="p-6 space-y-4">
              {alerts.slice(0, 5).map((alert) => (
                <div key={alert.id} className={`p-4 rounded-xl border-l-4 ${
                  alert.severity === 'high' ? 'bg-red-50 border-red-500' : 'bg-amber-50 border-amber-500'
                }`}>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                    alert.severity === 'high' ? 'text-red-700' : 'text-amber-700'
                  }`}>
                    {alert.severity} Priority
                  </p>
                  <p className="text-sm text-slate-900 font-medium">{alert.message}</p>
                  <p className="text-[10px] text-slate-500 mt-2">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              ))}
              {alerts.length === 0 && (
                <div className="text-center py-8 text-slate-400">
                  <p className="text-sm italic">System clear. No active alerts.</p>
                </div>
              )}
              <Link to="/alerts">
                <Button variant="outline" className="w-full mt-4 text-sm">View All Alerts</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </motion.div>
  );
};

export default Dashboard;
