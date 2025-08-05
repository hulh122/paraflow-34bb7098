import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';

function Goals() {
  const navigate = useNavigate();
  const [goalType, setGoalType] = useState('distance');
  const [goalValue, setGoalValue] = useState('');
  const [goalPeriod, setGoalPeriod] = useState('30days');

  // Current active goal data
  const activeGoal = {
    title: '每月跑步 100 公里',
    progress: 68,
    completed: 68,
    total: 100,
    remainingDays: 12
  };

  // Historical goals data
  const historicalGoals = [
    {
      id: 1,
      title: '每月跑步 80 公里',
      status: 'completed',
      period: '30天',
      completedDate: '2023/07/15'
    },
    {
      id: 2,
      title: '每周跑步 3 次',
      status: 'failed',
      period: '月度',
      completedDate: '2023/06/30'
    },
    {
      id: 3,
      title: '年跑量 1000 公里',
      status: 'completed',
      period: '年度',
      completedDate: '2022/12/20'
    }
  ];

  const handleSaveGoal = () => {
    console.log('Saving goal:', { goalType, goalValue, goalPeriod });
    // Here you would typically save the goal
  };

  return (
    <>
      <main className="pt-12 pr-4 pb-20 pl-4">
        {/* Page Header */}
        <div className="flex items-center mt-2 mb-6">
          <i 
            className="fas fa-chevron-left mr-4 text-[18px] cursor-pointer"
            style={{ color: 'rgba(239, 255, 0, 1)' }}
            onClick={() => navigate(-1)}
          ></i>
          <h1 
            className="text-[24px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            设定目标
          </h1>
        </div>

        {/* Active Goal Section */}
        <div className="mb-8">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            活跃目标
          </h2>
          <div 
            className="mb-4 pt-4 pr-4 pb-4 pl-4 border"
            style={{ 
              backgroundColor: 'rgba(26, 26, 26, 1)',
              boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)',
              borderColor: 'rgba(42, 42, 42, 1)'
            }}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 
                className="text-[18px] font-bold"
                style={{ 
                  textTransform: 'uppercase', 
                  color: 'rgba(255, 255, 255, 1)' 
                }}
              >
                {activeGoal.title}
              </h3>
              <span 
                className="text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                剩余 {activeGoal.remainingDays} 天
              </span>
            </div>
            
            <div className="flex justify-between items-center mb-2">
              <span 
                className="text-[24px] font-bold"
                style={{ color: 'rgba(239, 255, 0, 1)' }}
              >
                {activeGoal.progress}%
              </span>
              <span 
                className="text-[18px]"
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              >
                {activeGoal.completed}/{activeGoal.total} 公里
              </span>
            </div>
            
            <div 
              className="w-full h-[6px] mb-2 rounded-[2px]"
              style={{ backgroundColor: 'rgba(42, 42, 42, 1)' }}
            >
              <div 
                className="h-[6px] rounded-[2px]"
                style={{ 
                  backgroundColor: 'rgba(239, 255, 0, 1)', 
                  width: `${activeGoal.progress}%`,
                  boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)'
                }}
              ></div>
            </div>
            
            <div className="flex justify-end gap-y-4 gap-x-4 mt-4">
              <button 
                className="pt-2 pr-4 pb-2 pl-4 border text-[14px] font-bold"
                style={{ 
                  backgroundColor: 'rgba(26, 26, 26, 1)',
                  textTransform: 'uppercase',
                  color: 'rgba(0, 239, 255, 1)',
                  borderColor: 'rgba(0, 239, 255, 1)'
                }}
              >
                编辑目标
              </button>
              <button 
                className="pt-2 pr-4 pb-2 pl-4 border text-[14px] font-bold"
                style={{ 
                  backgroundColor: 'rgba(26, 26, 26, 1)',
                  textTransform: 'uppercase',
                  color: 'rgba(239, 255, 0, 1)',
                  borderColor: 'rgba(239, 255, 0, 1)'
                }}
              >
                标记完成
              </button>
            </div>
          </div>
        </div>

        {/* New Goal Form */}
        <div className="mb-8">
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            设定新目标
          </h2>
          <div 
            className="pt-4 pr-4 pb-4 pl-4 border"
            style={{ 
              backgroundColor: 'rgba(26, 26, 26, 1)',
              borderColor: 'rgba(42, 42, 42, 1)'
            }}
          >
            <div className="mb-4">
              <label 
                className="block mb-2 text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                目标类型
              </label>
              <select 
                value={goalType}
                onChange={(e) => setGoalType(e.target.value)}
                className="form-select"
              >
                <option value="distance">总距离</option>
                <option value="time">总时长</option>
                <option value="frequency">每周频率</option>
              </select>
            </div>

            <div className="mb-4">
              <label 
                className="block mb-2 text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                目标数值
              </label>
              <div className="flex items-center gap-y-2 gap-x-2">
                <input 
                  type="number" 
                  value={goalValue}
                  onChange={(e) => setGoalValue(e.target.value)}
                  className="form-input"
                  style={{ marginBottom: 0 }}
                />
                <span 
                  className="text-[14px]"
                  style={{ color: 'rgba(176, 176, 176, 1)' }}
                >
                  公里
                </span>
              </div>
            </div>

            <div className="mb-4">
              <label 
                className="block mb-2 text-[12px]"
                style={{ color: 'rgba(176, 176, 176, 1)' }}
              >
                目标周期
              </label>
              <select 
                value={goalPeriod}
                onChange={(e) => setGoalPeriod(e.target.value)}
                className="form-select"
              >
                <option value="30days">30天</option>
                <option value="monthly">月度</option>
                <option value="yearly">年度</option>
              </select>
            </div>

            <div className="flex justify-center mt-4">
              <button 
                onClick={handleSaveGoal}
                className="pt-4 pr-8 pb-4 pl-8 border-none text-[18px] font-bold"
                style={{ 
                  backgroundColor: 'rgba(239, 255, 0, 1)',
                  textTransform: 'uppercase',
                  boxShadow: '0 0 8px 0 rgba(239, 255, 0, 0.7), 0 0 16px 0 rgba(239, 255, 0, 0.4)',
                  color: 'rgba(10, 10, 10, 1)'
                }}
              >
                保存目标
              </button>
            </div>
          </div>
        </div>

        {/* Historical Goals */}
        <div>
          <h2 
            className="mb-4 text-[18px] font-bold"
            style={{ 
              textTransform: 'uppercase', 
              color: 'rgba(255, 255, 255, 1)' 
            }}
          >
            历史目标
          </h2>
          <div className="overflow-y-auto max-h-[300px]">
            {historicalGoals.map((goal) => (
              <div key={goal.id} className="goal-card">
                <div className="flex justify-between items-center mb-2">
                  <h3 
                    className="text-[16px] font-bold"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {goal.title}
                  </h3>
                  <span 
                    className="pt-1 pr-2 pb-1 pl-2 text-[12px] font-bold"
                    style={{ 
                      backgroundColor: goal.status === 'completed' 
                        ? 'rgba(50, 205, 50, 1)' 
                        : 'rgba(255, 69, 0, 1)',
                      color: goal.status === 'completed' 
                        ? 'rgba(10, 10, 10, 1)' 
                        : 'rgba(255, 255, 255, 1)'
                    }}
                  >
                    {goal.status === 'completed' ? '已完成' : '未完成'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span 
                    className="text-[14px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    目标周期: {goal.period}
                  </span>
                  <span 
                    className="text-[14px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    {goal.status === 'completed' ? '完成日期' : '终止日期'}: {goal.completedDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Navigation activeTab="goals" />
    </>
  );
}

export default Goals;