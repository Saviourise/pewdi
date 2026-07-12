import type { LucideIcon } from 'lucide-react'
import {
  Heart,
  ShieldCheck,
  PersonStanding,
  TrendingUp,
  Award,
  Users,
  Handshake,
  HandHeart,
  Leaf,
  HeartHandshake,
  Baby,
  HandHelping,
  Package,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Megaphone,
} from 'lucide-react'

import logo from '../assets/logo.png'

// Team — Board of Trustees
import rejoiceEhijie from '../assets/team/rejoice-ehijie.jpg'
import benedictaAwelewa from '../assets/team/benedicta-awelewa.jpg'
import mariamMartin from '../assets/team/mariam-martin.jpg'
import matinalEdiale from '../assets/team/matinal-ediale.jpg'
import promiseElimimian from '../assets/team/promise-elimimian.jpg'
// Team — Working Committee
import traceyMalchus from '../assets/team/tracey-malchus.jpg'
import giftLawrence from '../assets/team/gift-lawrence.jpg'
import blessingRabi from '../assets/team/blessing-rabi.jpg'
import blessingOdiagbe from '../assets/team/blessing-odiagbe.jpg'

// Gallery
import g01 from '../assets/gallery/gallery-01.jpg'
import g02 from '../assets/gallery/gallery-02.jpg'
import g03 from '../assets/gallery/gallery-03.jpg'
import g04 from '../assets/gallery/gallery-04.jpg'
import g05 from '../assets/gallery/gallery-05.jpg'
import g06 from '../assets/gallery/gallery-06.jpg'
import g07 from '../assets/gallery/gallery-07.jpg'
import g08 from '../assets/gallery/gallery-08.jpg'
import g09 from '../assets/gallery/gallery-09.jpg'
import g10 from '../assets/gallery/gallery-10.jpg'
import g11 from '../assets/gallery/gallery-11.jpg'
import g12 from '../assets/gallery/gallery-12.jpg'
import g13 from '../assets/gallery/gallery-13.jpg'
import g14 from '../assets/gallery/gallery-14.jpg'
import g15 from '../assets/gallery/gallery-15.jpg'

export const org = {
  name: 'Prudent Edo Women Development Initiative',
  shortName: 'PEWDI',
  rc: 'RC 9373266',
  motto: 'Joy of Many Generations',
  mottoTagline:
    'Building hope, dignity and lasting change — one life, one family, one community at a time.',
  tagline: 'Restoring hope, empowering women, building communities.',
  email: 'edoalive@gmail.com',
  phones: ['07062357637', '08131844891', '08036079833'],
  address: 'Sentosa Park, Apo Legislative Quarters, Zone A, AMAC, Abuja',
  addressShort: 'AMAC, Abuja, Nigeria',
  logo,
}

export const about = {
  paragraphs: [
    'Prudent Edo Women Development Initiative is a non-profit, non-governmental organization dedicated to improving the lives of vulnerable individuals and communities. We work to restore hope and dignity to wounded and abused women, protect the rights of children, support widows and the elderly, provide humanitarian assistance to the less privileged, and promote education, healthcare, and sustainable livelihoods.',
    'Through advocacy, awareness campaigns, skills development, community engagement, health interventions, peacebuilding initiatives, and strategic partnerships, we strive to create lasting social change and build resilient communities where everyone has the opportunity to thrive.',
  ],
}

export const vision = {
  statement:
    'To create a just, compassionate, and inclusive society where every woman, child, widow, elderly person, and vulnerable individual lives with dignity, equal opportunity, security, and the ability to achieve their full potential.',
  highlight:
    'Dignity, equal opportunity and full potential for every woman and child.',
}

export const mission = {
  statement:
    'To empower vulnerable women, children, widows, the elderly, persons with disabilities, and disadvantaged communities through advocacy, education, healthcare support, humanitarian services, skills acquisition, economic empowerment, and community development initiatives. We are committed to promoting human rights, gender equality, child protection, peacebuilding, good governance, and sustainable development through partnerships, innovation, and community participation.',
}

export interface ValueItem {
  title: string
  description: string
  icon: LucideIcon
}

