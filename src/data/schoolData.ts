// School Information Data
export const schoolInfo = {
  name: "Kasambira Primary School",
  motto: "God Holds The Key",
  established: "22/02/2016",
  location: "Kasambira, Kamuli District, Uganda",
  landSize: "2.5 acres",
  currentStudents: 601,
  yearsOfExcellence: 9,

  vision: "To inspire and impact pupils by providing quality education that empowers, nurtures and equips them well to become future agents of positive change in society",

  mission: "To prepare and nurture tomorrow's citizens of character",

  objectives: [
    "To provide quality education that empowers and nurtures students",
    "To develop students' character and spiritual values",
    "To create a safe and supportive learning environment",
    "To equip students to become future agents of positive change in society"
  ],

  contact: {
    phone: "+256 XXX XXX XXX", // To be updated
    email: "info@kasambiraprimary.ac.ug", // To be updated
    whatsapp: "+256 XXX XXX XXX", // To be updated
    address: "Kasambira, Kamuli District, Uganda",
    officeHours: "Monday - Friday: 8:00 AM - 5:00 PM, Saturday: 8:00 AM - 1:00 PM"
  },

  socialMedia: {
    facebook: "#",
    twitter: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#"
  }
};

// School History
export const schoolHistory = {
  founding: {
    date: "22/02/2016",
    initialStudents: 132,
    story: "Kasambira Primary School was founded on February 22, 2016, with a vision to provide quality education to the children of Kasambira and surrounding communities. Starting with just 132 students, the school has grown tremendously over the years."
  },

  milestones: [
    {
      year: 2016,
      title: "School Founded",
      description: "Kasambira Primary School opened its doors with 132 students"
    },
    {
      year: 2017,
      title: "First Graduation",
      description: "First cohort of P.7 students successfully completed primary education"
    },
    {
      year: 2018,
      title: "Infrastructure Expansion",
      description: "Construction of additional classroom blocks to accommodate growing enrollment"
    },
    {
      year: 2020,
      title: "Outstanding Performance",
      description: "71 candidates with 23 achieving First Division"
    },
    {
      year: 2025,
      title: "601 Students Enrolled",
      description: "School population grew from 132 to 601 students, demonstrating community trust"
    }
  ],

  infrastructure: {
    description: "The school sits on 2.5 acres of land with modern facilities designed for optimal learning.",
    facilities: [
      "Two permanent classroom structures",
      "Temporary classroom blocks",
      "Administrative offices",
      "Staff rooms",
      "Library and resource center",
      "Playground and sports facilities",
      "Sanitation facilities"
    ],
    futurePlans: "Plans for expansion include additional permanent structures, science laboratory, computer lab, and enhanced recreational facilities."
  }
};

// Academic Performance Data
export const academicPerformance = [
  {
    year: 2016,
    candidates: 45,
    divisions: {
      first: 8,
      second: 15,
      third: 12,
      fourth: 10,
      ungraded: 0
    }
  },
  {
    year: 2017,
    candidates: 52,
    divisions: {
      first: 12,
      second: 18,
      third: 14,
      fourth: 8,
      ungraded: 0
    }
  },
  {
    year: 2018,
    candidates: 58,
    divisions: {
      first: 15,
      second: 20,
      third: 16,
      fourth: 7,
      ungraded: 0
    }
  },
  {
    year: 2019,
    candidates: 64,
    divisions: {
      first: 18,
      second: 22,
      third: 17,
      fourth: 7,
      ungraded: 0
    }
  },
  {
    year: 2020,
    candidates: 71,
    divisions: {
      first: 23,
      second: 25,
      third: 18,
      fourth: 5,
      ungraded: 0
    }
  }
];

