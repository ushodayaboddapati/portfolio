import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiDocker,
  SiScikitlearn,
  SiTensorflow,
  SiNumpy,
  SiPandas,
  SiTypescript,
} from 'react-icons/si';
import { FaJava, FaDatabase, FaCss3Alt } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';

const skills = [
  {
    category: 'Languages',
    items: [
      { label: 'Java', icon: <FaJava /> },
      { label: 'Python', icon: <SiPython /> },
      { label: 'JavaScript', icon: <SiJavascript /> },
      { label: 'TypeScript', icon: <SiTypescript /> },
      { label: 'C', icon: <FaDatabase /> },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { label: 'React', icon: <SiReact /> },
      { label: 'HTML5', icon: <SiHtml5 /> },
      { label: 'CSS3', icon: <FaCss3Alt /> },
      { label: 'Tailwind CSS', icon: <SiTailwindcss /> },
    ],
  },
  {
    category: 'Backend',
    items: [
      { label: 'Spring Boot', icon: <SiSpringboot /> },
      { label: 'Node.js', icon: <SiNodedotjs /> },
      { label: 'Express.js', icon: <SiExpress /> },
    ],
  },
  {
    category: 'Databases',
    items: [
      { label: 'MySQL', icon: <SiMysql /> },
      { label: 'MongoDB', icon: <SiMongodb /> },
      { label: 'PostgreSQL', icon: <SiPostgresql /> },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { label: 'Git', icon: <SiGit /> },
      { label: 'GitHub', icon: <SiGithub /> },
      { label: 'Docker', icon: <SiDocker /> },
      { label: 'VS Code', icon: <TbApi /> },
      { label: 'Postman', icon: <TbApi /> },
    ],
  },
  {
    category: 'AI/ML',
    items: [
      { label: 'TensorFlow', icon: <SiTensorflow /> },
      { label: 'scikit-learn', icon: <SiScikitlearn /> },
      { label: 'Pandas', icon: <SiPandas /> },
      { label: 'NumPy', icon: <SiNumpy /> },
    ],
  },
];

export default skills;