export const coreValues: ValueItem[] = [
  {
    title: 'Compassion',
    description: 'We serve with empathy, love, and respect for every individual.',
    icon: Heart,
  },
  {
    title: 'Integrity',
    description:
      'We uphold honesty, transparency, and accountability in all our activities.',
    icon: ShieldCheck,
  },
  {
    title: 'Human Dignity',
    description:
      'We believe every person deserves respect, protection, and equal opportunities.',
    icon: PersonStanding,
  },
  {
    title: 'Empowerment',
    description:
      'We equip individuals and communities with the knowledge, skills, and resources to become self-reliant.',
    icon: TrendingUp,
  },
  {
    title: 'Excellence',
    description:
      'We pursue quality, professionalism, and continuous improvement in our work.',
    icon: Award,
  },
  {
    title: 'Inclusion',
    description: 'We embrace diversity and ensure that no one is left behind.',
    icon: Users,
  },
  {
    title: 'Collaboration',
    description:
      'We work with communities, government agencies, development partners, and other stakeholders to maximize our impact.',
    icon: Handshake,
  },
  {
    title: 'Service',
    description:
      'We are committed to selfless service that transforms lives and communities.',
    icon: HandHeart,
  },
  {
    title: 'Sustainability',
    description:
      'We promote solutions that create lasting social and economic impact.',
    icon: Leaf,
  },
]

export interface ProgramItem {
  title: string
  summary: string
  description: string
  icon: LucideIcon
}

export const programs: ProgramItem[] = [
  {
    title: 'Women Empowerment & Restoration',
    summary: 'Restoring hope and dignity to wounded and abused women.',
    description:
      'We walk with women who have experienced abuse, hardship or loss — offering counselling, safe spaces, mentorship and a supportive community. Through economic empowerment and reintegration, we help each woman rebuild her confidence, her livelihood and her future.',
    icon: HeartHandshake,
  },
  {
    title: 'Child Protection & Rights',
    summary: 'Protecting the rights and futures of every child.',
    description:
      'We safeguard children from abuse, neglect and exploitation, advocate for their rights, and open doors to education and care. Every child deserves protection, opportunity and the chance to grow up safe and cherished.',
    icon: Baby,
  },
  {
    title: 'Widows & Elderly Support',
    summary: 'Care and dignity for widows and the elderly.',
    description:
      'We stand beside widows and the elderly with welfare support, companionship and practical assistance — ensuring that those who have given so much are treated with the respect, security and dignity they deserve.',
    icon: HandHelping,
  },
  {
    title: 'Humanitarian Assistance & Relief',
    summary: 'Meeting urgent needs for the less privileged.',
    description:
      'We provide food, essential relief materials and emergency support to families and communities facing hardship, reaching the most vulnerable with timely, compassionate help when it matters most.',
    icon: Package,
  },
  {
    title: 'Education & Scholarships',
    summary: 'Opening doors through learning.',
    description:
      'We promote access to quality education through scholarships, learning materials, mentorship and awareness — because education is one of the most powerful tools for breaking the cycle of poverty.',
    icon: GraduationCap,
  },
  {
    title: 'Healthcare & Health Interventions',
    summary: 'Healthier women, children and communities.',
    description:
      'We deliver health outreaches, awareness campaigns and medical support that improve wellbeing, promote preventive care and connect underserved communities with the health services they need.',
    icon: Stethoscope,
  },
  {
    title: 'Skills Acquisition & Economic Empowerment',
    summary: 'Building self-reliance and sustainable livelihoods.',
    description:
      'Through vocational training, skills development and support for small enterprises, we equip women and young people with the tools to earn a living, achieve financial independence and lift their families.',
    icon: Briefcase,
  },
  {
    title: 'Advocacy & Awareness Campaigns',
    summary: 'Championing human rights and gender equality.',
    description:
      'We raise our voice for the voiceless — advancing human rights, gender equality and child protection through advocacy, community awareness and partnerships that drive lasting social change.',
    icon: Megaphone,
  },
  {
    title: 'Peacebuilding & Community Development',
    summary: 'Strong, resilient and united communities.',
    description:
      'We invest in peacebuilding, community engagement and sustainable development — bringing people together to solve shared challenges and build communities where everyone has the opportunity to thrive.',
    icon: Handshake,
  },
]

