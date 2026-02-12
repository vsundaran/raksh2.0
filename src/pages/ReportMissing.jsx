import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Upload, X, ShieldAlert, CheckCircle } from 'lucide-react';
import { useCases } from '../hooks/useRaksha';
import { Card, PageHeader, Button, Input, Badge } from '../components/UI';

const ReportMissing = () => {
  const navigate = useNavigate();
  const { addCase } = useCases();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    lastSeenLocation: '',
    dateMissing: '',
    description: '',
    priority: 'medium',
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400' // Placeholder
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newCase = addCase({
      ...formData,
      status: 'missing',
      age: parseInt(formData.age),
    });
    
    setLoading(false);
    setSuccess(true);
    
    setTimeout(() => {
      navigate(`/case/${newCase.id}`);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold text-slate-900">Case Registered</h2>
        <p className="text-slate-500 mt-2 text-center max-w-md">
          The missing person report has been successfully added to the national database. Redirecting to case file...
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto"
    >
      <PageHeader 
        title="Report Missing Person" 
        subtitle="Fill in the details accurately to initiate a system-wide search."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Full Name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Legal name of the person"
                />
                <Input 
                  label="Age" 
                  name="age" 
                  type="number" 
                  required 
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Current age"
                />
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Gender</label>
                  <select 
                    name="gender" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700">Inital Priority</label>
                  <select 
                    name="priority" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <Input 
                  label="Last Seen Location" 
                  name="lastSeenLocation" 
                  required 
                  value={formData.lastSeenLocation}
                  onChange={handleChange}
                  placeholder="City, Area, Landmark"
                />
                <Input 
                  label="Date Missing" 
                  name="dateMissing" 
                  type="date" 
                  required 
                  value={formData.dateMissing}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Detailed Description</label>
                <textarea 
                  name="description" 
                  rows="4"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Physical features, last worn clothes, etc."
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100">
                <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
                <Button type="submit" loading={loading} disabled={loading} className="w-full md:w-48">
                  {loading ? 'Processing...' : 'Submit Case'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h4 className="font-bold text-slate-900 mb-4">Patient Photo</h4>
            <input 
              type="file" 
              accept="image/*" 
              id="photo-upload" 
              className="hidden" 
              onChange={handlePhotoChange}
            />
            {formData.photo && !formData.photo.includes('unsplash') ? (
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
                htmlFor="photo-upload" 
                className="aspect-square bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group"
              >
                <Upload className="text-slate-400 group-hover:text-blue-500 mb-4" size={40} />
                <p className="text-sm font-bold text-slate-700">Click to upload photo</p>
                <p className="text-xs text-slate-500 mt-2">PNG, JPG up to 5MB</p>
              </label>
            )}
            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              Upload a clear recent photograph for better simulated AI face matching results.
            </p>
          </Card>

          <Card className="p-6 bg-blue-600 text-white border-none shadow-blue-200">
            <div className="flex items-start gap-4">
              <ShieldAlert size={28} className="text-blue-200 shrink-0" />
              <div>
                <h4 className="font-bold mb-1 underline decoration-blue-300">Security Note</h4>
                <p className="text-sm text-blue-100 leading-relaxed font-normal">
                  Data entered here is stored locally and will be used for matching across reports. Ensure legal compliance.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default ReportMissing;
