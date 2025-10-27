import React, { useState } from 'react';
import { SpiedAd } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import SearchIcon from './icons/SearchIcon';
import SpyAdCard from './SpyAdCard';


const mockSpiedAds: SpiedAd[] = [
    { id: 'spy-1', videoUrl: '#', thumbnailUrl: 'https://picsum.photos/seed/spy1/400/700', adCopy: "Dụng cụ nhà bếp từ Shopee này đã thay đổi cuộc đời tôi! BẠN PHẢI XEM. #shopeefinds #dogiadung", views: 1200000, likes: 85000, comments: 2300, landingPageUrl: '#' },
    { id: 'spy-2', videoUrl: '#', thumbnailUrl: 'https://picsum.photos/seed/spy2/400/700', adCopy: "Chiếc đèn bàn hoàn hảo cho góc làm việc của bạn. Giảm 50% trên Shopee hôm nay! #desksetup #shopeehaul", views: 850000, likes: 62000, comments: 1500, landingPageUrl: '#' },
    { id: 'spy-3', videoUrl: '#', thumbnailUrl: 'https://picsum.photos/seed/spy3/400/700', adCopy: "Cuối cùng cũng tìm thấy tai nghe không bị rơi! Link trong giỏ hàng màu vàng nhé. #techtok #tainghebluetooth", views: 2500000, likes: 150000, comments: 4500, landingPageUrl: '#' },
    { id: 'spy-4', videoUrl: '#', thumbnailUrl: 'https://picsum.photos/seed/spy4/400/700', adCopy: "Review chân thực về quạt mini viral của Shopee. Có đáng tiền không? #reviewcongnghe #muahe", views: 500000, likes: 35000, comments: 980, landingPageUrl: '#' },
];


const AdSpyTool: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<SpiedAd[]>(mockSpiedAds);

    const handleSearch = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            if (searchTerm.trim() === '') {
                setResults(mockSpiedAds);
            } else {
                // simple mock filter
                const filtered = mockSpiedAds.filter(ad => ad.adCopy.toLowerCase().includes(searchTerm.toLowerCase()));
                setResults(filtered);
            }
            setIsLoading(false);
        }, 1000);
    }

  return (
    <div>
        <Card className="mb-8">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Ad Spy - TikTok Affiliate</h2>
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Input 
                        type="text"
                        placeholder="Tìm theo từ khóa (VD: 'đồ gia dụng Shopee', 'review nồi chiên')..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <SearchIcon />
                    </div>
                </div>
                <Button onClick={handleSearch} disabled={isLoading}>
                    {isLoading ? 'Đang tìm...' : 'Tìm Quảng cáo'}
                </Button>
            </div>
        </Card>

        {isLoading ? (
            <div className="text-center text-text-secondary">Đang tải kết quả...</div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {results.length > 0 ? (
                    results.map(ad => <SpyAdCard key={ad.id} ad={ad} />)
                ) : (
                     <div className="col-span-full text-center py-12">
                        <p className="text-text-secondary">Không tìm thấy kết quả cho "{searchTerm}".</p>
                        <p className="text-text-secondary text-sm mt-2">Hãy thử một từ khóa khác.</p>
                    </div>
                )}
            </div>
        )}
    </div>
  );
};

export default AdSpyTool;