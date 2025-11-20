'use client';

import { useState, useEffect } from 'react';
import { TaskProvider, Task, NewTask } from '../contexts/TaskContext';

interface TaskContextType {
  tasks: Task[];
  points: number;
  addTask: (task: NewTask) => void;
  completeTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [points, setPoints] = useState(0);

  // 从本地存储加载数据
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    const savedPoints = localStorage.getItem('points');
    
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      setTasks(parsedTasks);
      // 重置每日任务的完成状态
      const today = new Date().toDateString();
      const updatedTasks = parsedTasks.map((task: Task) => {
        if (task.lastCompletedDate !== today) {
          return { ...task, completed: false };
        }
        return task;
      });
      setTasks(updatedTasks);
    }
    
    if (savedPoints) {
      setPoints(parseInt(savedPoints));
    }
  }, []);

  // 保存数据到本地存储
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('points', points.toString());
  }, [tasks, points]);

  // 添加任务
  const handleAddTask = (newTask: NewTask) => {
    const task: Task = {
      ...newTask,
      completed: newTask.completed || false,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      lastCompletedDate: null
    };
    setTasks([...tasks, task]);
  };

  // 完成任务
  const handleCompleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.completed) return;

    const today = new Date().toDateString();
    setTasks(tasks.map(t => 
      t.id === taskId 
        ? { ...t, completed: true, lastCompletedDate: today }
        : t
    ));
    setPoints(points + task.points);
  };

  // 删除任务
  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const contextValue: TaskContextType = {
    tasks,
    points,
    addTask: handleAddTask,
    completeTask: handleCompleteTask,
    deleteTask: handleDeleteTask
  };

  return (
    <html lang="zh">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        <TaskProvider value={contextValue}>
          {children}
        </TaskProvider>
      </body>
    </html>
  );
}