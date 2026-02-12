const STORAGE_KEYS = {
  CASES: "raksha_cases",
  SIGHTINGS: "raksha_sightings",
  ALERTS: "raksha_alerts",
  SETTINGS: "raksha_settings",
};

const LocalStorageService = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(`Error reading from LocalStorage: ${key}`, error);
      return [];
    }
  },

  set: (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error writing to LocalStorage: ${key}`, error);
    }
  },

  // Cases
  getCases: () => LocalStorageService.get(STORAGE_KEYS.CASES),
  saveCase: (caseData) => {
    const cases = LocalStorageService.getCases();
    const index = cases.findIndex((c) => c.id === caseData.id);
    if (index > -1) {
      cases[index] = { ...cases[index], ...caseData };
    } else {
      cases.push({ ...caseData, createdAt: new Date().toISOString() });
    }
    LocalStorageService.set(STORAGE_KEYS.CASES, cases);
    return cases;
  },
  deleteCase: (id) => {
    const cases = LocalStorageService.getCases().filter((c) => c.id !== id);
    LocalStorageService.set(STORAGE_KEYS.CASES, cases);
    return cases;
  },

  // Sightings
  getSightings: () => LocalStorageService.get(STORAGE_KEYS.SIGHTINGS),
  saveSighting: (sightingData) => {
    const sightings = LocalStorageService.getSightings();
    sightings.push({ ...sightingData, timestamp: new Date().toISOString() });
    LocalStorageService.set(STORAGE_KEYS.SIGHTINGS, sightings);
    return sightings;
  },

  // Alerts
  getAlerts: () => LocalStorageService.get(STORAGE_KEYS.ALERTS),
  saveAlert: (alertData) => {
    const alerts = LocalStorageService.getAlerts();
    alerts.push({
      ...alertData,
      timestamp: new Date().toISOString(),
      read: false,
    });
    LocalStorageService.set(STORAGE_KEYS.ALERTS, alerts);
    return alerts;
  },
  markAlertRead: (id) => {
    const alerts = LocalStorageService.getAlerts().map((a) =>
      a.id === id ? { ...a, read: true } : a,
    );
    LocalStorageService.set(STORAGE_KEYS.ALERTS, alerts);
    return alerts;
  },

  // Database Management
  resetDB: () => {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  },

  exportData: () => {
    const data = {};
    Object.entries(STORAGE_KEYS).forEach(([key, value]) => {
      data[key] = LocalStorageService.get(value);
    });
    return JSON.stringify(data, null, 2);
  },

  importData: (jsonData) => {
    try {
      const data = JSON.parse(jsonData);
      Object.entries(STORAGE_KEYS).forEach(([key, value]) => {
        if (data[key]) LocalStorageService.set(value, data[key]);
      });
      return true;
    } catch (e) {
      return false;
    }
  },
};

export default LocalStorageService;
