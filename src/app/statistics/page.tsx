'use client';

import { useTaskContext } from '../../contexts/TaskContext';

export default function StatisticsPage() {
  const { tasks, points } = useTaskContext();

  const completedTasks = tasks.filter(task => task.completed);
  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    return task.lastCompletedDate !== today;
  });

  // 获取分类统计
  const getCategoryStats = () => {
    const stats: Record<string, { total: number; completed: number; points: number }> = {};
    
    tasks.forEach(task => {
      if (!stats[task.category]) {
        stats[task.category] = { total: 0, completed: 0, points: 0 };
      }
      stats[task.category].total++;
      if (task.completed) {
        stats[task.category].completed++;
        stats[task.category].points += task.points;
      }
    });
    
    return stats;
  };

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

  const categoryStats = getCategoryStats();
  
  return (
    <div>
      <h2 style={{ marginBottom: '30px', color: '#1890ff' }}>📊 数据统计</h2>
      
      {/* 总览统计 */}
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
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1890ff' }}>
            {tasks.length}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>总任务数</div>
        </div>
        
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f6ffed', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #b7eb8f'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#52c41a' }}>
            {completedTasks.length}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>已完成</div>
        </div>
        
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#fff7e6', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #ffd591'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#fa8c16' }}>
            {todayTasks.length}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>待完成</div>
        </div>
        
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f9f0ff', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '1px solid #d3adf7'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#722ed1' }}>
            {points}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>总积分</div>
        </div>
      </div>

      {/* 分类统计 */}
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#333' }}>📈 分类统计</h3>
        {Object.keys(categoryStats).length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            暂无数据
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            {Object.entries(categoryStats).map(([category, stats]) => (
              <div key={category} style={{
                padding: '15px',
                border: '1px solid #d9d9d9',
                borderRadius: '6px',
                backgroundColor: '#fafafa'
              }}>
                <div style={{ 
                  fontWeight: 'bold', 
                  color: getCategoryColor(category),
                  marginBottom: '10px',
                  fontSize: '16px'
                }}>
                  {category}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ color: '#666' }}>总任务:</span>
                  <span style={{ fontWeight: 'bold' }}>{stats.total}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ color: '#666' }}>已完成:</span>
                  <span style={{ fontWeight: 'bold', color: '#52c41a' }}>{stats.completed}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#666' }}>获得积分:</span>
                  <span style={{ fontWeight: 'bold', color: '#fa8c16' }}>{stats.points}</span>
                </div>
                <div style={{ marginTop: '10px' }}>
                  <div style={{ 
                    height: '8px', 
                    backgroundColor: '#f0f0f0', 
                    borderRadius: '4px', 
                    overflow: 'hidden' 
                  }}>
                    <div style={{
                      height: '100%',
                      backgroundColor: getCategoryColor(category),
                      width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                    完成率: {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}