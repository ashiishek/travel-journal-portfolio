import { JournalEntry } from '../core/models/journal-entry.model';

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Angular Adventures in Kyoto',
    subtitle: 'Building responsive UIs by the Kamo River',
    slug: 'angular-adventures-kyoto',
    date: 'September 2023',
    location: 'Kyoto, Japan',
    coordinates: { lat: 35.0116, lng: 135.7681 },
    coverImage: { src: 'assets/images/kyoto-cover.jpg', alt: 'Kamo River in Kyoto' },
    tags: ['Frontend', 'Web Development', 'Travel'],
    techStack: ['Angular', 'TypeScript', 'SCSS', 'GSAP'],
    story: `
      Nestled in the ancient city of Kyoto, my journey into advanced Angular development took flight. 
      This project focused on mastering responsive design principles and creating smooth, interactive user experiences. 
      I spent countless hours by the serene Kamo River, coding and drawing inspiration from the tranquil surroundings. 
      The challenge was to integrate complex animations while maintaining high performance, a task that pushed my skills in optimizing Angular's change detection and rendering processes.

      One of the key features I developed was a dynamic image gallery with lazy loading and elegant transitions, 
      ensuring that high-resolution travel photos loaded efficiently without compromising the user experience. 
      I also implemented a custom theme switcher, allowing users to toggle between 'day' and 'night' modes, 
      which dynamically updated CSS variables across the application. This not only enhanced the aesthetic appeal 
      but also provided valuable insights into efficient theme management in large-scale Angular applications.
    `,
    highlights: [
      'Implemented responsive design for various screen sizes.',
      'Developed a dynamic image gallery with lazy loading.',
      'Created a custom theme switcher using CSS variables.',
      'Optimized Angular performance with OnPush change detection.'
    ],
    gallery: [
      { src: 'assets/images/kyoto-gallery-1.jpg', alt: 'Gion District at dusk', description: 'Exploring the historic Gion district.' },
      { src: 'assets/images/kyoto-gallery-2.jpg', alt: 'Arashiyama Bamboo Grove', description: 'The majestic Arashiyama Bamboo Grove.' },
      { src: 'assets/images/kyoto-gallery-3.jpg', alt: 'Fushimi Inari Shrine', description: 'Thousands of torii gates at Fushimi Inari.' }
    ],
    links: [
      { label: 'View Project on GitHub', url: 'https://github.com/your-username/kyoto-project' },
      { label: 'Live Demo', url: 'https://your-demo-url.com/kyoto' }
    ]
  },
  {
    id: '2',
    title: 'Backend Brilliance in Berlin',
    subtitle: 'Crafting robust APIs amidst historic architecture',
    slug: 'backend-brilliance-berlin',
    date: 'August 2022',
    location: 'Berlin, Germany',
    coordinates: { lat: 52.5200, lng: 13.4050 },
    coverImage: { src: 'assets/images/berlin-cover.jpg', alt: 'Brandenburg Gate in Berlin' },
    tags: ['Backend', 'API', 'Database'],
    techStack: ['Node.js', 'Express', 'MongoDB', 'RESTful API'],
    story: `
      In the vibrant city of Berlin, I immersed myself in the world of backend development, 
      focusing on building scalable and secure RESTful APIs. This project involved designing 
      a robust data model, implementing efficient CRUD operations, and ensuring data integrity 
      throughout the application lifecycle. The historical backdrop of Berlin provided a unique 
      contrast to the modern technologies I was working with, inspiring a blend of timeless 
      principles and cutting-edge solutions.

      Key accomplishments included developing a comprehensive authentication and authorization system 
      using JWTs, implementing data validation with Mongoose schemas, and optimizing database queries 
      for improved performance. I also gained experience in deploying Node.js applications to cloud platforms, 
      configuring CI/CD pipelines for automated testing and deployment, and monitoring application health 
      in production environments. The project was a deep dive into the intricacies of backend architecture, 
      from initial design to deployment and maintenance.
    `,
    highlights: [
      'Designed and implemented scalable RESTful APIs.',
      'Developed authentication and authorization using JWT.',
      'Optimized MongoDB queries for performance.',
      'Gained experience in cloud deployment and CI/CD.'
    ],
    gallery: [
      { src: 'assets/images/berlin-gallery-1.jpg', alt: 'Reichstag Building', description: 'The impressive Reichstag Building.' },
      { src: 'assets/images/berlin-gallery-2.jpg', alt: 'East Side Gallery', description: 'Murals on the East Side Gallery.' },
      { src: 'assets/images/berlin-gallery-3.jpg', alt: 'Museum Island', description: 'Museum Island at sunset.' }
    ],
    links: [
      { label: 'View API Docs', url: 'https://api-docs.your-project.com/berlin' },
      { label: 'Backend GitHub', url: 'https://github.com/your-username/berlin-backend' }
    ]
  },
  {
    id: '3',
    title: 'Data Science in Silicon Valley',
    subtitle: 'Uncovering insights with Python and Machine Learning',
    slug: 'data-science-silicon-valley',
    date: 'May 2021',
    location: 'San Francisco, USA',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    coverImage: { src: 'assets/images/sf-cover.jpg', alt: 'Golden Gate Bridge' },
    tags: ['Data Science', 'Machine Learning', 'Python'],
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'Jupyter', 'TensorFlow'],
    story: `
      My data science adventure led me to the heart of innovation, Silicon Valley. 
      Here, I delved into various machine learning projects, from predictive modeling 
      to natural language processing. The focus was on transforming raw data into 
      actionable insights, utilizing Python's powerful data science ecosystem. 
      Working with real-world datasets, I honed my skills in data cleaning, 
      feature engineering, model training, and evaluation.

      A significant part of this experience involved developing a recommendation system 
      for an e-commerce platform, which significantly improved user engagement. 
      I also worked on a sentiment analysis tool for customer reviews, providing 
      valuable feedback for product development. This period was instrumental in 
      strengthening my analytical capabilities and my understanding of how 
      machine learning can drive business value.
    `,
    highlights: [
      'Developed predictive models using various ML algorithms.',
      'Built a recommendation system for an e-commerce platform.',
      'Implemented sentiment analysis for customer reviews.',
      'Proficient in data cleaning, feature engineering, and model evaluation.'
    ],
    gallery: [
      { src: 'assets/images/sf-gallery-1.jpg', alt: 'Transamerica Pyramid', description: 'The iconic Transamerica Pyramid.' },
      { src: 'assets/images/sf-gallery-2.jpg', alt: 'Alcatraz Island', description: 'A view of Alcatraz Island.' },
      { src: 'assets/images/sf-gallery-3.jpg', alt: 'Cable Car on a Street', description: 'Riding a classic San Francisco cable car.' }
    ],
    links: [
      { label: 'Kaggle Notebooks', url: 'https://kaggle.com/your-profile' },
      { label: 'ML Project Report', url: 'https://your-report-url.com/sf-ml' }
    ]
  },
  {
    id: '4',
    title: 'Cloud Computing in London',
    subtitle: 'Architecting scalable solutions on Azure and AWS',
    slug: 'cloud-computing-london',
    date: 'November 2020',
    location: 'London, UK',
    coordinates: { lat: 51.5074, lng: -0.1278 },
    coverImage: { src: 'assets/images/london-cover.jpg', alt: 'Tower Bridge in London' },
    tags: ['Cloud', 'DevOps', 'Infrastructure'],
    techStack: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Terraform'],
    story: `
      London became the backdrop for my deep dive into cloud computing and DevOps practices. 
      I focused on designing and implementing scalable, resilient, and cost-effective cloud solutions 
      across both Azure and AWS platforms. This involved extensive work with containerization using Docker, 
      orchestration with Kubernetes, and infrastructure as code with Terraform.

      During this period, I successfully migrated several on-premise applications to the cloud, 
      optimizing their performance and reducing operational costs. I also established CI/CD pipelines 
      that automated the deployment process, ensuring rapid and reliable software delivery. 
      Understanding cloud security best practices and implementing robust monitoring solutions 
      were also critical aspects of my work, providing end-to-end expertise in cloud infrastructure management.
    `,
    highlights: [
      'Designed and deployed scalable cloud solutions on Azure and AWS.',
      'Implemented containerization with Docker and Kubernetes.',
      'Automated infrastructure provisioning using Terraform.',
      'Migrated on-premise applications to cloud environments.'
    ],
    gallery: [
      { src: 'assets/images/london-gallery-1.jpg', alt: 'Palace of Westminster', description: 'The iconic Palace of Westminster.' },
      { src: 'assets/images/london-gallery-2.jpg', alt: 'London Eye', description: 'A view from the London Eye.' },
      { src: 'assets/images/london-gallery-3.jpg', alt: 'Buckingham Palace', description: 'Changing of the Guard at Buckingham Palace.' }
    ],
    links: [
      { label: 'Azure Architecture Docs', url: 'https://docs.microsoft.com/azure/architecture/' },
      { label: 'AWS Whitepapers', url: 'https://aws.amazon.com/whitepapers/' }
    ]
  },
  {
    id: '5',
    title: 'Mobile Development in Barcelona',
    subtitle: 'Building intuitive apps for iOS and Android',
    slug: 'mobile-development-barcelona',
    date: 'March 2019',
    location: 'Barcelona, Spain',
    coordinates: { lat: 41.3851, lng: 2.1734 },
    coverImage: { src: 'assets/images/barcelona-cover.jpg', alt: 'Sagrada Familia in Barcelona' },
    tags: ['Mobile', 'Frontend', 'UI/UX'],
    techStack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
    story: `
      In the vibrant city of Barcelona, my focus shifted to mobile application development, 
      crafting engaging and intuitive experiences for both iOS and Android platforms. 
      I gained hands-on experience with cross-platform frameworks like React Native, 
      as well as native development using Swift for iOS and Kotlin for Android. 
      The goal was to create seamless user interfaces and robust backend integrations.

      Key projects included developing a real-time chat application with Firebase backend, 
      and a location-based service app that leveraged device GPS capabilities. 
      I emphasized user-centric design, performing usability testing and iterating 
      on features to ensure optimal user experience. This period was crucial for 
      understanding the nuances of mobile UI/UX and performance optimization on various devices.
    `,
    highlights: [
      'Developed cross-platform mobile apps with React Native.',
      'Built native iOS apps using Swift and Android apps with Kotlin.',
      'Integrated Firebase for real-time data and authentication.',
      'Focused on user-centric design and performance optimization.'
    ],
    gallery: [
      { src: 'assets/images/barcelona-gallery-1.jpg', alt: 'Park Güell Mosaic', description: 'The colorful mosaics of Park Güell.' },
      { src: 'assets/images/barcelona-gallery-2.jpg', alt: 'Gothic Quarter', description: 'Narrow streets in the Gothic Quarter.' },
      { src: 'assets/images/barcelona-gallery-3.jpg', alt: 'Barceloneta Beach', description: 'Relaxing at Barceloneta Beach.' }
    ],
    links: [
      { label: 'App Store Link', url: 'https://apps.apple.com/your-app' },
      { label: 'Google Play Store Link', url: 'https://play.google.com/store/apps/details?id=your.app.id' }
    ]
  }
];
