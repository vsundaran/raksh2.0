import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Database, Download, Upload, Trash2, ShieldCheck, Info, FileJson } from 'lucide-react';
import { useRaksha } from '../context/RakshaContext';
import { Card, PageHeader, Button, Badge } from '../components/UI';
import LocalStorageService from '../services/storage';

const Admin = () => {
  const { resetData } = useRaksha();
  const [downloading, setDownloading] = useState(false);

  const handleExport = () => {
    setDownloading(true);
    const data = LocalStorageService.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `raksha_export_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    setTimeout(() => setDownloading(false), 1000);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear the entire LOCAL database? This cannot be undone.')) {
      resetData();
      window.location.reload();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <PageHeader 
        title="Admin Panel" 
        subtitle="Manage the local database environment and system settings."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-8">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
            <Database size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Data Management</h3>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            Backup or transfer your local storage data. Exported files can be imported back at any time.
          </p>
          <div className="space-y-3">
             <Button variant="outline" className="w-full justify-start" onClick={handleExport}>
               <Download size={18} /> {downloading ? 'Downloading...' : 'Export JSON Backup'}
             </Button>
             <Button variant="secondary" className="w-full justify-start">
               <Upload size={18} /> Import Data File
             </Button>
          </div>
        </Card>

        <Card className="p-8 border-red-100">
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6">
            <Trash2 size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">System Reset</h3>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            Wipe all local records including cases, sightings, and alerts. This action is irreversible.
          </p>
          <Button variant="danger" className="w-full" onClick={handleReset}>
             <Trash2 size={18} /> Factory Reset Database
          </Button>
        </Card>
      </div>

      <Card className="p-8 bg-slate-50">
        <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
           <Settings size={20} className="text-slate-400" />
           System Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Environment</p>
            <p className="text-sm font-bold text-slate-800">Local Browser Storage</p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Version</p>
            <p className="text-sm font-bold text-slate-800">Raksha v2.0.4-L</p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">API Status</p>
            <Badge variant="success">Simulated Online</Badge>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Encrypted</p>
            <p className="text-sm font-bold text-slate-800">Client-Side Only</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default Admin;
