export const profile = {
  name: 'Dipesh Kayastha',
  role: 'Web Developer · AI/ML Explorer',
  tagline:
    'I build web products and I\'m learning to make them intelligent — one project, one experiment, one failure at a time.',
  location: 'Bhaktapur, Nepal',
  email: 'kayasthadipesh99@gmail.com',
  phone: '+977 9861314391',
  available: true,
  bio: [
    "Computer Science graduate. I started in web development — React, Django, APIs — and then got curious about what happens when software starts to understand people.",
    "That curiosity turned into an emotion-recognition music recommender, and now I'm going deeper into AI/ML. I'm not an expert yet. I'm a builder who learns by shipping — and I'm looking for a team where that mindset is valued.",
  ],
  socials: [
    { label: 'GitHub', handle: '@dpace121', url: 'https://github.com/dpace121' },
    { label: 'LinkedIn', handle: '/in/dipesh-kayastha101', url: 'https://linkedin.com/in/dipesh-kayastha101' },
    { label: 'Email', handle: 'kayasthadipesh99@gmail.com', url: 'mailto:kayasthadipesh99@gmail.com' },
    { label: 'Phone', handle: '+977 9861314391', url: 'tel:+9779861314391' },
  ],
}

export const experience = [
  {
    period: 'Present',
    role: 'Trainee Assistant',
    company: 'Citizens Bank',
    companyUrl: '#',
    description:
      'Working in a structured banking environment that built my process discipline and attention to detail. Outside of work, I am going deep into AI/ML — building projects, reading papers, and experimenting with models.',
    tech: ['Process Discipline', 'Documentation', 'Attention to Detail'],
  },
  {
    period: 'CloudTech Services',
    role: 'QA Associate',
    company: 'CloudTech Services',
    companyUrl: '#',
    description:
      'Studied software testing methodologies, test design, and defect management. Explored automation with Playwright — which taught me how to think about software from the outside in. That perspective now helps me build better systems.',
    tech: ['Playwright', 'API Testing', 'Test Design', 'Defect Management'],
  },
  {
    period: 'CloudTech Services',
    role: 'QA Intern',
    company: 'CloudTech Services',
    companyUrl: '#',
    description:
      'Conducted manual testing, prepared test cases, and performed API testing with Postman. Learned to write simple browser tests with Playwright. First exposure to the craft of breaking things on purpose.',
    tech: ['Postman', 'Manual Testing', 'Playwright', 'Bug Tracking'],
  },
]

export const projects = [
  {
    id: 'p1',
    index: '01',
    title: 'Emotion-Based Music Recommendation',
    subtitle: 'Deep learning + Django + YouTube API',
    description:
      'A deep learning model trained on the FER2013 dataset that detects emotions from facial images. A Django backend wires the prediction to the YouTube API and returns a song that matches your mood. This project taught me that AI is less about models and more about the whole system around them.',
    tags: ['Python', 'Deep Learning', 'Django', 'YouTube API', 'FER2013'],
    year: '2025',
    url: 'https://github.com/dpace121/emotion_music',
    repo: 'https://github.com/dpace121/emotion_music',
    featured: true,
    status: 'AI Project',
  },
  {
    id: 'p2',
    index: '02',
    title: 'News Viewer',
    subtitle: 'Real-time space news with Firebase auth',
    description:
      'A responsive React app integrating the Spaceflight News API to surface real-time space articles. Firebase Authentication and Firestore handle user data securely. This was my first serious full-stack build — and my first time shipping something people actually used.',
    tags: ['React.js', 'Firebase', 'REST API'],
    year: '2024',
    url: 'https://github.com/dpace121/news_viewer_web_app',
    repo: 'https://github.com/dpace121/news_viewer_web_app',
    featured: true,
    status: 'Web Project',
  },
]

export const skills = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'C', 'C++'] },
  { category: 'Web', items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Django', 'Node.js'] },
  { category: 'AI / Data', items: ['NumPy', 'Pandas', 'Matplotlib', 'Deep Learning (learning)'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Firebase', 'MySQL', 'Postman', 'Playwright'] },
]

export const learning = [
  {
    title: 'Deep Learning',
    description: 'Rebuilding fundamentals from scratch — forward pass, backprop, optimizers. No framework until I understand the math.',
    status: 'In progress',
  },
  {
    title: 'LLMs & Agents',
    description: 'Prompt engineering, function calling, RAG pipelines. Building small tools that actually use them.',
    status: 'In progress',
  },

]

export const education = [
  {
    degree: 'B.Sc. Computer Science and Information Technology (CSIT)',
    school: 'Patan Multiple Campus, Lalitpur',
    period: 'Apr 2020 — Oct 2025',
  },
  {
    degree: 'Higher Secondary (+2)',
    school: 'V.S. Niketan Higher Secondary School, Kathmandu',
    period: 'Jul 2016 — Aug 2018',
  },
]

export const marqueeItems = [
  'React.js', 'Python', 'Django', 'Deep Learning', 'LLMs', 'Computer Vision',
  'Node.js', 'Firebase', 'NumPy', 'Pandas', 'Playwright', 'Tailwind',
]

export const typingWords = ['LLMs', 'AI agents', 'deep learning']