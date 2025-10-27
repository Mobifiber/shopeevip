import React from 'react';
import { VideoTemplate } from '../types';

interface TemplateCardProps {
  template: VideoTemplate;
  isSelected: boolean;
  onClick: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, isSelected, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg p-4 cursor-pointer border-2 transition-all duration-200 ${isSelected ? 'border-primary shadow-lg shadow-primary/20' : 'border-slate-200 hover:border-primary'}`}
    >
      <img src={template.previewImage} alt={template.name} className="w-full h-32 object-cover rounded-md mb-3" />
      <h3 className="font-bold text-text-primary">{template.name}</h3>
      <p className="text-sm text-text-secondary mt-1">{template.description}</p>
    </div>
  );
};

export default TemplateCard;