import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Camera, Send, ShieldCheck, Search } from 'lucide-react';
import { useCases, useSightings } from '../hooks/useRaksha';
import { Card, PageHeader, Button, Input, Badge } from '../components/UI';
import { CheckCircle, X } from 'lucide-react';

const ReportSighting = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { cases } = useCases();
  const { addSighting } = useSightings();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    personId: searchParams.get('personId') || '',
    personName: searchParams.get('name') || '',
    location: '',
    description: '',
    reporterType: 'citizen',
    confidenceScore: 85, // Default for demo
  });

  useEffect(() => {
    if (formData.personId && !formData.personName) {
      const person = cases.find(c => c.id === formData.personId);
      if (person) setFormData(prev => ({ ...prev, personName: person.name }));
    }
  }, [formData.personId, cases]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    addSighting(formData);
    
    setLoading(false);
    setSuccess(true);
    
    setTimeout(() => {
      navigate(`/case/${formData.personId}`);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePersonSelect = (person) => {
    setFormData(prev => ({ 
      ...prev, 
      personId: person.id, 
      personName: person.name 
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div 
          initial={{ rotate: -45, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6"
        >
          <Send size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold text-slate-900">Sighting Reported</h2>
        <p className="text-slate-500 mt-2 text-center max-w-md">
          Thank you for your report. The information has been attached to the case file and authorities have been notified.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <PageHeader 
        title="Report Sighting" 
        subtitle="Spotted someone? Provide details here to help the search."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Identify Missing Person</label>
                {!formData.personName ? (
                   <div className="space-y-4">
                     <p className="text-xs text-slate-500 italic">Search or select from active cases:</p>
                     <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-2">
                        {cases.filter(c => c.status !== 'found').map(c => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handlePersonSelect(c)}
                            className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-blue-50 hover:border-blue-200 transition-all text-left"
                          >
                            <img src={c.photo} className="w-10 h-10 rounded-full object-cover" />
                            <div>
                              <p className="text-sm font-bold text-slate-800">{c.name}</p>
                              <p className="text-xs text-slate-500">{c.lastSeenLocation}</p>
                            </div>
                          </button>
                        ))}
                     </div>
                   </div>
                ) : (
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3">
                       <CheckCircle className="text-blue-600" size={20} />
                       <div>
                        <p className="text-sm font-bold text-slate-900">Reporting Sighting for: {formData.personName}</p>
                        <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Verified Profile</p>
                       </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setFormData(p => ({ ...p, personId: '', personName: '' }))}
                      className="text-xs font-bold text-slate-400 hover:text-red-500"
                    >
                      Change
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Exact Sighting Location" 
                  name="location" 
                  required 
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Street name, Landmark, Building"
                />
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Reporter Identity</label>
                  <select 
                    name="reporterType" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    value={formData.reporterType}
                    onChange={handleChange}
                  >
                    <option value="citizen">Citizen Account</option>
                    <option value="police">Law Enforcement</option>
                    <option value="anonymous">Anonymous (Mock)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Details of Sighting</label>
                <textarea 
                  name="description" 
                  rows="4"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Condition of person, clothes, direction of travel..."
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100">
                <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
                <Button type="submit" loading={loading} disabled={loading || !formData.personId} className="w-full md:w-48">
                  {loading ? 'Submitting...' : 'Submit Report'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h4 className="font-bold text-slate-900 mb-4">Evidence Photo</h4>
            <input 
              type="file" 
              accept="image/*" 
              id="sighting-photo" 
              className="hidden" 
              onChange={handlePhotoChange}
            />
            {formData.photo ? (
              <div className="relative aspect-square rounded-2xl overflow-hidden group">
                <img src={formData.photo} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, photo: '' }))}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label 
                htmlFor="sighting-photo" 
                className="aspect-square bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group"
              >
                <Camera className="text-slate-400 group-hover:text-blue-500 mb-4" size={40} />
                <p className="text-sm font-bold text-slate-700">Attach Photograph</p>
                <p className="text-xs text-slate-500 mt-2">Optional evidence for verification</p>
              </label>
            )}
          </Card>

          <Card className="p-6 bg-slate-50">
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Privacy Protection</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Your identity is protected. Reports are processed through secure channels.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default ReportSighting;
