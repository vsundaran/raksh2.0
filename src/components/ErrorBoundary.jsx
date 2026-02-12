import React from 'react';
import { useRouteError, Link } from 'react-router-dom';
import { ShieldAlert, RefreshCw, Home } from 'lucide-react';
import { Card, Button } from './UI';

const ErrorBoundary = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center border-red-100 shadow-xl shadow-red-500/5">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={40} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Application Error</h1>
        <p className="text-slate-500 mb-8 text-sm leading-relaxed">
          {error?.statusText || error?.message || "An unexpected error occurred while processing your request."}
        </p>
        
        <div className="flex flex-col gap-3">
          <Button onClick={() => window.location.reload()} className="w-full">
            <RefreshCw size={18} /> Reload System
          </Button>
          <Link to="/">
            <Button variant="secondary" className="w-full">
              <Home size={18} /> Return to Dashboard
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Error ID: #RK-ERR-{Math.random().toString(36).substr(2, 6).toUpperCase()}
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ErrorBoundary;
