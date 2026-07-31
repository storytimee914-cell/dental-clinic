import { DentalService, Doctor, Testimonial, JourneyStep, AnatomicalPart, BeforeAfterCase } from '../types';

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry & Dental Checkups',
    category: 'preventive',
    shortDesc: 'Comprehensive oral examinations, low-dose digital X-rays, and customized preventive care for Indian families.',
    fullDesc: 'Our thorough wellness exams utilize ultra-low radiation 3D digital imaging to detect micro-cavities early. Includes oral cancer screening, gum health evaluation, and personalized oral hygiene care.',
    iconName: 'ShieldCheck',
    duration: '45 - 60 mins',
    estimatedPrice: '₹1,200 - ₹2,500',
    benefits: ['Early cavity detection', 'Low-dose 3D digital scans', 'Gum disease prevention', 'Includes gentle polish'],
    recommendedFrequency: 'Every 6 Months',
    isPopular: true
  },
  {
    id: 'teeth-cleaning',
    title: 'Ultrasonic Teeth Cleaning & Polishing',
    category: 'preventive',
    shortDesc: 'Gentle ultrasonic tartar and plaque removal paired with tooth enamel fluoride strengthening treatment.',
    fullDesc: 'Experience state-of-the-art airflow ultrasonic cleaning that effortlessly lifts stubborn plaque, chai & paan stains, and tobacco discoloration without sensitive scratching or discomfort.',
    iconName: 'Sparkles',
    duration: '45 mins',
    estimatedPrice: '₹1,800 - ₹3,500',
    benefits: ['Tea/Chai stain removal', 'Long-lasting breath freshness', 'Enamel strengthening', 'Painless ultrasonic technology'],
    recommendedFrequency: 'Every 6 Months',
    isPopular: true
  },
  {
    id: 'cosmetic-whitening',
    title: 'Laser Teeth Whitening & Veneers',
    category: 'cosmetic',
    shortDesc: 'Instant 6-8 shade brightened smile with specialized cold-light laser whitening and ultra-thin ceramic veneers.',
    fullDesc: 'Transform discolored or uneven teeth into a radiant, camera-ready smile. Our cold laser whitening is 100% enamel-safe and includes anti-sensitivity desensitizing gel.',
    iconName: 'Zap',
    duration: '60 mins',
    estimatedPrice: '₹8,500 - ₹18,000',
    benefits: ['Up to 8 shades whiter', 'Long-lasting brilliance', 'Enamel-safe cold laser', 'Zero heat or sensitivity'],
    recommendedFrequency: 'As Needed / Annual Boost',
    isPopular: true
  },
  {
    id: 'dental-implants',
    title: '3D Precision Dental Implants',
    category: 'surgical',
    shortDesc: 'Permanent, natural-looking replacement for missing teeth using computer-guided 3D titanium implants.',
    fullDesc: 'Restore full chewing ability, jawbone health, and natural smile aesthetics with our surgical 3D computer-guided dental implants that look and function like natural teeth.',
    iconName: 'Award',
    duration: '60 - 90 mins',
    estimatedPrice: '₹28,000 - ₹55,000',
    benefits: ['Lifetime warranty available', '99.2% success rate', 'Restores full bite force', 'Prevents jawbone loss'],
    recommendedFrequency: 'Permanent Solution'
  },
  {
    id: 'invisalign-ortho',
    title: 'Clear Aligners & Orthodontics',
    category: 'orthodontics',
    shortDesc: 'Discreet, removable clear aligners to align teeth comfortably without visible metal braces.',
    fullDesc: 'Get a straight, harmonious smile with custom 3D printed clear aligners. Preview your final transformed smile in 3D before starting treatment.',
    iconName: 'Sliders',
    duration: '30 mins per checkup',
    estimatedPrice: '₹45,000 - ₹1,20,000',
    benefits: ['Nearly invisible design', 'Eat all your favorite foods', 'Easy oral hygiene', 'Faster average treatment time'],
    recommendedFrequency: 'Custom Plan (6-18 Months)',
    isPopular: true
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric & Kids Dental Care',
    category: 'preventive',
    shortDesc: 'Warm, fun, and fear-free dental visits designed specifically to give children positive lifelong habits.',
    fullDesc: 'Our friendly pediatric specialists make every visit a pleasant experience. Includes painless fluoride sealants, cavity prevention games, and gentle care tailored for growing smiles.',
    iconName: 'HeartPulse',
    duration: '30 - 45 mins',
    estimatedPrice: '₹1,500 - ₹2,800',
    benefits: ['Child-friendly atmosphere', 'Cavity shield sealants', 'No-fear gentle approach', 'Fun rewards for kids'],
    recommendedFrequency: 'Every 6 Months'
  },
  {
    id: 'emergency-care',
    title: '24/7 Emergency Dental Relief',
    category: 'surgical',
    shortDesc: 'Same-day urgent relief for severe toothaches, chipped teeth, broken crowns, or dental trauma.',
    fullDesc: 'Unexpected dental pain shouldn\'t wait. We reserve priority daily emergency slots with rapid pain management and immediate tooth stabilization.',
    iconName: 'Flame',
    duration: 'Immediate Priority',
    estimatedPrice: 'Varies by emergency',
    benefits: ['Same-day guaranteed slot', 'Instant pain relief', 'On-site digital surgery', 'Sedation available'],
    recommendedFrequency: 'On-Demand Emergency'
  }
];

