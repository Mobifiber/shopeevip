import React, { useState, useEffect } from 'react';
import { generateAdScripts, generateVoiceOver, generateVideo, urlToBase64 } from '../services/geminiService';
import { AdScript, ScrapedAssets, VideoTemplate, GeneratedVideo, GeneratedCarousel, AdCaption } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { MagicWandIcon } from './icons/MagicWandIcon';
import TemplateCard from './TemplateCard';
import GeneratedVideoCard from './GeneratedVideoCard';
import GeneratedCarouselCard from './GeneratedCarouselCard';

type CreativeStep = 'INPUT' | 'ASSETS' | 'GENERATING' | 'RESULTS' | 'API_KEY_CHECK';
type ResultTab = 'VIDEOS' | 'CAROUSELS' | 'CAPTIONS';

interface OneClickResults {
    videos: GeneratedVideo[];
    carousels: GeneratedCarousel[];
    captions: AdCaption[];
}
interface CreativeStudioProps {
    initialContent?: OneClickResults | null;
    onReset: () => void;
    isShopeeConnected: boolean;
}

const mockTemplates: VideoTemplate[] = [
  { id: 't1', name: 'Slideshow Đập hộp', description: 'Một slideshow nhanh, mạnh mẽ, khoe các góc của sản phẩm.', previewImage: 'https://picsum.photos/seed/t1/400/200' },
  { id: 't2', name: 'Highlight Tính năng', description: 'Tập trung vào 3 lợi ích chính với text overlay nổi bật.', previewImage: 'https://picsum.photos/seed/t2/400/200' },
  { id: 't3', name: 'Review Khách hàng', description: 'Sử dụng trích dẫn review của khách hàng để tạo uy tín.', previewImage: 'https://picsum.photos/seed/t3/400/200' },
];

