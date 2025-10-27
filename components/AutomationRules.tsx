import React, { useState } from 'react';
import { AutomationRule, Metric, Operator, Action } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';

const mockRules: AutomationRule[] = [
  { id: 'rule-1', name: 'Dừng lỗ khi ROI thấp', isActive: true, conditions: [{ metric: 'ROI', operator: '<', value: -20 }, { metric: 'Cost', operator: '>', value: 10 }], action: 'PAUSE_CAMPAIGN' },
  { id: 'rule-2', name: 'Tăng ngân sách cho quảng cáo Win', isActive: true, conditions: [{ metric: 'ROI', operator: '>', value: 150 }], action: 'INCREASE_BUDGET_20' },
  { id: 'rule-3', name: 'Thông báo khi CPA cao', isActive: false, conditions: [{ metric: 'CPA', operator: '>', value: 5 }], action: 'SEND_NOTIFICATION' },
];

const actionText: { [key in Action]: string } = {
    PAUSE_CAMPAIGN: 'Tạm dừng Chiến dịch',
    INCREASE_BUDGET_20: 'Tăng Ngân sách 20%',
    SEND_NOTIFICATION: 'Gửi Thông báo'
};

const AutomationRules: React.FC = () => {
    const [rules, setRules] = useState(mockRules);
    const [isCreating, setIsCreating] = useState(false);

    const toggleRule = (id: string) => {
        setRules(rules.map(rule => rule.id === id ? { ...rule, isActive: !rule.isActive } : rule));
    }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-text-primary">Tự động hóa: Bộ máy Lái tự động</h1>
            <p className="text-text-secondary mt-1">Để AI quản lý chiến dịch của bạn 24/7 dựa trên các quy tắc bạn xác định.</p>
        </div>
        <Button onClick={() => setIsCreating(!isCreating)}>
            {isCreating ? 'Hủy' : 'Tạo Quy tắc Mới'}
        </Button>
      </div>

      {isCreating && (
          <Card className="mb-8">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Trình tạo Quy tắc Mới</h2>
              <div className="space-y-4">
                  <input type="text" placeholder="Tên Quy tắc (VD: 'Tăng tốc mạnh')" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-text-primary text-sm"/>
                  <div className="p-4 border border-dashed border-slate-300 rounded-lg">
                      <p className="font-bold text-text-primary mb-2">NẾU...</p>
                      <div className="flex items-center gap-2">
                        <select className="bg-white border border-slate-300 rounded p-2 text-sm">
                            <option>ROI</option>
                            <option>Cost</option>
                            <option>CPA</option>
                        </select>
                         <select className="bg-white border border-slate-300 rounded p-2 text-sm">
                            <option>&gt;</option>
                            <option>&lt;</option>
                            <option>=</option>
                        </select>
                        <input type="number" placeholder="Giá trị" className="bg-white border border-slate-300 rounded p-2 text-sm w-24"/>
                        <span className="text-text-secondary text-sm">(VD: 150 cho 150%)</span>
                      </div>
                  </div>
                   <div className="p-4 border border-dashed border-slate-300 rounded-lg">
                      <p className="font-bold text-text-primary mb-2">THÌ...</p>
                       <select className="bg-white border border-slate-300 rounded p-2 text-sm w-full">
                           {Object.entries(actionText).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
                        </select>
                  </div>
                  <Button className="w-full">Lưu Quy tắc</Button>
              </div>
          </Card>
      )}

      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Các Quy tắc Đang hoạt động</h2>
        <div className="space-y-4">
            {rules.map(rule => (
                <div key={rule.id} className="bg-slate-50 p-4 rounded-lg flex justify-between items-center border border-slate-200">
                    <div>
                        <h3 className="font-bold text-text-primary">{rule.name}</h3>
                        <div className="text-sm text-text-secondary font-mono mt-1">
                            <span className="font-bold text-accent">NẾU</span> {rule.conditions.map(c => `${c.metric} ${c.operator} ${c.value}`).join(' VÀ ')} 
                            <span className="font-bold text-primary ml-2">THÌ</span> {actionText[rule.action]}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${rule.isActive ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-600'}`}>
                            {rule.isActive ? 'Hoạt động' : 'Tạm dừng'}
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={rule.isActive} onChange={() => toggleRule(rule.id)} className="sr-only peer" />
                          <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default AutomationRules;