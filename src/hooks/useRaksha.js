import { useRaksha as useRakshaContext } from '../context/RakshaContext';
import { simulateScan } from '../utils/mockAI';
import { useState } from 'react';

// Exporting the base context hook as useRaksha
export const useRaksha = () => useRakshaContext();

export const useCases = () => {
  const { cases, addCase, updateCase, loading } = useRakshaContext();
  return { cases, addCase, updateCase, loading };
};

export const useSightings = () => {
  const { sightings, addSighting } = useRakshaContext();
  return { sightings, addSighting };
};

export const useAlerts = () => {
  const { alerts, markRead } = useRakshaContext();
  return { alerts, markRead };
};

export const useScanner = () => {
  const { cases } = useRakshaContext();
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);

  const scan = async (image) => {
    setIsScanning(true);
    setResult(null);
    const scanResult = await simulateScan(cases);
    setResult(scanResult);
    setIsScanning(false);
    return scanResult;
  };

  return { scan, isScanning, result };
};
