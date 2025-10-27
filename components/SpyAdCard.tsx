import React from 'react';
import { SpiedAd } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import PlayIcon from './icons/PlayIcon';
import EyeIcon from './icons/EyeIcon';
import HeartIcon from './icons/HeartIcon';
import CommentIcon from './icons/CommentIcon';

interface SpyAdCardProps {
    ad: SpiedAd;
}

const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}Tr`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}N`;
    return num.toString();
}

const SpyAdCard: React.FC<SpyAdCardProps> = ({ ad }) => {
  return (
    <Card className="flex flex-col">
      <div className="relative mb-4">
        <img src={ad.thumbnailUrl} alt="Ad creative" className="w-full aspect-[9/16] object-cover rounded-lg" />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <a href={ad.videoUrl} target="_blank" rel="noopener noreferrer" className="bg-white/20 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/40 transition-colors">
                <PlayIcon />
            </a>
        </div>
      </div>
      
      <p className="text-sm text-text-secondary mb-3 flex-grow">{ad.adCopy}</p>

      <div className="flex justify-between items-center text-text-secondary text-sm mb-4">
        <div className="flex items-center gap-1">
            <EyeIcon />
            <span>{formatNumber(ad.views)}</span>
        </div>
         <div className="flex items-center gap-1">
            <HeartIcon />
            <span>{formatNumber(ad.likes)}</span>
        </div>
         <div className="flex items-center gap-1">
            <CommentIcon />
            <span>{formatNumber(ad.comments)}</span>
        </div>
      </div>

      <a href={ad.landingPageUrl} target="_blank" rel="noopener noreferrer">
        <Button size="sm" variant="secondary" className="w-full">
            Xem Trang đích
        </Button>
      </a>
    </Card>
  );
};

export default SpyAdCard;