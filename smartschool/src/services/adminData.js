// Mock data service for admin dashboard. Replace with real API calls later.
export function getOverviewStats() {
  return [
    { label: 'Students', value: 842, trend: '+5%', color: 'indigo' },
    { label: 'Teachers', value: 56, trend: '+2%', color: 'emerald' },
    { label: 'Classes', value: 32, trend: '+1%', color: 'violet' },
    { label: 'Payments', value: 125430, currency: true, trend: '+12%', color: 'cyan' },
    { label: 'Announcements', value: 14, trend: '+3%', color: 'amber' },
  ];
}

export function getEnrollmentData() {
  return [
    { grade: 'Kinder', students: 60 },
    { grade: 'Grade 1', students: 75 },
    { grade: 'Grade 2', students: 70 },
    { grade: 'Grade 3', students: 68 },
    { grade: 'Grade 4', students: 80 },
    { grade: 'Grade 5', students: 65 },
    { grade: 'Grade 6', students: 67 },
  ];
}

export function getFinanceData() {
  return [
    { month: 'Jan', received: 10400, pending: 1200 },
    { month: 'Feb', received: 9800, pending: 1600 },
    { month: 'Mar', received: 11250, pending: 1400 },
    { month: 'Apr', received: 10900, pending: 1800 },
    { month: 'May', received: 12300, pending: 900 },
    { month: 'Jun', received: 11950, pending: 1000 },
  ];
}

export function getAttendanceTrend() {
  return [
    { week: 'W1', attendance: 94 },
    { week: 'W2', attendance: 92 },
    { week: 'W3', attendance: 95 },
    { week: 'W4', attendance: 93 },
    { week: 'W5', attendance: 96 },
  ];
}

export function getNotifications() {
  return [
    { id: 1, type: 'announcement', message: 'Quarter 2 enrollment now open.', time: '2h ago' },
    { id: 2, type: 'payment', message: 'Payment received from Parent #231 (₱5,000).', time: '4h ago' },
    { id: 3, type: 'attendance', message: 'Grade 4 attendance submitted.', time: '6h ago' },
    { id: 4, type: 'system', message: 'New teacher account created (Ms. Cruz).', time: '8h ago' },
  ];
}
