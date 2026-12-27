import hofglobalPreview from '@/assets/projects/hofglobal.webp'
import neurostarPreview from '@/assets/projects/neurostar.webp'
import centerpeakPreview from '@/assets/projects/centerpeak.webp'
import hofpackPreview from '@/assets/projects/hofpack.jpg'
import hofmigrationPreview from '@/assets/projects/hofmigration.jpg'
import getinternetmatchPreview from '@/assets/projects/getinternetmatch.jpg'
import { assetUrl } from '@/lib/assetUrl'

export const projects = [
  {
    number: '01',
    title: 'HOF Global',
    tagline: 'IT, BPO & tech recruitment',
    description:
      'Company website for HOF Global — IT solutions, BPO, and tech recruitment under one roof. Built and iterated on as part of my full-stack role there.',
    technologies: ['Next.js', 'React', 'Tailwind'],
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
    technologies: ['Next.js'],
    liveUrl: 'https://hofpack.com/',
    image: assetUrl(hofpackPreview),
  },
  {
    number: '03',
    title: 'HOF Migration',
    tagline: 'Dubai immigration consultancy',
    description:
      'Bilingual English and Arabic site for a Dubai immigration consultancy — visa and residency services for Canada, Australia and the USA, with free consultation booking.',
    technologies: ['Next.js'],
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
      'Pixel-perfect business and financial websites delivered with Elementor, including Center Peak FS, LEWM LLC, Upgrow, and related client builds.',
    technologies: ['WordPress', 'Elementor', 'CSS', 'JavaScript'],
    liveUrl: 'https://centerpeakfs.com/',
    image: assetUrl(centerpeakPreview),
  },
]
