// Update mockData to include a default userId for the starter data
export const CATEGORIES = [
  'Housing', 'Food', 'Transportation', 'Utilities', 
  'Entertainment', 'Shopping', 'Health', 'Salary', 'Side Hustle', 'Other'
];

export const generateMockTransactions = (userId) => {
  return [
    { id: 't1', userId, date: '2026-04-03', amount: 3500, category: 'Salary', type: 'income', description: 'Tech Corp Salary' },
    { id: 't2', userId, date: '2026-04-02', amount: 1500, category: 'Housing', type: 'expense', description: 'Luxury Apartment Rent' },
    { id: 't3', userId, date: '2026-04-01', amount: 85, category: 'Utilities', type: 'expense', description: 'Fiber Internet' },
    { id: 't4', userId, date: '2026-03-28', amount: 120, category: 'Food', type: 'expense', description: 'Whole Foods' },
    { id: 't5', userId, date: '2026-03-25', amount: 45, category: 'Entertainment', type: 'expense', description: 'Cinema' },
    { id: 't6', userId, date: '2026-03-20', amount: 65, category: 'Transportation', type: 'expense', description: 'Uber Rides' },
    { id: 't7', userId, date: '2026-03-15', amount: 400, category: 'Side Hustle', type: 'income', description: 'UI/UX Freelance' },
    { id: 't8', userId, date: '2026-03-12', amount: 240, category: 'Food', type: 'expense', description: 'Michelin Star Dinner' },
  ];
};

export const MOCK_USERS = [
  { id: 'u1', name: 'John Designer', email: 'user@ui.com', password: 'password', role: 'viewer' },
  { id: 'u2', name: 'Admin Overlord', email: 'admin@ui.com', password: 'admin', role: 'admin' },
];

export const initialMockTransactions = generateMockTransactions('u1');
