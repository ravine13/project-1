export type PortfolioProject = {
  id: string
  number: string
  name: string
  summary: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  screenshots: { src: string; alt: string; caption: string }[]
  demoUrl: string
  githubUrl: string
  highlights: string[]
}

export const projects: PortfolioProject[] = [
  {
    id: 'waste-truck-kenya',
    number: '01',
    name: 'Waste Truck Kenya',
    summary: 'A smarter way to coordinate waste collection across Eldoret.',
    description:
      'A waste collection notification system for Eldoret, built with Spring Boot and Next.js. Admins schedule zone-based collections with conflict-checked truck assignment, then send personalized SMS and WhatsApp alerts to every resident in a zone in one click. Delivery status (sent, delivered, read, failed) is tracked through Meta webhooks, with JWT authentication, role-based access and a live dashboard. Deployed on Render with a TiDB database.',
    tags: ['Spring Boot', 'Next.js', 'TiDB', 'JWT'],
    image: '/waste-truck-dashboard.png',
    imageAlt: 'Waste Truck Kenya collection scheduling dashboard',
    screenshots: [
      { src: '/waste-truck-schedule.png', alt: 'Weekly collection schedule with routes and truck assignments', caption: 'Zone-based route planning' },
      { src: '/waste-truck-delivery.png', alt: 'Resident notification delivery status dashboard', caption: 'Notifications with delivery tracking' },
    ],
    demoUrl: 'https://waste-truck-kenya.onrender.com',
    githubUrl: 'https://github.com/',
    highlights: ['Zone-based collection scheduling', 'Conflict-checked truck assignment', 'Resident alerts with delivery tracking'],
  },
  {
    id: 'market-view',
    number: '02',
    name: 'Market View',
    summary: 'Turning market signals into clearer buy-or-sell decisions.',
    description:
      'A stock market analysis tool that helps users make sense of complex financial data and decide which stocks to buy or sell. Market View brings meaningful analysis into a straightforward experience, helping people explore signals and compare opportunities with more confidence.',
    tags: ['Python', 'Flask', 'Data Analysis'],
    image: '/market-view-dashboard.png',
    imageAlt: 'Market View stock analysis dashboard and chart',
    screenshots: [
      { src: '/market-view-watchlist.png', alt: 'Stock watchlist with ticker prices and company summaries', caption: 'A readable market watchlist' },
      { src: '/market-view-fundamentals.png', alt: 'Stock fundamentals with valuation data and earnings chart', caption: 'Company fundamentals at a glance' },
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/',
    highlights: ['Readable stock analysis', 'Data-led decision support', 'Responsive dashboard experience'],
  },
  {
    id: 'registry',
    number: '03',
    name: 'Registry',
    summary: 'A Java SOAP API for structured, dependable data exchange.',
    description:
      'A SOAP API project built with Java. Registry demonstrates a structured approach to service contracts and XML-based communication, with predictable request and response patterns that make systems easier to integrate.',
    tags: ['Java', 'SOAP', 'XML'],
    image: '/registry-api-dashboard.png',
    imageAlt: 'Registry developer interface showing a SOAP request and XML response',
    screenshots: [
      { src: '/registry-api-requests.png', alt: 'SOAP request builder with XML editor and service documentation', caption: 'Compose structured service requests' },
      { src: '/registry-api-response.png', alt: 'Formatted SOAP XML response with request status and timing', caption: 'Inspect clear, predictable responses' },
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/',
    highlights: ['SOAP service endpoints', 'Structured XML messaging', 'Clear API contract design'],
  },
]
