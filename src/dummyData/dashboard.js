export const dashboardData = {
  streakDays: 12,
  productivityScore: 86,
  weeklyFocus: [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 3.7 },
    { day: 'Sat', hours: 2.9 },
    { day: 'Sun', hours: 1.6 },
  ],
  todayTasks: [
    {
      id: 't1',
      title: 'Solve 5 DSA problems (arrays)',
      tag: 'DSA',
      eta: '45m',
      done: true,
    },
    {
      id: 't2',
      title: 'Revise DBMS notes + short quiz',
      tag: 'College',
      eta: '35m',
      done: false,
    },
    {
      id: 't3',
      title: 'Aptitude: speed math set',
      tag: 'Aptitude',
      eta: '20m',
      done: false,
    },
    {
      id: 't4',
      title: 'Read 10 pages (system design)',
      tag: 'Reading',
      eta: '25m',
      done: true,
    },
  ],
  habits: [
    { id: 'h1', name: 'Drink Water', streak: 9, progress: 80 },
    { id: 'h2', name: 'Exercise', streak: 5, progress: 60 },
    { id: 'h3', name: 'Reading', streak: 14, progress: 75 },
    { id: 'h4', name: 'Meditation', streak: 7, progress: 55 },
  ],
  // 5 weeks x 7 days (0-4 intensity)
  monthHeat: [
    0, 1, 2, 0, 1, 3, 2,
    1, 2, 3, 2, 1, 4, 3,
    2, 2, 1, 0, 1, 3, 4,
    1, 0, 1, 2, 2, 3, 1,
    0, 1, 2, 3, 4, 2, 1,
  ],
}
