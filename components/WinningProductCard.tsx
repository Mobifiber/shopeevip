
import React from 'react';
import { AffiliateLink } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';

interface WinningProductCardProps {
  link: AffiliateLink;
}

const WinningProductCard: React.FC<WinningProductCardProps> = ({ link }) => {
  const handleReuse = () => {
    alert(`Đang tạo chiến dịch mới cho: ${link.productName}`);
  };

  return (
    <Card className="relative">
      <img src={link.productImage} alt={link.productName} className="w-full h-48 object-cover rounded-lg mb-4" />
      <h3 className="font-bold text-text-primary mb-2 flex-grow">{link.productName}</h3>
      
      <div className="flex justify-between items-center text-sm mb-4">
        <div className="text-center">
            <p className="text-text-secondary text-xs">Hoa hồng</p>
            <p className="font-bold text-primary">${link.commission.toFixed(2)}</p>
        </div>
        <div className="text-center">
            <p className="text-text-secondary text-xs">ROI TB</p>
            <p className="font-bold text-green-400">{link.avgROI}%</p>
        </div>
        <div className="text-center">
            <p className="text-text-secondary text-xs">Lượt nhấp</p>
            <p className="font-bold text-accent">{link.clicks.toLocaleString()}</p>
        </div>
      </div>

      <Button onClick={handleReuse} size="sm" className="w-full">
        Tái sử dụng Sản phẩm
      </Button>
      <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        SẢN PHẨM WIN
      </div>
    </Card>
  );
};

export default WinningProductCard;