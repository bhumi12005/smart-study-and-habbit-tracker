export const studyData = {
  categories: [
    { id: 'c1', name: 'Coding', completed: 14, total: 20 },
    { id: 'c2', name: 'DSA', completed: 9, total: 16 },
    { id: 'c3', name: 'Aptitude', completed: 6, total: 10 },
    { id: 'c4', name: 'College Academic', completed: 8, total: 12 },
    { id: 'c5', name: 'Revision', completed: 5, total: 9 },
  ],
  tasks: [
    {
      id: 's1',
      title: 'Build a responsive dashboard layout',
      category: 'Coding',
      duration: '60m',
      done: true,
    },
    {
      id: 's2',
      title: 'Binary search variations practice',
      category: 'DSA',
      duration: '45m',
      done: false,
    },
    {
      id: 's3',
      title: 'Aptitude: time & work worksheet',
      category: 'Aptitude',
      duration: '30m',
      done: false,
    },
    {
      id: 's4',
      title: 'Revise OS scheduling + notes',
      category: 'College Academic',
      duration: '40m',
      done: true,
    },
    {
      id: 's5',
      title: 'Weekly revision: DBMS + CN',
      category: 'Revision',
      duration: '35m',
      done: false,
    },
  ],
  streakBadges: [
    { id: 'b1', label: '🔥 12-day streak' },
    { id: 'b2', label: '⚡ 86 productivity score' },
    { id: 'b3', label: '🏆 5 tasks completed today' },
  ],
}
