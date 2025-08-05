const StatusBar: React.FC = () => {
  return (
    <div 
      className="status-bar flex justify-between items-center pt-3 pr-3 pb-3 pl-3 border-b border-b-[rgba(42,42,42,1)]"
      style={{ backgroundColor: 'rgba(26, 26, 26, 1)' }}
    >
      <span 
        className="text-[12px] font-medium"
        style={{ color: 'rgba(176, 176, 176, 1)' }}
      >
        9:41
      </span>
      <div className="flex items-center gap-x-2">
        <i 
          className="fas fa-signal text-[12px]"
          style={{ color: 'rgba(176, 176, 176, 1)' }}
        ></i>
        <i 
          className="fas fa-wifi text-[12px]"
          style={{ color: 'rgba(176, 176, 176, 1)' }}
        ></i>
        <i 
          className="fas fa-battery-full text-[12px]"
          style={{ color: 'rgba(176, 176, 176, 1)' }}
        ></i>
      </div>
    </div>
  );
};

export default StatusBar;