// Who we serve — honest reflection of the organisation's focus (from the profile).
export interface AudienceItem {
  label: string
  description: string
  icon: LucideIcon
}

export const audiences: AudienceItem[] = [
  {
    label: 'Women',
    description: 'Restoring hope and dignity to wounded and vulnerable women.',
    icon: HeartHandshake,
  },
  {
    label: 'Children',
    description: 'Protecting the rights and futures of every child.',
    icon: Baby,
  },
  {
    label: 'Widows & Elderly',
    description: 'Supporting those who need care, companionship and dignity.',
    icon: HandHelping,
  },
  {
    label: 'Communities',
    description: 'Building resilient communities where everyone can thrive.',
    icon: Users,
  },
]

// NOTE: These figures are editable placeholders for the organisation to
// update with verified data. They are illustrative and should be replaced
// with actual programme numbers before publishing publicly.
export interface StatItem {
  value: string
  label: string
}

export const stats: StatItem[] = [
  { value: '9', label: 'Core values that guide our work' },
  { value: '9', label: 'Programmes across our focus areas' },
  { value: '15+', label: 'Community outreaches & activities' },
  { value: '100s', label: 'Lives touched across communities' },
]

export interface TeamMember {
  name: string
  role: string
  photo: string
}

export const boardOfTrustees: TeamMember[] = [
  { name: 'Pst. Mrs. Rejoice Ehijie', role: 'Chairman, Board of Trustees', photo: rejoiceEhijie },
  { name: 'Mrs. Benedicta Awelewa', role: 'Board of Trustees', photo: benedictaAwelewa },
  { name: 'Mrs. Mariam Martin', role: 'Board of Trustees', photo: mariamMartin },
  { name: 'Mrs. Matinal Ediale', role: 'Board of Trustees', photo: matinalEdiale },
  { name: 'Mrs. Promise Elimimian', role: 'Board of Trustees', photo: promiseElimimian },
]

export const workingCommittee: TeamMember[] = [
  { name: 'Pastor Mrs. Tracey E. Malchus', role: 'Working Committee', photo: traceyMalchus },
  { name: 'Mrs. Gift Elejo Lawrence', role: 'Working Committee', photo: giftLawrence },
  { name: 'Mrs. Blessing Amahon Rabi', role: 'Working Committee', photo: blessingRabi },
  { name: 'Mrs. Blessing Odiagbe', role: 'Working Committee', photo: blessingOdiagbe },
]

export interface GalleryGroup {
  title: string
  caption: string
  images: string[]
}

export const galleryGroups: GalleryGroup[] = [
  {
    title: 'Building a Legacy of Impact',
    caption: 'Moments from our outreach, empowerment and community programmes.',
    images: [g01, g02, g03, g04, g05, g06],
  },
  {
    title: 'Transforming Ideas Into Action',
    caption: 'A snapshot of our journey serving women, children and families.',
    images: [g07, g08, g09, g10, g11, g12],
  },
  {
    title: 'Empowering Progress',
    caption: 'Highlights of our recent work across communities.',
    images: [g13, g14, g15],
  },
]

export const allGalleryImages: string[] = galleryGroups.flatMap((g) => g.images)

// A few standout images reused on the homepage.
export const featuredImages = {
  hero: g08,
  about: g02,
  cta: g06,
}

export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'What We Do', to: '/programs' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Contact', to: '/contact' },
]

export interface InvolvementOption {
  title: string
  description: string
  icon: LucideIcon
  cta: string
  to: string
}

export const involvementOptions: InvolvementOption[] = [
  {
    title: 'Volunteer',
    description:
      'Share your time, skills and compassion. Join our team on the ground and help us reach more women, children and families in need across our communities.',
    icon: Users,
    cta: 'Join our team',
    to: '/get-involved',
  },
  {
    title: 'Partner',
    description:
      'Government agencies, organisations and development partners multiply our impact. Partner with us to build stronger, healthier and more resilient communities.',
    icon: Handshake,
    cta: 'Partner with us',
    to: '/get-involved',
  },
  {
    title: 'Advocate',
    description:
      'Lend your voice to our cause. Help raise awareness of the challenges facing vulnerable women, children and communities — and champion their rights.',
    icon: Megaphone,
    cta: 'Raise your voice',
    to: '/get-involved',
  },
]
