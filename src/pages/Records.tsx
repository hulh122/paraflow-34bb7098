import Navigation from '../components/Navigation';

function Records() {
  // Sample running records data
  const runRecords = [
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
    },
    {
      id: 4,
      date: '8月10日',
      time: '下午 5:20',
      title: '下班慢跑',
      distance: '4.5 公里',
      duration: '29:48',
      pace: '6\'37"/公里'
    },
    {
      id: 5,
      date: '8月7日',
      time: '上午 6:50',
      title: '晨练',
      distance: '6.3 公里',
      duration: '38:42',
      pace: '6\'08"/公里'
    }
  ];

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
            跑步记录
          </h1>
          <i 
            className="fas fa-filter text-[18px]"
            style={{ color: 'rgba(239, 255, 0, 1)' }}
          ></i>
        </div>

        {/* Running Records List */}
        <div className="overflow-y-auto flex flex-col gap-y-4 gap-x-4">
          {runRecords.map((record) => (
            <div key={record.id} className="run-card">
              <div className="flex justify-between items-center mb-3">
                <span 
                  className="text-[14px] font-bold"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                >
                  {record.date}
                </span>
                <span 
                  className="text-[12px]"
                  style={{ color: 'rgba(176, 176, 176, 1)' }}
                >
                  {record.time}
                </span>
              </div>
              
              <div className="flex items-center gap-y-3 gap-x-3 mb-2">
                <i 
                  className="fas fa-running text-[18px]"
                  style={{ color: 'rgba(239, 255, 0, 1)' }}
                ></i>
                <span 
                  className="text-[18px] font-bold"
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                >
                  {record.title}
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
                  <p 
                    className="text-[16px] font-medium"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {record.distance}
                  </p>
                </div>
                <div>
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    时长
                  </p>
                  <p 
                    className="text-[16px] font-medium"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {record.duration}
                  </p>
                </div>
                <div>
                  <p 
                    className="text-[12px]"
                    style={{ color: 'rgba(176, 176, 176, 1)' }}
                  >
                    配速
                  </p>
                  <p 
                    className="text-[16px] font-medium"
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {record.pace}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Navigation activeTab="records" />
    </>
  );
}

export default Records;