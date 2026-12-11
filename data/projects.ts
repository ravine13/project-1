export type SetupStep = { title: string; body?: string; code?: string }

export type PortfolioProject = {
  id: string
  number: string
  name: string
  summary: string
  description: string
  tags: string[]
  image: string // leave empty ('') for projects with no screenshots
  imageAlt: string
  screenshots: { src: string; alt: string; caption: string }[]
  demoUrl: string // leave empty ('') when there is no live demo
  githubUrl: string
  highlights: string[]
  setup?: SetupStep[]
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
    id: 'registry',
    number: '02',
    name: 'Registry',
    summary: 'A Java SOAP service for managing contacts, run locally on Tomcat.',
    description:
        'A SOAP API project built with Java for managing a contact registry. Contacts are stored in a MySQL database, and the schema includes masked name and phone fields and a hashed phone number alongside the original details. The service is built with Maven, runs on Apache Tomcat, and is run locally rather than hosted, so there is no live demo. It uses Java 8 for SOAP API compatibility. The steps below show how to set it up and run it yourself.',
    tags: ['Java', 'SOAP', 'MySQL', 'Maven', 'Tomcat'],
    image: '',
    imageAlt: '',
    screenshots: [],
    demoUrl: '',
    githubUrl: 'https://github.com/ravine13/Registry',
    highlights: [
      'SOAP service built with Java 8 and Maven',
      'Contact records stored in MySQL',
      'Masked and hashed fields for names and phone numbers',
      'Runs on Apache Tomcat',
      'Structured XML request and response messaging',
    ],
    setup: [
      {
        title: 'Requirements',
        body: 'Install JDK 8 (needed for SOAP API compatibility), Apache Maven to build the project, Apache Tomcat or another servlet container, and a MySQL database.',
      },
      {
        title: 'Create the database',
        body: 'Create a MySQL database named contacts_db (or any name you prefer), then run this script to create the contacts table.',
        code: `CREATE TABLE contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    id_number VARCHAR(50),
    dob DATE,
    gender VARCHAR(10),
    organization VARCHAR(255),
    masked_name VARCHAR(255),
    masked_phone VARCHAR(255),
    hashed_phone VARCHAR(255)
);`,
      },
      {
        title: 'Configure the connection',
        body: 'Update the database connection details in DBConnection.java, located in src/main/java/com/test/contactregistry2/config.',
      },
      {
        title: 'Clone and build',
        body: 'Clone the repository, move into the project folder that contains pom.xml, and build it with Maven.',
        code: `git clone https://github.com/ravine13/Registry.git
mvn clean package`,
      },
      {
        title: 'Run it',
        body: 'Make sure MySQL and Tomcat are both running and the build is deployed to Tomcat, then open http://localhost:8080/ContactRegistryApp in your browser.',
      },
    ],
  },
]