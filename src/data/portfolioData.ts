export type ProjectCategory = 'All' | 'Web Development' | 'Community Impact';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  status: string;
  image?: string;
  imageAlt: string;
  useCustomBrowserPreview?: boolean;
  shortDescription: string;
  goal: string;
  role: string;
  process: string[];
  result: string;
  technologies: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoPlaceholder?: string;
}

export const PROFILE = {
  name: 'Grace Owuor',
  headline: 'Pursuing clinical medicine. Building healthier communities.',
  tagline: 'Clinical Medicine Student. Community Health Advocate. Ready Hands Founder.',
  location: 'Kenya',
  email: 'owuorgrace015@gmail.com',
  phone: '+254 119 857 830',
  whatsappHref:
    'https://wa.me/254702093678?text=Hello%20Grace%2C%20I%20visited%20your%20portfolio%20and%20would%20love%20to%20connect.',
  githubUrl: 'https://github.com/elchatico',
  linkedinUrl: 'https://www.linkedin.com/in/grace-o-6b87b2365/',
  portraitImage: '/src/assets/images/grace_portrait_male_1797828611353.jpg',
  workspaceImage: '/src/assets/images/grace_workspace_1797823106746.jpg',
  cvFilename: 'Grace_Owuor_CV.pdf',
  cvExpectedPath: 'src/assets/documents/Grace_Owuor_CV.pdf',
  philosophy: 'Learn continuously. Build practically. Create meaningful impact.',
  identities: [
    'Clinical Medicine Student',
    'Founder of Ready Hands Initiative',
    'Community Impact Advocate',
    'Web Developer',
  ],
  heroIntro:
    "I'm a Kenya-based Clinical Medicine student and founder of Ready Hands Initiative. I'm focused on my clinical training and on helping young people build confidence in first aid and emergency preparedness.",
  aboutParagraphs: [
    "I'm Grace Owuor, a Kenya-based Clinical Medicine student pursuing a path in healthcare and patient care. My studies are shaping a strong foundation in clinical practice, empathy, and service.",
    'I founded Ready Hands Initiative to promote emergency awareness and basic first-aid education in schools and communities. Through youth-led outreach, practical demonstrations, and collaboration, we aim to help young people feel more prepared to respond.',
    'Web development is a complementary skill I use to support these goals, share useful information, and give community initiatives a stronger digital presence.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ready-hands-outreach',
    number: '01',
    title: 'Ready Hands Initiative School & Community Outreach',
    category: 'Community Impact',
    categoryLabel: 'Community Impact · Youth Education',
    status: 'Active Planning',
    image: '/src/assets/images/community_outreach_male_1797828613356.jpg',
    imageAlt:
      'A community outreach scene supporting first-aid awareness and emergency preparedness for young learners.',
    shortDescription:
      'School-based first-aid awareness and emergency preparedness programming designed for upper-primary learners.',
    goal: 'Promote first-aid awareness and emergency preparedness among young people.',
    role: 'Founder and Lead.',
    process: [
      'Developed a school-based first-aid awareness model.',
      'Coordinated team responsibilities across volunteers.',
      'Planned practical, age-appropriate demonstrations.',
      'Developed outreach plans targeting schools in Mathare.',
    ],
    result:
      'Established a youth-led initiative with a team and structured outreach plans. Initial pilot planning targeted 40 Grade 7–8 learners.',
    technologies: ['Program Design', 'Team Coordination', 'Outreach Planning', 'First-Aid Education'],
  },
  {
    id: 'ready-hands-website',
    number: '02',
    title: 'Ready Hands Initiative Website',
    category: 'Web Development',
    categoryLabel: 'Web Development · Live Site',
    status: 'Published',
    image: '/src/assets/images/project_ready_hands_web_1797823106584.png',
    imageAlt:
      'Browser preview of the Ready Hands Initiative website showcasing emergency awareness and first-aid education.',
    shortDescription:
      'A publicly accessible website establishing the identity, mission, and digital home for Ready Hands Initiative.',
    goal: 'Establish an online presence for Ready Hands Initiative, a youth-led emergency-awareness initiative.',
    role: 'Founder and project lead, contributing to its identity and digital presence.',
    process: [
      "Defined the initiative's identity and mission.",
      'Organized website content for clarity and accessibility.',
      'Developed its online presence with a clean, welcoming structure.',
      'Deployed publicly using Netlify.',
    ],
    result:
      'A publicly accessible website introducing the initiative and its mission to learners, educators, and partners.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    liveUrl: 'https://readyhands.netlify.app/',
    liveLabel: 'Visit Live Website',
  },
  {
    id: 'savelife-rescue-team',
    number: '03',
    title: 'SaveLife Rescue Team — Teso',
    category: 'Community Impact',
    categoryLabel: 'Community Impact · Student Leadership',
    status: 'Ongoing Role',
    image: '/src/assets/images/project_savelife_rescue_1797823108989.jpg',
    imageAlt:
      'KMTC Teso Campus medical student volunteers practicing CPR and recovery position training in a sunlit room.',
    shortDescription:
      'Supporting campus student engagement in first-aid education, documentation, and emergency response practice.',
    goal: 'Support student engagement in first-aid education and emergency preparedness at KMTC Teso Campus.',
    role: 'Secretary and student volunteer at KMTC Teso Campus.',
    process: [
      'Maintained meeting documentation and administrative records.',
      'Coordinated team activities and member communication.',
      'Organized practical demonstrations covering CPR, nosebleed management, recovery position, and choking response.',
      'Supported planning for student-led first-aid outreach.',
    ],
    result:
      'Strengthened structured documentation and coordination for practical first-aid learning sessions on campus.',
    technologies: ['Documentation', 'Event Coordination', 'CPR & First Aid', 'Teamwork'],
  },
  {
    id: 'personal-developer-portfolio',
    number: '04',
    title: 'Personal Developer Portfolio',
    category: 'Web Development',
    categoryLabel: 'Web Development · Personal Brand',
    status: 'In Development',
    image: '/src/assets/images/project_portfolio_showcase_1797823109020.jpg',
    imageAlt:
      'Minimalist flatlay of a laptop displaying violet web layout blocks alongside a wireframe notebook.',
    shortDescription:
      'A bright, responsive personal platform uniting technical projects, clinical studies, and community leadership.',
    goal: 'Build a professional online platform showcasing my technical skills, projects, and professional identity.',
    role: 'Designer and developer.',
    process: [
      'Defined a bright, creative white-and-lavender personal visual identity.',
      'Structured sections around projects, skills, leadership, and education.',
      'Built responsive layouts designed for desktop, tablet, and mobile devices.',
      'Prepared the codebase for GitHub version control and Netlify deployment.',
    ],
    result:
      'Currently in development — actively being refined with real photography, project write-ups, and CV integration.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Visual Studio Code', 'GitHub', 'Netlify'],
  },
];

