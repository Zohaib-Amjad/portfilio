'use client'

import { motion } from 'framer-motion'
import waves from '@/assets/footer/waves.webp'
import wavesSmall from '@/assets/footer/waves-1600.webp'
import wavesMask from '@/assets/footer/waves-mask.png'
import SocialLinks from '@/components/SocialLinks'
import { profile } from '@/data/profile'
import { assetUrl } from '@/lib/assetUrl'

const twitter = profile.socials.find((social) => social.id === 'twitter')

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Education', href: '#education' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Skills', href: '#skills' },
      { label: 'Activity', href: '#activity' },
      { label: 'Resume', href: '#resume' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'LinkedIn', href: profile.linkedin, external: true },
      { label: 'GitHub', href: profile.github, external: true },
      { label: 'Twitter / X', href: twitter.href, external: true },
      { label: 'Email', href: `mailto:${profile.email}` },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="container-shell grid gap-12 pb-12 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:pt-20">
        <div>
          <a href="#home" className="font-display text-2xl font-semibold tracking-[-0.02em] text-heading">
            {profile.name}
          </a>
          <p className="mt-4 max-w-xs text-[15px] leading-7 text-muted">
            Website developer turning ideas into reliable digital products.
          </p>
          <SocialLinks className="mt-7" />
        </div>

        <div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-display text-[15px] font-medium text-heading">{column.title}</p>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="text-[15px] text-muted transition-colors duration-300 hover:text-accent-light"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <p className="mt-12 text-sm text-body/80">
            © {new Date().getFullYear()} {profile.name}.
          </p>
        </div>
      </div>

      <WaveName />
    </footer>
  )
}

// Photo: "Dark ocean wave under overcast sky" by Tim Marshall, Unsplash License
// (unsplash.com/photos/qKlD2QlK-CY), cropped to 2.4 : 1 at 3200px (1600px for phones). waves-mask.png is opaque
// on the water and spray and clear on the sky, so the photo drawn a second time
// through it sits in front of the name.
const VIEW_W = 2000
const VIEW_H = 833

const maskStyle = {
  WebkitMaskImage: `url(${assetUrl(wavesMask)})`,
  maskImage: `url(${assetUrl(wavesMask)})`,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
}

const skyFade = {
  WebkitMaskImage: 'linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.55) 22%, black 42%)',
  maskImage: 'linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.55) 22%, black 42%)',
}

// The name rises out of the water once, when the band scrolls into view.
const band = { hidden: {}, shown: {} }
const nameMotion = {
  hidden: { y: 160, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } },
}

function WaveName() {
  const photo = assetUrl(waves)
  // Phones get the 1600px copy; wide or high-density screens get the 3200px one.
  const photoSet = `${assetUrl(wavesSmall)} 1600w, ${photo} 3200w`

  return (
    <motion.div
      aria-hidden="true"
      variants={band}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      className="relative w-full select-none overflow-hidden"
      style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
    >
      {/* The sky fades out at the top, so the photo melts into the page behind the footer. */}
      <img
        src={photo}
        srcSet={photoSet}
        sizes="100vw"
        alt=""
        data-rain-ignore
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full"
        style={skyFade}
      />

      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="footer-name-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <motion.text
          variants={nameMotion}
          x={VIEW_W / 2}
          y={472}
          textAnchor="middle"
          fill="url(#footer-name-fill)"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 410, letterSpacing: '-0.01em' }}
        >
          ZOHAIB
        </motion.text>
      </svg>

      <img
        src={photo}
        srcSet={photoSet}
        sizes="100vw"
        alt=""
        data-rain-ignore
        draggable={false}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={maskStyle}
      />
    </motion.div>
  )
}
