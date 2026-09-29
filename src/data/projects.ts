import traileaseImg from '../assets/trailease_hero_desk.png';
import micronetMailImg from '../assets/project_micronet_mail.png';
import spacetechImg from '../assets/project_spacetech.png';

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
    id: 'micronet-mail',
    title: 'MICRONET MAIL',
    tags: ['MOBILE APP', 'UI/UX DESIGN', 'COMMUNICATION'],
    image: micronetMailImg,
    link: '#/project/micronet-mail',
    linkLabel: 'VIEW PROJECT'
  },
  {
    id: 'spacetech-analytics',
    title: 'SPACETECH ANALYTICS',
    tags: ['CORPORATE WEBSITE', 'BRANDING', 'RESPONSIVE DESIGN'],
    image: spacetechImg,
    link: '#/project/spacetech-analytics',
    linkLabel: 'EXPLORE CASE STUDY'
  }
];