export const CLINIC_DOCTORS: Doctor[] = [
  {
    id: 'dr-ananya-sharma',
    name: 'Dr. Ananya Sharma, MDS',
    title: 'Lead Cosmetic Dentist & Founder',
    specialty: 'Cosmetic Dentistry & Aesthetic Restorations',
    experienceYears: 16,
    education: 'AIIMS New Delhi & Harvard Dental Fellow',
    bio: 'Dr. Ananya Sharma combines artistic precision with cutting-edge dental technology. She specializes in smile transformations, delicate porcelain veneers, and pain-free laser dentistry.',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813566-88855ce78961?auto=format&fit=crop&q=80&w=600',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu'],
    rating: 4.98,
    reviewCount: 482,
    badge: 'Top Aesthetic Specialist 2026'
  },
  {
    id: 'dr-rajesh-verma',
    name: 'Dr. Rajesh Verma, MDS',
    title: 'Chief Implantologist & Oral Surgeon',
    specialty: '3D Implantology & Reconstructive Surgery',
    experienceYears: 15,
    education: 'Maulana Azad Institute of Dental Sciences, New Delhi',
    bio: 'A pioneer in 3D computer-guided implant surgery in India, Dr. Verma has successfully placed over 5,000 implants with minimal patient discomfort.',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    availableDays: ['Tue', 'Wed', 'Fri', 'Sat'],
    rating: 4.96,
    reviewCount: 394,
    badge: 'Certified Master Implantologist'
  },
  {
    id: 'dr-priya-patel',
    name: 'Dr. Priya Patel, MDS',
    title: 'Pediatric & Orthodontic Lead',
    specialty: 'Preventive Care & Clear Aligners',
    experienceYears: 11,
    education: 'Manipal College of Dental Sciences',
    bio: 'Passionate about gentle family care, Dr. Patel creates relaxing, stress-free experiences for kids and adults alike, making dental visits comfortable and joyful.',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    availableDays: ['Mon', 'Wed', 'Thu', 'Sat'],
    rating: 4.99,
    reviewCount: 512,
    badge: 'Family & Ortho Specialist'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Sunita Rao',
    patientRole: 'Software Architect & Mother • Powai, Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Clear Aligners & Laser Whitening',
    comment: 'I used to be terrified of dental visits due to past bad experiences. Lumida Dental changed everything! The 3D scan showed me exactly how my teeth would look before we even started. Completely pain-free and polite staff!',
    date: '2 days ago',
    verified: true
  },
  {
    id: 'test-2',
    patientName: 'Rajesh Iyer',
    patientRole: 'Executive Director • Hiranandani, Powai',
    patientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Painless Root Canal & Zirconia Crown',
    comment: 'Got a painless single-sitting root canal done by Dr. Ananya. I was amazed that I didn\'t feel any pain even when the anesthesia wore off. Super hygienic setup and world-class digital imaging in Powai.',
    date: '1 week ago',
    verified: true
  },
  {
    id: 'test-3',
    patientName: 'Priya & Aarav Sharma',
    patientRole: 'Teacher & 8-yr Son Aarav • Bandra, Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Pediatric Care & Fluoride Shield',
    comment: 'My 8-year-old son Aarav actually asks when we are going back to Lumida! They have child-friendly cartoon VR headsets, painless numbing gel, and gentle pediatric doctors. Best family dental clinic in Mumbai.',
    date: '2 weeks ago',
    verified: true
  },
  {
    id: 'test-4',
    patientName: 'Vikramaditya Deshmukh',
    patientRole: 'Tech Founder • Indiranagar, Bengaluru / Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: '3D Precision Dental Implant',
    comment: 'Dr. Rajesh Verma placed my titanium implant using 3D guided computer surgery. I felt zero pain during or after the procedure. The crown fits perfectly and I can chew sugarcane and dry fruits without any fear!',
    date: '3 weeks ago',
    verified: true
  },
  {
    id: 'test-5',
    patientName: 'Meera Kulkarni',
    patientRole: 'Fashion Designer & Bride-to-be • Juhu, Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Laser Teeth Whitening & Smile Makeover',
    comment: 'Got my smile makeover done just 10 days before my wedding. The cold-laser whitening lifted all chai and turmeric stains instantly by 7 shades! Everyone complimented my bright camera-ready smile at the reception.',
    date: '1 month ago',
    verified: true
  },
  {
    id: 'test-6',
    patientName: 'Amitabh Sengupta',
    patientRole: 'NRI Financial Consultant • London / Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Full Mouth Rehabilitation & Ceramic Veneers',
    comment: 'As an NRI living in London, I flew down to Mumbai specifically for Lumida Dental after my brother recommended them. The precision of their 3D CAD/CAM veneers is on par with Harley Street clinics at 1/4th the price.',
    date: '1 month ago',
    verified: true
  },
  {
    id: 'test-7',
    patientName: 'Deepika Patel',
    patientRole: 'Medical Researcher • Ghatkopar, Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Ultrasonic Stain Removal & Polish',
    comment: 'The airflow stain removal is magic! Removed all dark tea/chai discoloration from my teeth without any enamel sensitivity. Very transparent pricing in INR with zero hidden consultation charges.',
    date: '2 months ago',
    verified: true
  },
  {
    id: 'test-8',
    patientName: 'Siddharth Menon',
    patientRole: 'Commercial Airline Pilot • Andheri East, Mumbai',
    patientImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    serviceReceived: 'Invisible Clear Aligners',
    comment: 'Being a commercial pilot, I couldn\'t wear traditional metal braces. Lumida\'s 3D clear aligners were invisible during flights. Completed my alignment treatment in just 8 months. Fantastic experience!',
    date: '2 months ago',
    verified: true
  }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: 1,
    title: '3D Digital Consultation',
    subtitle: 'High-Tech Scan & Examination',
    description: 'We capture a comfortable 360° ultra-HD 3D model of your teeth in under 90 seconds without sticky impression molds.',
    iconName: 'Eye',
    duration: '15 Mins',
    highlights: ['Zero messy molds', 'Instant 3D visual preview', 'Low radiation digital safety']
  },
  {
    stepNumber: 2,
    title: 'AI Diagnostic Insights',
    subtitle: 'Transparent & Custom Plan',
    description: 'We map out every tooth with AI precision, identifying microscopic structural needs and discussing options clearly in Indian Rupees.',
    iconName: 'Activity',
    duration: '15 Mins',
    highlights: ['Upfront INR pricing', 'Interactive tooth map', 'Tailored options for your budget']
  },
  {
    stepNumber: 3,
    title: 'Gentle & Guided Care',
    subtitle: 'Maximum Comfort Experience',
    description: 'Relax with noise-canceling headphones, ceiling entertainment screens, and soothing laser therapy.',
    iconName: 'Sparkles',
    duration: '30 - 60 Mins',
    highlights: ['Pain-free numbing technology', 'Laser precision treatment', 'Warm soothing atmosphere']
  },
  {
    stepNumber: 4,
    title: 'Rapid Comfort Recovery',
    subtitle: 'Immediate Protection & Glow',
    description: 'We apply protective mineral sealing and desensitizing serum so you leave with zero post-treatment soreness.',
    iconName: 'ShieldCheck',
    duration: '10 Mins',
    highlights: ['Enamel shield applied', 'Instant post-care instructions', '24/7 recovery helpline']
  },
  {
    stepNumber: 5,
    title: 'A Lifetime of Healthy Smiles',
    subtitle: 'Continuous Preventive Support',
    description: 'Enjoy smart automated checkup reminders, customized hygiene guidance, and ongoing wellness maintenance.',
    iconName: 'Award',
    duration: 'Ongoing Support',
    highlights: ['Custom home-care recommendations', 'Routine checkup tracking', 'Lumida Smile Warranty']
  }
];

