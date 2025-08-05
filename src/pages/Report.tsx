import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Report() {
  const navigate = useNavigate();
  const [reportPeriod, setReportPeriod] = useState('月度报告');

  // Report summary data
  const reportSummary = {
    totalDistance: '87.4 公里',
    totalTime: '9小时12分',
    averagePace: '6\'18"/公里',
    bestPace: '5\'42"/公里',
    improvement: '12.3%'
  };

  // Achievements data
  const achievements = [
    {
      id: 1,
      icon: 'fa-trophy',
      color: 'rgba(239, 255, 0, 1)',
      title: '单次最长距离',
      description: '8月12日完成15.7公里跑步'
    },
    {
      id: 2,
      icon: 'fa-bolt',
      color: 'rgba(0, 239, 255, 1)',
      title: '个人最佳配速',
      description: '8月20日达成5\'42"/公里'
    },
    {
      id: 3,
      icon: 'fa-medal',
      color: 'rgba(50, 205, 50, 1)',
      title: '月度目标达成',
      description: '提前7天完成80公里月度目标'
    }
  ];

  // Weekly distance data
  const weeklyData = [
    { week: '第1周', distance: 18.5, height: '76.4463%', isHighlight: false },
    { week: '第2周', distance: 22.7, height: '93.8017%', isHighlight: false },
    { week: '第3周', distance: 24.2, height: '100%', isHighlight: true },
    { week: '第4周', distance: 22, height: '90.9091%', isHighlight: false }
  ];

  // Pace distribution data
  const paceDistribution = [
    { range: '5\'30"-6\'00"', width: '15%', color: 'rgba(0, 239, 255, 1)' },
    { range: '6\'00"-6\'30"', width: '40%', color: 'rgba(239, 255, 0, 1)' },
    { range: '6\'30"-7\'00"', width: '35%', color: 'rgba(255, 215, 0, 1)' },
    { range: '>7\'00"', width: '10%', color: 'rgba(255, 69, 0, 1)' }
  ];

  const handleShareReport = () => {
    console.log('Sharing report...');
  };

  return (
    <div 
      className="w-[390px] mx-auto min-h-screen relative"
      style={{ 
        backgroundColor: 'rgba(10, 10, 10, 1)',
        fontFamily: "'Outfit', 'Roboto', 'Arial', sans-serif",
        lineHeight: 1.4,
        color: 'rgba(255, 255, 255, 1)'
      }}
    >
      {/* Status Bar */}
      <div 
        className="status-bar flex justify-between items-center pt-3 pr-3 pb-3 pl-3 border-b"
        style={{ backgroundColor: 'rgba(26, 26, 26, 1)', borderBottomColor: 'rgba(42, 42, 42, 1)' }}
      >
        <span 
          className="text-[12px] font-medium"
          style={{ color: 'rgba(176, 176, 176, 1)' }}
        >
          9:41
        </span>
        <div className="flex items-center gap-x-2">
          <i className="fas fa-signal text-[12px]" style={{ color: 'rgba(176, 176, 176, 1)' }}></i>
          <i className="fas fa-wifi text-[12px]" style={{ color: 'rgba(176, 176, 176, 1)' }}></i>
          <i className="fas fa-battery-full text-[12px]" style={{ color: 'rgba(176, 176, 176, 1)' }}></i>
        </div>
      </div>

      <main className="pt-12 pr-4 pb-20 pl-4">
        {/* Page Header */}
        <div className="flex justify-between items-center mt-2 mb-6">
          <div className="flex items-center gap-x-3">
            <button 
              onClick={() => navigate(-1)}
              style={{ color: 'rgba(0, 239, 255, 1)' }}
            >
              <i className="fas fa-arrow-left text-[18px]"></i>
            </button>
            <h1 
              className="text-[24px] font-bold"
              style={{ 
                textTransform: 'uppercase', 
                color: 'rgba(255, 255, 255, 1)' 
              }}
            >
              跑步报告
            </h1>
          </div>
          
          <div 
            className="pt-2 pr-2 pb-2 pl-2 border rounded-[2px]"
            style={{ 
              backgroundColor: 'rgba(26, 26, 26, 1)',
              borderColor: 'rgba(42, 42, 42, 1)'
            }}
          >
            <select 
              value={reportPeriod}
              onChange={(e) => setReportPeriod(e.target.value)}
              className="bg-transparent border-none text-[14px] font-medium"
              style={{ color: 'rgba(239, 255, 0, 1)' }}
            >
              <option>月度报告</option>
              <option>年度报告</option>
            </select>
          </div>
        </div>

        {/* Report Summary */}
        <div className="stats-card mb-6">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            8月报告摘要
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p 
                className="text-[12px]"
                style={{ 
                  textTransform: 'uppercase', 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                总里程
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {reportSummary.totalDistance}
              </p>
            </div>
            
            <div>
              <p 
                className="text-[12px]"
                style={{ 
                  textTransform: 'uppercase', 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                总用时
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {reportSummary.totalTime}
              </p>
            </div>
            
            <div>
              <p 
                className="text-[12px]"
                style={{ 
                  textTransform: 'uppercase', 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                平均配速
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              >
                {reportSummary.averagePace}
              </p>
            </div>
            
            <div>
              <p 
                className="text-[12px]"
                style={{ 
                  textTransform: 'uppercase', 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                最佳配速
              </p>
              <p 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(0, 239, 255, 1)' }}
              >
                {reportSummary.bestPace}
              </p>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span 
              className="text-[14px]"
              style={{ color: 'rgba(176, 176, 176, 1)' }}
            >
              同比上月
            </span>
            <div className="flex items-center gap-x-2">
              <i 
                className="fas fa-arrow-up text-[14px]"
                style={{ color: 'rgba(50, 205, 50, 1)' }}
              ></i>
              <span 
                className="text-[14px] font-bold"
                style={{ color: 'rgba(50, 205, 50, 1)' }}
              >
                {reportSummary.improvement}
              </span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="milestone-card mb-6">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            本月成就
          </h2>
          
          <div className="flex flex-col gap-4">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-4">
                <div 
                  className="flex justify-center items-center w-[40px] h-[40px] rounded-[2px]"
                  style={{ 
                    backgroundColor: achievement.color,
                    boxShadow: `0 0 8px 0 ${achievement.color}70, 0 0 16px 0 ${achievement.color}40`
                  }}
                >
                  <i 
                    className={`fas ${achievement.icon} text-[20px]`}
                    style={{ color: 'rgba(10, 10, 10, 1)' }}
                  ></i>
                </div>
                <div>
                  <p 
                    className="text-[16px] font-bold"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {achievement.title}
                  </p>
                  <p 
                    className="text-[14px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Analysis */}
        <div className="stats-card mb-6">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            数据分析
          </h2>
          
          {/* Weekly Distance Chart */}
          <div className="mb-6">
            <p 
              className="mb-2 text-[16px] font-bold"
              style={{ color: 'rgba(255, 255, 255, 1)' }}
            >
              每周里程
            </p>
            <div 
              className="text-center pt-5 pr-5 pb-5 pl-5 border"
              style={{ borderColor: 'rgba(204, 204, 204, 1)' }}
            >
              <div className="flex relative flex-col justify-end items-stretch w-full h-[180px]">
                <div 
                  className="text-center mb-[10px] text-[14px] font-bold"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                >
                  8月跑步里程（公里）
                </div>
                
                <div className="flex justify-between items-end w-full h-[140px]">
                  {weeklyData.map((week, index) => (
                    <div key={index} className="flex flex-col items-center" style={{ width: '22%' }}>
                      <div 
                        className="mb-[5px] text-[14px] font-normal"
                        style={{ 
                          color: week.isHighlight ? 'rgba(239, 255, 0, 1)' : 'rgba(255, 255, 255, 1)',
                          fontWeight: week.isHighlight ? 'bold' : 'normal'
                        }}
                      >
                        {week.distance}
                      </div>
                      <div 
                        className="w-full rounded-tl-[2px] rounded-br-[2px]"
                        style={{ 
                          backgroundColor: week.isHighlight ? 'rgba(239, 255, 0, 1)' : 'rgba(42, 42, 42, 1)',
                          height: week.height,
                          boxShadow: week.isHighlight ? '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)' : undefined
                        }}
                      ></div>
                      <div 
                        className="mt-[8px] text-[12px]"
                        style={{ color: 'rgba(176, 176, 176, 1)' }}
                      >
                        {week.week}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Pace Distribution */}
          <div className="mb-6">
            <p 
              className="mb-2 text-[16px] font-bold"
              style={{ color: 'rgba(255, 255, 255, 1)' }}
            >
              配速分布
            </p>
            <div className="pace-distribution-bar">
              {paceDistribution.map((segment, index) => (
                <div 
                  key={index}
                  className="pace-segment"
                  style={{ 
                    backgroundColor: segment.color, 
                    width: segment.width,
                    boxShadow: index < 2 ? `0 0 8px 0 ${segment.color}70` : undefined
                  }}
                ></div>
              ))}
            </div>
            <div 
              className="flex justify-between text-[12px]"
              style={{ color: 'rgba(176, 176, 176, 1)' }}
            >
              {paceDistribution.map((segment, index) => (
                <span key={index}>{segment.range}</span>
              ))}
            </div>
          </div>
          
          {/* Route Heat Map */}
          <div>
            <p 
              className="mb-2 text-[16px] font-bold"
              style={{ color: 'rgba(255, 255, 255, 1)' }}
            >
              路线热力图
            </p>
            <div 
              className="relative w-full h-[180px] border rounded-[2px] bg-gray-800 flex items-center justify-center"
              style={{ borderColor: 'rgba(42, 42, 42, 1)' }}
            >
              <span 
                className="text-[16px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                跑步路线热力图
              </span>
            </div>
          </div>
        </div>

        {/* Training Insights */}
        <div className="stats-card mb-8">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            训练洞察
          </h2>
          
          <div className="flex gap-4" style={{ alignItems: 'start' }}>
            <i 
              className="fas fa-lightbulb mt-[2px] text-[18px]"
              style={{ color: 'rgba(239, 255, 0, 1)' }}
            ></i>
            <div>
              <p 
                className="mb-2 text-[16px] font-bold"
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              >
                配速稳定性提升
              </p>
              <p 
                className="text-[14px]"
                style={{ 
                  lineHeight: 1.5, 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                你的配速波动比上月减少了15%，建议尝试间歇训练以进一步提高速度表现。
              </p>
            </div>
          </div>
          
          <div 
            className="h-px mt-4 mb-4"
            style={{ backgroundColor: 'rgba(42, 42, 42, 1)' }}
          ></div>
          
          <div className="flex gap-4" style={{ alignItems: 'start' }}>
            <i 
              className="fas fa-chart-line mt-[2px] text-[18px]"
              style={{ color: 'rgba(0, 239, 255, 1)' }}
            ></i>
            <div>
              <p 
                className="mb-2 text-[16px] font-bold"
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              >
                下月目标建议
              </p>
              <p 
                className="text-[14px]"
                style={{ 
                  lineHeight: 1.5, 
                  color: 'rgba(176, 176, 176, 1)' 
                }}
              >
                基于你的进步趋势，建议将下月目标设为95公里，并尝试加入一次10公里以上的长距离训练。
              </p>
            </div>
          </div>
        </div>

        {/* Share Report Button */}
        <div className="flex justify-center mb-6">
          <button 
            onClick={handleShareReport}
            className="flex items-center gap-x-2 pt-4 pr-8 pb-4 pl-8 border-none text-[18px] font-bold"
            style={{ 
              backgroundColor: 'rgba(239, 255, 0, 1)',
              textTransform: 'uppercase',
              boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)',
              color: 'rgba(10, 10, 10, 1)'
            }}
          >
            <i className="fas fa-share-alt text-[18px]"></i>
            <span>分享报告</span>
          </button>
        </div>
      </main>

      {/* Bottom home indicator */}
      <div 
        className="flex fixed justify-center items-center w-[390px] h-[34px]"
        style={{ backgroundColor: 'rgba(26, 26, 26, 1)', bottom: 0 }}
      >
        <div 
          className="w-[134px] h-[5px] rounded-[3px]"
          style={{ backgroundColor: 'rgba(112, 112, 112, 1)' }}
        ></div>
      </div>
    </div>
  );
}

export default Report;