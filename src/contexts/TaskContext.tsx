'use client';

import { createContext, useContext, ReactNode } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
  completed: boolean;
  createdAt: string;
  lastCompletedDate: string | null;
}

export interface NewTask {
  title: string;
  description: string;
  points: number;
  category: string;
  completed?: boolean;
}

interface TaskContextType {
  tasks: Task[];
  points: number;
  addTask: (task: NewTask) => void;
  completeTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children, value }: { children: ReactNode; value: TaskContextType }) {
  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}