import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Lock, Globe, Server } from 'lucide-react';
import { Card, PageHeader } from '../components/UI';

const Privacy = () => {
  const sections = [
    {
      icon: Lock,
      title: "Zero-Knowledge Local Storage",
      content: "All data you input—including photographs and case details—is stored exclusively in your browser's LocalStorage. No data is transmitted to an external server."
    },
    {
      icon: Eye,
      title: "Biometric Simulation",
      content: "Our AI matching system is a client-side simulation. We do not permanently index or store facial biometric markers outside the local session scope."
    },
    {
      icon: Server,
      title: "No Backend Requirement",
      content: "Raksha operates entirely as a standalone frontend application. Your records remain private to your local environment and cannot be accessed by unauthorized third parties."
    },
    {
      icon: Globe,
      title: "Transparency & Sovereignty",
      content: "Users maintain total control over their data. You can export or delete your entire local database at any time through the Admin Panel."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <PageHeader 
        title="Privacy & Data Sovereignty" 
        subtitle="How we protect sensitive information and maintain data privacy standards."
      />

      <Card className="p-8 bg-blue-600 text-white border-none shadow-blue-500/20">
        <div className="flex items-start gap-6">
           <div className="p-4 bg-white/20 rounded-3xl backdrop-blur-md">
             <ShieldCheck size={40} />
           </div>
           <div>
             <h2 className="text-2xl font-bold mb-2">Private by Design</h2>
             <p className="text-blue-100 leading-relaxed max-w-2xl">
               Raksha was built with a privacy-first architecture. In an age of data breaches, we ensure that the most sensitive data lives where it belongs: under your direct control.
             </p>
           </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <Card key={idx} className="p-6">
            <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${
              idx % 2 === 0 ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'
            }`}>
              <section.icon size={20} />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">{section.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              {section.content}
            </p>
          </Card>
        ))}
      </div>

      <Card className="p-8 border-dashed border-2 text-center text-slate-400">
        <p className="text-sm italic">
          Last Updated: February 2024 • Compliance Standard: Client-Side Isolated Environment
        </p>
      </Card>
    </motion.div>
  );
};

export default Privacy;
