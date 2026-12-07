export interface IgmProject {
  title: string;
  category: string;
  description: string;
  screenshot: string;
}

export interface TexAgsItem {
  title: string;
  type: 'Photo Gallery' | 'Written Story';
  sport: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  url?: string;
}

export const siteConfig = {
  name: 'Justin Oster',
  domain: 'justinoster.com',
  title: 'Justin Oster — Golf Media, Sports Media Production & Web Project Management',
  description:
    'Portfolio and resume of Justin Oster — Texas A&M Sport Management graduate, Web Project Manager at Impact Group Marketing, former TexAgs editor & producer, and founder of Golf Field Book.',
  eyebrow: 'Golf Media • Sports Media Production • Web Project Management',
  headline: 'Building interactive stories, websites, and digital media in the golf world.',
  bio: 'Texas A&M Sport Management graduate and detail-driven Web Project Manager with a background in sports media at TexAgs and multi-project web delivery at Impact Group Marketing — now creating interactive visual journalism, maps, and essays at Golf Field Book.',
  location: 'Santa Fe, NM',
  personalEmail: 'justinoster12@gmail.com',
  gfbEmail: 'justin@golffieldbook.com',
  web3formsKey: '63a8cb80-b012-4885-95e0-2388e64810af',
  portraitPhoto: '/images/justin-portrait.jpg',
  portraitCaption: 'Swilcan Bridge • St Andrews, Scotland',
  gfbBackdropPhoto: '/images/st-andrews-sunset.jpg',

  socials: {
    twitter: 'https://x.com/oster_justin',
    linkedin: 'https://www.linkedin.com/in/justinoster/',
    gfbTwitter: 'https://x.com/golffieldbook',
    gfbApp: 'https://golffieldbook.com',
    gfbSubstack: 'https://golffieldbook.substack.com',
  },

  golfFieldBook: {
    tagline: 'Visual journalism for golf’s deepest rabbit holes.',
    intro:
      'Interactive essays, maps, and visual deep dives into golf history, course architecture, and the majors — published independently at golffieldbook.com alongside Field Notes on Substack.',
    featuredSurvey: {
      badge: 'Interactive Survey',
      label: 'Survey #1',
      title: 'Mapping the Majors',
      url: 'https://golffieldbook.com/stories/mapping-the-majors',
      description:
        'Turning golf history and course architecture into interactive stories you can explore — starting with three interactive maps charting every rotating host venue of the U.S. Open (53 sites), The Open Championship (14 sites), and the PGA Championship (75 sites).',
      highlights: [
        'Clickable venue pins with founding years, architects of record, host counts & yardages',
        'Interactive filters (Private, Public, 5+ Time Hosts) and regional zoom presets',
        'A living digital archive of measurements, maps, and curious footnotes from across golf',
      ],
    },
    substackDescription:
      'Companion dispatches exploring course architecture, pro golf, logo design, history, and equipment — plus behind-the-scenes notes on building interactive golf stories.',
    featuredPosts: [
      {
        title: 'A refreshing new idea.',
        issue: 'Field Notes #3',
        url: 'https://golffieldbook.substack.com/p/golf-field-book-field-notes-3-a-refreshing',
      },
      {
        title: 'The Darrell Survey, Field Books, and the Origin of Golf Data',
        issue: 'Field Notes #2',
        url: 'https://golffieldbook.substack.com/p/the-darrell-survey-field-books-and',
      },
      {
        title: 'What Is Golf Field Book?',
        issue: 'Field Notes #1',
        url: 'https://golffieldbook.substack.com/p/what-is-golf-field-book',
      },
      {
        title: 'A Digest for Golf Casuals & Sickos',
        issue: 'Field Notes #0',
        url: 'https://golffieldbook.substack.com/p/coming-soon',
      },
    ],
  },

  igmSummary:
    'As Web Project Manager at Impact Group Marketing, I manage developers and contractors across 10–20 simultaneous full-build website projects (WordPress, Shopify, DNN), leading client meetings, hosting/DNS, and SEO implementation.',

  igmProjects: [
    {
      title: 'Dailey Company',
      category: 'Home & Commercial Services',
      description:
        'Full website build for a Texas plumbing, HVAC, and electrical provider serving Bryan-College Station, Houston, and Austin.',
      screenshot: '/images/igm/igm-godailey.png',
    },
    {
      title: 'Voices for Children (CASA)',
      category: 'Nonprofit Web Build',
      description:
        'Community-focused nonprofit website supporting Court Appointed Special Advocates across the Brazos Valley.',
      screenshot: '/images/igm/igm-vfcbrazos.png',
    },
    {
      title: 'Maverick Medical Education',
      category: 'Medical Education',
      description:
        'Course-driven website for a continuing-education provider offering online modules and hands-on clinical lab training.',
      screenshot: '/images/igm/igm-maverickmeded.png',
    },
    {
      title: 'CSNT (Community Services of NE Texas)',
      category: 'Community Agency',
      description:
        'Structured multi-program web build connecting Northeast Texas families with assistance and Early Head Start services.',
      screenshot: '/images/igm/igm-csntexas.png',
    },
    {
      title: "Cap's Window & Exterior Cleaning",
      category: 'Local Service Business',
      description:
        'Conversion-focused local service website built with SEO best practices for Bryan-College Station and Brazos County.',
      screenshot: '/images/igm/igm-capswindowcleaning.png',
    },
    {
      title: 'Winchester Architects',
      category: 'Architecture & Design',
      description:
        'Visual-first portfolio website showcasing residential, commercial, and medical projects for a Bryan, Texas architecture firm.',
      screenshot: '/images/igm/igm-winchester-architects.png',
    },
  ] as IgmProject[],

  texAgsSummary:
    'Copy-edited and published featured stories on TexAgs.com, shot photo galleries and wrote game recaps across Texas A&M athletics, and helped produce the daily 3-hour TexAgs Radio Show.',

  texAgsStories: [
    {
      title: 'J.T. Higgins, Aggie Golf Excited for Upcoming NCAA Championships',
      type: 'Written Story',
      sport: 'Golf',
      url: 'https://texags.com/s/28393/jt-higgins-aggie-golf-excited-for-upcoming-ncaa-championships',
    },
    {
      title: "Aggie Women's Hoops Upsets No. 6 Tennessee in Overtime Thriller, 79-76",
      type: 'Written Story',
      sport: "Women's Basketball",
      url: 'https://texags.com/s/26700/aggie-womens-hoops-upsets-no-6-tennessee-in-overtime-thriller-79-76',
    },
    {
      title: 'Jozwiak Strikes Out Eight as Aggies Beat Northwestern State, 6-1',
      type: 'Written Story',
      sport: 'Baseball',
      url: 'https://texags.com/s/27447/jozwiak-strikes-out-eight-as-aggies-beat-northwestern-state-6-1',
    },
    {
      title: 'Aggie Softball Sweeps Both Games of Doubleheader, 11-3 & 9-5',
      type: 'Written Story',
      sport: 'Softball',
      url: 'https://texags.com/s/27097/aggie-softball-sweeps-both-games-of-doubleheader-11-3-9-5',
    },
    {
      title: 'Texas A&M Introduces Laura "Bird" Kuhn as Head Volleyball Coach',
      type: 'Written Story',
      sport: 'Volleyball',
      url: 'https://texags.com/s/26688/texas-am-introduces-laura-bird-kuhn-as-head-volleyball-coach',
    },
    {
      title: "Texas A&M Women's Basketball Breezes Past Prairie View A&M, 98-70",
      type: 'Written Story',
      sport: "Women's Basketball",
      url: 'https://texags.com/s/26299/texas-am-womens-basketball-breezes-past-prairie-view-am-98-70',
    },
  ] as TexAgsItem[],

  texAgsGalleries: [
    {
      title: 'Football Photo Gallery: 2018 Texas A&M Maroon & White Game',
      type: 'Photo Gallery',
      sport: 'Football',
      url: 'https://texags.com/s/28047/football-photo-gallery-2018-texas-am-maroon-white-game',
    },
    {
      title: "Football Photo Gallery: Day 12 of Texas A&M's Spring Practices",
      type: 'Photo Gallery',
      sport: 'Football',
      url: 'https://texags.com/s/27947/football-photo-gallery-day-12-of-texas-ams-spring-practices',
    },
    {
      title: 'Softball Photo Gallery: No. 7 Aggies Shut Out Marist and UConn',
      type: 'Photo Gallery',
      sport: 'Softball',
      url: 'https://texags.com/s/27597/softball-photo-gallery-no-7-aggies-shut-out-marist-and-uconn',
    },
    {
      title: 'Basketball Photo Gallery: Alabama 71, Texas A&M 70',
      type: 'Photo Gallery',
      sport: 'Basketball',
      url: 'https://texags.com/s/27485/basketball-photo-gallery-alabama-71-texas-am-70',
    },
    {
      title: "Football Photo Gallery: Day 3 of Texas A&M's Spring Practices",
      type: 'Photo Gallery',
      sport: 'Football',
      url: 'https://texags.com/s/27707/football-photo-gallery-day-3-of-texas-ams-spring-practices',
    },
  ] as TexAgsItem[],

  experience: [
    {
      role: 'Founder & Editor',
      organization: 'Golf Field Book & Field Notes',
      period: 'Present',
      location: 'Remote',
      summary:
        'Creating an independent digital archive of interactive golf essays, cartographic surveys, and Substack dispatches exploring golf history, course architecture, and the majors.',
      highlights: [
        'Design and build interactive visual journalism pieces — including Survey #1: Mapping the Majors, charting 140+ major championship host venues with interactive map filters.',
        'Write and publish Field Notes on Substack covering course architecture, golf lore, logo design, and equipment history.',
        'Lead editorial direction, visual identity, web development, and partnerships across the golf media landscape.',
      ],
      url: 'https://golffieldbook.com',
    },
    {
      role: 'Web Project Manager',
      organization: 'Impact Group Marketing',
      period: 'Nov. 2021 – Present',
      location: 'College Station, TX & Remote',
      summary:
        'Lead multi-project web delivery, client communication, and technical site operations across a portfolio of client websites.',
      highlights: [
        'Manage developers and contractors on 10–20 full-build website projects simultaneously.',
        'Meet with clients several times weekly to answer questions, align priorities, and move projects forward.',
        'Develop and maintain websites across WordPress, Shopify, and DNN using custom themes and plugins.',
        'Manage hosting, DNS, and domain configurations across multiple platforms while implementing SEO best practices and traffic tracking.',
      ],
    },
    {
      role: 'Editor & Assistant Producer',
      organization: 'TexAgs',
      period: 'Nov. 2017 – Aug. 2018',
      location: 'College Station, TX',
      summary:
        'Editorial, photojournalism, and daily broadcast production for one of the premier college sports media outlets.',
      highlights: [
        'Worked alternating editor shifts copy-editing and publishing featured stories on TexAgs.com along with social, text, and email alerts.',
        'Shot photo galleries, wrote game recaps and live threads, and filmed press conferences across Texas A&M Athletics (including Aggie Golf, Football, Baseball, Basketball, and Softball).',
        'Ran the audio board, edited video, transcribed guest interviews, and helped tape and publish the daily 3-hour TexAgs Radio Show.',
      ],
    },
    {
      role: 'Earlier Experience & Volunteer',
      organization: 'K2Share • George Bush Presidential Library • TexAgs Open Golf Tournament',
      period: '2017 – 2021',
      location: 'College Station, TX',
      summary:
        'Operational precision, archival media production, and hands-on golf tournament volunteering.',
      highlights: [
        'Print Technician, K2Share (2018–2021): Managed daily fulfillment, tracking, and USPS/FedEx shipping of 500–1,700 OSHA completion cards per day.',
        'Audio-Visual Intern, George Bush Presidential Library & Museum (2017–2018): Edited archival video in Adobe Premiere and digitized Betacam & reel-to-reel audio.',
        'Volunteer, TexAgs Open Golf Tournament (Oct. 2017): Competition Hole Attendant for the Hole-in-One contest at Von Miller’s Von’s Vision charity tournament.',
      ],
    },
  ] as ExperienceItem[],

  education: {
    school: 'Texas A&M University',
    degree: 'B.S. in Sport Management (Minor in Business Management)',
    period: '2014 – 2018',
    details: 'Organizations: Sport Management Society • Sports for Kids',
  },

  capabilities: [
    'Interactive Storytelling',
    'Golf Media & Editorial',
    'Web Project Management',
    'WordPress • Shopify • DNN',
    'SEO & Analytics',
    'Hosting, DNS & Domains',
    'Sports Photography',
    'Podcast & Radio Production',
    'HTML & CSS',
    'Adobe Creative Suite',
    'Client Partnerships',
  ],
};