export const ANATOMICAL_PARTS: AnatomicalPart[] = [
  {
    id: 'enamel',
    name: 'Porcelain Enamel',
    function: 'The translucent outer protective shell of your tooth, hardest substance in the human body.',
    healthTip: 'Protect enamel by brushing gently with fluoride/hydroxyapatite toothpaste and avoiding acidic drinks or harsh chewing.',
    color: '#06b6d4'
  },
  {
    id: 'dentin',
    name: 'Dentin Support Layer',
    function: 'A yellowish, shock-absorbing layer under enamel containing thousands of microscopic mineral tubes.',
    healthTip: 'Keep dentin sealed to prevent temperature sensitivity to cold kulfi, ice cream, or hot chai.',
    color: '#f59e0b'
  },
  {
    id: 'pulp',
    name: 'Nerve & Pulp Chamber',
    function: 'The vital inner core housing blood vessels and nerve pathways that keep the tooth alive and hydrated.',
    healthTip: 'Routine dental cleanings prevent bacteria from invading pulp tissue and causing deep toothaches.',
    color: '#ef4444'
  },
  {
    id: 'root',
    name: 'Titanium-Anchored Root',
    function: 'Extends deep into the jawbone structure, anchoring the tooth securely during biting pressure.',
    healthTip: 'Healthy gums keep the root securely anchored and shielded from bacterial plaque accumulation.',
    color: '#3b82f6'
  }
];

