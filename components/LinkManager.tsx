import React, { useState } from 'react';
import { AffiliateLink } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import StarIcon from './icons/StarIcon';
import LandingPagePreview from './LandingPagePreview';
import WinningProductCard from './WinningProductCard';

// Updated mock data with new fields
const mockLinks: AffiliateLink[] = [
  { id: '1', productName: 'Tai nghe Bluetooth không dây', shopeeUrl: 'shopee.vn/item1', productImage: 'https://picsum.photos/seed/item1/400/400', smartLink: 'admaster.io/xyz123?sub_id=tiktok_main', clicks: 1250, commission: 150.25, landingPageStatus: 'Generated', landingPageUrl: 'admaster.io/p/xyz123', isWinning: true, avgROI: 215, abTest: { active: true, versionB_ctr_uplift: 8.5 } },
  { id: '2', productName: 'Quạt mini cầm tay', shopeeUrl: 'shopee.vn/item2', productImage: 'https://picsum.photos/seed/item2/400/400', smartLink: 'admaster.io/abc456?sub_id=tiktok_main', clicks: 830, commission: 95.50, landingPageStatus: 'Generated', landingPageUrl: 'admaster.io/p/abc456', isWinning: false, abTest: { active: false, versionB_ctr_uplift: 0 } },
  { id: '3', productName: 'Đèn bàn học phong cách tối giản', shopeeUrl: 'shopee.vn/item3', productImage: 'https://picsum.photos/seed/item3/400/400', smartLink: 'admaster.io/def789?sub_id=tiktok_main', clicks: 2100, commission: 230.00, landingPageStatus: 'Not Generated', isWinning: true, avgROI: 180 },
  { id: '4', productName: 'Thảm tập Yoga kèm dây đeo', shopeeUrl: 'shopee.vn/item4', productImage: 'https://picsum.photos/seed/item4/400/400', smartLink: 'admaster.io/ghi012?sub_id=tiktok_main', clicks: 540, commission: 60.75, landingPageStatus: 'Generated', landingPageUrl: 'admaster.io/p/ghi012', isWinning: false, abTest: { active: true, versionB_ctr_uplift: -2.1 } },
];

type ViewTab = 'all' | 'winning';

interface LinkManagerProps {
    isShopeeConnected: boolean;
}

