// Central data source for the portfolio.
// In a real app this might come from an API — here it's a static
// module so the app works fully offline.

export const projects = [
  {
    id: 'venuefast',
    title: 'VenueFast',
    tagline: 'Venue booking & comparison marketplace',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    cover: 'linear-gradient(135deg, #1c2230 0%, #2b3550 60%, #5EEAD4 130%)',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Render'],
    description:
      'A marketplace where people in India can discover, compare and book event venues — and where venue owners can list their spaces for free.',
    details: [
      'Built the public-facing listing pages, search & filter UI, and venue detail views.',
      'Ran a full UI/UX audit and fixed trust issues like login walls blocking pricing and unrealistic public stats.',
      'Set up a Git/GitHub workflow and deployed the app with Render.',
      'Designed a phased monetisation plan: free listings → pay-per-lead → commission at scale.',
    ],
    links: { live: 'https://venuefast.in', repo: '#' },
  },
  {
    id: 'spendsmart',
    title: 'SpendSmart',
    tagline: 'Expense tracker with budgets & insights',
    category: 'Frontend',
    year: '2025',
    featured: true,
    cover: 'linear-gradient(135deg, #1a1d27 0%, #3a2e55 55%, #FFB454 130%)',
    tech: ['React', 'Vite', 'Chart.js', 'LocalStorage'],
    description:
      'A clean expense-tracking app that helps people log spending, set monthly budgets and see where their money actually goes.',
    details: [
      'Implemented controlled forms for adding/editing transactions with live validation.',
      'Persisted transactions and settings to the browser using a custom localStorage hook.',
      'Built category breakdown charts and a monthly summary dashboard.',
      'Iterated on layout and structure to make it portfolio-ready.',
    ],
    links: { live: '#', repo: '#' },
  },
  {
    id: 'steward',
    title: 'Steward',
    tagline: 'Full-stack hotel ordering system',
    category: 'Full-Stack',
    year: '2025',
    featured: false,
    cover: 'linear-gradient(135deg, #15171c 0%, #25303f 55%, #7C9AFF 130%)',
    tech: ['React', 'Express', 'MongoDB', 'JWT'],
    description:
      'A multi-part ordering system for small hotels, split across a menu app, an admin dashboard and a backend API across three repositories.',
    details: [
      'Debugged a missing API route that broke order creation.',
      'Fixed field-name mismatches that silently dropped settings on save.',
      'Resolved an auth cookie path misconfiguration that caused login redirect loops.',
      'Worked across three coordinated repos: menu, admin and backend.',
    ],
    links: { live: '#', repo: '#' },
  },
  {
    id: 'irrigation',
    title: 'Smart Irrigation Optimizer',
    tagline: 'Data-structures driven farming simulator',
    category: 'Java / DSA',
    year: '2024',
    featured: false,
    cover: 'linear-gradient(135deg, #131913 0%, #1f2e22 55%, #8FE3A1 130%)',
    tech: ['Java', 'Priority Queues', 'Graphs', 'Greedy Algorithms'],
    description:
      'A coursework project that models a farm as a graph of fields and decides irrigation schedules using classic data structures and algorithms.',
    details: [
      'Modeled fields and water sources as a weighted graph.',
      'Used priority queues to schedule irrigation based on soil-moisture urgency.',
      'Implemented sorting, searching and greedy allocation for limited water supply.',
      'Documented design decisions and complexity analysis in an accompanying report.',
    ],
    links: { live: '#', repo: '#' },
  },
  {
    id: 'weather',
    title: 'Indian Cities Weather Analytics',
    tagline: 'Stats + ML dashboard for weather data',
    category: 'Data Science',
    year: '2024',
    featured: false,
    cover: 'linear-gradient(135deg, #121821 0%, #1d2c3f 55%, #6FB7FF 130%)',
    tech: ['Python', 'Pandas', 'scikit-learn', 'Chart.js'],
    description:
      'A multi-file Python project analysing synthetic weather data for Indian cities, with statistical summaries, a simple forecasting model and an interactive dashboard.',
    details: [
      'Generated and cleaned a synthetic dataset of daily readings across several cities.',
      'Computed descriptive statistics and seasonal trends with Pandas.',
      'Trained a basic regression model to forecast next-day temperature.',
      'Built an interactive Chart.js dashboard to explore the results.',
    ],
    links: { live: '#', repo: '#' },
  },
]

export const skills = [
  { name: 'JavaScript', level: 85, group: 'Languages' },
  { name: 'Java', level: 80, group: 'Languages' },
  { name: 'Python', level: 75, group: 'Languages' },
  { name: 'React', level: 85, group: 'Frontend' },
  { name: 'HTML & CSS', level: 90, group: 'Frontend' },
  { name: 'Node.js / Express', level: 70, group: 'Backend' },
  { name: 'MongoDB', level: 65, group: 'Backend' },
  { name: 'Git & GitHub', level: 80, group: 'Tools' },
  { name: 'Data Structures & Algorithms', level: 78, group: 'CS Fundamentals' },
]

export const timeline = [
  {
    year: '2023 — Present',
    title: 'B.Tech, Computer Science',
    place: 'University, India',
    description:
      'Coursework in Data Structures & Algorithms, Math for Data Science, Operating Systems and Web Development, alongside self-driven full-stack projects.',
  },
  {
    year: '2024',
    title: 'Math for Data Science — Project',
    place: 'Coursework',
    description:
      'Built a weather-analytics application combining statistics, a forecasting model and an interactive dashboard.',
  },
  {
    year: '2024',
    title: 'DSA Capstone — Smart Irrigation',
    place: 'Coursework',
    description:
      'Designed and implemented a Java application applying graphs, priority queues and greedy algorithms to a real-world scheduling problem.',
  },
  {
    year: '2025 — Present',
    title: 'VenueFast',
    place: 'Independent / Entrepreneurial project',
    description:
      'Designing, building and iterating on a live venue-booking marketplace, from UI/UX audits to deployment and outreach to venue owners.',
  },
]
