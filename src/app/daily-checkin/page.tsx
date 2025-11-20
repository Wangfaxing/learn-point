'use client';

import { useState, useEffect } from 'react';
import { useTaskContext } from '../../contexts/TaskContext';

interface DailyCheckinTask {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
  reminderTime?: string;
  isRequired: boolean;
  repeatDays: string[];
  isActive: boolean;
  createdAt: string;
  completedDates: string[];
}

export default function DailyCheckin() {
  const { tasks, addTask, completeTask, points } = useTaskContext();
  const [dailyTasks, setDailyTasks] = useState<DailyCheckinTask[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isConfigModalVisible, setIsConfigModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState<DailyCheckinTask | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    points: 10,
    category: '学习',
    reminderTime: '',
    isRequired: false,
    repeatDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
    isActive: true
  });

  // 从本地存储加载每日打卡任务
  useEffect(() => {
    const savedDailyTasks = localStorage.getItem('dailyCheckinTasks');
    if (savedDailyTasks) {
      setDailyTasks(JSON.parse(savedDailyTasks));
    }
  }, []);

  // 保存每日打卡任务到本地存储
  useEffect(() => {
    localStorage.setItem('dailyCheckinTasks', JSON.stringify(dailyTasks));
  }, [dailyTasks]);

  // 获取今日日期
  const today = new Date().toISOString().split('T')[0];

  // 获取今日应该显示的打卡任务
  const todayTasks = dailyTasks.filter(task => {
    if (!task.isActive) return false;
    const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const todayWeekDay = weekdays[new Date().getDay()];
    return task.repeatDays.includes(todayWeekDay);
  });

  // 检查任务今日是否已完成
  const isTaskCompletedToday = (task: DailyCheckinTask) => {
    return task.completedDates.includes(today);
  };

  // 添加每日打卡任务
  const handleAddDailyTask = () => {
    if (!formData.title.trim()) {
      alert('请输入任务标题');
      return;
    }

    const newTask: DailyCheckinTask = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      points: formData.points,
      category: formData.category,
      reminderTime: formData.reminderTime,
      isRequired: formData.isRequired,
      repeatDays: formData.repeatDays,
      isActive: formData.isActive,
      createdAt: new Date().toISOString(),
      completedDates: []
    };

    setDailyTasks([...dailyTasks, newTask]);
    setIsModalVisible(false);
    setFormData({
      title: '',
      description: '',
      points: 10,
      category: '学习',
      reminderTime: '',
      isRequired: false,
      repeatDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
      isActive: true
    });
  };

  // 完成每日打卡
  const handleCompleteCheckin = (dailyTask: DailyCheckinTask) => {
    if (isTaskCompletedToday(dailyTask)) return;

    // 更新每日打卡任务的完成记录
    const updatedTasks = dailyTasks.map(task => {
      if (task.id === dailyTask.id) {
        return {
          ...task,
          completedDates: [...task.completedDates, today]
        };
      }
      return task;
    });
    setDailyTasks(updatedTasks);

    // 添加到主任务列表并标记完成
    const mainTask = {
      title: dailyTask.title,
      description: `${dailyTask.description} (每日打卡)`,
      points: dailyTask.points,
      category: dailyTask.category,
      completed: true
    };
    
    addTask(mainTask);
    
    // 获取刚添加的任务ID并完成它
    setTimeout(() => {
      const newTask = tasks[tasks.length - 1];
      if (newTask) {
        completeTask(newTask.id);
      }
    }, 100);
  };

  // 配置每日打卡任务
  const handleConfigTask = (task: DailyCheckinTask) => {
    setSelectedTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      points: task.points,
      category: task.category,
      reminderTime: task.reminderTime || '',
      isRequired: task.isRequired,
      repeatDays: task.repeatDays,
      isActive: task.isActive
    });
    setIsConfigModalVisible(true);
  };

  // 更新每日打卡任务配置
  const handleUpdateTask = () => {
    if (!selectedTask || !formData.title.trim()) return;

    const updatedTasks = dailyTasks.map(task => {
      if (task.id === selectedTask.id) {
        return {
          ...task,
          ...formData
        };
      }
      return task;
    });

    setDailyTasks(updatedTasks);
    setIsConfigModalVisible(false);
    setSelectedTask(null);
    setFormData({
      title: '',
      description: '',
      points: 10,
      category: '学习',
      reminderTime: '',
      isRequired: false,
      repeatDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
      isActive: true
    });
  };

  // 删除每日打卡任务
  const handleDeleteTask = (taskId: string) => {
    if (confirm('确定要删除这个打卡任务吗？')) {
      setDailyTasks(dailyTasks.filter(task => task.id !== taskId));
    }
  };

  // 获取分类颜色
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      '学习': '#1890ff',
      '运动': '#52c41a',
      '家务': '#fa8c16',
      '阅读': '#722ed1',
      '健康': '#f5222d',
      '其他': '#666'
    };
    return colors[category] || '#666';
  };

  // 计算今日完成统计
  const completedToday = todayTasks.filter(task => isTaskCompletedToday(task)).length;
  const totalToday = todayTasks.length;
  const completionRate = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  // 获取本周完成统计
  const getWeekStats = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    
    let weekCompleted = 0;
    let weekTotal = 0;
    const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    dailyTasks.forEach(task => {
      if (!task.isActive) return;
      
      for (let i = 0; i < 7; i++) {
        const currentDate = new Date(weekStart);
        currentDate.setDate(weekStart.getDate() + i);
        const dateStr = currentDate.toISOString().split('T')[0];
        const weekDay = weekdays[currentDate.getDay()];
        
        if (task.repeatDays.includes(weekDay)) {
          weekTotal++;
          if (task.completedDates.includes(dateStr)) {
            weekCompleted++;
          }
        }
      }
    });

    return { completed: weekCompleted, total: weekTotal };
  };

  const weekStats = getWeekStats();

  const weekdays = [
    { value: 'MON', label: '周一' },
    { value: 'TUE', label: '周二' },
    { value: 'WED', label: '周三' },
    { value: 'THU', label: '周四' },
    { value: 'FRI', label: '周五' },
    { value: 'SAT', label: '周六' },
    { value: 'SUN', label: '周日' }
  ];

  const categories = ['学习', '运动', '家务', '阅读', '健康', '其他'];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>
        📅 每日打卡
      </h2>

      {/* 统计信息 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '30px' }}>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', color: '#3f8600', marginBottom: '8px' }}>🏆</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3f8600' }}>{points}</div>
          <div style={{ color: '#666' }}>总积分</div>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', color: '#1890ff', marginBottom: '8px' }}>✅</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
            {completedToday}/{totalToday}
          </div>
          <div style={{ color: '#666' }}>今日完成</div>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', color: '#722ed1', marginBottom: '8px' }}>📅</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#722ed1' }}>
            {weekStats.completed}/{weekStats.total}
          </div>
          <div style={{ color: '#666' }}>本周完成</div>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: completionRate === 100 ? '#3f8600' : '#fa8c16' }}>
            {completionRate}%
          </div>
          <div style={{ color: '#666' }}>今日完成率</div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <button
          onClick={() => setIsModalVisible(true)}
          style={{
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          ➕ 添加打卡任务
        </button>
      </div>

      {/* 今日打卡任务 */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <h3>今日打卡任务 ({new Date().getMonth() + 1}月{new Date().getDate()}日)</h3>
        {totalToday === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
            今日暂无打卡任务<br />
            您可以添加新的打卡任务，并设置重复日期
          </div>
        ) : (
          <div>
            {todayTasks.map((task) => {
              const isCompleted = isTaskCompletedToday(task);
              return (
                <div key={task.id} style={{ 
                  padding: '16px', 
                  borderBottom: '1px solid #f0f0f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ 
                        textDecoration: isCompleted ? 'line-through' : 'none',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}>
                        {task.title}
                      </span>
                      <span style={{ 
                        marginLeft: '8px',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: 'white',
                        backgroundColor: getCategoryColor(task.category)
                      }}>
                        {task.category}
                      </span>
                      <span style={{ 
                        marginLeft: '8px',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: 'white',
                        backgroundColor: '#faad14'
                      }}>
                        +{task.points}分
                      </span>
                      {task.isRequired && (
                        <span style={{ 
                          marginLeft: '8px',
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: 'white',
                          backgroundColor: '#f5222d'
                        }}>
                          必做
                        </span>
                      )}
                      {task.reminderTime && (
                        <span style={{ 
                          marginLeft: '8px',
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: 'white',
                          backgroundColor: '#1890ff'
                        }}>
                          {task.reminderTime}
                        </span>
                      )}
                    </div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      {task.description}
                    </div>
                    <div style={{ marginTop: '4px', color: '#999', fontSize: '12px' }}>
                      重复: {task.repeatDays.join(', ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => handleCompleteCheckin(task)}
                      disabled={isCompleted}
                      style={{
                        backgroundColor: isCompleted ? '#d9d9d9' : '#1890ff',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        cursor: isCompleted ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {isCompleted ? '✅ 已完成' : '🔘 打卡'}
                    </button>
                    <button
                      onClick={() => handleConfigTask(task)}
                      style={{
                        backgroundColor: '#52c41a',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      ⚙️ 配置
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 所有打卡任务配置 */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h3>打卡任务配置</h3>
        {dailyTasks.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
            暂无打卡任务，点击上方按钮添加
          </div>
        ) : (
          <div>
            {dailyTasks.map((task) => (
              <div key={task.id} style={{ 
                padding: '16px', 
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ marginBottom: '8px' }}>
                    <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
                      {task.title}
                    </span>
                    <span style={{ 
                      marginLeft: '8px',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: 'white',
                      backgroundColor: task.isActive ? '#52c41a' : '#f5222d'
                    }}>
                      {task.isActive ? '启用' : '禁用'}
                    </span>
                    <span style={{ 
                      marginLeft: '8px',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: 'white',
                      backgroundColor: getCategoryColor(task.category)
                    }}>
                      {task.category}
                    </span>
                  </div>
                  <div style={{ color: '#666', fontSize: '14px' }}>
                    {task.description}
                  </div>
                  <div style={{ marginTop: '4px', color: '#999', fontSize: '12px' }}>
                    重复: {task.repeatDays.join(', ')} | 
                    积分: {task.points}分 |
                    {task.isRequired ? ' 必做 |' : ''}
                    {task.reminderTime ? ` 提醒: ${task.reminderTime}` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleConfigTask(task)}
                    style={{
                      backgroundColor: '#52c41a',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ⚙️ 配置
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    style={{
                      backgroundColor: '#f5222d',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️ 删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 添加/配置打卡任务弹窗 */}
      {(isModalVisible || isConfigModalVisible) && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3>{isConfigModalVisible ? '配置打卡任务' : '添加每日打卡任务'}</h3>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>任务标题 *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="例如：晨跑30分钟"
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>任务描述 *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="详细描述任务内容..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>任务分类 *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px'
                }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>任务积分 *</label>
              <input
                type="number"
                value={formData.points}
                onChange={(e) => setFormData({...formData, points: parseInt(e.target.value) || 0})}
                min="1"
                max="100"
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>提醒时间</label>
              <input
                type="text"
                value={formData.reminderTime}
                onChange={(e) => setFormData({...formData, reminderTime: e.target.value})}
                placeholder="例如：08:00"
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #d9d9d9',
                  borderRadius: '4px'
                }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={formData.isRequired}
                  onChange={(e) => setFormData({...formData, isRequired: e.target.checked})}
                />
                是否必做
              </label>
            </div>

            {isConfigModalVisible && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                  />
                  是否启用
                </label>
              </div>
            )}

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>重复日期 *</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {weekdays.map(day => (
                  <label key={day.value} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <input
                      type="checkbox"
                      checked={formData.repeatDays.includes(day.value)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({...formData, repeatDays: [...formData.repeatDays, day.value]});
                        } else {
                          setFormData({...formData, repeatDays: formData.repeatDays.filter(d => d !== day.value)});
                        }
                      }}
                    />
                    {day.label}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setIsModalVisible(false);
                  setIsConfigModalVisible(false);
                  setFormData({
                    title: '',
                    description: '',
                    points: 10,
                    category: '学习',
                    reminderTime: '',
                    isRequired: false,
                    repeatDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
                    isActive: true
                  });
                }}
                style={{
                  backgroundColor: '#d9d9d9',
                  color: 'black',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
              <button
                onClick={isConfigModalVisible ? handleUpdateTask : handleAddDailyTask}
                style={{
                  backgroundColor: '#1890ff',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {isConfigModalVisible ? '保存配置' : '添加任务'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}