const LinkManager: React.FC<LinkManagerProps> = ({ isShopeeConnected }) => {
  const [links, setLinks] = useState<AffiliateLink[]>(mockLinks);
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [previewLink, setPreviewLink] = useState<AffiliateLink | null>(null);

  const handleAddLink = () => {
    if (!newLinkUrl.trim()) return;
    setIsAdding(true);
    // Simulate API call and scraping
    setTimeout(() => {
      const newId = (links.length + 1).toString();
      const productSeed = newLinkUrl.slice(-6); // use part of URL for image consistency

      // Use "real" data if connected, otherwise use generic mock data
      const productName = isShopeeConnected 
        ? `Nồi chiên không dầu Lock&Lock (Từ API)` 
        : `Sản phẩm vừa lấy #${newId}`;
      
      const smartLinkBase = isShopeeConnected
        ? `admaster.io/locknlock?aff_id=123`
        : `admaster.io/new${Math.floor(Math.random() * 1000)}`;

      const newLink: AffiliateLink = {
        id: newId,
        productName: productName,
        shopeeUrl: newLinkUrl,
        productImage: `https://picsum.photos/seed/${productSeed}/400/400`,
        smartLink: `${smartLinkBase}&subid1=tiktok&subid2={CAMPAIGN}&subid3={CREATIVE}`,
        clicks: 0,
        commission: 0,
        landingPageStatus: 'Not Generated',
        isWinning: false,
      };
      setLinks([newLink, ...links]);
      setNewLinkUrl('');
      setIsAdding(false);
    }, 1500);
  };

  const handleGeneratePage = (id: string) => {
    setLinks(links.map(link => {
      if (link.id === id) {
        // First set to generating
        setTimeout(() => {
            // Then set to generated
            setLinks(currentLinks => currentLinks.map(l => l.id === id ? { ...l, landingPageStatus: 'Generated', landingPageUrl: `admaster.io/p/new${l.id}`, abTest: { active: false, versionB_ctr_uplift: 0 } } : l));
        }, 1000);
        return { ...link, landingPageStatus: 'Generating...' };
      }
      return link;
    }));
  };
  
  const handleMarkAsWinner = (id: string) => {
    setLinks(links.map(link => 
      link.id === id ? { ...link, isWinning: !link.isWinning, avgROI: link.isWinning ? undefined : (Math.floor(Math.random() * 100) + 150) } : link
    ));
  };
  
  const winningProducts = links.filter(link => link.isWinning);

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-6">Lõi: Quản lý Link & Trang</h1>
      
      <Card>
        <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-text-primary">1. Tạo Link Thông minh</h2>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${isShopeeConnected ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-600'}`}>
                {isShopeeConnected ? 'Đã kết nối Shopee API' : 'Chưa kết nối API'}
            </span>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-2">
          <Input 
            type="text"
            placeholder="Dán link sản phẩm Shopee của bạn vào đây..."
            value={newLinkUrl}
            onChange={(e) => setNewLinkUrl(e.target.value)}
            className="flex-grow"
          />
          <Button onClick={handleAddLink} disabled={isAdding}>
            {isAdding ? 'Đang lấy dữ liệu...' : 'Tạo Link Thông minh'}
          </Button>
        </div>
        <p className="text-sm text-text-secondary">
          {isShopeeConnected 
            ? "Chúng tôi sẽ dùng API để lấy tên, ảnh và tạo link affiliate chính xác."
            : "Chúng tôi sẽ chuyển nó thành link affiliate, lấy dữ liệu sản phẩm và tạo cấu trúc SubID để theo dõi."
          }
        </p>
      </Card>
      
      <div className="mt-8">
        <div className="flex border-b border-slate-200 mb-6">
            <button onClick={() => setActiveTab('all')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'all' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Tất cả Link ({links.length})
            </button>
            <button onClick={() => setActiveTab('winning')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'winning' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Sản phẩm "Win" ({winningProducts.length})
            </button>
        </div>

        {activeTab === 'all' && (
             <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                    <thead className="border-b border-slate-200">
                        <tr>
                        <th className="p-4 text-sm font-semibold text-text-secondary">Sản phẩm</th>
                        <th className="p-4 text-sm font-semibold text-text-secondary">Link Thông minh</th>
                        <th className="p-4 text-sm font-semibold text-text-secondary">Trang đích</th>
                        <th className="p-4 text-sm font-semibold text-text-secondary">Thử nghiệm A/B</th>
                        <th className="p-4 text-sm font-semibold text-text-secondary text-center">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {links.map(link => (
                        <tr key={link.id} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                            <td className="p-4">
                                <div className="flex items-center gap-4">
                                    <img src={link.productImage} alt={link.productName} className="w-12 h-12 object-cover rounded-md" />
                                    <div>
                                      <span className="text-text-primary font-medium">{link.productName}</span>
                                      <div className="text-text-secondary text-sm">Lượt nhấp: {link.clicks.toLocaleString()} | HH: <span className="text-green-500">${link.commission.toFixed(2)}</span></div>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 text-accent text-xs font-mono hover:underline cursor-pointer">{link.smartLink}</td>
                            <td className="p-4 text-center">
                            {link.landingPageStatus === 'Generated' ? (
                                <div className="flex flex-col items-center gap-1">
                                    <span className="px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded-full">Đã tạo</span>
                                    <button onClick={() => setPreviewLink(link)} className="text-xs text-accent hover:underline">Xem trước & A/B Test</button>
                                </div>
                            ) : link.landingPageStatus === 'Generating...' ? (
                                <span className="px-2 py-0.5 text-xs font-medium text-amber-700 bg-amber-100 rounded-full animate-pulse">Đang tạo...</span>
                            ) : (
                                <Button onClick={() => handleGeneratePage(link.id)} size="sm">
                                Tạo Trang
                                </Button>
                            )}
                            </td>
                            <td className="p-4">
                              {link.abTest ? (
                                link.abTest.active ? (
                                  <div className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs ${link.abTest.versionB_ctr_uplift > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                      <span className="font-bold">Bản B thắng</span>
                                      <span>({link.abTest.versionB_ctr_uplift > 0 ? '+' : ''}{link.abTest.versionB_ctr_uplift.toFixed(1)}% CTR)</span>
                                  </div>
                                ) : (
                                  <span className="px-2 py-1 text-xs text-text-secondary bg-slate-200 rounded-full">Không hoạt động</span>
                                )
                              ) : (
                                <span className="text-xs text-text-secondary">—</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                                <button onClick={() => handleMarkAsWinner(link.id)} className={`p-2 rounded-full ${link.isWinning ? 'text-yellow-500 bg-yellow-100' : 'text-slate-400 hover:bg-slate-100'}`}>
                                    <StarIcon isFilled={link.isWinning}/>
                                </button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
            </Card>
        )}

        {activeTab === 'winning' && (
            <div>
                {winningProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {winningProducts.map(link => <WinningProductCard key={link.id} link={link} />)}
                    </div>
                ) : (
                    <Card className="text-center py-12">
                        <p className="text-text-secondary">Bạn chưa đánh dấu sản phẩm nào là 'Sản phẩm Win'.</p>
                        <p className="text-text-secondary text-sm mt-2">Vào tab 'Tất cả Link' và nhấp vào biểu tượng ngôi sao trên các sản phẩm có lợi nhuận của bạn!</p>
                    </Card>
                )}
            </div>
        )}
      </div>

      {previewLink && <LandingPagePreview link={previewLink} onClose={() => setPreviewLink(null)} />}
    </div>
  );
};

export default LinkManager;