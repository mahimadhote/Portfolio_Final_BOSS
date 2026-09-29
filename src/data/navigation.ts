export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About me', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: '/Mahima_Dhote_Resume.pdf', isExternal: true },
];

