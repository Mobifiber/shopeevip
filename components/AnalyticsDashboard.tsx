import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { UnifiedCreativePerformance, SubtitleAnalysisResult } from '../types';
import { analyzeSubtitles } from '../services/geminiService';
import Card from './ui/Card';
import Button from './ui/Button';
import ChevronDownIcon from './icons/ChevronDownIcon';
import AdSpyTool from './AdSpyTool';
import { MagicWandIcon } from './icons/MagicWandIcon';

const mockPerformanceData: UnifiedCreativePerformance[] = [
  { id: 'creative-1', productName: 'Tai nghe Bluetooth không dây', creativePreview: 'https://picsum.photos/seed/creative-1/200/100', cost: 150.75, conversions: 35, commission: 450.25, roiHistory: [50, 80, 120, 150, 220, 210, 198], hasCreativeFatigue: false, subIds: [{id: 'tiktok_main_vid1', cost: 150.75, conversions: 35, commission: 450.25 }] },
  { id: 'creative-2', productName: 'Quạt mini cầm tay', creativePreview: 'https://picsum.photos/seed/creative-2/200/100', cost: 210.50, conversions: 25, commission: 250.00, roiHistory: [80, 70, 50, 40, 30, 25, 19], hasCreativeFatigue: true, subIds: [{id: 'tiktok_summer_vid3', cost: 210.50, conversions: 25, commission: 250.00 }] },
  { id: 'creative-3', productName: 'Đèn bàn học tối giản', creativePreview: 'https://picsum.photos/seed/creative-3/200/100', cost: 80.20, conversions: 40, commission: 320.80, roiHistory: [150, 200, 250, 310, 350, 380, 300], hasCreativeFatigue: false, subIds: [{id: 'tiktok_main_vid2', cost: 40.10, conversions: 20, commission: 160.40 }, {id: 'tiktok_test_vid5', cost: 40.10, conversions: 20, commission: 160.40 }] },
  { id: 'creative-4', productName: 'Thảm tập Yoga', creativePreview: 'https://picsum.photos/seed/creative-4/200/100', cost: 300.00, conversions: 30, commission: 290.00, roiHistory: [20, 15, 10, 5, 0, -2, -3], hasCreativeFatigue: true, subIds: [{id: 'tiktok_yoga_vid1', cost: 300.00, conversions: 30, commission: 290.00 }] },
];

type ViewTab = 'dashboard' | 'spy' | 'subtitle';

