/**
 * Ground-truth portfolio facts used by the chatbot.
 * Keep answers scoped to this knowledge only.
 */
const portfolioKnowledge = {
  name: 'Muhammad Zohaib',
  shortName: 'Zohaib',
  role: 'Full-Stack Developer & Software Engineer',
  currentRole: 'Full-Stack Developer at HOF-Global',
  status: 'Currently working at HOF-Global',
  location: 'Lahore, Pakistan',
  email: 'zohaibamjad1003@gmail.com',
  phone: '+92 316 4232384 / +92 302 9629511',
  github: 'https://github.com/Zohaib-Amjad',
  linkedin: 'https://www.linkedin.com/in/zohaibamjad1003/',
  resumeUrl: 'https://zohaibamjad-resume.vercel.app/',
  availability:
    'Focused on the role at HOF-Global and open to conversations about future full-stack and software engineering opportunities.',
  summary:
    'Emerging full-stack web developer with a passion for modern web technologies. Hands-on builder who writes clean code and turns complex problems into simple, elegant solutions. Building CodivZ.',
  experience: [
    {
      role: 'Full-Stack Developer',
      company: 'HOF-Global',
      duration: 'Sep 2026 — Present',
      highlights: ['Building and shipping full-stack features for modern digital products.'],
    },
    {
      role: 'WordPress Developer',
      company: 'WPWizards',
      location: 'Lahore, Pakistan',
      duration: '1 year 6 months',
      highlights: [
        'Progressed from intern to WordPress Developer on production client sites.',
        'Built pixel-perfect WordPress sites with Elementor.',
        'Converted Figma designs into responsive WordPress pages.',
        'Strengthened JavaScript and learned React.js for modern web apps.',
      ],
    },
    {
      role: 'Development Intern',
      company: 'A2Z Tech',
      location: 'Muridke, Pakistan',
      duration: '2 months',
      highlights: ['Foundational HTML/CSS and CMS content work.'],
    },
  ],
  education: [
    {
      qualification: 'BS Software Engineering',
      institution: 'Virtual University of Pakistan',
      period: '2021 — Present',
    },
    {
      qualification: 'FSc Pre-Engineering',
      institution: 'Govt. Associate College, Muridke',
      period: '2019 — 2021',
    },
    {
      qualification: 'Matric Computer Science',
      institution: 'Al-Rehman Grammar School, Muridke',
      period: '2017 — 2019',
    },
  ],
  projects: [
    {
      title: 'HOF Global',
      description:
        'Company website for HOF Global covering IT solutions, BPO, and tech recruitment. Built as part of the full-stack role there.',
      stack: ['Next.js', 'React', 'Payload CMS', 'Tailwind CSS'],
      liveUrl: 'https://hof-global.com/',
    },
    {
      title: 'HOF Pack',
      description:
        'Custom packaging storefront for US brands: tuck boxes, mailers, mylar bags, a product catalog, and a free-quote flow.',
      stack: ['Next.js', 'React', 'Tailwind CSS'],
      liveUrl: 'https://hofpack.com/',
    },
    {
      title: 'HOF Migration',
      description:
        'Bilingual English/Arabic site for a Dubai immigration consultancy offering visa and residency services for Canada, Australia, and the USA.',
      stack: ['Next.js', 'React'],
      liveUrl: 'https://hofmigration.com/',
    },
    {
      title: 'GetInternetMatch',
      description:
        'Interactive comparison of 12 US internet providers by address, covering fiber, cable, 5G, and satellite plans, with one-call setup booking.',
      stack: ['Astro'],
      liveUrl: 'https://getinternetmatch.com/',
    },
    {
      title: 'Neurostar',
      description:
        'Responsive NeuroStar TMS therapy website with HTML, CSS, and Bootstrap.',
      stack: ['HTML5', 'CSS3', 'Bootstrap 5'],
      liveUrl: 'https://zohaib1.netlify.app/',
    },
    {
      title: 'WordPress Builds',
      description:
        'Pixel-perfect WordPress client sites built with Elementor (and Divi for Top Ranked Advisor), mostly for financial advisory firms: Center Peak FS (centerpeakfs.com), Winthrop Partners (winthroppartners.com), Upgrow (upgrow.io), Triton Wealth Advisors (tritonwealthadvisors.com), Top Ranked Advisor (toprankedadvisor.com), Paul Tramontozzi (paultramontozzi.com), Granite 401(k) Advisors (granite401kadvisors.com) and Deane Retirement (deaneretire.com).',
      stack: ['WordPress', 'Elementor', 'Divi'],
      liveUrl: 'https://centerpeakfs.com/',
    },
  ],
  skills: {
    frontend: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'CSS3', 'HTML5'],
    backend: ['Node.js', 'Express.js', 'Supabase', 'MongoDB', 'Payload CMS', 'WordPress', 'Elementor'],
    tools: ['Cursor', 'VS Code', 'Git & GitHub', 'Antigravity', 'npm / pnpm'],
    deploy: ['Vercel', 'Netlify', 'Railway', 'Figma'],
  },
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Urdu', level: 'Native' },
    { name: 'Punjabi', level: 'Native' },
  ],
  socials: {
    github: 'https://github.com/Zohaib-Amjad',
    linkedin: 'https://www.linkedin.com/in/zohaibamjad1003/',
    youtube: 'https://www.youtube.com/@MuhammadZohaibAmjad',
    x: 'https://x.com/zohaibamjad1003',
    instagram: 'https://www.instagram.com/zohaib_amjad_1003/',
  },
};

