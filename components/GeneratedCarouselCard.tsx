import React from 'react';
import { GeneratedCarousel } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';

interface GeneratedCarouselCardProps {
  carousel: GeneratedCarousel;
}

const GeneratedCarouselCard: React.FC<GeneratedCarouselCardProps> = ({ carousel }) => {
  return (
    <Card>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {carousel.images.slice(0, 5).map((img, i) => (
          <div key={i} className={`relative rounded-lg overflow-hidden aspect-square ${i === 4 ? 'bg-slate-200 flex items-center justify-center text-text-primary font-bold text-xl' : ''}`}>
             <img src={img} className="w-full h-full object-cover" />
             {i === 4 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white">+{carousel.images.length - 4}</div>}
          </div>
        ))}
         <div className="bg-slate-100 rounded-lg aspect-square col-span-2 flex items-center justify-center p-2 text-center">
            <p className="font-bold text-text-primary">{carousel.headline}</p>
         </div>
      </div>
      
      <div className="flex space-x-2 mt-auto">
        <Button size="sm" variant="secondary" className="w-full">Tải xuống Ảnh</Button>
        <Button size="sm" variant="primary" className="w-full">Tạo Quảng cáo cuộn</Button>
      </div>
    </Card>
  );
};

export default GeneratedCarouselCard;