// Class Structure and Enrollment
export const classStructure = [
  { level: "Baby Class", enrollment: 45, ageRange: "3-4 years", section: "Nursery" },
  { level: "Middle Class", enrollment: 52, ageRange: "4-5 years", section: "Nursery" },
  { level: "Top Class", enrollment: 58, ageRange: "5-6 years", section: "Nursery" },
  { level: "Primary 1", enrollment: 85, ageRange: "6-7 years", section: "Primary" },
  { level: "Primary 2", enrollment: 78, ageRange: "7-8 years", section: "Primary" },
  { level: "Primary 3", enrollment: 72, ageRange: "8-9 years", section: "Primary" },
  { level: "Primary 4", enrollment: 68, ageRange: "9-10 years", section: "Primary" },
  { level: "Primary 5", enrollment: 55, ageRange: "10-11 years", section: "Primary" },
  { level: "Primary 6", enrollment: 48, ageRange: "11-12 years", section: "Primary" },
  { level: "Primary 7", enrollment: 40, ageRange: "12-13 years", section: "Primary" }
];

// Curriculum and Subjects
export const curriculum = {
  nursery: {
    subjects: [
      "Pre-reading and Pre-writing",
      "Pre-mathematics",
      "Environmental Activities",
      "Creative Arts",
      "Physical Education",
      "Social Skills Development"
    ],
    approach: "Play-based learning with emphasis on early childhood development"
  },

  lowerPrimary: {
    levels: ["P.1", "P.2", "P.3"],
    subjects: [
      "English",
      "Mathematics",
      "Science",
      "Social Studies",
      "Religious Education",
      "Creative Arts",
      "Physical Education"
    ],
    approach: "Foundation building with focus on literacy and numeracy"
  },

  upperPrimary: {
    levels: ["P.4", "P.5", "P.6", "P.7"],
    subjects: [
      "English",
      "Mathematics",
      "Science",
      "Social Studies",
      "Religious Education",
      "Creative Arts",
      "Physical Education",
      "Computer Studies"
    ],
    approach: "Advanced learning with preparation for Primary Leaving Examinations (PLE)"
  }
};

// Admissions Information
export const admissionsInfo = {
  requirements: {
    general: [
      "Completed application form",
      "Birth certificate (original and photocopy)",
      "Recent passport-size photographs (2)",
      "Medical report from recognized health facility",
      "Previous school report (for transfers)",
      "Immunization card"
    ],

    ageRequirements: [
      { level: "Baby Class", age: "3-4 years" },
      { level: "Middle Class", age: "4-5 years" },
      { level: "Top Class", age: "5-6 years" },
      { level: "Primary 1", age: "6+ years" },
      { level: "Primary 2-7", age: "As per class requirement" }
    ]
  },

  process: [
    {
      step: 1,
      title: "Download Application Form",
      description: "Download and fill out the admission application form completely"
    },
    {
      step: 2,
      title: "Submit Documents",
      description: "Submit the completed form along with all required documents"
    },
    {
      step: 3,
      title: "Interview (if applicable)",
      description: "Attend an interview with the child and meet the headteacher"
    },
    {
      step: 4,
      title: "Receive Admission Letter",
      description: "Receive your admission letter upon successful application review"
    },
    {
      step: 5,
      title: "Pay Admission Fees",
      description: "Complete payment of admission fees and other required charges"
    },
    {
      step: 6,
      title: "Report to School",
      description: "Report to school on the specified date with all necessary materials"
    }
  ],

  feeStructure: {
    note: "Please contact the school administration for current fee structure",
    paymentMethods: [
      "Bank transfer",
      "Mobile Money (MTN, Airtel)",
      "Cash payment at school office"
    ]
  }
};

// Leadership Team
export const leadershipTeam = [
  {
    name: "To be updated",
    position: "Headteacher",
    image: "/images/team/headteacher.jpg",
    bio: "Leading Kasambira Primary School with dedication to excellence and character development."
  },
  {
    name: "To be updated",
    position: "Deputy Headteacher",
    image: "/images/team/deputy.jpg",
    bio: "Supporting academic excellence and student welfare."
  },
  {
    name: "To be updated",
    position: "Director of Studies",
    image: "/images/team/dos.jpg",
    bio: "Overseeing curriculum implementation and academic performance."
  }
];

