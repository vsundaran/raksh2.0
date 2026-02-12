import React, { createContext, useContext, useState, useEffect } from 'react';
import LocalStorageService from '../services/storage';
import { v4 as uuidv4 } from 'uuid';

const RakshaContext = createContext();

export const useRaksha = () => useContext(RakshaContext);

export const RakshaProvider = ({ children }) => {
  const [cases, setCases] = useState([]);
  const [sightings, setSightings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [userRole, setUserRole] = useState(localStorage.getItem('raksha_role') || null);
  const [loading, setLoading] = useState(true);

  const setRole = (role) => {
    localStorage.setItem('raksha_role', role);
    setUserRole(role);
  };

  const logout = () => {
    localStorage.removeItem('raksha_role');
    setUserRole(null);
  };

  useEffect(() => {
    setCases(LocalStorageService.getCases());
    setSightings(LocalStorageService.getSightings());
    setAlerts(LocalStorageService.getAlerts());
    setLoading(false);
  }, []);

  const addCase = (caseData) => {
    const newCase = { ...caseData, id: uuidv4() };
    const updated = LocalStorageService.saveCase(newCase);
    setCases(updated);
    return newCase;
  };

  const updateCase = (caseData) => {
    const updated = LocalStorageService.saveCase(caseData);
    setCases(updated);
  };

  const addSighting = (sightingData) => {
    const newSighting = { ...sightingData, id: uuidv4() };
    const updated = LocalStorageService.saveSighting(newSighting);
    setSightings(updated);
    
    // Auto-trigger alert if confidence is high (Mock AI Logic)
    if (newSighting.confidenceScore > 80) {
      addAlert({
        id: uuidv4(),
        message: `High confidence sighting for ${newSighting.personName || 'Missing Person'}!`,
        severity: 'high',
        caseId: newSighting.personId
      });
    }
    return newSighting;
  };

  const addAlert = (alertData) => {
    const updated = LocalStorageService.saveAlert(alertData);
    setAlerts(updated);
  };

  const markRead = (id) => {
    const updated = LocalStorageService.markAlertRead(id);
    setAlerts(updated);
  };

  const resetData = () => {
    LocalStorageService.resetDB();
    setCases([]);
    setSightings([]);
    setAlerts([]);
  };

  return (
    <RakshaContext.Provider value={{
      cases,
      sightings,
      alerts,
      loading,
      userRole,
      setRole,
      logout,
      addCase,
      updateCase,
      addSighting,
      addAlert,
      markRead,
      resetData
    }}>
      {children}
    </RakshaContext.Provider>
  );
};
