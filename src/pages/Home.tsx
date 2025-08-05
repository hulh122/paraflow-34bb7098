import Navigation from '../components/Navigation';

function Home() {
  // Sample data for the dashboard
  const goalData = {
    title: '每月跑步 100 公里',
    progress: 68,
    completed: 68,
    total: 100,
    remainingDays: 12
  };

  const recentActivities = [
    {
      id: 1,
      date: '今天',
      time: '上午 7:30',
      title: '晨跑',
      distance: '5.2 公里',
      duration: '32:15',
      pace: '6\'12"/公里'
    },
    {
      id: 2,
      date: '昨天',
      time: '下午 6:45',
      title: '傍晚跑',
      distance: '7.8 公里',
      duration: '48:36',
      pace: '6\'23"/公里'
    },
    {
      id: 3,
      date: '8月12日',
      time: '上午 8:15',
      title: '周末长跑',
      distance: '12.5 公里',
      duration: '1:15:42',
      pace: '6\'03"/公里'
    }
  ];

  const handleStartRun = () => {
    // Handle start running functionality
    console.log('Starting run...');
  };

  return (
    <>
      <main className="pt-12 pr-4 pb-20 pl-4">
        {/* Page Title */}
        <h1 
          className="mt-2 mb-6 text-[24px] font-bold"
          style={{ 
            textTransform: 'uppercase', 
            color: 'rgba(255, 255, 255, 1)' 
          }}
        >
          仪表盘
        </h1>

        {/* Goal Progress Card */}
        <div 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 border rounded-tr-none rounded-bl-none"
          style={{ 
            backgroundColor: 'rgba(26, 26, 26, 1)',
            borderColor: 'rgba(42, 42, 42, 1)'
          }}
        >
          <div className="flex justify-between items-center mb-2">
            <h2 
              className="text-[18px] font-bold"
              style={{ textTransform: 'uppercase' }}
            >
              {goalData.title}
            </h2>
            <span 
              className="text-[12px]"
              style={{ color: 'rgba(176, 176, 176, 1)' }}
            >
              剩余 {goalData.remainingDays} 天
            </span>
          </div>
          
          <div className="flex justify-between items-center mb-2">
            <span 
              className="text-[40px] font-bold"
              style={{ color: 'rgba(239, 255, 0, 1)' }}
            >
              {goalData.progress}%
            </span>
            <span className="text-[18px]">
              {goalData.completed}/{goalData.total} 公里
            </span>
          </div>
          
          {/* Progress Bar */}
          <div 
            className="goal-progress-bar w-full mb-2 rounded-[2px]"
            style={{ backgroundColor: 'rgba(42, 42, 42, 1)' }}
          >
            <div 
              className="goal-progress-bar rounded-[2px]"
              style={{ 
                backgroundColor: 'rgba(239, 255, 0, 1)', 
                width: `${goalData.progress}%`,
                boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)'
              }}
            ></div>
          </div>
          
          <div 
            className="flex justify-between items-center text-[12px]"
            style={{ color: 'rgba(176, 176, 176, 1)' }}
          >
            <span>已跑 {goalData.completed} 公里</span>
            <span>目标 {goalData.total} 公里</span>
          </div>
        </div>

        {/* Start Running Button */}
        <div className="flex justify-center mb-8">
          <button 
            onClick={handleStartRun}
            className="flex items-center gap-x-2 pt-4 pr-8 pb-4 pl-8 border-none text-[18px] font-bold"
            style={{ 
              backgroundColor: 'rgba(239, 255, 0, 1)',
              textTransform: 'uppercase',
              boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)',
              color: 'rgba(10, 10, 10, 1)',
              borderRadius: '0'
            }}
          >
            <i className="fas fa-running text-[18px]"></i>
            <span>开始跑步</span>
          </button>
        </div>

        {/* Recent Activities Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 
            className="text-[18px] font-bold"
            style={{ textTransform: 'uppercase' }}
          >
            近期活动
          </h2>
          <a 
            href="#" 
            className="flex items-center gap-x-1 text-[14px]"
            style={{ color: 'rgba(0, 239, 255, 1)' }}
          >
            <span>查看全部</span>
            <i className="fas fa-chevron-right text-[12px]"></i>
          </a>
        </div>

        {/* Recent Activities Horizontal Scroll */}
        <div className="overflow-x-auto flex gap-x-4 pb-4">
          {recentActivities.map((activity) => (
            <div 
              key={activity.id}
              className="activity-card pt-4 pr-4 pb-4 pl-4 border"
              style={{ 
                backgroundColor: 'rgba(26, 26, 26, 1)',
                borderColor: 'rgba(42, 42, 42, 1)'
              }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[14px] font-medium">{activity.date}</span>
                <span 
                  className="text-[12px]"
                  style={{ color: 'rgba(176, 176, 176, 1)' }}
                >
                  {activity.time}
                </span>
              </div>
              
              <div className="flex items-center gap-x-3 mb-2">
                <i 
                  className="fas fa-running text-[18px]"
                  style={{ color: 'rgba(239, 255, 0, 1)' }}
                ></i>
                <span 
                  className="text-[18px] font-bold"
                  style={{ textTransform: 'uppercase' }}
                >
                  {activity.title}
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-y-2 gap-x-2 mb-2">
                <div>
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    距离
                  </p>
                  <p className="text-[16px] font-medium">{activity.distance}</p>
                </div>
                <div>
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    时长
                  </p>
                  <p className="text-[16px] font-medium">{activity.duration}</p>
                </div>
                <div>
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    配速
                  </p>
                  <p className="text-[16px] font-medium">{activity.pace}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Navigation activeTab="dashboard" />
    </>
  );
}

export default Home;