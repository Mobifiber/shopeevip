import React, { useState } from 'react';
import { AffiliateLink } from '../types';
import Button from './ui/Button';

interface LandingPagePreviewProps {
  link: AffiliateLink | null;
  onClose: () => void;
}

type PreviewTab = 'A' | 'B';

const LandingPagePreview: React.FC<LandingPagePreviewProps> = ({ link, onClose }) => {
  if (!link) return null;

  const [activeTab, setActiveTab] = useState<PreviewTab>('A');
  const [versionB, setVersionB] = useState({
      headline: `${link.productName} - GIẢM 50%!`,
      ctaColor: '#3B82F6' // blue-500
  });

  const previewData = {
      A: {
          headline: link.productName,
          ctaColor: '#F97316' // orange-500
      },
      B: {
          headline: versionB.headline,
          ctaColor: versionB.ctaColor
      }
  }

  const currentPreview = previewData[activeTab];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-surface rounded-xl shadow-2xl p-4 md:p-6 flex flex-col md:flex-row gap-6 w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        
        {/* Mobile Preview */}
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-lg font-bold text-text-primary mb-4">Xem trước Trực tiếp (Mobile)</h3>
          <div className="w-full max-w-[350px] aspect-[9/19.5] bg-slate-800 rounded-3xl p-3 border-4 border-slate-600 shadow-lg overflow-hidden">
              <div className="bg-white text-black h-full w-full rounded-2xl overflow-y-auto">
                <img src={link.productImage} alt={link.productName} className="w-full h-auto object-cover" />
                <div className="p-4">
                  <h2 className="text-lg font-bold text-slate-800">{currentPreview.headline}</h2>
                  <p className="text-2xl font-extrabold my-2" style={{ color: currentPreview.ctaColor }}>450.000₫</p>
                  <p className="text-sm text-slate-600 mb-4">
                    Đây là một mô tả ngắn, hấp dẫn về sản phẩm, nêu bật những lợi ích chính và lý do bạn nên mua nó ngay bây giờ!
                  </p>
                </div>
                <div className="p-4 sticky bottom-0 bg-white border-t">
                  <a href={link.smartLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center text-white font-bold py-3 px-4 rounded-lg transition-colors" style={{ backgroundColor: currentPreview.ctaColor }}>
                    MUA NGAY TRÊN SHOPEE
                  </a>
                </div>
              </div>
          </div>
        </div>

        {/* Customization Options */}
        <div className="w-full md:w-80 flex-shrink-0">
          <h3 className="text-lg font-bold text-text-primary mb-4">Thử nghiệm A/B</h3>
          <div className="flex border-b border-slate-200 mb-4">
            <button onClick={() => setActiveTab('A')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'A' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Bản A (Đối chứng)
            </button>
            <button onClick={() => setActiveTab('B')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'B' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Bản B
            </button>
          </div>
          
          {activeTab === 'A' && (
            <div className="text-sm text-text-secondary p-4 bg-slate-100 rounded-lg">
                Đây là phiên bản gốc. Lưu lượng truy cập sẽ được chia 50/50 giữa Bản A và Bản B để xem phiên bản nào hoạt động tốt hơn.
            </div>
          )}

          {activeTab === 'B' && (
            <div className="space-y-4">
                 <div>
                    <label className="text-sm font-medium text-text-secondary mb-1 block">Tiêu đề</label>
                    <input 
                        type="text" 
                        value={versionB.headline}
                        onChange={(e) => setVersionB({...versionB, headline: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-text-primary text-sm"
                    />
                 </div>
                 <div>
                    <label className="text-sm font-medium text-text-secondary mb-1 block">Màu nút CTA</label>
                    <input 
                        type="color" 
                        value={versionB.ctaColor}
                        onChange={(e) => setVersionB({...versionB, ctaColor: e.target.value})}
                        className="w-full h-10 p-1 bg-white border border-slate-300 rounded-lg"
                    />
                 </div>
                 <Button className="w-full">Lưu Bản B</Button>
            </div>
          )}
          <Button onClick={onClose} variant="secondary" className="w-full mt-auto absolute bottom-6 right-6 w-[18.5rem]">Đóng Xem trước</Button>
        </div>

      </div>
    </div>
  );
};

export default LandingPagePreview;