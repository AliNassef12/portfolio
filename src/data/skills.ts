import type { SkillGroup } from '../types'

// Ali Nassef: grouped skills improve scanning without unsupported percentages.
export const skillGroups: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'Django', 'FastAPI', 'Python', 'C#', '.NET', 'ASP.NET Core', 'MVC', 'Web API', 'SignalR', 'Cloudflare Workers'] },
  { category: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server', 'SQLite', 'Database Design', 'Relational Databases', 'NoSQL Databases'] },
  { category: 'APIs & Architecture', items: ['REST APIs', 'API Development', 'API Integration', 'Authentication', 'ASP.NET Identity', 'Role-Based Access Control', 'CRUD Operations', 'Entity Framework Core', 'LINQ', 'Drizzle ORM', 'Repository Pattern', 'Real-Time Communication'] },
  { category: 'AI & Data', items: ['Machine Learning', 'Deep Learning', 'AI APIs', 'AI Integration', 'AI Model Development', 'Prompt Engineering', 'Google Gemini API', 'Function Calling', 'Local LLMs (Ollama)', 'Computer Vision', 'YOLO', 'Face Recognition', 'scikit-learn', 'XGBoost', 'Streamlit', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'OpenCV', 'Data Processing', 'Digital Signal Processing'] },
  { category: 'Embedded & IoT', items: ['ESP32', 'Arduino', 'FreeRTOS', 'Sensors & Actuators', 'Serial Communication'] },
  { category: 'Programming', items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'C++', 'Java', 'SQL'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'MySQL Workbench', 'Debugging', 'Version Control', 'Docker', 'GitHub Actions', 'Vite', 'xUnit', 'Automated Testing'] },
  { category: 'Foundations', items: ['Object-Oriented Programming', 'Problem Solving', 'Software Engineering'] },
]

export const softSkills = ['Fast Learning', 'Communication', 'Team Collaboration', 'Leadership', 'Adaptability', 'Time Management']

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2 (IELTS)' },
  { name: 'German', level: 'A1 (Goethe)' },
  { name: 'Italian', level: 'Basic' },
]
