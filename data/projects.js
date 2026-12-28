import hofglobalPreview from '@/assets/projects/hofglobal.webp'
import neurostarPreview from '@/assets/projects/neurostar.webp'
import centerpeakPreview from '@/assets/projects/centerpeak.webp'
import hofpackPreview from '@/assets/projects/hofpack.jpg'
import hofmigrationPreview from '@/assets/projects/hofmigration.jpg'
import getinternetmatchPreview from '@/assets/projects/getinternetmatch.jpg'
import winthropPreview from '@/assets/projects/winthrop.webp'
import tritonPreview from '@/assets/projects/triton.webp'
import toprankedadvisorPreview from '@/assets/projects/toprankedadvisor.webp'
import tramontozziPreview from '@/assets/projects/tramontozzi.webp'
import granitePreview from '@/assets/projects/granite401k.webp'
import deanePreview from '@/assets/projects/deaneretire.webp'
import { assetUrl } from '@/lib/assetUrl'

export const projects = [
  {
    number: '01',
    title: 'HOF Global',
    tagline: 'IT, BPO & tech recruitment',
    description:
      'Company website for HOF Global — IT solutions, BPO, and tech recruitment under one roof. Built and iterated on as part of my full-stack role there.',
    technologies: ['Next.js', 'React', 'Payload CMS', 'Tailwind CSS'],
    featured: true,
    liveUrl: 'https://hof-global.com/',
    image: assetUrl(hofglobalPreview),
  },
  {
    number: '02',
    title: 'HOF Pack',
    tagline: 'Custom packaging storefront',
    description:
      'Custom packaging storefront for US brands — tuck boxes, mailers, mylar bags and more, with a browsable product catalog and a free-quote flow.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    liveUrl: 'https://hofpack.com/',
    image: assetUrl(hofpackPreview),
  },
  {
    number: '03',
    title: 'HOF Migration',
    tagline: 'Dubai immigration consultancy',
    description:
      'Bilingual English and Arabic site for a Dubai immigration consultancy — visa and residency services for Canada, Australia and the USA, with free consultation booking.',
    technologies: ['Next.js', 'React'],
    liveUrl: 'https://hofmigration.com/',
    image: assetUrl(hofmigrationPreview),
  },
  {
    number: '04',
    title: 'GetInternetMatch',
    tagline: 'Internet-provider comparison',
    description:
      'Interactive internet-provider comparison: enter an address to see which of 12 US providers reach it, compare fiber, cable, 5G and satellite plans, then book one call to get set up.',
    technologies: ['Astro'],
    liveUrl: 'https://getinternetmatch.com/',
    image: assetUrl(getinternetmatchPreview),
  },
  {
    number: '05',
    title: 'Neurostar',
    tagline: 'TMS therapy website',
    description:
      'A responsive NeuroStar TMS therapy website built with semantic HTML, CSS, and Bootstrap — focused on clear layout, accessibility, and practical frontend delivery.',
    technologies: ['HTML5', 'CSS3', 'Bootstrap 5'],
    liveUrl: 'https://zohaib1.netlify.app/',
    githubUrl: 'https://github.com/Zohaib-Amjad',
    image: assetUrl(neurostarPreview),
  },
  {
    number: '06',
    title: 'WordPress Builds',
    tagline: 'Elementor client sites',
    description:
      'Pixel-perfect WordPress sites built with Elementor and Divi for financial advisory firms and other business clients, including LEWM LLC.',
    technologies: ['WordPress', 'Elementor', 'Divi'],
    liveUrl: 'https://centerpeakfs.com/',
    image: assetUrl(centerpeakPreview),
    // Each client site shows as its own card in the Projects row. Upgrow has no
    // screenshot (its bot protection blocks the capture), so its card shows a name tile.
    sites: [
      {
        name: 'Center Peak FS',
        url: 'https://centerpeakfs.com/',
        image: assetUrl(centerpeakPreview),
        description:
          'Website for Center Peak, a financial firm offering personalized guidance for each client\'s own goals.',
        technologies: ['WordPress', 'Elementor'],
      },
      {
        name: 'Winthrop Partners',
        url: 'https://winthroppartners.com/',
        image: assetUrl(winthropPreview),
        description:
          'Website for fee-only fiduciary financial advisors serving Buffalo, Pittsburgh, Doylestown and Miami.',
        technologies: ['WordPress', 'Elementor'],
      },
      {
        name: 'Upgrow',
        url: 'https://www.upgrow.io/',
        description:
          'WordPress website for Upgrow.',
        technologies: ['WordPress'],
      },
      {
        name: 'Triton Wealth Advisors',
        url: 'https://tritonwealthadvisors.com/',
        image: assetUrl(tritonPreview),
        description:
          'Website for a wealth management firm built around personal client relationships.',
        technologies: ['WordPress', 'Elementor'],
      },
      {
        name: 'Top Ranked Advisor',
        url: 'https://toprankedadvisor.com/',
        image: assetUrl(toprankedadvisorPreview),
        description:
          'Website for an agency that builds SEO-focused websites and marketing for independent financial advisors.',
        technologies: ['WordPress', 'Divi'],
      },
      {
        name: 'Paul Tramontozzi',
        url: 'https://www.paultramontozzi.com/',
        image: assetUrl(tramontozziPreview),
        description:
          'Website for a Certified Financial Planner in Westchester, NY who helps families plan wealth across generations.',
        technologies: ['WordPress', 'Elementor'],
      },
      {
        name: 'Granite 401(k) Advisors',
        url: 'https://granite401kadvisors.com/',
        image: assetUrl(granitePreview),
        description:
          'Website for independent 401(k) consultants who help employers build better retirement plans.',
        technologies: ['WordPress', 'Elementor'],
      },
      {
        name: 'Deane Retirement',
        url: 'https://deaneretire.com/',
        image: assetUrl(deanePreview),
        description:
          'Website for a fee-only fiduciary advisory team in New Orleans, in practice since 1993.',
        technologies: ['WordPress', 'Elementor'],
      },
    ],
  },
]
