import traileaseImg from '../assets/project_trailease.jpg';
import littleLemonImg from '../assets/project_little_lemon.png';
import bucketlistImg from '../assets/project_bucketlist.png';

export interface Project {
  id: string;
  title: string;
  tags: string[];
  image: string;
  link: string;
  linkLabel: string;
}

export const projects: Project[] = [
  {
    id: 'trailease',
    title: 'TRAILEASE',
    tags: ['RESPONSIVE UI', 'USER RESEARCH', 'PROTOTYPING'],
    image: traileaseImg,
    link: '#/project/trailease',
    linkLabel: 'VIEW PROJECT'
  },
  {
    id: 'little-lemon',
    title: 'LITTLE LEMON',
    tags: ['MOBILE APP', 'UI DESIGN', 'PROTOTYPING'],
    image: littleLemonImg,
    link: '#/project/little-lemon',
    linkLabel: 'VIEW PROJECT'
  },
  {
    id: 'bucketlist',
    title: 'BUCKETLIST',
    tags: ['WEB APP', 'UX DESIGN', 'SYSTEM ARCHITECTURE'],
    image: bucketlistImg,
    link: '#/project/bucketlist',
    linkLabel: 'EXPLORE CASE STUDY'
  }
];
