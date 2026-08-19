import profileImg from '../assets/Poovarasan.jpeg';
import ecommerceImg from '../assets/Images/Ecommerce DashBoard.png';
import grocoImg from '../assets/Images/Groco.png';
import restaurantImg from '../assets/Images/Smart Restaurent.png';
import donationImg from '../assets/Images/Donation.png';

export const INITIAL_PROFILE = {
  id: 'profile-1',
  name: 'Poovarasan M',
  title: 'Full Stack Developer',
  badge: 'Full Stack Developer',
  about: `Motivated Cyber Security graduate currently pursuing an integrated internship in AI, Python, and Full Stack Development at Vetri Technology Solutions. Building practical skills in front-end and back-end web development, seeking an entry-level role in full stack development, and open to freelance frontend development projects to apply technical knowledge and problem-solving skills in a dynamic, growth-oriented environment.`,
  career_objective: `Motivated Cyber Security graduate. Currently pursuing an integrated internship in AI, Python, and Full Stack Development at Vetri Technology Solutions, building practical skills in front-end and back-end web development. Seeking an entry-level role in full stack development, and open to freelance frontend development projects, to apply technical knowledge and problem-solving skills in a dynamic, growth-oriented environment.`,
  profile_image: profileImg,
  email: 'poovarasanm8870@gmail.com',
  phone: '+91 8870236457',
  location: 'Tenkasi, Tamil Nadu, India',
  github: 'https://github.com/Poovarasanm8870-lgtm',
  linkedin: 'https://linkedin.com/in/poovarasan',
  freelance_available: true,
  languages: ['Tamil (Native)', 'English (Fluent)'],
  achievements: [
    'Served as an Executive Member at Manonmaniam Sundaranar University Cyber Security Forum (SCSF)'
  ],
  soft_skills: [
    'Strong communication and teamwork skills',
    'Quick learner with a problem-solving mindset',
    'Effective time management and ability to work under pressure'
  ]
};

export const INITIAL_SKILLS = [
  { id: '1', name: 'Python', category: 'Programming', icon: 'Code2', proficiency: 88, display_order: 1 },
  { id: '2', name: 'JavaScript', category: 'Programming', icon: 'FileCode2', proficiency: 90, display_order: 2 },
  { id: '3', name: 'HTML', category: 'Web Development', icon: 'Layout', proficiency: 95, display_order: 3 },
  { id: '4', name: 'CSS', category: 'Web Development', icon: 'Palette', proficiency: 90, display_order: 4 },
  { id: '5', name: 'Tailwind CSS', category: 'Web Development', icon: 'Wind', proficiency: 92, display_order: 5 },
  { id: '6', name: 'React.js', category: 'Web Development', icon: 'Atom', proficiency: 85, display_order: 6 },
  { id: '7', name: 'MySQL', category: 'Database', icon: 'Database', proficiency: 82, display_order: 7 },
  { id: '8', name: 'GitHub', category: 'Tools', icon: 'GitBranch', proficiency: 90, display_order: 8 },
  { id: '9', name: 'VS Code', category: 'Tools', icon: 'Terminal', proficiency: 95, display_order: 9 }
];

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Ecommerce Dashboard',
    description: 'Created a responsive ecommerce website with structured food and service sections. Features intuitive product navigation, responsive grid layouts, and user interactive components.',
    image_url: ecommerceImg,
    github_url: 'https://github.com/Poovarasanm8870-lgtm/Ecommerce-Dashboard',
    demo_url: 'https://poovarasanm8870-lgtm.github.io/Ecommerce-Dashboard/',
    case_study_url: '',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web Development',
    featured: true,
    display_order: 1,
    screenshots: [ecommerceImg],
    challenges: 'Designing a dynamic yet lightweight front-end dashboard UI that handles multiple product categories smoothly.',
    outcome: 'Successfully created a responsive and clean e-commerce UI optimized for desktop and mobile devices.'
  },
  {
    id: 'proj-2',
    title: 'Groco',
    description: 'Built a responsive grocery shopping interface with product browsing, filtering, and interactive cart functionality utilizing modern Tailwind CSS for fast styling.',
    image_url: grocoImg,
    github_url: 'https://github.com/Poovarasanm8870-lgtm/Groco',
    demo_url: 'https://poovarasanm8870-lgtm.github.io/Groco/',
    case_study_url: '',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
    category: 'Web Development',
    featured: true,
    display_order: 2,
    screenshots: [grocoImg],
    challenges: 'Managing real-time cart state and category filtering smoothly without external libraries.',
    outcome: 'Delivered an energetic, user-friendly grocery shopping interface with smooth interactions.'
  },
  {
    id: 'proj-3',
    title: 'Smart-Restaurant',
    description: 'Developed a comprehensive responsive restaurant system with menu, cart, ordering, table reservation, user authentication workflow, and instant invoice features.',
    image_url: restaurantImg,
    github_url: 'https://github.com/Poovarasanm8870-lgtm/Smart-Restaurant',
    demo_url: 'https://poovarasanm8870-lgtm.github.io/Smart-Restaurant/',
    case_study_url: '',
    technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
    category: 'Full Stack / Web',
    featured: true,
    display_order: 3,
    screenshots: [restaurantImg],
    challenges: 'Integrating multi-step ordering, table reservation logic, and invoice generation into a unified UI.',
    outcome: 'Engineered an end-to-end smart restaurant web app with complete dining and ordering flows.'
  },
  {
    id: 'proj-4',
    title: 'Donation',
    description: 'Created a responsive donation platform with user-friendly pages for fundraising campaigns, cause awareness, and contribution workflow.',
    image_url: donationImg,
    github_url: 'https://github.com/Poovarasanm8870-lgtm/Donation',
    demo_url: 'https://poovarasanm8870-lgtm.github.io/Donation/',
    case_study_url: '',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
    category: 'Web Development',
    featured: true,
    display_order: 4,
    screenshots: [donationImg],
    challenges: 'Structuring clear visual progress indicators and intuitive donation action triggers for high conversion.',
    outcome: 'Built an impactful and empathetic digital donation portal with responsive contribution forms.'
  }
];

export const INITIAL_EXPERIENCES = [
  {
    id: 'exp-1',
    organization: 'Vetri Technology Solutions',
    position: 'AI – Python & Full Stack Development – Integrated Internship',
    start_date: '2024',
    end_date: 'In Progress',
    description: 'Developing practical skills in Python, front-end web technologies, full-stack web development, and applied AI concepts. Building hands-on web applications and real-world projects to strengthen practical development and problem-solving capabilities.',
    technologies: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'React.js', 'AI Concepts'],
    display_order: 1
  }
];

export const INITIAL_EDUCATION = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science in Cyber Security',
    institution: 'Manonmaniam Sundaranar University',
    location: 'Tirunelveli, Tamil Nadu',
    start_year: '2023',
    end_year: '2026',
    description: 'Relevant Coursework: Cyber Security Fundamentals, Network Security, Database Security, Web Security Principles.',
    grade: 'Pursuing (2023 - 2026)'
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary Education (12th Grade)',
    institution: 'Hilton Matriculation Higher Secondary School',
    location: 'Tenkasi, Tamil Nadu',
    start_year: '2022',
    end_year: '2023',
    description: 'Completed higher secondary education under Tamil Nadu State Board.',
    grade: '88% | State Board'
  }
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@techrecruiter.com',
    subject: 'Frontend Developer Opportunity',
    message: "Hi Poovarasan, I loved reviewing your projects, especially Smart-Restaurant. We are looking for a skilled Frontend Developer for our team!",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    read: false
  }
];
