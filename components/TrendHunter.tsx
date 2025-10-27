import React from 'react';
import { Trend, ProductOpportunity } from '../types';
import Card from './ui/Card';
import TrendingIcon from './icons/TrendingIcon';
import MagicIcon from './icons/MagicIcon';
import Button from './ui/Button';
import { MagicWandIcon } from './icons/MagicWandIcon';

const mockHashtags: Trend[] = [
    { id: 'h1', name: '#reviewlamdep', growth: 152, type: 'Hashtag' },
    { id: 'h2', name: '#unboxing', growth: 121, type: 'Hashtag' },
    { id: 'h3', name: '#dogiadung', growth: 98, type: 'Hashtag' },
    { id: 'h4', name: '#decorphong', growth: 75, type: 'Hashtag' },
];

const mockSounds: Trend[] = [
    { id: 's1', name: 'Nhạc Lo-fi nhẹ nhàng', growth: 210, type: 'Sound' },
    { id: 's2', name: 'Nhạc Pop Viral sôi động', growth: 180, type: 'Sound' },
    { id: 's3', name: 'Âm thanh Meme hài hước', growth: 115, type: 'Sound' },
];

const mockOpportunities: ProductOpportunity[] = [
    { id: 'o1', productCategory: 'Chăm sóc da', reason: "Đang thịnh hành với hashtag '#reviewlamdep'", trendScore: 92, relatedTrend: '#reviewlamdep' },
    { id: 'o2', productCategory: 'Trang trí nhà cửa', reason: "Phổ biến với âm thanh 'Nhạc Lo-fi nhẹ nhàng'", trendScore: 85, relatedTrend: 'Nhạc Lo-fi nhẹ nhàng' },
    { id: 'o3', productCategory: 'Dụng cụ nhà bếp', reason: "Tương tác cao trên '#dogiadung' và '#unboxing'", trendScore: 81, relatedTrend: '#dogiadung' },
];

interface TrendHunterProps {
    onGenerateCampaign: (opportunity: ProductOpportunity) => void;
}


const TrendHunter: React.FC<TrendHunterProps> = ({ onGenerateCampaign }) => {
  return (
    <div>
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Săn Xu hướng</h1>
            <p className="text-text-secondary mt-1">Khám phá những gì đang viral trên TikTok và tìm ra sản phẩm "win" tiếp theo của bạn.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column 1: Opportunities */}
            <div className="lg:col-span-2">
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <MagicIcon />
                        <h2 className="text-xl font-semibold text-text-primary">Cơ hội Sản phẩm từ AI</h2>
                    </div>
                    <div className="space-y-4">
                        {mockOpportunities.map(op => (
                            <div key={op.id} className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex items-center justify-between">
                                <div>
                                    <h3 className="font-bold text-primary">{op.productCategory}</h3>
                                    <p className="text-sm text-text-secondary mt-1">{op.reason}</p>
                                </div>
                                <div className="text-right flex-shrink-0 ml-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <p className="text-2xl font-bold text-accent">{op.trendScore}</p>
                                        <p className="text-xs text-text-secondary leading-tight">Điểm<br />Xu hướng</p>
                                    </div>
                                    <Button onClick={() => onGenerateCampaign(op)} size="sm" variant="primary" className="mt-2 text-xs flex items-center gap-2">
                                       <MagicWandIcon /> Tạo Chiến dịch 1-Click
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Column 2: Trends */}
            <div>
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingIcon />
                        <h2 className="text-xl font-semibold text-text-primary">Xu hướng Trực tiếp</h2>
                    </div>
                    <div>
                        <h3 className="font-semibold text-text-secondary text-sm mb-2">Hashtag Thịnh hành</h3>
                        <div className="space-y-2 mb-6">
                            {mockHashtags.map(tag => (
                                <div key={tag.id} className="flex justify-between items-center text-sm">
                                    <span className="text-text-primary">{tag.name}</span>
                                    <span className="text-green-400 font-bold">+{tag.growth}%</span>
                                </div>
                            ))}
                        </div>
                        <h3 className="font-semibold text-text-secondary text-sm mb-2">Âm thanh Thịnh hành</h3>
                         <div className="space-y-2">
                            {mockSounds.map(sound => (
                                <div key={sound.id} className="flex justify-between items-center text-sm">
                                    <span className="text-text-primary">{sound.name}</span>
                                    <span className="text-green-400 font-bold">+{sound.growth}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    </div>
  );
};

export default TrendHunter;