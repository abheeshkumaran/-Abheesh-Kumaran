// All portfolio content lives here.
// Later this can be moved into MongoDB and served from the Express API
// without changing the components - they only read this shape.

export const profile = {
  name: 'Abheesh Kumaran',
  firstName: 'Abheesh',
  lastName: 'Kumaran',
  roles: ['Junior Project Manager', 'Project Coordinator', 'Business Development'],
  location: 'Kochi, Kerala',
  phone: '+91 85906 89002',
  phoneHref: 'tel:+918590689002',
  email: 'abheeshkumaran7@gmail.com',
  // TODO: replace with your real LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/',
  // The résumé is managed from the admin panel (double-click your name in the navbar).

  intro:
    'I connect clients, sales and development teams so projects move forward. With about two years in software development and a year in sales, I now lead business development at ProHostix.',

  about: [
    'I started as a developer, building interfaces and web applications with HTML, CSS, JavaScript, Django, Laravel and the MERN stack. A year on a showroom sales floor then taught me how to listen to customers and guide them to the right decision.',
    'Today at ProHostix I bring both sides together: generating and following up on leads, running Meta lead campaigns, coordinating the sales team and still building web applications. I am looking for a Junior Project Manager, Project Coordinator or Business Development role where that mix is useful.',
  ],

  stats: [
    { value: '2', suffix: 'yrs', label: 'Software development' },
    { value: '1', suffix: 'yr', label: 'Sales experience' },
    { value: '4', suffix: '', label: 'Companies worked with' },
    { value: '3', suffix: '', label: 'Languages spoken' },
  ],

  strengths: [
    {
      title: 'Coordination',
      text: 'Keeping the team aligned, tracking tasks and following up until the work is done.',
    },
    {
      title: 'Client communication',
      text: 'Understanding what a client needs and explaining options clearly, from first call to closing.',
    },
    {
      title: 'Technical understanding',
      text: 'A developer background, so I can talk to engineers in their terms and scope work realistically.',
    },
  ],

  experience: [
    {
      role: 'Software Developer & Business Development',
      company: 'ProHostix (IITS)',
      period: 'June 2026 - Present',
      current: true,
      points: [
        'Sell IT solutions including CRM, ERP, mobile apps and websites, with a focus on the Indian market.',
        'Generate and track cold leads and follow up to convert them.',
        'Coordinate the sales team.',
        'Run Meta lead-generation campaigns and social media marketing for software products.',
        'Develop web applications and software using the MERN stack.',
      ],
    },
    {
      role: 'Junior Full Stack Developer (Trainee)',
      company: 'Teligus Networks, Kochi',
      period: 'June 2025 - November 2025',
      points: [
        'Developed software using PHP and Laravel.',
        'Added AJAX features to improve user experience.',
      ],
    },
    {
      role: 'Sales Executive',
      company: 'Bajaj Showroom',
      period: '2024 - 2025',
      points: [
        'Handled showroom sales of Bajaj two-wheelers.',
        'Helped customers compare options and choose a bike that suited their needs and budget.',
      ],
    },
    {
      role: 'Frontend Developer Trainee',
      company: 'Centre Source, Infopark Kochi (WFH)',
      period: 'November 2022 - November 2023',
      points: ['Designed and developed responsive user interfaces with HTML, CSS, JavaScript and Bootstrap.'],
    },
  ],

  internships: [
    {
      role: 'Python Full Stack Intern',
      company: 'Techolas, Kochi',
      period: 'August 2024 - September 2025',
      text: 'Developed web applications using Python and Django.',
    },
    {
      role: 'Python & Django Intern',
      company: 'Avodha',
      period: '3 months, completed April 2024',
      text: 'Completed Python and Django training with an overall score of 90.',
    },
  ],

  skills: [
    {
      group: 'Coordination',
      items: ['Team coordination', 'Client communication', 'Follow-ups', 'Task tracking'],
    },
    {
      group: 'Sales & Marketing',
      items: [
        'Sales',
        'Lead generation',
        'Cold leads & conversion',
        'Social media marketing',
        'Meta lead ads',
        'Email outreach',
      ],
    },
    {
      group: 'Technical',
      items: [
        'MERN stack',
        'REST APIs',
        'JavaScript',
        'HTML & CSS',
        'Bootstrap',
        'jQuery',
        'Python (Django)',
        'PHP (Laravel)',
        'SQL',
        'PostgreSQL',
      ],
    },
    {
      group: 'Tools',
      items: ['Microsoft Excel', 'Git'],
    },
  ],

  projects: [
    {
      title: 'Rentiva',
      tag: 'Platform',
      text: 'A platform for renting, leasing and selling cars, bikes, jeeps, land plots and more.',
      // TODO: add the live link
      link: '',
    },
    {
      title: 'Rental Management System',
      tag: 'Application',
      text: 'An application to track income and expenditure and manage rentals.',
      link: '',
    },
    {
      title: 'Natsukashii',
      tag: 'Website',
      text: 'A website I designed and built from start to finish.',
      // TODO: add the live link
      link: '',
    },
  ],

  education: {
    title: 'Diploma in Automobile Engineering',
    place: 'Al-Azhar Polytechnic College, Thodupuzha',
    period: '2019 - 2022',
  },

  languages: ['Malayalam', 'English', 'Tamil'],
};
