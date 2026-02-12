export const simulateScan = async (cases) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const confidenceScore = Math.floor(Math.random() * 100);
  
  if (cases.length === 0 || confidenceScore < 50) {
    return {
      match: null,
      confidenceScore,
      status: 'no_match'
    };
  }

  // Pick a random person from cases if confidence is high
  const randomPerson = cases[Math.floor(Math.random() * cases.length)];
  
  return {
    match: confidenceScore > 75 ? randomPerson : null,
    confidenceScore,
    status: confidenceScore > 75 ? 'match_found' : 'low_confidence'
  };
};

export const generateMockAnalytics = (cases) => {
  const stats = {
    byStatus: {
      missing: cases.filter(c => c.status === 'missing').length,
      found: cases.filter(c => c.status === 'found').length,
      investigating: cases.filter(c => c.status === 'investigating').length,
    },
    byPriority: {
      high: cases.filter(c => c.priority === 'high').length,
      medium: cases.filter(c => c.priority === 'medium').length,
      low: cases.filter(c => c.priority === 'low').length,
    }
  };
  return stats;
};
