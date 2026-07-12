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
  GraduationCap,
  Stethoscope,
  Megaphone,
  Wrench,
  Rocket,
  Store,
  HeartPulse,
  Accessibility,
  LifeBuoy,
  Utensils,
  Scale,
  ShieldAlert,
  Building2,
  Droplets,
  Landmark,
  Gavel,
  UserCheck,
  TreePine,
  Activity,
  Network,
  Tent,
  Brain,
  Laptop,
} from 'lucide-react'

import logo from '../assets/logo.png'

// Team: Board of Trustees
import rejoiceEhijie from '../assets/team/rejoice-ehijie.jpg'
import benedictaAwelewa from '../assets/team/benedicta-awelewa.jpg'
import mariamMartin from '../assets/team/mariam-martin.jpg'
import matinalEdiale from '../assets/team/matinal-ediale.jpg'
import promiseElimimian from '../assets/team/promise-elimimian.jpg'
// Team: Working Committee
import traceyMalchus from '../assets/team/tracey-malchus.jpg'
import giftLawrence from '../assets/team/gift-lawrence.jpg'
import blessingRabi from '../assets/team/blessing-rabi.jpg'
import blessingOdiagbe from '../assets/team/blessing-odiagbe.jpg'
// Members
import member1 from '../assets/team/member-1.jpg'
import member2 from '../assets/team/member-2.jpg'
import member3 from '../assets/team/member-3.jpg'

// Gallery
import g01 from '../assets/gallery/gallery-01.jpg'
import g02 from '../assets/gallery/gallery-02.jpg'
import g03 from '../assets/gallery/gallery-03.jpg'
import g04 from '../assets/gallery/gallery-04.jpg'
import g05 from '../assets/gallery/gallery-05.jpg'
import g07 from '../assets/gallery/gallery-07.jpg'
import g08 from '../assets/gallery/gallery-08.jpg'
import g09 from '../assets/gallery/gallery-09.jpg'
import g10 from '../assets/gallery/gallery-10.jpg'
import g11 from '../assets/gallery/gallery-11.jpg'
import g12 from '../assets/gallery/gallery-12.jpg'
import g13 from '../assets/gallery/gallery-13.jpg'
import g14 from '../assets/gallery/gallery-14.jpg'
import g15 from '../assets/gallery/gallery-15.jpg'
import g16 from '../assets/gallery/gallery-16.jpg'
import g17 from '../assets/gallery/gallery-17.jpg'
import g18 from '../assets/gallery/gallery-18.jpg'

export const org = {
  name: 'Prudent Edo Women Development Initiative',
  shortName: 'PEWDI',
  rc: 'RC 9373266',
  motto: 'Joy of Many Generations',
  mottoTagline:
    'Building hope, dignity and lasting change, one life, one family, one community at a time.',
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
  image: string
}