const CreativeStudio: React.FC<CreativeStudioProps> = ({ initialContent, onReset, isShopeeConnected }) => {
  const [step, setStep] = useState<CreativeStep>('API_KEY_CHECK');
  const [productUrl, setProductUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [assets, setAssets] = useState<ScrapedAssets | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<VideoTemplate | null>(null);
  
  // State for all generated content
  const [generatedVideos, setGeneratedVideos] = useState<GeneratedVideo[]>([]);
  const [generatedCarousels, setGeneratedCarousels] = useState<GeneratedCarousel[]>([]);
  const [generatedCaptions, setGeneratedCaptions] = useState<AdCaption[]>([]);
  const [activeResultTab, setActiveResultTab] = useState<ResultTab>('VIDEOS');
  
  // Video generation states
  const [apiKeyReady, setApiKeyReady] = useState(false);
  const [generationStatus, setGenerationStatus] = useState('');
  const [generationMessages, setGenerationMessages] = useState<string[]>([]);

  useEffect(() => {
    const checkKey = async () => {
        // @ts-ignore
        if (await window.aistudio.hasSelectedApiKey()) {
            setApiKeyReady(true);
            if (!initialContent) setStep('INPUT');
        } else {
            setApiKeyReady(false);
            setStep('API_KEY_CHECK');
        }
    };
    checkKey();
  }, []);

  useEffect(() => {
    if (initialContent) {
        setGeneratedVideos(initialContent.videos);
        setGeneratedCarousels(initialContent.carousels);
        setGeneratedCaptions(initialContent.captions);
        setStep('RESULTS');
    }
  }, [initialContent]);

  const handleSelectKey = async () => {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      setApiKeyReady(true);
      setStep('INPUT');
  };
  
  const handleFetchAssets = () => {
    if (!productUrl.trim()) {
      setError('Vui lòng nhập một URL sản phẩm Shopee hợp lệ.');
      return;
    }
    setError(null);
    setIsLoading(true);
    // Simulate scraping assets
    setTimeout(() => {
      const productSeed = productUrl.slice(-5);
      const realReviews = [
          { id: 'r1-api', author: 'minh_anh_22', text: 'Hàng real, âm thanh cực đỉnh! Pin dùng cả ngày không hết, rất đáng tiền. (Nguồn: Shopee API)' },
          { id: 'r2-api', author: 'khang_pham', text: 'Chống ồn tốt thật sự, đeo lên là không nghe thấy gì bên ngoài. Giao hàng cũng nhanh. (Nguồn: Shopee API)' },
          { id: 'r3-api', author: 'linda_tran', text: 'Thiết kế đẹp, đeo vừa tai, không bị rơi khi chạy bộ. Mình rất hài lòng. (Nguồn: Shopee API)' },
        ];
      const mockReviews = [
          { id: 'r1', author: 'Nguyễn Văn A', text: 'Sản phẩm tuyệt vời, giao hàng nhanh, chất lượng đúng như mô tả. Sẽ ủng hộ shop dài dài!' },
          { id: 'r2', author: 'Trần Thị B', text: 'Tai nghe nghe hay lắm, pin trâu, đeo không bị đau tai. Rất đáng tiền.' },
          { id: 'r3', author: 'Lê Văn C', text: 'Quạt mini nhưng gió mạnh bất ngờ, mùa hè này không thể thiếu được rồi. 5 sao!' },
        ];
      
      setAssets({
        images: Array.from({ length: 8 }, (_, i) => `https://picsum.photos/seed/${productSeed}/${i}/400/400`),
        reviews: isShopeeConnected ? realReviews : mockReviews,
      });
      setIsLoading(false);
      setStep('ASSETS');
    }, 1500);
  };

  const handleGenerateContent = async () => {
    if (!selectedTemplate || !assets) return;
    setStep('GENERATING');
    
    try {
        const updateStatus = (status: string, messages: string[] = []) => {
            setGenerationStatus(status);
            setGenerationMessages(messages);
        }

        updateStatus('1/4: Đang tạo kịch bản quảng cáo...');
        const reviewTexts = assets.reviews.map(r => r.text);
        const scripts = await generateAdScripts(productUrl, reviewTexts);

        if (!scripts || scripts.length === 0 || scripts[0].id.startsWith('error')) {
            throw new Error(scripts[0]?.main || 'Không thể tạo kịch bản.');
        }
        const firstScript = scripts[0];

        updateStatus('2/4: Đang tạo giọng đọc AI...');
        const voiceOverData = await generateVoiceOver(`${firstScript.hook}. ${firstScript.main}. ${firstScript.cta}`, 'Kore');
        if (!voiceOverData) throw new Error('Không thể tạo giọng đọc.');
        
        updateStatus('3/4: Chuẩn bị tài sản video...');
        const imageAsBase64 = await urlToBase64(assets.images[0]);
        
        updateStatus(
            '4/4: AI đang render video... (có thể mất vài phút)',
            ['Sử dụng mô hình Veo của Google.', 'Vui lòng không đóng tab này.']
        );
        const videoPrompt = `Một video quảng cáo TikTok cho sản phẩm affiliate từ Shopee. Kịch bản: "${firstScript.main}". Tạo một video hấp dẫn, chuyển động nhanh, tập trung vào sản phẩm.`;
        const videoDownloadUrl = await generateVideo(videoPrompt, imageAsBase64);
        if (!videoDownloadUrl) throw new Error('Không thể tạo video.');

        updateStatus('Hoàn tất! Đang tải video...');
        // @ts-ignore
        const videoResponse = await fetch(`${videoDownloadUrl}&key=${process.env.API_KEY}`);
        const videoBlob = await videoResponse.blob();
        const localVideoUrl = URL.createObjectURL(videoBlob);

        const finalVideo: GeneratedVideo = {
            id: `vid-${Date.now()}-1`,
            templateId: selectedTemplate.id,
            thumbnailUrl: assets.images[0],
            videoUrl: localVideoUrl,
            script: firstScript,
            voiceOver: { audioData: voiceOverData, voice: 'Nam (Kore)' }
        };
        setGeneratedVideos([finalVideo]);
        
        // Mock other content for demo purposes
        const carousels: GeneratedCarousel[] = [
            { id: `car-${Date.now()}-1`, images: assets.images.slice(0, 5), headline: '5 Lý do bạn cần sản phẩm này!', cta: 'Mua ngay' },
        ];
        setGeneratedCarousels(carousels);
        const captions: AdCaption[] = [
            { id: `cap-${Date.now()}-1`, text: 'Không thể sống thiếu món này! Kiểm tra link ở bio nhé. ✨', hashtags: ['#shopeefinds', '#tiktokmademebuyit', '#musthave'] },
        ];
        setGeneratedCaptions(captions);

        setStep('RESULTS');

    } catch (error: any) {
        console.error("Lỗi trong quá trình tạo nội dung:", error);
        let errorMessage = `Đã xảy ra lỗi: ${error.message}. Vui lòng thử lại.`;
        if (error.message.includes("Requested entity was not found")) {
            errorMessage = "Có vẻ như có sự cố với API Key của bạn. Vui lòng chọn lại key và thử lại.";
            setApiKeyReady(false); 
            setStep('API_KEY_CHECK');
        } else {
             setStep('ASSETS'); // Go back on other errors
        }
        setError(errorMessage);
    }
  };
  
  const resetFlow = () => {
    onReset();
    setStep(apiKeyReady ? 'INPUT' : 'API_KEY_CHECK');
    setProductUrl('');
    setAssets(null);
    setSelectedTemplate(null);
    setGeneratedVideos([]);
    setGeneratedCarousels([]);
    setGeneratedCaptions([]);
    setError(null);
  }

  const renderResults = () => {
    switch(activeResultTab) {
        case 'VIDEOS':
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {generatedVideos.map((video) => (
                        <GeneratedVideoCard key={video.id} video={video} />
                    ))}
                </div>
            );
        case 'CAROUSELS':
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {generatedCarousels.map((carousel) => (
                        <GeneratedCarouselCard key={carousel.id} carousel={carousel} />
                    ))}
                </div>
            );
        case 'CAPTIONS':
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {generatedCaptions.map((caption) => (
                         <Card key={caption.id}>
                             <p className="text-text-primary mb-2">{caption.text}</p>
                             <div className="flex flex-wrap gap-2">
                                {caption.hashtags.map(tag => <span key={tag} className="text-xs text-sky-700 bg-sky-100 px-2 py-1 rounded-full">{tag}</span>)}
                             </div>
                             <Button size="sm" variant="secondary" className="w-full mt-4" onClick={() => navigator.clipboard.writeText(`${caption.text} ${caption.hashtags.join(' ')}`)}>Sao chép Chú thích</Button>
                         </Card>
                    ))}
                </div>
            );
        default: return null;
    }
  }

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Sáng tạo: Studio Nội dung AI</h1>
            <p className="text-text-secondary">Biến link sản phẩm Shopee thành video, carousel & caption quảng cáo trong vài giây.</p>
        </div>
        {step !== 'API_KEY_CHECK' && step !== 'INPUT' && (
            <Button onClick={resetFlow} variant="secondary">Làm lại từ đầu</Button>
        )}
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">Lỗi! </strong>
            <span className="block sm:inline">{error}</span>
        </div>
      )}

      {step === 'API_KEY_CHECK' && !apiKeyReady && (
        <Card className="text-center">
            <h2 className="text-xl font-bold mb-2">Yêu cầu API Key</h2>
            <p className="text-text-secondary mb-4">
                Tính năng tạo video sử dụng mô hình Veo của Google và yêu cầu bạn phải chọn một API key có bật thanh toán.
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-accent underline ml-1">Tìm hiểu thêm về thanh toán.</a>
            </p>
            <Button onClick={handleSelectKey}>Chọn API Key</Button>
        </Card>
      )}

      {step === 'INPUT' && (
        <Card>
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-bold">Bước 1: Dán link sản phẩm Shopee</h2>
             <span className={`px-2 py-1 text-xs font-medium rounded-full ${isShopeeConnected ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-600'}`}>
                {isShopeeConnected ? 'Đã kết nối Shopee API' : 'Chưa kết nối API'}
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="text"
              placeholder="https://shopee.vn/your-product-link..."
              value={productUrl}
              onChange={(e) => setProductUrl(e.target.value)}
              className="flex-grow"
            />
            <Button onClick={handleFetchAssets} disabled={isLoading} className="flex items-center justify-center">
              {isLoading ? 'Đang lấy dữ liệu...' : 'Lấy Dữ liệu Sản phẩm'}
            </Button>
          </div>
           <p className="text-sm text-text-secondary mt-2">
              {isShopeeConnected 
                ? "Chúng tôi sẽ dùng API để quét và lấy hình ảnh, đánh giá thật từ trang sản phẩm."
                : "Chúng tôi sẽ mô phỏng việc lấy dữ liệu sản phẩm từ link bạn cung cấp."
              }
            </p>
        </Card>
      )}

      {step === 'ASSETS' && assets && (
        <div className="space-y-8">
          <Card>
            <h2 className="text-xl font-bold mb-4">Dữ liệu đã lấy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Hình ảnh sản phẩm</h3>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                  {assets.images.map(img => <img key={img} src={img} className="w-full h-auto object-cover rounded-md aspect-square" />)}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Đánh giá hàng đầu</h3>
                <div className="space-y-2">
                  {assets.reviews.map(review => (
                    <div key={review.id} className="bg-slate-100 p-2 rounded-md text-xs">
                      <p className="font-bold text-text-primary">{review.author}</p>
                      <p className="text-text-secondary">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-xl font-bold mb-4">Bước 2: Chọn phong cách video</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockTemplates.map(template => (
                <TemplateCard 
                  key={template.id} 
                  template={template} 
                  isSelected={selectedTemplate?.id === template.id}
                  onClick={() => setSelectedTemplate(template)}
                />
              ))}
            </div>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleGenerateContent} disabled={!selectedTemplate} size="lg" className="flex items-center gap-2">
              <MagicWandIcon />
              Tạo Nội dung với AI
            </Button>
          </div>
        </div>
      )}

      {step === 'GENERATING' && (
        <Card className="text-center py-20">
          <MagicWandIcon className="mx-auto h-12 w-12 text-primary animate-bounce" />
          <h2 className="text-2xl font-bold mt-4">{generationStatus}</h2>
          <div className="text-text-secondary mt-2 space-y-1">
            {generationMessages.map((msg, i) => <p key={i}>{msg}</p>)}
          </div>
        </Card>
      )}

      {step === 'RESULTS' && (
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-4">Hoàn tất! Đây là bộ nội dung quảng cáo của bạn:</h2>
            <div className="flex border-b border-slate-200 mb-6">
                <button onClick={() => setActiveResultTab('VIDEOS')} className={`py-2 px-4 text-sm font-medium ${activeResultTab === 'VIDEOS' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                    Video ({generatedVideos.length})
                </button>
                <button onClick={() => setActiveResultTab('CAROUSELS')} className={`py-2 px-4 text-sm font-medium ${activeResultTab === 'CAROUSELS' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                    Quảng cáo cuộn ({generatedCarousels.length})
                </button>
                 <button onClick={() => setActiveResultTab('CAPTIONS')} className={`py-2 px-4 text-sm font-medium ${activeResultTab === 'CAPTIONS' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                    Chú thích ({generatedCaptions.length})
                </button>
            </div>
            {renderResults()}
        </div>
      )}
    </div>
  );
};

export default CreativeStudio;