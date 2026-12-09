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
        'A full-stack notification system that helps a waste collection operation in Eldoret keep residents informed. Admins schedule pickups by zone, assign trucks with automatic conflict checking, and send personalized WhatsApp alerts to every resident in a zone in one click. An SMS channel is built in, but it needs a paid SMS gateway, so the live demo uses WhatsApp. Because WhatsApp only lets a business message people who have contacted it first, demo recipients need to message +254 771 917 778 before they can receive alerts. Delivery status (sent, delivered, read, failed) is tracked through Meta webhooks and shown on a live dashboard. Rescheduling or cancelling a pickup automatically notifies residents, with duplicate-send protection, and overdue pickups are flagged so they can be completed or rescheduled quickly. Built with Spring Boot and Next.js, secured with JWT authentication and role-based access, and backed by a TiDB database.',
    tags: ['Spring Boot', 'Next.js', 'TiDB', 'JWT', 'WhatsApp API'],
    image: '/waste-truck-dashboard.png',
    imageAlt: 'Waste Truck Kenya collection scheduling dashboard',
    screenshots: [
      { src: '/waste-truck-schedule.png', alt: 'Weekly collection schedule with routes and truck assignments', caption: 'Zone-based route planning' },
      { src: '/waste-truck-delivery.png', alt: 'Resident notification delivery status dashboard', caption: 'Notifications with delivery tracking' },
    ],
    demoUrl: 'https://notification-frontend-kappa.vercel.app/',
    githubUrl: 'https://github.com/ravine13',
    highlights: [
      'Zone-based collection scheduling',
      'Conflict-checked truck assignment, so a truck is never double-booked',
      'One-click WhatsApp alerts to every resident in a zone',
      'Delivery tracking through Meta webhooks (sent, delivered, read, failed)',
      'Automatic update and cancellation notices with duplicate-send protection',
      'Overdue pickup detection with one-click mark completed or reschedule',
      'JWT authentication with role-based access',
    ],
  },
  {
    id: 'market-view',
    number: '02',
    name: 'Market View',
    summary: 'Turning market signals into clearer buy-or-sell decisions.',
    description:
        'A stock market analysis tool that helps users make sense of complex financial data and decide which stocks to buy or sell. Market View brings meaningful analysis into a straightforward experience: a watchlist of tracked tickers, company fundamentals with valuation data and earnings charts, and a dashboard that lets people explore signals and compare opportunities with more confidence. The backend is built with Python and Flask.',
    tags: ['Python', 'Flask', 'Data Analysis'],
    image: '/market-view-dashboard.png',
    imageAlt: 'Market View stock analysis dashboard and chart',
    screenshots: [
      { src: '/market-view-watchlist.png', alt: 'Stock watchlist with ticker prices and company summaries', caption: 'A readable market watchlist' },
      { src: '/market-view-fundamentals.png', alt: 'Stock fundamentals with valuation data and earnings chart', caption: 'Company fundamentals at a glance' },
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/ravine13',
    highlights: [
      'Watchlist of tracked stocks with prices and company summaries',
      'Company fundamentals with valuation data and earnings charts',
      'Data-led support for buy-or-sell decisions',
      'Responsive dashboard experience',
    ],
  },
  {
    id: 'registry',
    number: '03',
    name: 'Registry',
    summary: 'A Java SOAP API for structured, dependable data exchange.',
    description:
        'A SOAP API project built with Java. Registry demonstrates a structured approach to service contracts and XML-based communication, with predictable request and response patterns that make systems easier to integrate. It includes a developer interface for composing SOAP requests against the service and inspecting formatted XML responses, with request status and timing.',
    tags: ['Java', 'SOAP', 'XML'],
    image: '/registry-api-dashboard.png',
    imageAlt: 'Registry developer interface showing a SOAP request and XML response',
    screenshots: [
      { src: '/registry-api-requests.png', alt: 'SOAP request builder with XML editor and service documentation', caption: 'Compose structured service requests' },
      { src: '/registry-api-response.png', alt: 'Formatted SOAP XML response with request status and timing', caption: 'Inspect clear, predictable responses' },
    ],
    demoUrl: '#',
    githubUrl: 'https://github.com/ravine13',
    highlights: [
      'SOAP service endpoints built in Java',
      'Structured XML request and response messaging',
      'Clear API contract design',
      'Request builder and response viewer for testing',
    ],
  },
]