export const CLINIC_STATS = [
  { value: '18,000+', label: 'Smiles Transformed in India', sub: 'Satisfied patients across all ages' },
  { value: '99.8%', label: 'Patient Approval Rate', sub: 'Based on 1,500+ verified Google reviews' },
  { value: '16+ Yrs', label: 'Clinical Excellence', sub: 'AIIMS & International trained MDS specialists' },
  { value: '100% Pain-Free', label: 'Laser Tech Guarantee', sub: 'Gentle, modern micro-treatments' }
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'whitening-1',
    title: 'Laser Teeth Whitening & Stain Removal',
    category: 'Cosmetic Whitening',
    duration: 'Single 45-Min Session',
    beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=900',
    afterImg: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=900',
    patientInfo: 'Meera K. • Juhu, Mumbai',
    resultMetric: 'Lifted 7 Shades Lighter',
    quote: 'All chai & turmeric stains vanished right before my wedding. The cold laser whitening caused zero sensitivity!',
    doctorName: 'Dr. Ananya Roy (MDS Cosmetic)'
  },
  {
    id: 'aligners-1',
    title: '3D Clear Aligners Transformation',
    category: 'Invisible Aligners',
    duration: '7 Months Treatment',
    beforeImg: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=900',
    afterImg: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=900',
    patientInfo: 'Siddharth M. • Andheri East, Mumbai',
    resultMetric: 'Perfect Alignment Without Braces',
    quote: 'As a pilot, I needed a invisible solution. The aligners were super comfortable and completely transformed my smile!',
    doctorName: 'Dr. Rajesh Verma (MDS Ortho)'
  },
  {
    id: 'veneers-1',
    title: 'CAD/CAM Porcelain Veneers & Smile Makeover',
    category: 'Smile Makeover',
    duration: '2 Appointments',
    beforeImg: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=900',
    afterImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=900',
    patientInfo: 'Sunita R. • Powai, Mumbai',
    resultMetric: '100% Symmetrical Natural Smile',
    quote: 'Closed my front gap and fixed chipped enamel with ultra-thin porcelain veneers. Looks completely natural!',
    doctorName: 'Dr. Ananya Roy & Dr. Vikramaditya'
  },
  {
    id: 'implants-1',
    title: '3D Computer Guided Titanium Implant',
    category: 'Dental Implants',
    duration: 'Guided Single Day Placement',
    beforeImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=900',
    afterImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=900',
    patientInfo: 'Rajesh I. • Hiranandani, Powai',
    resultMetric: 'Restored Full Bite & Natural Crown',
    quote: 'Replaced my missing molar painless 3D guided surgery. I can eat dry fruits and sugarcane with complete confidence now.',
    doctorName: 'Dr. Rajesh Verma (MDS Implantologist)'
  }
];


