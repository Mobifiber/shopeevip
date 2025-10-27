import React, { useState } from 'react';
import { View, ProductOpportunity, GeneratedVideo, GeneratedCarousel, AdCaption } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LinkManager from './components/LinkManager';
import CreativeStudio from './components/CreativeStudio';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AutomationRules from './components/AutomationRules';
import TrendHunter from './components/TrendHunter';
import Integrations from './components/Integrations';
import UserGuide from './components/UserGuide';
import { findBestSellingProduct, generateAdScripts, generateVoiceOver, generateVideo, urlToBase64 } from './services/geminiService';
import { MagicWandIcon } from './components/icons/MagicWandIcon';

interface OneClickResults {
    videos: GeneratedVideo[];
    carousels: GeneratedCarousel[];
    captions: AdCaption[];
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Dashboard);
  const [isGeneratingCampaign, setIsGeneratingCampaign] = useState(false);
  const [generationStatus, setGenerationStatus] = useState('');
  const [oneClickResults, setOneClickResults] = useState<OneClickResults | null>(null);
  const [isShopeeConnected, setIsShopeeConnected] = useState(false);

  const handleOneClickCampaign = async (opportunity: ProductOpportunity) => {
    setIsGeneratingCampaign(true);
    setOneClickResults(null);
    try {
        setGenerationStatus("1/6: AI đang phân tích và chọn sản phẩm bán chạy nhất...");
        const foundProduct = await findBestSellingProduct(opportunity.productCategory);
        if (!foundProduct) throw new Error("Không thể tìm thấy sản phẩm phù hợp.");
        
        // Mock assets based on the found product
        const mockAssets = {
            images: Array.from({ length: 8 }, (_, i) => `https://picsum.photos/seed/${foundProduct.productName.slice(0, 5)}/${i}/400/400`),
            reviews: foundProduct.sellingPoints.map((point, i) => ({ id: `r${i}`, author: 'Người dùng AI', text: point })),
        };

        setGenerationStatus('2/6: Đang tạo kịch bản quảng cáo...');
        const reviewTexts = mockAssets.reviews.map(r => r.text);
        const scripts = await generateAdScripts(foundProduct.shopeeUrl, reviewTexts);
        if (!scripts || scripts.length === 0 || scripts[0].id.startsWith('error')) {
            throw new Error(scripts[0]?.main || 'Không thể tạo kịch bản.');
        }
        const firstScript = scripts[0];

        setGenerationStatus('3/6: Đang tạo giọng đọc AI...');
        const voiceOverData = await generateVoiceOver(`${firstScript.hook}. ${firstScript.main}. ${firstScript.cta}`, 'Kore');
        if (!voiceOverData) throw new Error('Không thể tạo giọng đọc.');

        setGenerationStatus('4/6: Chuẩn bị tài sản video...');
        const imageAsBase64 = await urlToBase64(mockAssets.images[0]);
        
        setGenerationStatus('5/6: AI đang render video... (có thể mất vài phút)');
        const videoPrompt = `Một video quảng cáo TikTok cho sản phẩm "${foundProduct.productName}". Kịch bản: "${firstScript.main}". Tạo một video hấp dẫn, chuyển động nhanh.`;
        const videoDownloadUrl = await generateVideo(videoPrompt, imageAsBase64);
        if (!videoDownloadUrl) throw new Error('Không thể tạo video.');

        setGenerationStatus('6/6: Hoàn tất! Đang tải video...');
        // @ts-ignore
        const videoResponse = await fetch(`${videoDownloadUrl}&key=${process.env.API_KEY}`);
        const videoBlob = await videoResponse.blob();
        const localVideoUrl = URL.createObjectURL(videoBlob);
        
        const finalVideo: GeneratedVideo = {
            id: `vid-${Date.now()}-1`,
            templateId: 't1',
            thumbnailUrl: mockAssets.images[0],
            videoUrl: localVideoUrl,
            script: firstScript,
            voiceOver: { audioData: voiceOverData, voice: 'Nam (Kore)' }
        };

        const carousels: GeneratedCarousel[] = [{ id: `car-${Date.now()}-1`, images: mockAssets.images.slice(0, 5), headline: `5 Lý do bạn cần "${foundProduct.productName}"!`, cta: 'Mua ngay' }];
        const captions: AdCaption[] = [{ id: `cap-${Date.now()}-1`, text: `Không thể sống thiếu món này! ${foundProduct.productName} đã cứu rỗi tôi. ✨`, hashtags: ['#shopeefinds', '#tiktokmademebuyit', opportunity.relatedTrend.replace(/\s/g, '')] }];
        
        setOneClickResults({ videos: [finalVideo], carousels, captions });
        setCurrentView(View.CreativeStudio);

    } catch (error: any) {
        console.error("Lỗi khi tạo chiến dịch 1-Click:", error);
        // Here you would set an error state to show in the UI
    } finally {
        setIsGeneratingCampaign(false);
    }
  };
  
  const resetCreativeStudio = () => {
      setOneClickResults(null);
  }

  const renderView = () => {
    switch (currentView) {
      case View.Dashboard:
        return <Dashboard />;
      case View.LinkManager:
        return <LinkManager isShopeeConnected={isShopeeConnected} />;
      case View.CreativeStudio:
        return <CreativeStudio initialContent={oneClickResults} onReset={resetCreativeStudio} isShopeeConnected={isShopeeConnected} />;
      case View.Analytics:
        return <AnalyticsDashboard />;
      case View.Automation:
        return <AutomationRules />;
      case View.TrendHunter:
        return <TrendHunter onGenerateCampaign={handleOneClickCampaign} />;
      case View.Integrations:
        return <Integrations isConnected={isShopeeConnected} setConnected={setIsShopeeConnected} />;
      case View.UserGuide:
        return <UserGuide setCurrentView={setCurrentView} />;
      default:
        return <Dashboard />;
    }
  };

  const GenerationModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
        <div className="bg-surface rounded-xl shadow-2xl p-8 text-center">
             <MagicWandIcon className="mx-auto h-12 w-12 text-primary animate-bounce" />
            <h2 className="text-2xl font-bold mt-4 text-text-primary">Đang tạo Chiến dịch 1-Click...</h2>
            <p className="text-text-secondary mt-2">{generationStatus}</p>
        </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background font-sans">
      {isGeneratingCampaign && <GenerationModal />}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6 md:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;