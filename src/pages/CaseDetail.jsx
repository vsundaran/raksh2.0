import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Calendar, 
  User, 
  Clock, 
  ChevronLeft, 
  Edit3, 
  Map as MapIcon,
  MessageSquare,
  AlertCircle,
  History,
  CheckCircle
} from 'lucide-react';
import { Card, Badge, Button, PageHeader } from '../components/UI';
import { useRaksha, useCases } from '../hooks/useRaksha';
import MapModal from '../components/MapModal';

const CaseDetail = () => {
  const { id } = useParams();
  const { cases, updateCase } = useCases();
  const { sightings, userRole } = useRaksha();
  const person = cases.find(c => c.id === id);

  const [isUpdating, setIsUpdating] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);

  if (!person) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Case Not Found</h2>
        <Link to="/database" className="text-blue-600 mt-4 block">Return to Database</Link>
      </div>
    );
  }

  const caseSightings = sightings.filter(s => s.personId === id);

  const handleStatusUpdate = (newStatus) => {
    updateCase({ ...person, status: newStatus });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-4 flex-1">
          <Link to="/database">
            <Button variant="ghost" className="p-2 rounded-full">
              <ChevronLeft size={24} />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900">{person.name}</h1>
              <Badge variant={person.status === 'found' ? 'success' : 'warning'}>{person.status}</Badge>
            </div>
            <p className="text-slate-500">Case ID: #RK-{person.id.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>
        {userRole === 'officer' && (
          <div className="flex gap-3">
            <Button variant="outline" className="text-sm"><Edit3 size={18} /> Edit Case</Button>
            <Button 
              variant="secondary" 
              className="text-sm"
              onClick={() => setIsMapOpen(true)}
            >
              <MapIcon size={18} /> Map View
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={`lg:col-span-${userRole === 'officer' ? '2' : '3'} space-y-8`}>
          <Card className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-64 h-80 shrink-0 rounded-2xl overflow-hidden border border-slate-200">
                <img src={person.photo} alt={person.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-6">
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <p className="font-bold text-slate-800">{person.name}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Age</label>
                    <p className="font-bold text-slate-800">{person.age} years</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gender</label>
                    <p className="font-bold text-slate-800">{person.gender}</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status</label>
                    <div className="mt-1">
                      <Badge variant={person.status === 'found' ? 'success' : 'warning'}>{person.status}</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-blue-500 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Last Seen Location</p>
                      <p className="text-sm font-semibold text-slate-700">{person.lastSeenLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-amber-500 shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Date Missing</p>
                      <p className="text-sm font-semibold text-slate-700">{new Date(person.dateMissing).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Physical Description</label>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {person.description || 'No detailed description provided.'}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <History size={20} className="text-blue-600" />
                Sightings Timeline
              </h3>
              <Link to="/sighting">
                <Button variant="ghost" className="text-sm text-blue-600">Add Sighting</Button>
              </Link>
            </div>

            {caseSightings.length > 0 ? (
              <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-slate-200">
                {caseSightings.map((sighting, idx) => (
                  <div key={sighting.id} className="relative">
                    <div className="absolute -left-[30px] top-1 w-6 h-6 rounded-full bg-blue-100 border-4 border-white z-10" />
                    <Card className="p-4 shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-slate-400">{new Date(sighting.timestamp).toLocaleString()}</span>
                        <Badge variant={sighting.confidenceScore > 75 ? 'success' : 'info'}>
                          {sighting.confidenceScore}% Confidence
                        </Badge>
                      </div>
                      <p className="text-sm font-bold text-slate-800 mb-1">{sighting.location}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{sighting.description}</p>
                    </Card>
                  </div>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center text-slate-400 italic">
                No sightings reported yet for this case.
              </Card>
            )}
          </div>
        </div>

        {userRole === 'officer' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h4 className="font-bold mb-4">Case Management</h4>
              <div className="space-y-3">
                 <p className="text-xs font-bold text-slate-400 uppercase mb-2">Update Status</p>
                 <div className="flex flex-col gap-2">
                  <Button 
                    variant={person.status === 'missing' ? 'primary' : 'secondary'} 
                    onClick={() => handleStatusUpdate('missing')}
                    className="justify-start text-sm"
                  >
                    <Clock size={16} /> Mark as Still Missing
                  </Button>
                  <Button 
                    variant={person.status === 'investigating' ? 'primary' : 'secondary'}
                    onClick={() => handleStatusUpdate('investigating')}
                    className="justify-start text-sm"
                  >
                    <AlertCircle size={16} /> Under Investigation
                  </Button>
                  <Button 
                    variant={person.status === 'found' ? 'success' : 'secondary'}
                    onClick={() => handleStatusUpdate('found')}
                    className="justify-start text-sm"
                  >
                    <CheckCircle className="text-white" size={16} /> Mark as Found
                  </Button>
                 </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-100">
                <Button variant="danger" className="w-full">
                  Archive Case File
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-slate-900 text-white border-none">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <MessageSquare size={18} className="text-blue-400" />
                Officer Notes
              </h4>
              <div className="space-y-4 mb-4">
                <div className="text-xs">
                  <p className="text-blue-300 font-bold mb-1 underline">Feb 12, 2024 - Admin</p>
                  <p className="text-slate-100">Case initiated. Alerts sent to local authorities.</p>
                </div>
              </div>
              <textarea 
                placeholder="Add internal note..."
                className="w-full bg-slate-800 border-none rounded-lg p-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-1 focus:ring-blue-500 mb-3"
                rows="3"
              ></textarea>
              <Button className="w-full bg-blue-500 hover:bg-blue-600 text-xs py-2">Save Note</Button>
            </Card>
          </div>
        )}
      </div>

      <MapModal 
        isOpen={isMapOpen} 
        onClose={() => setIsMapOpen(false)}
        location={person.lastSeenLocation}
        name={person.name}
      />
    </motion.div>
  );
};

export default CaseDetail;
