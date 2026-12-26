// All portfolio content lives here.
// Positioning: project coordinator / junior project manager in Kochi.
// Anything inside [square brackets] is a placeholder Abheesh still has to fill in;
// the UI renders those in a highlighted span so they are impossible to miss.

export const profile = {
  name: 'Abheesh Kumaran',
  firstName: 'Abheesh',
  lastName: 'Kumaran',

  // One title everywhere. No more three roles at once.
  title: 'Project Coordinator',
  city: 'Kochi',
  location: 'Kochi, Kerala',
  eyebrow: 'Kochi, Kerala · Open to project coordinator roles',

  lede:
    'Two years building software, a year selling it, and now the coordination in between. I take a client\u2019s requirement, turn it into tasks a team can run, and follow it through to handover.',

  email: 'abheeshkumaran7@gmail.com',
  phone: '+91 85906 89002',
  phoneHref: 'tel:+918590689002',
  github: 'https://github.com/abheeshkumaran',
  linkedin: 'https://www.linkedin.com/in/abheesh-kumaran-749637248/',

  about: [
    'I started on the build side and moved to the client side. That combination is the whole point: I can sit in a client call and then sit with the developer without losing anything in translation.',
    'Two years as a developer: frontend at Centre Source in Infopark, then full stack at Teligus Networks in Kochi, working in JavaScript, PHP and Laravel. After that a year on a showroom floor at Bajaj, where the job was listening to what a customer actually needed and explaining the options honestly.',
    'Since June 2026 I have been at ProHostix, selling and delivering CRM, ERP, mobile app and website projects. I run the lead follow-ups, coordinate the sales team, keep the status of every enquiry visible, and still write code when the build needs a hand. I am looking for a project coordinator or junior project manager role in Kochi where both sides of that are useful.',
  ],

  // The coordination evidence the old site was missing.
  process: [
    {
      num: '01',
      title: 'Intake',
      text: 'First call with the client: what they need, what they think they need, the budget and the date. I write it in plain language and read it back before anything is quoted. Coming from sales, I ask the awkward questions early instead of at delivery.',
    },
    {
      num: '02',
      title: 'Plan',
      text:
        'Break the work into tasks: one card per piece of work in Trello with an owner and a date, and the board and list in Jira where the team tracks it. Agree what "done" means before work starts. A plan nobody can read is not a plan.',
    },
    {
      num: '03',
      title: 'Run',
      text: 'Daily follow-ups and one place where status lives. Developers get decisions, not forwarded messages. The client gets a straight answer on dates, including when the answer is bad news.',
    },
    {
      num: '04',
      title: 'Demo',
      text: 'A working demo every 2-3 days, with the requirements updated after each round rather than held to the end.',
    },
    {
      num: '05',
      title: 'Handover',
      text: 'Walk the client through what was built, get the sign-off in writing, hand over logins and documentation, then check back a week later for what broke.',
    },
  ],

  // Newest first. The Nov 2025 - Jun 2026 gap is a visible row, not a hole.
  experience: [
    {
      role: 'Software Developer & Business Development',
      org: 'ProHostix (IITS), Kochi',
      when: 'Jun 2026 – Present',
      current: true,
      points: [
        'Sell IT solutions — CRM, ERP, mobile apps and websites — to clients in the Indian market.',
        'Generate and track cold leads, and follow up until each one is either converted or closed.',
        'Coordinate the sales team: who is on which enquiry, and what is waiting on what.',
        'Run Meta lead-generation campaigns and social media marketing for software products.',
        'Build web applications on the MERN stack when the delivery team needs the extra pair of hands.',
      ],
    },
    {
      role: 'Career break',
      org: '',
      when: 'Nov 2025 – Jun 2026',
      gap: true,
      note: '[One line on what you were doing here]',
      points: [],
    },
    {
      role: 'Junior Full Stack Developer (Trainee)',
      org: 'Teligus Networks, Kochi',
      when: 'Jun 2025 – Nov 2025',
      points: [
        'Developed software in PHP and Laravel.',
        'Added AJAX features to improve how the interface responded.',
      ],
    },
    {
      role: 'Sales Executive',
      org: 'Bajaj Showroom',
      when: '2024 – 2025',
      points: [
        'Handled showroom sales of Bajaj two-wheelers.',
        'Helped customers compare models and pick one that suited their use and budget.',
      ],
    },
    {
      role: 'Frontend Developer Trainee',
      org: 'Centre Source, Infopark Kochi (remote)',
      when: 'Nov 2022 – Nov 2023',
      points: ['Designed and built responsive interfaces with HTML, CSS, JavaScript and Bootstrap.'],
    },
  ],

  // Running projects first — the role he is applying for.
  skills: [
    {
      group: 'Running projects',
      items: [
        'Team coordination',
        'Client communication',
        'Follow-ups',
        'Task tracking',
        'Requirement notes',
        'Iterative delivery, demo every 2-3 days',
        'Blockers escalated early',
      ],
    },
    {
      group: 'Sales & marketing',
      items: ['Sales', 'Lead generation', 'Cold leads & conversion', 'Social media marketing', 'Meta lead ads', 'Email outreach'],
    },
    {
      group: 'Technical',
      items: ['MERN stack', 'REST APIs', 'JavaScript', 'HTML & CSS', 'Bootstrap', 'jQuery', 'Python (Django)', 'PHP (Laravel)', 'SQL', 'PostgreSQL'],
    },
    { group: 'Tools', items: ['Trello', 'Jira', 'Microsoft Excel', 'Microsoft PowerPoint', 'Git', 'GitHub'] },
  ],

  // Real links only. The rental management system has no public repo, so no link.
  projects: [
    {
      title: 'Rentiva',
      text: 'A rental and resale marketplace for cars, bikes, jeeps and land plots — listing, enquiry and the owner side of the flow.',
      meta: 'Platform · source on GitHub',
      href: 'https://github.com/abheeshkumaran/Rentiva',
    },
    {
      title: 'Rental Management System',
      text: 'An application to track income and expenditure and manage rentals, built for the day-to-day bookkeeping a rental business actually does.',
      meta: 'Application · source not public',
      href: '',
    },
    {
      title: 'Natsukashii',
      text: 'A website designed and built end to end, from layout and styling through to the deployed build.',
      meta: 'Website · source on GitHub',
      href: 'https://github.com/abheeshkumaran/Natsukashi_Main',
    },
  ],

  education: {
    period: '2019 – 2022',
    title: 'Diploma in Automobile Engineering',
    place: 'Al-Azhar Polytechnic College, Thodupuzha',
  },
  languages: ['Malayalam', 'English', 'Tamil'],

  contactNote: 'Open to project coordinator and junior project manager roles in Kochi.',
};
