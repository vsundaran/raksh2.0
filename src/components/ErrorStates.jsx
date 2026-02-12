import React from 'react';
import { useRouteError, Link } from 'react-router-dom';
import { AlertCircle, Home, RefreshCw, ShieldAlert } from 'lucide-react';
import { Card, Button } from './UI';



export const NotFound = () => (
  <div className="min-h-[80vh] flex items-center justify-center p-4">
    <div className="text-center">
      <div className="w-24 h-24 bg-slate-100 text-slate-400 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <AlertCircle size={48} />
      </div>
      <h1 className="text-4xl font-black text-slate-900 mb-2">404</h1>
      <h2 className="text-xl font-bold text-slate-600 mb-6">Page Not Found</h2>
      <p className="text-slate-500 max-w-sm mx-auto mb-8">
        The file or directory you are looking for does not exist in the Raksha national database.
      </p>
      <Link to="/">
        <Button variant="primary" className="px-8">
          Back to Safety
        </Button>
      </Link>
    </div>
  </div>
);
