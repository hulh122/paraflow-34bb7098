import { Link } from 'react-router-dom';

interface NavigationProps {
  activeTab: 'dashboard' | 'goals' | 'records' | 'analysis';
}

const Navigation: React.FC<NavigationProps> = ({ activeTab }) => {
  const tabs = [
    { id: 'dashboard', path: '/', icon: 'fa-home', label: '仪表盘' },
    { id: 'goals', path: '/goals', icon: 'fa-bullseye', label: '目标' },
    { id: 'records', path: '/records', icon: 'fa-history', label: '记录' },
    { id: 'analysis', path: '/analysis', icon: 'fa-chart-line', label: '分析' }
  ];

  return (
    <div 
      className="flex fixed justify-around w-[390px] pt-2 pb-2 border-t border-t-[rgba(42,42,42,1)]" 
      style={{ 
        backgroundColor: 'rgba(26, 26, 26, 1)', 
        bottom: '34px',
        borderTopColor: 'rgba(42, 42, 42, 1)' 
      }}
    >
      {tabs.map((tab) => (
        <Link 
          key={tab.id}
          to={tab.path}
          className={`nav-item flex flex-col items-center pt-2 pr-2 pb-2 pl-2 ${
            activeTab === tab.id ? 'active' : ''
          }`}
        >
          <i 
            className={`fas ${tab.icon} text-[18px]`}
            style={{ 
              color: activeTab === tab.id ? 'rgba(239, 255, 0, 1)' : 'rgba(112, 112, 112, 1)' 
            }}
          ></i>
          <span 
            className={`text-[12px] ${activeTab === tab.id ? 'font-bold' : ''}`}
            style={{ 
              textTransform: 'uppercase',
              color: activeTab === tab.id ? 'rgba(255, 255, 255, 1)' : 'rgba(112, 112, 112, 1)' 
            }}
          >
            {tab.label}
          </span>
        </Link>
      ))}
    </div>
  );
};

export default Navigation;