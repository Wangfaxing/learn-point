'use client';

import { useState } from 'react';
import { useTaskContext, Task } from '../../contexts/TaskContext';

export default function TasksPage() {
  const { tasks, addTask, completeTask, deleteTask } = useTaskContext();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    points: 10,
    category: '学习'
  });

  // 添加任务
  const handleAddTask = () => {
    if (!formData.title.trim()) return;
    
    addTask(formData);
    setIsModalVisible(false);
    setFormData({
      title: '',
      description: '',
      points: 10,
      category: '学习'
    });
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

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#1890ff', margin: 0 }}>📋 任务管理</h2>
        <button 
          style={{
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            fontSize: '14px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
          onClick={() => setIsModalVisible(true)}
        >
          ➕ 添加新任务
        </button>
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        {tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            暂无任务，点击上方按钮添加新任务
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {tasks.map((task) => (
              <div 
                key={task.id}
                style={{
                  padding: '15px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '6px',
                  backgroundColor: task.completed ? '#f6ffed' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  disabled={task.completed}
                  onChange={() => completeTask(task.id)}
                  style={{ width: '18px', height: '18px' }}
                />
                
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontWeight: 'bold', 
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? '#999' : '#333'
                  }}>
                    {task.title}
                  </div>
                  <div style={{ 
                    fontSize: '14px', 
                    color: task.completed ? '#999' : '#666',
                    marginTop: '5px'
                  }}>
                    {task.description}
                  </div>
                  <div style={{ marginTop: '5px' }}>
                    <span style={{ 
                      backgroundColor: getCategoryColor(task.category) + '20', 
                      color: getCategoryColor(task.category),
                      padding: '2px 8px', 
                      borderRadius: '12px', 
                      fontSize: '12px',
                      marginRight: '10px'
                    }}>
                      {task.category}
                    </span>
                    <span style={{ 
                      color: '#52c41a', 
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>
                      +{task.points}分
                    </span>
                  </div>
                </div>
                
                <button
                  style={{
                    backgroundColor: task.completed ? '#d9d9d9' : '#52c41a',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: task.completed ? 'not-allowed' : 'pointer',
                    fontSize: '14px'
                  }}
                  disabled={task.completed}
                  onClick={() => completeTask(task.id)}
                >
                  {task.completed ? '已完成' : '完成'}
                </button>
                
                <button
                  style={{
                    backgroundColor: '#ff4d4f',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                  onClick={() => deleteTask(task.id)}
                >
                  删除
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 添加任务弹窗 */}
      {isModalVisible && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: '20px' }}>添加新任务</h2>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                任务标题 *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="例如：完成数学作业"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                任务描述 *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="详细描述任务内容..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                任务分类 *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              >
                <option value="学习">学习</option>
                <option value="运动">运动</option>
                <option value="家务">家务</option>
                <option value="阅读">阅读</option>
                <option value="其他">其他</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                任务积分 *
              </label>
              <input
                type="number"
                value={formData.points}
                onChange={(e) => setFormData({...formData, points: parseInt(e.target.value) || 0})}
                min="1"
                max="100"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  fontSize: '14px'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setIsModalVisible(false)}
                style={{
                  backgroundColor: '#d9d9d9',
                  color: '#333',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
              <button
                onClick={handleAddTask}
                disabled={!formData.title.trim()}
                style={{
                  backgroundColor: formData.title.trim() ? '#1890ff' : '#d9d9d9',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: formData.title.trim() ? 'pointer' : 'not-allowed'
                }}
              >
                添加任务
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}