import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShieldAlert, CheckCircle2, Filter, Trash2, Search, Info } from 'lucide-react';
import { useAlerts } from '../hooks/useRaksha';
import { Card, PageHeader, Button, Badge } from '../components/UI';
import { Link } from 'react-router-dom';

const Alerts = () => {
  const { alerts, markRead } = useAlerts();
  const [filter, setFilter] = useState('all');

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !a.read;
    if (filter === 'high') return a.severity === 'high';
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <PageHeader 
        title="Alerts Console" 
        subtitle="Manage and respond to real-time system notifications and biometric matches."
        action={
          <div className="flex gap-2">
             <Button variant="secondary"><Trash2 size={18} /> Clear All</Button>
          </div>
        }
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search alerts..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-xl border border-slate-200">
          {['all', 'unread', 'high'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold capitalize transition-all ${
                filter === f ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`group relative transition-all border-l-4 ${
                  alert.read ? 'border-slate-200 opacity-75' : 
                  alert.severity === 'high' ? 'border-red-500 bg-red-50/50' : 'border-amber-500 bg-amber-50/50'
                }`}>
                  <div className="p-5 flex items-start gap-4">
                    <div className={`p-3 rounded-2xl shrink-0 ${
                      alert.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {alert.severity === 'high' ? <ShieldAlert size={24} /> : <Bell size={24} />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <Badge variant={alert.severity === 'high' ? 'error' : 'warning'}>
                          {alert.severity} priority
                        </Badge>
                        <span className="text-xs text-slate-400 font-medium">
                          {new Date(alert.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <h4 className={`text-lg font-bold truncate ${alert.read ? 'text-slate-600' : 'text-slate-900'}`}>
                        {alert.message}
                      </h4>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                        System cross-reference matched uploaded imagery with Case #RK-{alert.caseId?.slice(0, 8).toUpperCase()}.
                      </p>
                      
                      <div className="flex items-center gap-4 mt-4">
                        <Link to={`/case/${alert.caseId}`}>
                          <Button variant="outline" className="text-xs py-1.5 px-3">View Match</Button>
                        </Link>
                        {!alert.read && (
                          <button 
                            onClick={() => markRead(alert.id)}
                            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <CheckCircle2 size={14} /> Mark as resolved
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm">
                <Bell size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-400">No alerts found</h3>
              <p className="text-sm text-slate-400 mt-1">Everything looks clear for now.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
      
      <Card className="p-6 bg-slate-900 text-white">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
             <Info size={24} />
          </div>
          <div>
            <h4 className="font-bold">Automated Notification System</h4>
            <p className="text-sm text-slate-400">
              The system automatically generates high-priority alerts when a simulated scan confidence score exceeds 80%.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default Alerts;
