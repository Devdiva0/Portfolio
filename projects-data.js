/* ══════════════════════════════════════════════════════════════
   PROJECTS DATA – Devangi Yadav Portfolio 2026
   Shared between index.html (card previews) and project.html
══════════════════════════════════════════════════════════════ */

window.PORTFOLIO_PROJECTS = {
  homebase: {
    id: 'homebase',
    num: '01',
    title: 'Homebase',
    subtitle: 'Mobile App for Students Living Away from Home',
    role: 'UX Research & UI Design',
    year: '2026',
    tools: ['Figma', 'UX Research', 'Prototyping', 'WCAG'],
    image: 'assets/homebase.png',
    accent: '#E84E36',
    stats: [
      { value: '30', label: 'Students Surveyed' },
      { value: '80%', label: 'Reported Homesickness' },
      { value: '63%', label: 'Felt It Most at Night' },
      { value: '13.7:1', label: 'Max WCAG Contrast' }
    ],
    sections: [
      {
        heading: 'Research & Problem Definition',
        body: 'Surveyed 30 students living away from home: 80% reported homesickness, 63% felt it most at night, and 83% preferred optional, low-pressure interaction. Used these findings to define the core problem and 6 "How Might We" questions.'
      },
      {
        heading: 'Ideation & Concept Selection',
        body: 'Generated 24 ideas, benchmarked 6 existing products (Bumble BFF, Meetup, Discord, Wysa, etc.), and selected the final concept from 3 candidates using a weighted decision matrix (85 vs. 79 and 65).'
      },
      {
        heading: 'Information Architecture & Features',
        list: [
          'Designed the information architecture (4 tabs + persistent "Reach out"), 3 user flows, 3 personas, and 4 scenarios.',
          'Core features: time-aware check-in, small interest pods (max 6 members), and a message preview-and-undo safeguard.',
          'Built a design system in Figma (color tokens, Nunito/Inter type scale, 8-pt grid, 48px touch targets) and verified WCAG AA contrast on all text/background pairs, up to 13.7:1.'
        ]
      },
      {
        heading: 'Outcome',
        body: 'Delivered wireframes, mid-fidelity and high-fidelity screens, and a connected Figma prototype of 6 screens.'
      }
    ],
    prototypeUrl: 'https://www.figma.com/proto/fzrETsUt9Z5Hvldj0j6yTB/FocusFlow-%E2%80%94-Student-Productivity-UX-Case-Study?node-id=19-1383&t=UmIG7OhUYyjbKZT5-0&scaling=min-zoom&content-scaling=fixed&page-id=14%3A2&starting-point-node-id=19%3A1383',
    figmaUrl: 'https://www.figma.com/design/fzrETsUt9Z5Hvldj0j6yTB/FocusFlow-%E2%80%94-Student-Productivity-UX-Case-Study?node-id=14-2&t=UmIG7OhUYyjbKZT5-1'
  },

  confirmtkt: {
    id: 'confirmtkt',
    num: '02',
    title: 'ConfirmTkt Redesign',
    subtitle: 'Train Booking App Redesign',
    role: 'UX Research & UI Design',
    year: '2026',
    tools: ['UI/UX Design', 'Figma', 'Prototyping'],
    image: 'assets/confirmtkt.jpg',
    accent: '#141414',
    stats: [
      { value: '5', label: 'Key Screens Redesigned' },
      { value: '100%', label: 'End-to-End Flow' },
      { value: 'WCAG', label: 'Clarity & Accessibility' }
    ],
    sections: [
      {
        heading: 'UX Audit',
        body: 'Conducted a UX audit of the existing ConfirmTkt app, identifying usability friction in fare selection, optional insurance prompts, and passenger information entry.'
      },
      {
        heading: 'Redesign & Process',
        list: [
          'Redesigned the train booking journey across 5 key screens: Home, Search Results, Passenger Details, Payment, and Booking Confirmation.',
          'Designed an end-to-end booking flow with interactive navigation, payment breakdown, processing state, and waitlist-aware booking confirmation.'
        ]
      },
      {
        heading: 'Outcome',
        body: 'Built and tested an interactive prototype, validating the complete user journey through browser-based testing and fixing navigation and UI inconsistencies.'
      }
    ],
    prototypeUrl: 'https://www.figma.com/proto/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=427-1297&t=UmIG7OhUYyjbKZT5-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=427%3A1297',
    figmaUrl: 'https://www.figma.com/design/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=0-1&t=UmIG7OhUYyjbKZT5-1'
  },

  stillhere: {
    id: 'stillhere',
    num: '03',
    title: 'StillHere',
    subtitle: 'Privacy-Conscious Social Connection Platform',
    role: 'UI/UX & Full-Stack',
    year: '2026',
    tools: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Figma'],
    image: 'assets/stillhere-signin.jpg',
    gallery: ['assets/stillhere-signin.jpg', 'assets/stillhere.jpg', 'assets/stillhere-2.png'],
    accent: '#2B4C7E',
    stats: [
      { value: '0', label: 'Likes or Followers' },
      { value: 'Real-Time', label: 'Socket Architecture' },
      { value: 'Soft-ID', label: 'Anonymous Interaction' }
    ],
    sections: [
      {
        heading: 'Problem',
        body: 'People struggle to put emotions into words and often feel isolated — existing online support communities don\'t solve that well.'
      },
      {
        heading: 'Engineering & Product Design',
        list: [
          'Engineered StillHere, a privacy-conscious social connection platform designed to encourage authentic emotional expression and meaningful interactions without the pressure of likes, followers, or public engagement metrics.',
          'Developed a responsive, component-based frontend using React.js, JavaScript, HTML5, and CSS3, featuring dynamic emotion-based feeds, intuitive navigation, and anonymous/soft-ID interaction.',
          'Designed virtual conversation tables supporting small-group discussions, with flexible participation and listen-only modes to accommodate different levels of social engagement.',
          'Integrated a Node.js backend, MongoDB database, and socket-based communication architecture to support application data management and real-time interaction.'
        ]
      },
      {
        heading: 'Outcome',
        body: 'Prioritized privacy-conscious product design through reduced identity exposure and a validation-free interaction model, differentiating the platform from conventional engagement-driven social networks.'
      }
    ],
    prototypeUrl: 'https://www.figma.com/proto/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=372-1925&p=f&t=UmIG7OhUYyjbKZT5-0&scaling=scale-down&content-scaling=fixed&page-id=299%3A822&starting-point-node-id=372%3A1925',
    figmaUrl: 'https://www.figma.com/design/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=299-822&t=UmIG7OhUYyjbKZT5-1'
  },

  hushh: {
    id: 'hushh',
    num: '04',
    title: 'Hushh Wallet',
    subtitle: 'Privacy-Centric Digital Wallet UI/UX Design',
    role: 'UI/UX Design',
    year: '2026',
    tools: ['Figma', 'Wireframing', 'Prototyping', 'Interaction Design'],
    image: 'assets/hushh.png',
    accent: '#1E2430',
    stats: [
      { value: '3', label: 'Privacy Tiers' },
      { value: '100%', label: 'User Control' },
      { value: 'Figma', label: 'Interactive Prototype' }
    ],
    sections: [
      {
        heading: 'Focus',
        body: 'Designed a privacy-focused wallet experience in Figma, emphasizing user control, transparent information sharing, and simplified privacy management.'
      },
      {
        heading: 'Process',
        list: [
          'Developed a three-tier privacy framework — Basic, Standard, and Detailed — to provide users with different levels of control over their information visibility and sharing preferences.',
          'Translated privacy requirements into intuitive interface concepts, focusing on clear navigation, accessible controls, and reduced user complexity.'
        ]
      },
      {
        heading: 'Outcome',
        body: 'Created structured UI layouts and interactive design concepts to communicate privacy settings and improve the overall user experience.'
      }
    ],
    prototypeUrl: 'https://www.figma.com/proto/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=100-293&p=f&t=UmIG7OhUYyjbKZT5-0&scaling=scale-down&content-scaling=fixed&page-id=93%3A293&starting-point-node-id=100%3A293&show-proto-sidebar=1',
    figmaUrl: 'https://www.figma.com/design/FdEwNmQg8jhDZTLWfkc7bg/Projects?node-id=93-293&t=UmIG7OhUYyjbKZT5-1'
  }
};

