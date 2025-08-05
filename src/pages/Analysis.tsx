import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';

function Analysis() {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('周');
  const [selectedChartType, setSelectedChartType] = useState('配速');

  // Statistics data
  const weeklyStats = {
    totalDistance: '25.5',
    totalTime: '2:32:45',
    averagePace: '5\'56"',
    calories: '1,850',
    personalBest: '5公里配速 5\'23"/公里'
  };

  // Best pace records for different distances
  const bestPaces = [
    { distance: '1公里', pace: '5\'10"/公里' },
    { distance: '5公里', pace: '5\'23"/公里' },
    { distance: '10公里', pace: '5\'45"/公里' },
    { distance: '半程马拉松', pace: '6\'12"/公里' }
  ];

  const periodOptions = ['周', '月', '年', '全部'];
  const chartTypes = ['配速', '里程', '频率'];

  return (
    <>
      <main className="pt-12 pr-4 pb-20 pl-4">
        {/* Page Header */}
        <div className="flex justify-between items-center mt-2 mb-6">
          <h1 
            className="text-[24px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            数据分析
          </h1>
          <div 
            className="overflow-hidden flex border rounded-full"
            style={{ borderColor: 'rgba(42, 42, 42, 1)' }}
          >
            {periodOptions.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`period-selector pt-1 pr-3 pb-1 pl-3 text-[14px] ${
                  selectedPeriod === period ? 'active' : ''
                }`}
                style={{
                  color: selectedPeriod === period 
                    ? undefined 
                    : 'rgba(176, 176, 176, 1)'
                }}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Weekly Statistics Overview */}
        <div 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 border"
          style={{ 
            backgroundColor: 'rgba(26, 26, 26, 1)',
            borderColor: 'rgba(42, 42, 42, 1)'
          }}
        >
          <h2 
            className="mb-3 text-[18px] font-bold"
            style={{ textTransform: 'uppercase' }}
          >
            本周统计概览
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="stat-card">
              <p 
                className="text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                总距离
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {weeklyStats.totalDistance}
                <span 
                  className="text-[16px] font-normal"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                > 公里</span>
              </p>
            </div>
            
            <div className="stat-card">
              <p 
                className="text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                总时长
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {weeklyStats.totalTime}
              </p>
            </div>
            
            <div className="stat-card">
              <p 
                className="text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                平均配速
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {weeklyStats.averagePace}
                <span 
                  className="text-[16px] font-normal"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                > /公里</span>
              </p>
            </div>
            
            <div className="stat-card">
              <p 
                className="text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                消耗卡路里
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {weeklyStats.calories}
                <span 
                  className="text-[16px] font-normal"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                > 千卡</span>
              </p>
            </div>
          </div>
          
          <div 
            className="mt-4 pt-3 border-t"
            style={{ borderTopColor: 'rgba(42, 42, 42, 1)' }}
          >
            <p 
              className="text-[14px] font-medium"
              style={{ color: 'rgba(50, 205, 50, 1)' }}
            >
              <i className="fas fa-trophy mr-2"></i>
              <span>本周个人最佳：{weeklyStats.personalBest}</span>
            </p>
          </div>
        </div>

        {/* Trend Analysis Chart */}
        <div 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 border"
          style={{ 
            backgroundColor: 'rgba(26, 26, 26, 1)',
            borderColor: 'rgba(42, 42, 42, 1)'
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 
              className="text-[18px] font-bold"
              style={{ textTransform: 'uppercase' }}
            >
              趋势分析
            </h2>
            <div 
              className="overflow-hidden flex border rounded-full"
              style={{ borderColor: 'rgba(42, 42, 42, 1)' }}
            >
              {chartTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedChartType(type)}
                  className={`chart-type pt-1 pr-3 pb-1 pl-3 text-[14px] ${
                    selectedChartType === type ? 'active' : ''
                  }`}
                  style={{
                    color: selectedChartType === type 
                      ? undefined 
                      : 'rgba(176, 176, 176, 1)'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          {/* Chart placeholder */}
          <div 
            className="w-full h-[200px] mb-2 bg-gray-800 flex items-center justify-center"
            style={{ backgroundColor: 'rgba(42, 42, 42, 1)' }}
          >
            <span 
              className="text-[16px]"
              style={{ color: 'rgba(176, 176, 176, 1)' }}
            >
              {selectedChartType}趋势图表
            </span>
          </div>
          
          <div 
            className="flex justify-between text-[12px]"
            style={{ color: 'rgba(176, 176, 176, 1)' }}
          >
            <span>周一</span>
            <span>周二</span>
            <span>周三</span>
            <span>周四</span>
            <span>周五</span>
            <span>周六</span>
            <span>周日</span>
          </div>
        </div>

        {/* Data Breakdown & Insights */}
        <div 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 border"
          style={{ 
            backgroundColor: 'rgba(26, 26, 26, 1)',
            borderColor: 'rgba(42, 42, 42, 1)'
          }}
        >
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ textTransform: 'uppercase' }}
          >
            数据分解与洞察
          </h2>
          
          <div className="mb-6">
            <h3 className="mb-3 text-[16px] font-medium">距离最佳配速</h3>
            <div className="grid grid-cols-2 gap-3">
              {bestPaces.map((record, index) => (
                <div 
                  key={index}
                  className="pt-3 pr-3 pb-3 pl-3 border rounded-[4px]"
                  style={{ borderColor: 'rgba(42, 42, 42, 1)' }}
                >
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    {record.distance}
                  </p>
                  <p 
                    className="text-[16px] font-medium"
                    style={{ color: 'rgba(0, 239, 255, 1)' }}
                  >
                    {record.pace}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="mb-3 text-[16px] font-medium">心率区间分布</h3>
            <div 
              className="w-full h-[150px] bg-gray-800 flex items-center justify-center"
              style={{ backgroundColor: 'rgba(42, 42, 42, 1)' }}
            >
              <span 
                className="text-[16px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                心率区间分布图表
              </span>
            </div>
          </div>
        </div>

        {/* View Report Button */}
        <div className="flex justify-center mb-8">
          <button 
            onClick={() => navigate('/report')}
            className="flex items-center gap-x-2 pt-4 pr-8 pb-4 pl-8 text-[16px] font-bold"
            style={{ 
              backgroundColor: 'rgba(239, 255, 0, 1)',
              textTransform: 'uppercase',
              boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)',
              color: 'rgba(10, 10, 10, 1)'
            }}
          >
            <span>查看跑步报告</span>
            <i className="fas fa-file-alt text-[16px]"></i>
          </button>
        </div>
      </main>

      <Navigation activeTab="analysis" />
    </>
  );
}

export default Analysis;