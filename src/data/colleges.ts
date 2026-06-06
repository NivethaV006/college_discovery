export interface PlacementInfo {
  avgPackage: number; // in LPA
  highestPackage: number; // in LPA
  placementRate: number; // percentage
  topRecruiters: string[];
}

export interface CourseInfo {
  id: string;
  name: string;
  duration: string;
  fees: number; // annual fees in INR
  seats: number;
  cutoffRank: number; // Mock cutoff rank (e.g. JEE Main/Advanced rank or CAT percentile)
}

export interface ReviewInfo {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  location: {
    city: string;
    state: string;
  };
  type: 'Engineering' | 'Management' | 'Medical' | 'Arts & Science';
  rating: number;
  fees: number; // average annual fees in INR
  exams: string[];
  placement: PlacementInfo;
  overview: string;
  courses: CourseInfo[];
  reviews: ReviewInfo[];
  logo: string; // Tailwind bg color or emoji for mockup
}

export const collegesData: College[] = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology, Delhi',
    shortName: 'IIT Delhi',
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Engineering',
    rating: 4.8,
    fees: 220000,
    exams: ['JEE Advanced', 'JEE Main'],
    placement: {
      avgPackage: 25.8,
      highestPackage: 120.0,
      placementRate: 97,
      topRecruiters: ['Microsoft', 'Google', 'Goldman Sachs', 'Uber', 'TCS']
    },
    overview: 'Indian Institute of Technology Delhi is a public technical and research university located in Hauz Khas, Delhi, India. It is one of the oldest Indian Institutes of Technology, established in 1961. Dedicated to providing high-quality technical education, IIT Delhi ranks among the top engineering institutes globally and has an active innovation and startup ecosystem.',
    courses: [
      { id: 'iitd-cse', name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 220000, seats: 120, cutoffRank: 115 },
      { id: 'iitd-ece', name: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 220000, seats: 100, cutoffRank: 550 },
      { id: 'iitd-mech', name: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 220000, seats: 90, cutoffRank: 1800 },
      { id: 'iitd-civil', name: 'B.Tech Civil Engineering', duration: '4 Years', fees: 220000, seats: 110, cutoffRank: 3500 }
    ],
    reviews: [
      { id: 'rev-iitd-1', author: 'Aditya Verma', rating: 5, title: 'Outstanding Academics & Campus Life', content: 'IIT Delhi provides a life-changing experience. The professors are top-notch and the competitive environment keeps you on your toes. Placements are unmatched, and technical clubs offer incredible learning opportunities.', date: '2026-03-12' },
      { id: 'rev-iitd-2', author: 'Sneha Gupta', rating: 4, title: 'Incredible Placements, Heavy Workload', content: 'The academic pressure is very high, but it prepares you for the industry. Campus hostels could be renovated, but the overall peer group and brand value make it totally worth it.', date: '2026-04-05' }
    ],
    logo: '🎓'
  },
  {
    id: 'iit-bombay',
    name: 'Indian Institute of Technology, Bombay',
    shortName: 'IIT Bombay',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    type: 'Engineering',
    rating: 4.9,
    fees: 230000,
    exams: ['JEE Advanced', 'JEE Main'],
    placement: {
      avgPackage: 26.5,
      highestPackage: 150.0,
      placementRate: 98,
      topRecruiters: ['Google', 'Apple', 'Tower Research', 'Rubrik', 'Intel']
    },
    overview: 'Established in 1958, IIT Bombay is a premier technical institution situated in Powai, Mumbai. It is globally recognized for its world-class academic programs, pioneering research, and its annual cultural festival, Mood Indigo. The campus is surrounded by the picturesque Powai Lake, offering a serene learning environment.',
    courses: [
      { id: 'iitb-cse', name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 230000, seats: 110, cutoffRank: 60 },
      { id: 'iitb-ece', name: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 230000, seats: 95, cutoffRank: 300 },
      { id: 'iitb-mech', name: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 230000, seats: 85, cutoffRank: 1200 },
      { id: 'iitb-aero', name: 'B.Tech Aerospace Engineering', duration: '4 Years', fees: 230000, seats: 60, cutoffRank: 2100 }
    ],
    reviews: [
      { id: 'rev-iitb-1', author: 'Rahul Shah', rating: 5, title: 'The Dream College', content: 'IIT Bombay is a dream. The research facilities, tech fest (Techfest), and cultural fest (Mood Indigo) are amazing. CSE department has some of the smartest minds in India.', date: '2026-02-18' }
    ],
    logo: '🌊'
  },
  {
    id: 'bits-pilani',
    name: 'Birla Institute of Technology and Science, Pilani',
    shortName: 'BITS Pilani',
    location: { city: 'Pilani', state: 'Rajasthan' },
    type: 'Engineering',
    rating: 4.6,
    fees: 450000,
    exams: ['BITSAT'],
    placement: {
      avgPackage: 19.5,
      highestPackage: 70.0,
      placementRate: 95,
      topRecruiters: ['Microsoft', 'Amazon', 'De Shaw', 'Nvidia', 'Cognizant']
    },
    overview: 'BITS Pilani is a leading private deemed university known for its rigorous academic curriculum, zero-attendance policy, and excellent industry linkage. Founded in 1964, BITS Pilani offers its signature Practice School (internship) program, which gives students direct corporate exposure before graduation.',
    courses: [
      { id: 'bits-cse', name: 'B.E. Computer Science', duration: '4 Years', fees: 450000, seats: 150, cutoffRank: 320 }, // BITSAT Score equivalent or merit rank
      { id: 'bits-ece', name: 'B.E. Electronics & Communication', duration: '4 Years', fees: 450000, seats: 120, cutoffRank: 290 },
      { id: 'bits-mech', name: 'B.E. Mechanical Engineering', duration: '4 Years', fees: 450000, seats: 100, cutoffRank: 220 }
    ],
    reviews: [
      { id: 'rev-bits-1', author: 'Nikhil Sen', rating: 5, title: 'No Attendance Policy is a Blessing!', content: 'The zero-attendance policy allows you to explore coding, sports, or startup ideas. The campus is isolated but has a wonderful culture. Fees are high, but the ROI is solid.', date: '2026-05-10' }
    ],
    logo: '🌵'
  },
  {
    id: 'iim-ahmedabad',
    name: 'Indian Institute of Management, Ahmedabad',
    shortName: 'IIM Ahmedabad',
    location: { city: 'Ahmedabad', state: 'Gujarat' },
    type: 'Management',
    rating: 4.9,
    fees: 1250000,
    exams: ['CAT'],
    placement: {
      avgPackage: 32.8,
      highestPackage: 115.0,
      placementRate: 100,
      topRecruiters: ['McKinsey & Co', 'Boston Consulting Group', 'Bain & Co', 'Goldman Sachs', 'HUL']
    },
    overview: 'IIM Ahmedabad is India’s premier management school. Established in 1961, it is famous for its Case Study Method of learning and the iconic red-brick campus designed by Louis Kahn. IIMA graduates constitute some of the most prominent business leaders, entrepreneurs, and policy-makers in India and abroad.',
    courses: [
      { id: 'iima-pgp', name: 'Post Graduate Programme in Management (MBA)', duration: '2 Years', fees: 1250000, seats: 400, cutoffRank: 99 }, // CAT percentile (e.g. 99%)
      { id: 'iima-fabm', name: 'PGP in Food & Agri-Business Management', duration: '2 Years', fees: 1100000, seats: 50, cutoffRank: 96 }
    ],
    reviews: [
      { id: 'rev-iima-1', author: 'Divya Iyer', rating: 5, title: 'Worshippers of the Case Method', content: 'Extremely intense, highly analytical, and rewarding. The case studies cover real-world business crises. If you make it here, you are pushed to your absolute limits.', date: '2026-01-30' }
    ],
    logo: '🧱'
  },
  {
    id: 'iim-bangalore',
    name: 'Indian Institute of Management, Bangalore',
    shortName: 'IIM Bangalore',
    location: { city: 'Bengaluru', state: 'Karnataka' },
    type: 'Management',
    rating: 4.8,
    fees: 1200000,
    exams: ['CAT'],
    placement: {
      avgPackage: 31.5,
      highestPackage: 95.0,
      placementRate: 100,
      topRecruiters: ['McKinsey & Co', 'Accenture Strategy', 'J.P. Morgan', 'Aditya Birla Group', 'Microsoft']
    },
    overview: 'IIM Bangalore is a top-ranked graduate school of management located in India’s high-tech capital. Nestled inside a lush, 100-acre stone campus, IIMB is a hub of research, academic rigor, and social entrepreneurship, consistently ranking among the best business schools in Asia.',
    courses: [
      { id: 'iimb-pgp', name: 'Post Graduate Programme in Management (MBA)', duration: '2 Years', fees: 1200000, seats: 430, cutoffRank: 98 },
      { id: 'iimb-ba', name: 'PGP in Business Analytics', duration: '2 Years', fees: 1200000, seats: 60, cutoffRank: 97 }
    ],
    reviews: [
      { id: 'rev-iimb-1', author: 'Ravi Ranjan', rating: 5, title: 'Beautiful Stone Campus & Tech Focus', content: 'The green stone campus is serene. Excellent focus on analytics and digital technologies. Placement cells are incredibly efficient and support students in finding their perfect roles.', date: '2026-03-24' }
    ],
    logo: '🏛️'
  },
  {
    id: 'xlri-jamshedpur',
    name: 'XLRI - Xavier School of Management',
    shortName: 'XLRI Jamshedpur',
    location: { city: 'Jamshedpur', state: 'Jharkhand' },
    type: 'Management',
    rating: 4.7,
    fees: 1150000,
    exams: ['XAT'],
    placement: {
      avgPackage: 29.8,
      highestPackage: 78.0,
      placementRate: 100,
      topRecruiters: ['P&G', 'TAS', 'Kearney', 'HUL', 'Uber']
    },
    overview: 'XLRI is India\'s oldest business school, founded in 1949 by Jesuit fathers. It is widely considered the absolute best institute in South Asia for Human Resource Management (HRM) and possesses a highly collaborative, values-driven culture represented by the "XL culture".',
    courses: [
      { id: 'xlri-hr', name: 'PGDM Human Resource Management', duration: '2 Years', fees: 1150000, seats: 180, cutoffRank: 95 }, // XAT percentile
      { id: 'xlri-bm', name: 'PGDM Business Management', duration: '2 Years', fees: 1150000, seats: 180, cutoffRank: 96 }
    ],
    reviews: [
      { id: 'rev-xlri-1', author: 'Amitesh Kumar', rating: 5, title: 'Mecca of HR in India', content: 'The XL culture is legendary. The alumni network is incredibly loyal and helpful. The campus is beautiful and the HR curriculum is the best in the country.', date: '2026-02-10' }
    ],
    logo: '🔥'
  },
  {
    id: 'aiims-delhi',
    name: 'All India Institute of Medical Sciences, Delhi',
    shortName: 'AIIMS Delhi',
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Medical',
    rating: 4.9,
    fees: 1600, // AIIMS fees are extremely low
    exams: ['NEET'],
    placement: {
      avgPackage: 15.0, // Medical placements are usually residency/practice-based
      highestPackage: 35.0,
      placementRate: 99,
      topRecruiters: ['Apollo Hospitals', 'Max Healthcare', 'Fortis', 'AIIMS Residency', 'Medanta']
    },
    overview: 'All India Institute of Medical Sciences, New Delhi is a public hospital and medical research university. Established in 1956, AIIMS Delhi consistently ranks #1 in NIRF Medical rankings. It offers tertiary healthcare, runs advanced research labs, and charges heavily subsidized educational fees.',
    courses: [
      { id: 'aiims-mbbs', name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', duration: '5.5 Years', fees: 1600, seats: 125, cutoffRank: 50 }, // NEET Rank
      { id: 'aiims-bsc-nursing', name: 'B.Sc (Hons) Nursing', duration: '4 Years', fees: 1000, seats: 50, cutoffRank: 800 }
    ],
    reviews: [
      { id: 'rev-aiims-1', author: 'Dr. Karan Bajaj', rating: 5, title: 'Unmatched Clinical Exposure', content: 'You get to see cases that you will only read about in textbooks elsewhere. The exposure is massive and fees are virtually zero. Food is cheap and hostel life is great.', date: '2026-05-01' }
    ],
    logo: '🩺'
  },
  {
    id: 'mamc-delhi',
    name: 'Maulana Azad Medical College',
    shortName: 'MAMC Delhi',
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Medical',
    rating: 4.7,
    fees: 15000,
    exams: ['NEET'],
    placement: {
      avgPackage: 12.0,
      highestPackage: 28.0,
      placementRate: 98,
      topRecruiters: ['Lok Nayak Hospital', 'GB Pant Hospital', 'Max Healthcare', 'Fortis']
    },
    overview: 'Maulana Azad Medical College is a premier medical college in New Delhi affiliated with the University of Delhi. Established in 1959, MAMC is attached to four major hospitals (including Lok Nayak Hospital), providing a sprawling infrastructure and vast patient flow for clinical learning.',
    courses: [
      { id: 'mamc-mbbs', name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', duration: '5.5 Years', fees: 15000, seats: 250, cutoffRank: 85 }
    ],
    reviews: [
      { id: 'rev-mamc-1', author: 'Ananya Roy', rating: 4, title: 'Incredible Patient Flow', content: 'MAMC has the highest patient load. You learn on the go, from day one. Professors are seasoned practitioners. The campus is old but historic and lively.', date: '2026-04-20' }
    ],
    logo: '💉'
  },
  {
    id: 'cmc-vellore',
    name: 'Christian Medical College, Vellore',
    shortName: 'CMC Vellore',
    location: { city: 'Vellore', state: 'Tamil Nadu' },
    type: 'Medical',
    rating: 4.8,
    fees: 52000,
    exams: ['NEET'],
    placement: {
      avgPackage: 10.5,
      highestPackage: 24.0,
      placementRate: 98,
      topRecruiters: ['CMC Residency', 'Apollo Hospitals', 'Mission Hospitals', 'St. Johns']
    },
    overview: 'Christian Medical College Vellore, widely known as CMC Vellore, is a private, minority-run medical school, hospital and research institute. Founded in 1900 by Ida S. Scudder, it is famous for pioneering work in healthcare, rural outreach programs, and medical research in India.',
    courses: [
      { id: 'cmc-mbbs', name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', duration: '5.5 Years', fees: 52000, seats: 100, cutoffRank: 120 }
    ],
    reviews: [
      { id: 'rev-cmc-1', author: 'Thomas Kurien', rating: 5, title: 'Service-Oriented Excellent Medical Training', content: 'CMC focuses heavily on medical ethics and rural service. The training is highly clinical, with a lot of empathy and care integrated. Vellore is a nice campus town.', date: '2026-03-15' }
    ],
    logo: '🏥'
  },
  {
    id: 'miranda-house',
    name: 'Miranda House, University of Delhi',
    shortName: 'Miranda House',
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Arts & Science',
    rating: 4.6,
    fees: 18000,
    exams: ['CUET'],
    placement: {
      avgPackage: 8.5,
      highestPackage: 21.0,
      placementRate: 90,
      topRecruiters: ['De Shaw', 'PwC', 'KPMG', 'EY', 'McKinsey Knowledge Centre']
    },
    overview: 'Miranda House is a distinguished college for women at the University of Delhi. Founded in 1948, it is renowned for its academic excellence, liberal arts programs, and vibrant student societies, regularly ranking first in the NIRF College Category.',
    courses: [
      { id: 'mh-ba-eng', name: 'B.A. (Hons) English', duration: '3 Years', fees: 15000, seats: 80, cutoffRank: 780 }, // CUET score equivalent rank
      { id: 'mh-bsc-chem', name: 'B.Sc (Hons) Chemistry', duration: '3 Years', fees: 19000, seats: 75, cutoffRank: 950 }
    ],
    reviews: [
      { id: 'rev-mh-1', author: 'Meera Nair', rating: 5, title: 'Empowering Environment & Rich Heritage', content: 'Miranda House is more than just an academic college. It is a space that fosters independent thinking, critical analysis, and confidence. Societies are extremely active.', date: '2026-02-28' }
    ],
    logo: '🌸'
  },
  {
    id: 'srcc-delhi',
    name: 'Shri Ram College of Commerce',
    shortName: 'SRCC Delhi',
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Arts & Science',
    rating: 4.8,
    fees: 30000,
    exams: ['CUET'],
    placement: {
      avgPackage: 10.2,
      highestPackage: 35.0,
      placementRate: 95,
      topRecruiters: ['Deutsche Bank', 'Bain & Company', 'McKinsey', 'L.E.K. Consulting', 'Accenture']
    },
    overview: 'Shri Ram College of Commerce is a premier institution for commerce and economics education in India. Established in 1926, SRCC is famous for drawing the absolute top scorers in the country and producing notable alumni in business, finance, and government.',
    courses: [
      { id: 'srcc-bcom', name: 'B.Com (Hons)', duration: '3 Years', fees: 30000, seats: 600, cutoffRank: 100 }, // CUET Rank
      { id: 'srcc-ba-econ', name: 'B.A. (Hons) Economics', duration: '3 Years', fees: 30000, seats: 150, cutoffRank: 180 }
    ],
    reviews: [
      { id: 'rev-srcc-1', author: 'Rohit Aggarwal', rating: 5, title: 'The Hub of Commerce & Finance', content: 'If you want to enter finance or consulting, SRCC is the best place after IITs/IIMs. The placements are amazing, and the peer group is super smart. CUET cutoffs are near-perfect.', date: '2026-05-18' }
    ],
    logo: '📈'
  }
];
