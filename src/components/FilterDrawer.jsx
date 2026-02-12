import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Filter, RefreshCcw } from 'lucide-react';
import { Button } from './UI';

const FilterDrawer = ({ isOpen, onClose, filters, setFilters, onReset }) => {
  const handleChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <div className="flex items-center gap-2 text-slate-900">
                <Filter size={20} className="text-blue-600" />
                <h3 className="font-bold text-lg">Filter Database</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* Status Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Case Status</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['all', 'missing', 'investigating', 'found'].map(status => (
                    <button
                      key={status}
                      onClick={() => handleChange('status', status)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium border transition-all capitalize
                        ${filters.status === status 
                          ? 'bg-blue-50 border-blue-200 text-blue-700' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'}
                      `}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Priority Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Priority Level</h4>
                <div className="space-y-2">
                  {['all', 'high', 'medium', 'low'].map(priority => (
                    <label key={priority} className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                      <input 
                        type="radio" 
                        name="priority"
                        checked={filters.priority === priority}
                        onChange={() => handleChange('priority', priority)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-slate-300"
                      />
                      <span className="text-sm font-medium text-slate-700 capitalize">
                        {priority === 'all' ? 'All Priorities' : `${priority} Priority`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

               {/* Gender Section */}
               <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gender</h4>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Male', 'Female', 'Other'].map(gender => (
                    <button
                      key={gender}
                      onClick={() => handleChange('gender', gender)}
                      className={`
                        px-4 py-2 rounded-full text-sm font-medium border transition-all
                        ${filters.gender === gender 
                          ? 'bg-slate-900 border-slate-900 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'}
                      `}
                    >
                      {gender === 'all' ? 'All' : gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Range Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Age Range</h4>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Min Age</label>
                    <input 
                      type="number" 
                      value={filters.minAge}
                      onChange={(e) => handleChange('minAge', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="0"
                    />
                  </div>
                  <span className="text-slate-300 mt-5">-</span>
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Max Age</label>
                    <input 
                      type="number" 
                      value={filters.maxAge}
                      onChange={(e) => handleChange('maxAge', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="100"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-3">
              <Button onClick={onClose} className="w-full">
                Apply Filters
              </Button>
              <Button onClick={onReset} variant="ghost" className="w-full text-slate-500 hover:text-red-500">
                <RefreshCcw size={16} className="mr-2" /> Reset All
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterDrawer;
