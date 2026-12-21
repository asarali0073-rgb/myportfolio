import { GITHUB } from '@/lib/site';

export type ProjectCategory = 'AI & Data' | 'Full-Stack' | 'Frontend';

export type Project = {
  slug: string;
  title: string;
  kind: string;
  category: ProjectCategory;
  text: string;
  points: string[];
  stack: string[];
  image: string;
  alt: string;
  repo: string;
  /** Only set when the public URL really opens the project. */
  demo?: string;
  article?: string;
  featured?: boolean;
};

const repo = (name: string) => `${GITHUB}/${name}`;

// Order here is the order on the projects page.
export const projects: Project[] = [
  {
    slug: 'saltline-builders', title: 'Saltline Builders', kind: 'Coastal architecture website', category: 'Frontend', featured: true,
    text: 'A coastal architecture site where visitors explore four villas and follow the construction of Cliff House.',
    points: ['A video sequence follows the visitor’s scroll position', 'A gallery pairs each villa with its design brief', 'Four stages take visitors from survey to handover'],
    stack: ['Next.js', 'React', 'JavaScript', 'Lenis'],
    image: '/images/projects/saltline.webp', alt: 'Saltline Builders website showing a coastal house on a rocky cliff',
    repo: repo('house_builder'), demo: 'https://house-builder-wheat.vercel.app'
  },
  {
    slug: 'x-gym', title: 'X GYM', kind: 'Interactive fitness website', category: 'Frontend',
    text: 'A virtual gym tour where visitors scroll through the training floor, meet coaches and compare memberships.',
    points: ['Canvas-based film playback tied to scrolling', 'Training zone and coaching pages', 'Core, Pro and Elite membership presentation'],
    stack: ['Next.js', 'TypeScript', 'React', 'Canvas'],
    image: '/images/projects/x-gym.webp', alt: 'X GYM website artwork showing the warmly lit gym floor and training equipment',
    repo: repo('X-GYM'), demo: 'https://x-gym-alpha.vercel.app'
  },
  {
    slug: 'asar-ai', title: 'ASAR-AI', kind: 'AI study companion', category: 'AI & Data', featured: true,
    text: 'A study assistant that organises classes, tasks and notes. Students review each change before the assistant saves it.',
    article: 'ai-assistant-that-asks-first',
    points: ['Offline commands for tasks, notes and reminders', 'SQLite storage on mobile and local browser storage on the web', 'FastAPI and LangGraph support multiple language model providers'],
    stack: ['React Native', 'Expo', 'TypeScript', 'FastAPI', 'LangGraph', 'SQLite'],
    image: '/images/projects/asar-ai.webp', alt: 'ASAR-AI home screen with greeting, AI assistant shortcut and particle orb', repo: repo('ASAR-AI'), demo: 'https://asar-ai-gold.vercel.app'
  },
  {
    slug: 'can-ids', title: 'CAN Bus Intrusion Detection', kind: 'Automotive security · ML', category: 'AI & Data', featured: true,
    text: 'Four machine learning models flag suspicious messages in a vehicle’s CAN bus logs for review in Streamlit.',
    article: 'detecting-car-network-attacks',
    points: ['Processed about 17.5 million CAN frames', 'Compared eight algorithms on each of four attack datasets', 'Used message timing to help distinguish injected frames from normal traffic'],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'Streamlit'],
    image: '/images/projects/can-ids.webp', alt: 'Heatmap of mean CAN payload byte values for normal and attack traffic', repo: repo('CAN-dataset')
  },
  {
    slug: 'kotlimenu', title: 'KotliMenu', kind: 'Cloud digital-menu platform', category: 'Full-Stack', featured: true,
    text: 'Restaurant teams can update menus across multiple screens from one dashboard. Each display refreshes automatically.',
    article: 'live-menu-updates-with-sse',
    points: ['Four Node.js services handle accounts, restaurants, menus and notifications', 'Server-Sent Events deliver live updates to connected screens', 'Docker configuration for AWS EC2, RDS and S3'],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'Nginx', 'AWS'],
    image: '/images/projects/kotlimenu.webp', alt: 'KotliMenu admin login screen with a 3D serving dish', repo: repo('kotlimenu')
  },
  {
    slug: 'securelux', title: 'SecureLux', kind: 'Smart-lock storefront', category: 'Full-Stack', featured: true,
    text: 'A product site for smart door locks, led by an interactive 3D lock that visitors can rotate and unlock in the browser.',
    points: ['Procedural 3D lock built with three.js', 'Password-protected admin panel for products and photos', 'Supabase database and image storage'],
    stack: ['Next.js', 'TypeScript', 'three.js', 'Supabase', 'Framer Motion'],
    image: '/images/projects/securelux.webp', alt: 'SecureLux home page showing a 3D fingerprint door lock', repo: repo('smart_lock'), demo: 'https://smart-lock-gamma.vercel.app'
  },
  {
    slug: 'jewellers', title: 'Amir Jewellers', kind: 'Gold catalogue & admin', category: 'Full-Stack',
    text: 'A gold jewellery catalogue with product pages, 24K, 22K and 21K gold rates, and an owner dashboard to manage both.',
    points: ['Product, auth and gold-rate services behind an Express gateway', 'Separate MongoDB database for each service', 'JWT-protected admin with photo uploads'],
    stack: ['React', 'Vite', 'Express.js', 'MongoDB', 'JWT'],
    image: '/images/projects/jewellers.webp', alt: 'Amir Jewellers gold collection with rings on display', repo: repo('JEWELLERS_website')
  },
  {
    slug: 'x-apartment', title: 'X Apartment', kind: 'Scroll-driven property site', category: 'Frontend', featured: true,
    text: 'A concept site for an alpine residential tower, where scrolling carries you from the entrance up to the rooftop.',
    points: ['Custom scroll-driven scene transitions', 'Residence browser, floor plans and gallery', 'Viewing-request form with server-side validation'],
    stack: ['Next.js', 'React', 'JavaScript', 'CSS'],
    image: '/images/projects/x-apartment.webp', alt: 'X Apartment tower at dusk with snow-covered mountains', repo: repo('X-Apartment'), demo: 'https://x-apartment.vercel.app'
  },
  {
    slug: 'x-jeans-club', title: 'X Jeans Club', kind: 'Interactive fashion lookbook', category: 'Frontend',
    text: 'A “Try the Look” runway concept: move through styled outfits, tap a pin to see a piece, and collect favourites in a bag.',
    points: ['Six head-to-toe looks in a moving runway', 'Size selection and product details for each piece', 'Styling bag with a downloadable shortlist'],
    stack: ['Next.js', 'TypeScript', 'Web Components', 'CSS'],
    image: '/images/projects/x-jeans-club.webp', alt: 'Runway of models wearing X Jeans Club outfits', repo: repo('Jeans-clab'), demo: 'https://jeans-clab.vercel.app'
  },
  {
    slug: 'codealpha', title: 'CodeAlpha ML Internship', kind: 'Machine learning & deep learning', category: 'AI & Data',
    text: 'Three internship projects covering credit risk, tumour classification and handwritten character recognition.',
    points: ['CNN reads 47 handwritten character classes with 88% accuracy', 'Credit-risk random forest with 0.84 ROC-AUC', 'Tumour classifiers with 96–97% test accuracy'],
    stack: ['Python', 'TensorFlow', 'Keras', 'scikit-learn'],
    image: '/images/projects/codealpha.webp', alt: 'Handwritten characters with the model’s predictions', repo: repo('codealpha_tasks')
  },
  {
    slug: 'data-science', title: 'Data Science Collection', kind: 'Nine data projects', category: 'AI & Data',
    text: 'Nine data projects that build up from cleaning and visualization to forecasting, clustering and a Flask web app.',
    points: ['Cleaning, EDA and dashboards', 'K-means customer segmentation and time-series analysis', 'Discount predictor served through Flask, with tests'],
    stack: ['Python', 'pandas', 'scikit-learn', 'Seaborn', 'Flask'],
    image: '/images/projects/data-science.webp', alt: 'Scatter plot of customer segments found with K-means clustering', repo: repo('Data-Science-Projects-Portfolio')
  },
  {
    slug: 'portfolio', title: 'ASAR. — The AI Universe', kind: 'This website', category: 'Frontend',
    text: 'My portfolio combines a searchable project library, technical articles and a 3D map of the technologies I use.',
    points: ['Custom three.js scenes, including a draggable tech sphere', 'Statically generated for fast loading', 'Respects reduced-motion settings'],
    stack: ['Next.js', 'TypeScript', 'three.js', 'CSS'],
    image: '/images/ai-universe-portal.webp', alt: 'Figure standing before a glowing portal', repo: repo('myportfolio'), demo: 'https://asar-universe.vercel.app'
  }
];

