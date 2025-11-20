'use client';

import { useTaskContext } from '../../contexts/TaskContext';

export default function HomePage() {
  const { tasks, points, completeTask } = useTaskContext();

  const completedToday = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedToday / totalTasks) * 100) : 0;

  // 获取今日待办任务
  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    return task.lastCompletedDate !== today;
  });

  // 获取分类颜色
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      '学习': '#1890ff',
      '运动': '#52c41a',
      '家务': '#fa8c16',
      '阅读': '#722ed1',
      '其他': '#666'
    };
    return colors[category] || '#666';
  };

  return (
    <div>
      <h2 style={{ marginBottom: '30px', color: '#1890ff' }}>🏠 欢迎使用任务打卡系统</h2>
      
      {/* 统计卡片 */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f0f9ff', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #bae7ff'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#3f8600' }}>
            {points}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>总积分</div>
        </div>
        
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f0f9ff', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #bae7ff'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>
            {completedToday}/{totalTasks}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>今日完成</div>
        </div>
        
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f0f9ff', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #bae7ff'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#722ed1' }}>
            {completionRate}%
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>完成进度</div>
        </div>
      </div>

      {/* 今日待办 */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>📅 今日待办任务</h3>
        {todayTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            太棒了！今日任务已全部完成 🎉
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {todayTasks.slice(0, 5).map((task) => (
              <div 
                key={task.id}
                style={{
                  padding: '12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '6px',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  disabled={task.completed}
                  onChange={() => completeTask(task.id)}
                  style={{ width: '16px', height: '16px' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>
                    {task.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                    <span style={{ 
                      backgroundColor: getCategoryColor(task.category) + '20', 
                      color: getCategoryColor(task.category),
                      padding: '2px 6px', 
                      borderRadius: '10px'
                    }}>
                      {task.category}
                    </span>
                    <span style={{ marginLeft: '10px', color: '#52c41a', fontWeight: 'bold' }}>
                      +{task.points}分
                    </span>
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: '#52c41a',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                  onClick={() => completeTask(task.id)}
                >
                  完成
                </button>
              </div>
            ))}
            {todayTasks.length > 5 && (
              <div style={{ textAlign: 'center', padding: '10px', color: '#666' }}>
                还有 {todayTasks.length - 5} 个任务...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}