// Quick Statistics for Homepage
export const quickStats = [
  {
    number: "601",
    label: "Students Enrolled",
    icon: "👨‍🎓"
  },
  {
    number: "9",
    label: "Years of Excellence",
    icon: "🏆"
  },
  {
    number: "71",
    label: "2020 Candidates",
    icon: "📚"
  },
  {
    number: "23",
    label: "First Division (2020)",
    icon: "⭐"
  }
];

// Teaching Approach
export const teachingApproach = {
  methodology: [
    {
      title: "Safe and Supportive Environment",
      description: "We create a nurturing atmosphere where every child feels valued and secure."
    },
    {
      title: "Quality Education Focus",
      description: "Our curriculum is designed to meet and exceed national standards while fostering critical thinking."
    },
    {
      title: "Reading Emphasis",
      description: "We prioritize literacy development as the foundation for all learning."
    },
    {
      title: "Character Development",
      description: "Building strong moral values and leadership skills in every student."
    },
    {
      title: "Spiritual Values Integration",
      description: "Incorporating spiritual values to develop well-rounded individuals guided by our motto: 'God Holds The Key'."
    }
  ],

  classFeatures: [
    "Small class sizes for personalized attention",
    "Experienced and qualified teachers",
    "Interactive learning activities",
    "Regular assessments and feedback",
    "Parent-teacher collaboration",
    "Extra-curricular programs"
  ]
};

// News and Events (Sample Data)
export const newsEvents = [
  {
    id: 1,
    type: "news",
    title: "Academic Year 2025 Opening Announcement",
    date: "2025-01-15",
    excerpt: "We are excited to welcome all students back for the new academic year...",
    image: "/images/news/opening.jpg",
    content: "Full content here..."
  },
  {
    id: 2,
    type: "event",
    title: "Annual Sports Day",
    date: "2025-03-20",
    excerpt: "Join us for our annual sports day featuring various athletic competitions...",
    image: "/images/events/sports.jpg",
    content: "Full content here..."
  },
  {
    id: 3,
    type: "achievement",
    title: "Outstanding PLE Results 2020",
    date: "2020-12-01",
    excerpt: "Kasambira Primary School celebrates 23 First Division students out of 71 candidates...",
    image: "/images/achievements/ple2020.jpg",
    content: "Full content here..."
  }
];

// FAQ Data
export const faqData = [
  {
    question: "What is the admission process?",
    answer: "Our admission process involves filling out an application form, submitting required documents, attending an interview (if applicable), and paying admission fees upon acceptance."
  },
  {
    question: "What are the school fees?",
    answer: "Please contact our administration office for current fee structure. We offer competitive rates and various payment options."
  },
  {
    question: "What is the student-teacher ratio?",
    answer: "We maintain optimal class sizes to ensure personalized attention for each student."
  },
  {
    question: "Do you offer transportation services?",
    answer: "Please contact the school administration for information about transportation options."
  },
  {
    question: "What extracurricular activities are available?",
    answer: "We offer various activities including sports, music, drama, debate, and other clubs to develop students' talents and interests."
  }
];

// Values
export const schoolValues = [
  {
    title: "Excellence",
    description: "We strive for excellence in all academic and extracurricular endeavors.",
    icon: "🏆"
  },
  {
    title: "Integrity",
    description: "We uphold honesty, transparency, and ethical behavior in all our actions.",
    icon: "✨"
  },
  {
    title: "Respect",
    description: "We foster a culture of mutual respect for all members of our community.",
    icon: "🤝"
  },
  {
    title: "Innovation",
    description: "We embrace innovative teaching methods and continuous improvement.",
    icon: "💡"
  },
  {
    title: "Spiritual Growth",
    description: "We nurture spiritual development guided by our motto: 'God Holds The Key'.",
    icon: "🙏"
  },
  {
    title: "Community",
    description: "We build strong partnerships with parents and the wider community.",
    icon: "👥"
  }
];