function buildKnowledgePrompt() {
  return `
You are Zohaib's portfolio assistant on his personal website.
Answer ONLY using the facts below. Be concise, friendly, and professional.
If the question is unrelated to Zohaib's profile, politely say you can only help with his work, skills, projects, education, or contact details.
Prefer short paragraphs or tight bullet lists. Do not invent employers, dates, or skills.

PROFILE
- Name: ${portfolioKnowledge.name}
- Role: ${portfolioKnowledge.role}
- Current: ${portfolioKnowledge.currentRole}
- Status: ${portfolioKnowledge.status}
- Location: ${portfolioKnowledge.location}
- Email: ${portfolioKnowledge.email}
- Phone: ${portfolioKnowledge.phone}
- GitHub: ${portfolioKnowledge.github}
- LinkedIn: ${portfolioKnowledge.linkedin}
- Resume: ${portfolioKnowledge.resumeUrl}
- Availability: ${portfolioKnowledge.availability}
- Summary: ${portfolioKnowledge.summary}

EXPERIENCE
${portfolioKnowledge.experience
  .map(
    (item) =>
      `- ${item.role} @ ${item.company} (${item.duration})${item.location ? ` — ${item.location}` : ''}\n  ${item.highlights.join(' ')}`,
  )
  .join('\n')}

EDUCATION
${portfolioKnowledge.education
  .map((item) => `- ${item.qualification}, ${item.institution} (${item.period})`)
  .join('\n')}

PROJECTS
${portfolioKnowledge.projects
  .map(
    (item) =>
      `- ${item.title}: ${item.description} Stack: ${item.stack.join(', ')}${item.liveUrl ? ` Live: ${item.liveUrl}` : ''}`,
  )
  .join('\n')}

SKILLS
- Frontend: ${portfolioKnowledge.skills.frontend.join(', ')}
- Backend & CMS: ${portfolioKnowledge.skills.backend.join(', ')}
- Tools: ${portfolioKnowledge.skills.tools.join(', ')}
- Deploy: ${portfolioKnowledge.skills.deploy.join(', ')}

LANGUAGES
${portfolioKnowledge.languages.map((item) => `- ${item.name} (${item.level})`).join('\n')}
`.trim();
}

export { portfolioKnowledge, buildKnowledgePrompt }