const programsBase: Omit<ProgramItem, 'image'>[] = [
  {
    title: 'Women Empowerment',
    summary: 'Helping women rise, thrive and lead.',
    description:
      "We equip women with the confidence, resources and opportunities to overcome hardship and build brighter futures. From mentorship to economic support, we help every woman reach her full potential.",
    icon: HeartHandshake,
  },
  {
    title: 'Widow Support and Empowerment',
    summary: 'Standing with widows in dignity.',
    description:
      'We provide widows with welfare, counselling and livelihood support so they can rebuild their lives with security and hope. Our goal is to ensure no widow faces life alone.',
    icon: HandHelping,
  },
  {
    title: 'Child Protection and Development',
    summary: 'Safe, nurtured and thriving children.',
    description:
      'We safeguard children from abuse, neglect and exploitation while nurturing their growth and wellbeing. Every child deserves protection, care and the chance to develop fully.',
    icon: Baby,
  },
  {
    title: 'Education Support and Scholarship Programs',
    summary: 'Opening doors through learning.',
    description:
      'We provide scholarships, learning materials and educational support to children and young people in need. Education is one of the most powerful tools for breaking the cycle of poverty.',
    icon: GraduationCap,
  },
  {
    title: 'Skills Acquisition and Vocational Training',
    summary: 'Practical skills for self-reliance.',
    description:
      'We deliver hands-on vocational training that turns talent into a trade. Participants gain marketable skills that lead to jobs, small businesses and financial independence.',
    icon: Wrench,
  },
  {
    title: 'Youth Empowerment and Leadership Development',
    summary: 'Raising the next generation of leaders.',
    description:
      'We invest in young people through leadership training, mentorship and personal development. By building character and capacity, we prepare youth to lead positive change.',
    icon: Rocket,
  },
  {
    title: 'Economic Empowerment and Entrepreneurship Support',
    summary: 'Building businesses and livelihoods.',
    description:
      'We support aspiring entrepreneurs with training, guidance and start-up assistance for small enterprises. Stronger livelihoods help families become self-sustaining and resilient.',
    icon: Store,
  },
  {
    title: 'Healthcare Outreach and Medical Assistance',
    summary: 'Bringing care to those in need.',
    description:
      'We organise health outreaches and medical assistance for underserved communities. From screenings to treatment support, we help people access the care they deserve.',
    icon: Stethoscope,
  },
  {
    title: 'Maternal and Child Health Programs',
    summary: 'Healthy mothers, healthy children.',
    description:
      'We promote safe motherhood and child wellbeing through health education, antenatal awareness and support. Our programmes help mothers and babies get the best possible start.',
    icon: HeartPulse,
  },
  {
    title: 'Support for Persons with Disabilities (PWDs)',
    summary: 'Inclusion, access and opportunity for all.',
    description:
      'We champion the rights and inclusion of persons with disabilities through advocacy, support and access to opportunity. We work to remove barriers so everyone can participate fully.',
    icon: Accessibility,
  },
  {
    title: 'Elderly Care and Welfare Support',
    summary: 'Honouring and caring for our elders.',
    description:
      'We provide the elderly with welfare, companionship and practical care. Those who have given so much deserve to age with dignity, comfort and respect.',
    icon: HandHeart,
  },
  {
    title: 'Humanitarian Relief and Emergency Response',
    summary: 'Rapid help in times of crisis.',
    description:
      'We respond to emergencies with timely relief for affected families and communities. When disaster strikes, we deliver essential support to those who need it most.',
    icon: LifeBuoy,
  },
  {
    title: 'Food and Nutrition Support for Vulnerable Families',
    summary: 'Nourishing families in need.',
    description:
      'We distribute food and nutrition support to vulnerable families facing hunger and hardship. Good nutrition is the foundation of health, learning and hope.',
    icon: Utensils,
  },
  {
    title: "Gender Equality and Women's Rights Advocacy",
    summary: 'Equal rights and opportunities for women.',
    description:
      'We advocate for gender equality and the protection of women at every level. Through awareness and action, we push for a fairer, more inclusive society.',
    icon: Scale,
  },
  {
    title: 'Prevention of Gender-Based Violence (GBV)',
    summary: 'Ending violence, protecting the vulnerable.',
    description:
      'We work to prevent gender-based violence through education, advocacy and survivor support. Everyone has the right to live free from fear and harm.',
    icon: ShieldAlert,
  },
  {
    title: 'Peacebuilding and Conflict Resolution Initiatives',
    summary: 'Fostering unity and lasting peace.',
    description:
      'We promote dialogue, reconciliation and conflict resolution within communities. Peaceful, united communities are the foundation of sustainable development.',
    icon: Handshake,
  },
  {
    title: 'Community Development Projects',
    summary: 'Building stronger communities together.',
    description:
      'We partner with communities to deliver projects that improve local infrastructure, services and quality of life. Development works best when communities lead the way.',
    icon: Building2,
  },
  {
    title: 'Water, Sanitation, and Hygiene (WASH) Awareness',
    summary: 'Clean water and healthy habits.',
    description:
      'We raise awareness of safe water, sanitation and hygiene practices that protect health. Simple WASH knowledge prevents disease and saves lives.',
    icon: Droplets,
  },
  {
    title: 'Civic Education and Good Governance Advocacy',
    summary: 'Empowering informed, active citizens.',
    description:
      'We promote civic education and good governance so citizens understand their rights and can hold institutions accountable. Informed communities build stronger democracies.',
    icon: Landmark,
  },
  {
    title: 'Human Rights Awareness and Legal Support',
    summary: 'Defending dignity and justice.',
    description:
      'We raise awareness of human rights and connect vulnerable people with legal support. Everyone deserves to know their rights and access justice.',
    icon: Gavel,
  },
  {
    title: 'Mentorship and Personal Development Programs',
    summary: 'Guidance for growth and purpose.',
    description:
      'We pair individuals with mentors and provide personal development opportunities that build confidence and skills. Guidance today shapes stronger leaders tomorrow.',
    icon: UserCheck,
  },
  {
    title: 'Environmental Sustainability and Climate Action Awareness',
    summary: 'Protecting our planet and future.',
    description:
      'We raise awareness of environmental sustainability and climate action within communities. Caring for the environment safeguards the wellbeing of generations to come.',
    icon: TreePine,
  },
  {
    title: 'Community Health Awareness Campaigns',
    summary: 'Prevention through knowledge.',
    description:
      'We run health awareness campaigns that promote healthy living and disease prevention. Informed communities make healthier choices for themselves and their families.',
    icon: Activity,
  },
  {
    title: 'Orphan and Vulnerable Children (OVC) Support',
    summary: 'Love and support for every child.',
    description:
      'We provide care, education and support to orphans and vulnerable children. No child should grow up without love, security and opportunity.',
    icon: Users,
  },
  {
    title: 'Partnership and Capacity Building for Community Organizations',
    summary: 'Strengthening those who serve.',
    description:
      'We build the capacity of community organisations through training, resources and partnership. Stronger local organisations create wider, deeper impact.',
    icon: Network,
  },
  {
    title: 'Advocacy for Social Inclusion and Equal Opportunities',
    summary: 'Leaving no one behind.',
    description:
      'We advocate for social inclusion and equal opportunities for marginalised groups. A just society is one where everyone belongs and can thrive.',
    icon: PersonStanding,
  },
  {
    title: 'Relief Support for Internally Displaced Persons (IDPs)',
    summary: 'Hope for the displaced.',
    description:
      'We provide relief and support to internally displaced persons and vulnerable communities. In their most difficult moments, we help restore stability and dignity.',
    icon: Tent,
  },
  {
    title: 'Mental Health and Psychosocial Support',
    summary: 'Caring for mind and spirit.',
    description:
      'We offer mental health awareness and psychosocial support to those coping with trauma and stress. Emotional wellbeing is essential to whole-person healing.',
    icon: Brain,
  },
  {
    title: 'Digital Literacy and ICT Skills Training',
    summary: 'Skills for the digital age.',
    description:
      "We equip women and young people with digital literacy and ICT skills for today's world. Technology opens new doors to education, work and opportunity.",
    icon: Laptop,
  },
  {
    title: 'Community Outreach and Volunteer Development',
    summary: 'Serving communities, growing volunteers.',
    description:
      'We reach communities through outreach while developing a passionate network of volunteers. Together, compassionate people create lasting change.',
    icon: Megaphone,
  },
]