export interface SkillGroup {
  title: string;
  subtitle: string;
  iconKey: 'code' | 'wrench' | 'compass' | 'heart';
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Community Health Outreach',
    subtitle: 'Youth engagement and practical emergency preparedness education.',
    iconKey: 'heart',
    items: ['First-aid awareness', 'Youth engagement', 'Outreach planning'],
  },
  {
    title: 'Professional Skills',
    subtitle: 'Collaborative habits developed through studies and leadership.',
    iconKey: 'compass',
    items: [
      'Project coordination',
      'Communication',
      'Teamwork',
      'Documentation',
      'Leadership',
      'Problem-solving',
    ],
  },
  {
    title: 'Frontend',
    subtitle: 'Building structured, responsive, accessible web interfaces.',
    iconKey: 'code',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Development Tools',
    subtitle: 'Everyday workflow tools for writing, tracking, and publishing code.',
    iconKey: 'wrench',
    items: ['Visual Studio Code', 'Git', 'GitHub', 'Netlify'],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    organization: 'Ready Hands Initiative',
    role: 'Founder and Lead',
    context: 'Youth-Led Community Initiative · Kenya',
    summary:
      'Founded a youth-led initiative dedicated to promoting emergency awareness and basic first-aid education in schools and communities.',
    responsibilities: [
      'Established the initiative and defined its core mission and identity.',
      'Coordinated team members and delegated programme responsibilities.',
      'Developed structured community and school-based outreach plans, including initial pilot planning targeting 40 Grade 7–8 learners in Mathare.',
      'Guided the initiative’s digital presence and public website launch on Netlify.',
    ],
  },
  {
    organization: 'SaveLife Rescue Team — Teso',
    role: 'Secretary & Student Volunteer',
    context: 'KMTC Teso Campus · First-Aid & Preparedness',
    summary:
      'Active administrative officer and volunteer supporting student-led first-aid learning and emergency preparedness sessions on campus.',
    responsibilities: [
      'Handled club administration and clear, accurate meeting documentation.',
      'Supported activity coordination and scheduling for student sessions.',
      'Assisted in organizing practical demonstrations including CPR, nosebleed management, recovery position, and choking response.',
      'Contributed to planning campus and community first-aid outreach activities.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    institution: 'Kenya Medical Training College (KMTC), Teso Campus',
    credential: 'Diploma in Clinical Medicine and Surgery',
    period: 'March 2026 intake – Present',
    detail: 'Building a foundation in clinical medicine while advancing community health education through Ready Hands Initiative.',
  },
  {
    institution: 'Jamhuri High School',
    credential: 'Kenya Certificate of Secondary Education (KCSE)',
    period: '2021 – 2024',
    detail: 'Graduated with Grade B.',
  },
  {
    institution: 'Primary Education',
    credential: 'Kenya Certificate of Primary Education (KCPE)',
    period: 'Completed 2020',
    detail: 'Scored 391 marks.',
  },
];

export const TESTIMONIAL_SLOTS = [
  {
    slot: 'Endorsement 01',
    suggestedSource: 'Academic Mentor or Lecturer',
    prompt: 'Space reserved for a verified recommendation from a KMTC instructor or academic supervisor.',
  },
  {
    slot: 'Endorsement 02',
    suggestedSource: 'Ready Hands Collaborator',
    prompt: 'Space reserved for a genuine reflection from a team member or school outreach partner.',
  },
  {
    slot: 'Endorsement 03',
    suggestedSource: 'SaveLife Rescue Team Peer',
    prompt: 'Space reserved for a verified endorsement highlighting leadership and teamwork in student activities.',
  },
];
