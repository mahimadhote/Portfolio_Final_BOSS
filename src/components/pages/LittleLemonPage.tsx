import React from 'react';
import { MicronetMailPage } from './MicronetMailPage';

interface LittleLemonPageProps {
  onClose: () => void;
}

export const LittleLemonPage: React.FC<LittleLemonPageProps> = ({ onClose }) => {
  return <MicronetMailPage onClose={onClose} />;
};

export default LittleLemonPage;
