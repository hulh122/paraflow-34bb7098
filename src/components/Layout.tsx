import StatusBar from './StatusBar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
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
      <StatusBar />
      {children}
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
};

export default Layout;