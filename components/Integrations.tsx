import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import PlugIcon from './icons/PlugIcon';

interface IntegrationsProps {
  isConnected: boolean;
  setConnected: (isConnected: boolean) => void;
}

const Integrations: React.FC<IntegrationsProps> = ({ isConnected, setConnected }) => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Tích hợp</h1>
        <p className="text-text-secondary mt-1">Kết nối tài khoản của bạn để mở khóa các tính năng tự động hóa mạnh mẽ.</p>
      </div>

      <Card>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <img src="https://deo.shopeemobile.com/shopee/shopee-pcmall-live-sg/assets/ca5d12cb805c52a1488c157d863e46b8.png" alt="Shopee Logo" className="w-8 h-8"/>
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">Shopee Affiliate</h2>
              <p className="text-sm text-text-secondary">Tự động tạo link, lấy dữ liệu sản phẩm và đánh giá.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            {isConnected ? (
              <>
                <div className="flex items-center gap-2 text-green-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold text-sm">Đã kết nối</span>
                </div>
                <Button variant="secondary" onClick={() => setConnected(false)}>Ngắt kết nối</Button>
              </>
            ) : (
              <Button onClick={() => setConnected(true)} className="flex items-center gap-2">
                <PlugIcon />
                Kết nối
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Integrations;
