export const INITIAL_CASES = [
  {
    id: '1',
    name: 'Aarav Sharma',
    age: 12,
    gender: 'Male',
    lastSeenLocation: 'Central Park, Delhi',
    dateMissing: '2024-02-01',
    description: 'Wearing a blue t-shirt and grey shorts. Has a mole on his left cheek.',
    status: 'missing',
    priority: 'high',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Priya Patel',
    age: 25,
    gender: 'Female',
    lastSeenLocation: 'Andheri West, Mumbai',
    dateMissing: '2024-01-25',
    description: 'Last seen near the metro station. Wearing a floral kurta.',
    status: 'investigating',
    priority: 'medium',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    createdAt: new Date().toISOString()
  }
];

export const STATUS_OPTIONS = ['missing', 'found', 'investigating'];
export const PRIORITY_OPTIONS = ['low', 'medium', 'high'];
export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