// --- Subtitle Analyzer Component ---
const SubtitleAnalyzer: React.FC = () => {
    const [script, setScript] = useState('');
    const [analysis, setAnalysis] = useState<SubtitleAnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async () => {
        if (!script.trim()) {
            setError('Vui lòng nhập kịch bản để phân tích.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysis(null);
        try {
            const result = await analyzeSubtitles(script);
            setAnalysis(result);
        } catch (e: any) {
            setError(e.message || 'Đã có lỗi xảy ra.');
        } finally {
            setIsLoading(false);
        }
    };

    const ScoreCircle = ({ score, maxScore, label }: { score: number, maxScore: number, label: string }) => {
        const percentage = (score / maxScore) * 100;
        let colorClass = 'text-green-500';
        if (percentage < 40) colorClass = 'text-red-500';
        else if (percentage < 70) colorClass = 'text-yellow-500';

        return (
            <div className="text-center">
                <div className={`relative w-24 h-24 rounded-full flex items-center justify-center bg-slate-100`}>
                    <span className={`text-3xl font-bold ${colorClass}`}>{score}</span>
                    <span className="absolute bottom-6 right-6 text-lg text-slate-400">/{maxScore}</span>
                </div>
                <p className="mt-2 font-semibold text-text-secondary">{label}</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Column */}
            <Card>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Tối ưu hóa Kịch bản với AI</h2>
                <p className="text-text-secondary mb-4 text-sm">Dán kịch bản quảng cáo hoặc phụ đề video của bạn vào đây. AI sẽ phân tích và đưa ra các đề xuất để tăng hiệu suất.</p>
                <textarea
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                    placeholder="Ví dụ: 'Bạn sẽ không tin vào món đồ Shopee này đâu! Nó đã thay đổi hoàn toàn cách tôi... Nhấn vào giỏ hàng màu vàng để xem ngay!'"
                    className="w-full h-64 p-3 bg-white border border-slate-300 rounded-lg text-text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow duration-200 resize-y"
                    aria-label="Script Input"
                />
                <Button onClick={handleAnalyze} disabled={isLoading} className="w-full mt-4 flex items-center justify-center gap-2">
                    {isLoading ? (
                        'Đang phân tích...'
                    ) : (
                        <>
                            <MagicWandIcon /> Phân tích Kịch bản
                        </>
                    )}
                </Button>
                 {error && <p className="text-red-500 text-sm mt-4 text-center" role="alert">{error}</p>}
            </Card>

            {/* Result Column */}
            <Card>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Kết quả Phân tích</h2>
                {isLoading && (
                     <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
                        <MagicWandIcon />
                        <p className="mt-2 animate-pulse">AI đang đọc kịch bản của bạn...</p>
                    </div>
                )}
                {!isLoading && !analysis && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
                        <p>Kết quả phân tích và đề xuất sẽ xuất hiện ở đây.</p>
                    </div>
                )}
                {analysis && (
                    <div className="space-y-6">
                        <div>
                           <h3 className="font-bold text-lg text-center mb-4">Điểm Hiệu suất Kịch bản: <span className="text-primary">{analysis.overallScore}/100</span></h3>
                           <div className="flex justify-around">
                                <ScoreCircle score={analysis.hookScore} maxScore={10} label="Mồi câu" />
                                <ScoreCircle score={analysis.clarityScore} maxScore={10} label="Rõ ràng" />
                                <ScoreCircle score={analysis.ctaScore} maxScore={10} label="Kêu gọi" />
                           </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-text-primary mb-2">✅ Điểm mạnh</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary bg-green-50 p-3 rounded-lg border border-green-200">
                                {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-text-primary mb-2">💡 Đề xuất cải thiện</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                                {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-text-primary mb-2">🚀 Kịch bản Tối ưu hóa</h4>
                            <div className="text-sm text-text-primary bg-slate-100 p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
                                {analysis.revisedScript}
                            </div>
                            <Button size="sm" variant="secondary" className="w-full mt-2" onClick={() => navigator.clipboard.writeText(analysis.revisedScript)}>
                                Sao chép Kịch bản Mới
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};


const AnalyticsDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
    const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

    const toggleRow = (id: string) => {
        const newSet = new Set(expandedRows);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        setExpandedRows(newSet);
    };

    const calculateMetrics = (cost: number, conversions: number, commission: number) => {
        const cpa = conversions > 0 ? cost / conversions : 0;
        const roi = cost > 0 ? ((commission - cost) / cost) * 100 : 0;
        return { cpa, roi };
    };
    
    const renderActiveTab = () => {
        switch(activeTab) {
            case 'dashboard':
                return <UnifiedDashboard />;
            case 'spy':
                return <AdSpyTool />;
            case 'subtitle':
                return <SubtitleAnalyzer />;
            default:
                return <UnifiedDashboard />;
        }
    }

    const UnifiedDashboard = () => (
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b-2 border-slate-200">
                        <tr>
                            <th className="p-4 w-8"></th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">Nội dung Sáng tạo</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">Chi phí</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">Hoa hồng</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">CPA</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">ROI</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">Xu hướng 7 ngày</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary">Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockPerformanceData.map(item => {
                            const { cpa, roi } = calculateMetrics(item.cost, item.conversions, item.commission);
                            const isExpanded = expandedRows.has(item.id);
                            const sparklineData = item.roiHistory.map((val, i) => ({ name: `Day ${i+1}`, roi: val }));
                            
                            return (
                                <React.Fragment key={item.id}>
                                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="p-2 text-center">
                                            <button onClick={() => toggleRow(item.id)} className="p-1 rounded-full hover:bg-slate-200">
                                                <ChevronDownIcon className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                            </button>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img src={item.creativePreview} alt="creative" className="w-24 h-12 object-cover rounded-md"/>
                                                <span className="font-medium text-text-primary">{item.productName}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-text-primary">${item.cost.toFixed(2)}</td>
                                        <td className="p-4 text-green-600 font-semibold">${item.commission.toFixed(2)}</td>
                                        <td className="p-4 text-text-primary">${cpa.toFixed(2)}</td>
                                        <td className={`p-4 font-bold ${roi > 0 ? 'text-green-600' : 'text-red-600'}`}>{roi.toFixed(1)}%</td>
                                        <td className="p-4 w-40">
                                            <ResponsiveContainer width="100%" height={40}>
                                                <AreaChart data={sparklineData}>
                                                    <Area type="monotone" dataKey="roi" stroke={roi > 0 ? "#16a34a" : "#dc2626"} fill={roi > 0 ? "#dcfce7" : "#fee2e2"} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </td>
                                        <td className="p-4">
                                            {item.hasCreativeFatigue && (
                                                <span className="px-2 py-1 text-xs font-medium text-amber-700 bg-amber-100 rounded-full">Giảm hiệu quả</span>
                                            )}
                                        </td>
                                    </tr>
                                    {isExpanded && (
                                        <tr className="bg-slate-50">
                                            <td colSpan={8} className="p-4">
                                                <h4 className="text-sm font-semibold text-text-primary mb-2">Phân tích Hiệu suất SubID</h4>
                                                <table className="w-full text-left bg-white rounded-md border border-slate-200">
                                                    <thead>
                                                        <tr className="border-b border-slate-200">
                                                            <th className="p-3 text-xs font-semibold text-text-secondary">SubID</th>
                                                            <th className="p-3 text-xs font-semibold text-text-secondary">Chi phí</th>
                                                            <th className="p-3 text-xs font-semibold text-text-secondary">Chuyển đổi</th>
                                                            <th className="p-3 text-xs font-semibold text-text-secondary">Hoa hồng</th>
                                                            <th className="p-3 text-xs font-semibold text-text-secondary">ROI</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {item.subIds.map(sub => {
                                                            const { roi: subRoi } = calculateMetrics(sub.cost, sub.conversions, sub.commission);
                                                            return (
                                                                <tr key={sub.id} className="border-b border-slate-200 last:border-b-0">
                                                                    <td className="p-3 text-xs font-mono text-accent">{sub.id}</td>
                                                                    <td className="p-3 text-xs text-text-primary">${sub.cost.toFixed(2)}</td>
                                                                    <td className="p-3 text-xs text-text-primary">{sub.conversions}</td>
                                                                    <td className="p-3 text-xs text-green-600">${sub.commission.toFixed(2)}</td>
                                                                    <td className={`p-3 text-xs font-bold ${subRoi > 0 ? 'text-green-600' : 'text-red-600'}`}>{subRoi.toFixed(1)}%</td>
                                                                </tr>
                                                            )
                                                        })}
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </Card>
    );

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-text-primary">Phân tích: Dữ liệu & ROI</h1>
        </div>
        
        <div className="flex border-b border-slate-200 mb-6">
            <button onClick={() => setActiveTab('dashboard')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'dashboard' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Bảng điều khiển Hợp nhất
            </button>
            <button onClick={() => setActiveTab('spy')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'spy' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Công cụ Ad Spy
            </button>
            <button onClick={() => setActiveTab('subtitle')} className={`py-2 px-4 text-sm font-medium ${activeTab === 'subtitle' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'}`}>
                Phân tích Phụ đề AI
            </button>
        </div>

        {renderActiveTab()}
    </div>
  );
};

export default AnalyticsDashboard;