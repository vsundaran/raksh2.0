import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan, 
  Upload, 
  Camera, 
  ShieldCheck, 
  Search, 
  AlertTriangle,
  RefreshCcw,
  CheckCircle,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { useScanner } from '../hooks/useRaksha';
import { Card, PageHeader, Button, Badge } from '../components/UI';
import { Link } from 'react-router-dom';

const ScanAndMatch = () => {
  const { scan, isScanning, result } = useScanner();
  const [image, setImage] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setShowResults(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    await scan(image);
    setShowResults(true);
  };

  const reset = () => {
    setImage(null);
    setShowResults(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <PageHeader 
        title="AI Scan & Match" 
        subtitle="Upload a photograph to compare against our national missing persons database using simulated biometric matching."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="overflow-hidden bg-slate-900 border-none shadow-xl relative">
            <div className="aspect-[4/5] relative bg-slate-800 flex flex-col items-center justify-center p-8">
              {image ? (
                <>
                  <img src={image} alt="Scan Target" className="w-full h-full object-cover opacity-80" />
                  {isScanning && (
                    <motion.div 
                      key="scan-bar"
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10"
                    />
                  )}
                  {isScanning && (
                    <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px] flex items-center justify-center z-20">
                      <div className="bg-slate-900/80 px-6 py-3 rounded-full flex items-center gap-3 border border-blue-500/30">
                        <RefreshCcw className="animate-spin text-blue-400" size={20} />
                        <span className="text-white font-bold tracking-wider text-sm">ANALYZING BIOMETRICS...</span>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <label className="text-center space-y-4 cursor-pointer block group">
                  <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-500 group-hover:border-blue-400 group-hover:bg-slate-600 transition-all">
                    <Camera className="text-slate-400 group-hover:text-blue-400 transition-colors" size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors">No Image Selected</h4>
                    <p className="text-slate-500 text-sm mt-1">Click to upload a face for analysis</p>
                  </div>
                  <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
                  <div className="mx-auto w-fit px-4 py-2 border border-white rounded-xl text-white hover:bg-white hover:text-slate-900 transition-colors flex items-center gap-2 font-medium">
                    <Upload size={18} /> Select File
                  </div>
                </label>
              )}
            </div>
            
            <div className="p-6 flex gap-4">
              <Button 
                onClick={handleScan} 
                disabled={!image || isScanning}
                className="flex-1 bg-blue-600 border-none hover:bg-blue-500 text-white font-bold py-4"
              >
                {isScanning ? 'Scaning Database...' : 'Run Simulation Scan'}
              </Button>
              {image && (
                <Button onClick={reset} variant="ghost" className="text-slate-400 hover:text-white">
                  Reset
                </Button>
              )}
            </div>
          </Card>

          <Card className="p-6 bg-amber-50 border-amber-200">
            <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
              <AlertTriangle size={18} /> Technical Disclaimer
            </h4>
            <p className="text-sm text-amber-700 leading-relaxed italic">
              Matching is simulated for demonstration purposes. Results are generated based on a randomized weighted algorithm and do not represent real facial recognition.
            </p>
          </Card>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="p-12 text-center border-dashed border-2 flex flex-col items-center justify-center h-full min-h-[400px]">
                  <Scan size={64} className="text-slate-200 mb-6" />
                  <h3 className="text-xl font-bold text-slate-400">Scan Results will appear here</h3>
                  <p className="text-slate-400 mt-2 text-sm max-w-xs mx-auto">
                    Initiate a scan to begin cross-referencing against the missing persons database.
                  </p>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <Card className="p-6 border-blue-100 bg-blue-50/30">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-900 text-lg uppercase tracking-tight">System Report</h3>
                    <Badge variant={result.status === 'match_found' ? 'success' : 'error'}>
                      {result.status.replace('_', ' ')}
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 font-medium">Confidence Score</span>
                      <span className={`font-bold ${result.confidenceScore > 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {result.confidenceScore}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidenceScore}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full ${result.confidenceScore > 70 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      />
                    </div>
                  </div>
                </Card>

                {result.match ? (
                  <Card className="p-6 border-emerald-100 shadow-xl shadow-emerald-500/5">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <CheckCircle size={28} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">Potential Match Found</h4>
                        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Matching Case Details</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
                      <img src={result.match.photo} alt={result.match.name} className="w-20 h-20 rounded-xl object-cover border border-white shadow-sm" />
                      <div>
                        <h5 className="font-bold text-slate-900 text-lg">{result.match.name}</h5>
                        <p className="text-sm text-slate-500">{result.match.age} years • {result.match.gender}</p>
                        <Badge variant="warning" className="mt-1">{result.match.status}</Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Link to={`/case/${result.match.id}`} className="block">
                        <Button className="w-full">View Detailed Case File</Button>
                      </Link>
                      <Link to={`/sighting?personId=${result.match.id}&name=${result.match.name}`} className="block">
                        <Button variant="outline" className="w-full">Report Current Sighting</Button>
                      </Link>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-8 text-center border-slate-200 bg-white">
                    <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <XCircle size={32} />
                    </div>
                    <h4 className="font-bold text-slate-900">No Direct Match Found</h4>
                    <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto">
                      Biometric analysis did not yield a result above the 70% confidence threshold.
                    </p>
                    <div className="mt-8 p-4 bg-slate-50 rounded-xl text-left flex items-start gap-4">
                      <Search size={20} className="text-slate-400 mt-1" />
                      <div>
                        <p className="text-sm font-bold text-slate-700">Next Steps</p>
                        <ul className="text-xs text-slate-500 space-y-1 mt-1 list-disc pl-4">
                          <li>Check manual database search</li>
                          <li>Upload a clearer photograph</li>
                          <li>Register as a new case if person is known missing</li>
                        </ul>
                      </div>
                    </div>
                    <Button variant="secondary" className="w-full mt-6" onClick={reset}>Try Another Scan</Button>
                  </Card>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default ScanAndMatch;