// Program cards use real photos. Images are drawn from the gallery pool and
// cycle across the programmes so every card is illustrated.
const programImagePool = [
  g01, g02, g03, g04, g05, g07, g08, g09, g10, g11, g12, g13, g14, g15, g16, g17, g18,
]

export const programs: ProgramItem[] = programsBase.map((p, i) => ({
  ...p,
  image: programImagePool[i % programImagePool.length],
}))

// Who we serve: an honest reflection of the organisation's focus (from the profile).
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
  { value: '30', label: 'Programmes across our focus areas' },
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

// Members. Names can be filled in later; cards show a "Member" label until then.
export const members: TeamMember[] = [
  { name: '', role: 'Member', photo: member1 },
  { name: '', role: 'Member', photo: member2 },
  { name: '', role: 'Member', photo: member3 },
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
    images: [g01, g02, g03, g04, g05],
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
  {
    title: 'Skills Acquisition & Empowerment',
    caption:
      'Start-up packs, tools and equipment helping women build sustainable livelihoods and businesses.',
    images: [g16, g17, g18],
  },
]

export const allGalleryImages: string[] = galleryGroups.flatMap((g) => g.images)

// A few standout images reused across the site (homepage + page hero backgrounds).
export const featuredImages = {
  hero: g08,
  about: g02,
  cta: g05,
  aboutHero: g14,
  programs: g10,
  leadership: g11,
  gallery: g13,
  getInvolved: g07,
  contact: g03,
  faq: g05,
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
  { label: 'Events', to: '/events' },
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
      'Lend your voice to our cause. Help raise awareness of the challenges facing vulnerable women, children and communities, and champion their rights.',
    icon: Megaphone,
    cta: 'Raise your voice',
    to: '/get-involved',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: 'What is Prudent Edo Women Development Initiative?',
    answer:
      'We are a non-profit, non-governmental organisation dedicated to restoring hope and dignity to vulnerable women, children, widows, the elderly and disadvantaged communities across Nigeria.',
  },
  {
    question: 'Who do you serve?',
    answer:
      'We serve wounded and abused women, children, widows, the elderly, persons with disabilities and less privileged families, especially within Abuja and surrounding communities.',
  },
  {
    question: 'Are you a registered organisation?',
    answer:
      'Yes. We are a duly registered non-profit with registration number RC 9373266.',
  },
  {
    question: 'How can I get involved?',
    answer:
      'You can volunteer your time and skills, partner with us as an organisation, or advocate for our cause. Visit our Get Involved page to register your interest.',
  },
  {
    question: 'Do you accept volunteers?',
    answer:
      'Absolutely. We welcome compassionate volunteers from all backgrounds. Share your interest through our Get Involved page and we will reach out to you.',
  },
  {
    question: 'Where are you located?',
    answer:
      'Our office is at Sentosa Park, Apo Legislative Quarters, Zone A, AMAC, Abuja. You can reach us by phone or email at any time.',
  },
  {
    question: 'How can my organisation partner with you?',
    answer:
      'We collaborate with government agencies, development partners and community organisations. Contact us and let us explore how we can create impact together.',
  },
]
