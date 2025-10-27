import React from 'react';
import { View } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';

interface UserGuideProps {
  setCurrentView: (view: View) => void;
}

const GuideStep: React.FC<{
  step: number;
  title: string;
  description: string;
  buttonText: string;
  targetView: View;
  onNavigate: (view: View) => void;
}> = ({ step, title, description, buttonText, targetView, onNavigate }) => (
  <Card>
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center rounded-full font-bold text-xl">
        {step}
      </div>
      <div>
        <h3 className="text-xl font-bold text-text-primary">{title}</h3>
        <p className="text-text-secondary mt-1 mb-4">{description}</p>
        <Button onClick={() => onNavigate(targetView)} size="sm">
          {buttonText}
        </Button>
      </div>
    </div>
  </Card>
);


const UserGuide: React.FC<UserGuideProps> = ({ setCurrentView }) => {
  const steps = [
    {
      step: 1,
      title: 'Kết nối Sức mạnh',
      description: 'Đây là bước đầu tiên và quan trọng nhất. Kết nối tài khoản Shopee Affiliate của bạn để tự động hóa việc tạo link, lấy dữ liệu sản phẩm và đánh giá thật.',
      buttonText: 'Đi đến Tích hợp',
      targetView: View.Integrations
    },
    {
      step: 2,
      title: 'Săn lùng "Mỏ Vàng"',
      description: 'Sử dụng AI để phân tích các xu hướng đang nổi trên TikTok. Module này sẽ gợi ý các ngách sản phẩm tiềm năng có khả năng viral cao.',
      buttonText: 'Đi đến Săn Xu hướng',
      targetView: View.TrendHunter
    },
    {
      step: 3,
      title: 'Giải phóng "Phép thuật" với 1-Click',
      description: 'Sau khi tìm thấy cơ hội, hãy sử dụng tính năng mạnh mẽ nhất: "Tạo Chiến dịch 1-Click". AI sẽ tự động làm mọi thứ từ tìm sản phẩm, viết kịch bản, đến tạo video.',
      buttonText: 'Tìm cơ hội trong Săn Xu hướng',
      targetView: View.TrendHunter
    },
    {
      step: 4,
      title: 'Quản lý & Tối ưu Tài sản',
      description: 'Toàn bộ nội dung (video, link, trang đích) được tạo ra sẽ nằm ở đây. Quản lý link thông minh và đánh dấu các sản phẩm "Win" để tái sử dụng.',
      buttonText: 'Đi đến Quản lý Link',
      targetView: View.LinkManager
    },
     {
      step: 5,
      title: 'Đọc Vị Dữ liệu',
      description: 'Theo dõi hiệu suất của từng video, từng link. Bảng điều khiển hợp nhất sẽ cho bạn biết chính xác ROI và các chỉ số quan trọng khác theo thời gian thực.',
      buttonText: 'Đi đến Phân tích',
      targetView: View.Analytics
    },
     {
      step: 6,
      title: 'Bật "Lái tự động"',
      description: 'Thiết lập các quy tắc để AI tự động quản lý chiến dịch của bạn, ví dụ: tự động tắt quảng cáo lỗ hoặc tăng ngân sách cho quảng cáo lãi.',
      buttonText: 'Đi đến Tự động hóa',
      targetView: View.Automation
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Hướng dẫn Sử dụng AdMaster Hiệu quả</h1>
        <p className="text-text-secondary mt-1">Làm theo lộ trình 6 bước sau để biến AdMaster thành cỗ máy kiếm tiền của bạn.</p>
      </div>
      <div className="space-y-6">
        {steps.map(stepInfo => (
          <GuideStep 
            key={stepInfo.step}
            {...stepInfo}
            onNavigate={setCurrentView}
          />
        ))}
      </div>
    </div>
  );
};

export default UserGuide;
