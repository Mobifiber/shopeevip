
import React from 'react';
import Card from './ui/Card';

const Dashboard: React.FC = () => {
    const stats = [
        { title: 'Tổng ROI', value: '152%', change: '+12.5%', isPositive: true, description: 'so với 30 ngày trước' },
        { title: 'Tổng Hoa hồng', value: '28.950.000₫', change: '+8.2%', isPositive: true, description: 'so với 30 ngày trước' },
        { title: 'Chi tiêu Quảng cáo', value: '19.050.000₫', change: '-2.1%', isPositive: false, description: 'so với 30 ngày trước' },
        { title: 'Lượt nhấp', value: '25,842', change: '+21.7%', isPositive: true, description: 'so với 30 ngày trước' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-text-primary mb-6">Bảng điều khiển</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <div className="flex justify-between items-start">
                            <h3 className="text-md font-medium text-text-secondary">{stat.title}</h3>
                        </div>
                        <p className="text-3xl font-bold mt-2 text-text-primary">{stat.value}</p>
                        <div className="flex items-center mt-2">
                            <span className={`text-sm font-semibold ${stat.isPositive ? 'text-green-400' : 'text-red-400'}`}>{stat.change}</span>
                            <span className="text-xs text-text-secondary ml-2">{stat.description}</span>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="mt-8">
                <Card>
                    <h2 className="text-xl font-semibold text-text-primary mb-4">Chào mừng đến với Shopee-Tik AdMaster</h2>
                    <p className="text-text-secondary mb-4">
                        Đây là trung tâm đầu não để bạn tối ưu hóa và tự động hóa các chiến dịch affiliate Shopee trên TikTok. Dưới đây là hướng dẫn nhanh về các mô-đun:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-text-secondary">
                        <li><strong>Lõi (Link & Trang):</strong> Quản lý tất cả các link affiliate Shopee của bạn. Tự động tạo link thông minh với SubID và các trang đích 1-click có tỷ lệ chuyển đổi cao để tránh các hạn chế của TikTok.</li>
                        <li><strong>Sáng tạo (Nội dung AI):</strong> Tạm biệt việc tạo video thủ công. Dán một link sản phẩm Shopee và AI của chúng tôi sẽ tạo ra hàng chục video quảng cáo tiềm năng cao để thử nghiệm A/B trong vài giây.</li>
                        <li><strong>Phân tích (Dữ liệu):</strong> Nguồn dữ liệu đáng tin cậy duy nhất. Chúng tôi hợp nhất dữ liệu từ TikTok Ads và Shopee Affiliate để cung cấp cho bạn một cái nhìn rõ ràng, theo thời gian thực về ROI cho mỗi chiến dịch, nhóm quảng cáo và nội dung sáng tạo.</li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;