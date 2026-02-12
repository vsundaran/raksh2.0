import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { useCases } from '../hooks/useRaksha';
import { Card, PageHeader, Input, Badge, Button } from '../components/UI';
import { Link } from 'react-router-dom';
import FilterDrawer from '../components/FilterDrawer';

const Database = () => {
  const { cases } = useCases();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    gender: 'all',
    minAge: '',
    maxAge: ''
  });

  const resetFilters = () => {
    setFilters({
      status: 'all',
      priority: 'all',
      gender: 'all',
      minAge: '',
      maxAge: ''
    });
    setSearchTerm('');
  };

  const filteredCases = cases.filter(c => {
    // Search Term
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         c.lastSeenLocation.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Status
    const matchesStatus = filters.status === 'all' || c.status === filters.status;
    
    // Priority
    const matchesPriority = filters.priority === 'all' || c.priority === filters.priority;

    // Gender
    const matchesGender = filters.gender === 'all' || 
                         (filters.gender === 'Other' ? !['Male', 'Female'].includes(c.gender) : c.gender === filters.gender);

    // Age Range
    const age = parseInt(c.age);
    const min = filters.minAge ? parseInt(filters.minAge) : 0;
    const max = filters.maxAge ? parseInt(filters.maxAge) : 200;
    const matchesAge = age >= min && age <= max;

    return matchesSearch && matchesStatus && matchesPriority && matchesGender && matchesAge;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <PageHeader 
        title="Search Database" 
        subtitle="Search and filter through all registered missing person cases."
      />

      <Card className="p-4 bg-white/50 backdrop-blur-md sticky top-20 z-20">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or location..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <Button 
              variant="secondary" 
              className={`px-6 ${isFilterOpen ? 'bg-blue-100 text-blue-600 border-blue-200' : ''}`}
              onClick={() => setIsFilterOpen(true)}
            >
              <Filter size={18} />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {filteredCases.map((c, index) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="group hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 border-slate-200/60 h-full flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={c.photo} 
                  alt={c.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant={c.status === 'found' ? 'success' : c.status === 'missing' ? 'warning' : 'info'}>
                    {c.status}
                  </Badge>
                  <Badge variant={c.priority === 'high' ? 'error' : c.priority === 'medium' ? 'warning' : 'neutral'}>
                    {c.priority} priority
                  </Badge>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{c.name}</h3>
                    <p className="text-sm text-slate-500 font-medium">{c.age} Years • {c.gender}</p>
                  </div>
                  <Link to={`/case/${c.id}`} className="p-2 bg-slate-100 rounded-lg text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
                
                <div className="space-y-3 mt-auto">
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <MapPin size={16} className="text-slate-400 shrink-0 mt-0.5" />
                    <span>{c.lastSeenLocation}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Calendar size={16} className="text-slate-400 shrink-0" />
                    <span>Missing since {new Date(c.dateMissing).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                   <Link to={`/case/${c.id}`} className="w-full">
                    <Button variant="secondary" className="w-full group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900">
                      View Full File
                    </Button>
                   </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
        
        {filteredCases.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No cases found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search terms or filters.</p>
            <Button variant="outline" className="mt-6" onClick={resetFilters}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      <FilterDrawer 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        onReset={resetFilters}
      />
    </motion.div>
  );
};

export default Database;
