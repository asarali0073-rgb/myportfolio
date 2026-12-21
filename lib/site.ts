import { BrainCircuit, Sparkles, Network, Database, Search, MessageSquareCode, Terminal, LayoutDashboard, Server, Wrench, BarChart3 } from 'lucide-react';

export const CV_URL = '/muhammad-usman-cv.pdf';
export const PHONE_DISPLAY = '+92 345 9119746';
export const WA_NUMBER = '923459119746';
export const PHONE_TEL = `tel:+${WA_NUMBER}`;
export const PHONE_WA = `https://wa.me/${WA_NUMBER}`;
export const LINKEDIN = 'https://www.linkedin.com/in/muhammad-usman-9a983137a';
export const GITHUB = 'https://github.com/asarali0073-rgb';
export const SITE_URL = 'https://asar-universe.vercel.app';
export const DS_PORTFOLIO = 'https://github.com/asarali0073-rgb/Data-Science-Projects-Portfolio';

export const navLinks: [string, string][] = [
  ['Home', '/'], ['Projects', '/projects'], ['Tech Stack', '/tech-stack'], ['Blog', '/blog'], ['Contact', '/contact']
];

// Items come from the CV's technical skills section and from the public GitHub projects.
export const techCategories = [
  { icon: BrainCircuit, title: 'AI & Machine Learning', text: 'Training classifiers and comparing precision, recall and false alarm rates.', items: ['Machine Learning', 'Deep Learning', 'scikit-learn', 'TensorFlow / Keras', 'XGBoost', 'Model evaluation'] },
  { icon: BarChart3, title: 'Data Science', text: 'Exploring data, finding patterns and presenting them clearly.', items: ['NumPy', 'pandas', 'Matplotlib', 'Seaborn', 'Exploratory data analysis', 'Data visualization'] },
  { icon: Network, title: 'NLP', text: 'Turning raw text into clean, structured input for language workflows.', items: ['Text cleaning', 'Tokenization', 'Lemmatization', 'NLP workflows'] },
  { icon: Sparkles, title: 'Transformers & LLMs', text: 'Understanding the architecture behind modern language models, down to the components.', items: ['Self-attention', 'Multi-head attention', 'Encoder–decoder', 'Next-token prediction', 'LLMs'] },
  { icon: Search, title: 'RAG & Vector Search', text: 'End-to-end retrieval pipelines that keep language-model answers grounded in source documents.', items: ['Document ingestion', 'Chunking', 'Embeddings', 'Vector indexing', 'Top-k semantic retrieval', 'Grounded Q&A'] },
  { icon: MessageSquareCode, title: 'LLM Applications', text: 'Connecting language models to real products through APIs.', items: ['Anthropic API integration', 'LLM chatbots & assistants', 'LangGraph', 'AI content generation', 'Retrieval-grounded Q&A'] },
  { icon: Terminal, title: 'Programming & APIs', text: 'Python-first development with clean, reliable API layers.', items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'LLM API integration'] },
  { icon: Database, title: 'Data Collection', text: 'Gathering and preparing data so that it is ready for analysis and AI.', items: ['Web scraping', 'Data collection', 'Preprocessing', 'Data cleaning'] },
  { icon: LayoutDashboard, title: 'Frontend Development', text: 'Responsive, interactive interfaces for the things I build.', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'React Native / Expo', 'three.js', 'Responsive design', 'Dashboards & forms'] },
  { icon: Server, title: 'Backend Development', text: 'Server-side logic, authentication and data storage.', items: ['Node.js', 'Express.js', 'REST API development', 'Flask backends', 'Microservices', 'MongoDB', 'PostgreSQL', 'Supabase', 'Firebase Auth & Firestore'] },
  { icon: Wrench, title: 'Tools & Workflow', text: 'The everyday environment for experimenting, building and versioning.', items: ['Google Colab', 'Jupyter Notebook', 'VS Code', 'Git', 'GitHub', 'Docker', 'Vercel'] }
];

export const sphereTech = [
  'Python', 'FastAPI', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Docker',
  'TensorFlow', 'PostgreSQL', 'Git', 'NLP', 'LLMs', 'RAG', 'MongoDB', 'pandas',
  'NumPy', 'JavaScript', 'Flask', 'Jupyter', 'Colab', 'Supabase', 'Expo'
];
