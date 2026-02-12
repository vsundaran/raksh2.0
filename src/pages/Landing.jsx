import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Globe, ArrowRight } from 'lucide-react';
import { useRaksha } from '../hooks/useRaksha';
import { Card, Button } from '../components/UI';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const { setRole } = useRaksha();
  const navigate = useNavigate();

  const handleRoleSelection = (role) => {debugger
    console.log(setRole, 'setRole')
    setRole(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100">
          <ShieldCheck size={14} /> National Safety Network
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Raksha <span className="text-blue-600">2.0</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          The next-generation missing person detection and reporting platform. 
          Securing lives through technology and community vigilance.
        </p>
      </motion.div>

      <div  className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl relative z-10">
        {/* Officer Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => handleRoleSelection('officer')}
        >
          <Card 
            className="group p-10 h-full flex flex-col items-center text-center cursor-pointer hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 border-2 hover:border-blue-500/50"
           
          >
            <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Officer Portal</h2>
            <p className="text-slate-500 mb-10 flex-1 leading-relaxed">
              Full access for law enforcement. Manage case files, monitor system-wide alerts, and utilize AI biometric analysis.
            </p>
            <Button className="w-full py-6 text-lg font-bold group-hover:bg-blue-700 transition-colors">
              Access Operational View <ArrowRight className="ml-2" size={20} />
            </Button>
          </Card>
        </motion.div>

        {/* Public Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => handleRoleSelection('public')}
        >
          <Card 
            className="group p-10 h-full flex flex-col items-center text-center cursor-pointer hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 border-2 hover:border-indigo-500/50"
            
          >
            <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
              <Users size={40} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Public Portal</h2>
            <p className="text-slate-500 mb-10 flex-1 leading-relaxed">
              Help the community. Search the database for missing persons and report sightings to assist ongoing investigations.
            </p>
            <Button variant="secondary" className="w-full py-6 text-lg font-bold border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all">
              Join Citizen Vigilance <ArrowRight className="ml-2" size={20} />
            </Button>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16 text-center"
      >
        <div className="inline-flex items-center gap-3 text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">
          <span className="w-12 h-[1px] bg-slate-200" />
          Powered by Raksha Privacy Engine
          <span className="w-12 h-[1px] bg-slate-200" />
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;
