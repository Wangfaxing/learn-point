'use client';

import { useTaskContext } from '../../contexts/TaskContext';

export default function SettingsPage() {
  const { tasks, points } = useTaskContext();

  // 导出数据
  const handleExportData = () => {
    const dataStr = JSON.stringify({ tasks, points }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `task-data-${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // 清空数据
  const handleClearData = () => {
    if (confirm('确定要清空所有数据吗？此操作不可恢复！')) {
      localStorage.removeItem('tasks');
      localStorage.removeItem('points');
      window.location.reload();
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '30px', color: '#1890ff' }}>⚙️ 设置</h2>
      
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>📊 数据管理</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              style={{
                backgroundColor: '#1890ff',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
              onClick={handleExportData}
            >
              📥 导出数据
            </button>
            
            <button
              style={{
                backgroundColor: '#ff4d4f',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
              onClick={handleClearData}
            >
              🗑️ 清空数据
            </button>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>📱 应用信息</h3>
          <div style={{ color: '#666', lineHeight: '1.8' }}>
            <div><strong>版本:</strong> 1.0.0</div>
            <div><strong>框架:</strong> Next.js 16 + TypeScript</div>
            <div><strong>数据存储:</strong> 本地存储 (LocalStorage)</div>
            <div><strong>最后更新:</strong> {new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '15px', color: '#333' }}>💡 使用说明</h3>
          <div style={{ color: '#666', lineHeight: '1.8' }}>
            <div>• 在任务管理页面添加新任务</div>
            <div>• 完成任务后点击"完成"按钮获得积分</div>
            <div>• 在统计页面查看任务完成情况</div>
            <div>• 数据自动保存在浏览器本地</div>
            <div>• 每日任务状态会自动重置</div>
          </div>
        </div>
      </div>
    </div>
  );
}