export const featuredProjects = projects.filter(p => p.featured);

const folder = (name: string, path: string) => `${repo(name)}/tree/main/${path.split('/').map(encodeURIComponent).join('/')}`;
const ca = (path: string) => folder('codealpha_tasks', path);
const ds = (path: string) => folder('Data-Science-Projects-Portfolio', path);

export const notebooks: { group: string; items: { title: string; text: string; href: string }[] }[] = [
  {
    group: 'Machine learning & deep learning', items: [
      { title: 'Handwritten character recognition', text: 'CNN on EMNIST Balanced, 47 classes', href: ca('CodeAlpha_Handwritten_Character_Recognition') },
      { title: 'Breast cancer prediction', text: 'Benign or malignant, four models compared', href: ca('CodeAlpha_Disease Prediction from Medical Data') },
      { title: 'Credit scoring model', text: 'Loan default risk on “Give Me Some Credit”', href: ca('CodeAlpha_Credit Scoring Model') },
      { title: 'House price prediction', text: 'Linear, decision-tree and random-forest regression', href: ds('Advanced_level_tasks/8-Machine Learning Model-M.Usman') },
      { title: 'Amazon discount predictor', text: 'End-to-end project with a Flask app', href: ds('Advanced_level_tasks/9-End-to-End Data Science Project-M.Usman') },
      { title: 'Customer segmentation', text: 'K-means clustering on store customers', href: ds('Intermediate_level_tasks/6-Customer segmention-M.Usman') }
    ]
  },
  {
    group: 'Analysis & visualization', items: [
      { title: 'Samsung stock time series', text: 'Trend, seasonality and a baseline forecast', href: ds('Intermediate_level_tasks/7-Time series analysis-M.Usman') },
      { title: 'Superstore sales analysis', text: 'Revenue trends, top products and profit', href: ds('Intermediate_level_tasks/5-Sales data analysis-M.Usman') },
      { title: 'Netflix exploratory analysis', text: 'Titles by year, type and genre', href: ds('Basic_level_tasks/3-EDA-M.Usman') },
      { title: 'CSV to dashboard', text: 'Titanic dataset as an interactive app', href: ds('Basic_level_tasks/4-CSV_to_Dashboard-M.Usman') },
      { title: 'Iris data visualization', text: 'Distributions and species comparison', href: ds('Basic_level_tasks/2-Data Visualization-M.Usman') },
      { title: 'Titanic data cleaning', text: 'Missing values, outliers and preprocessing', href: ds('Basic_level_tasks/1-Data Cleaning & Preprocessing-M.Usman') }
    ]
  }
];
