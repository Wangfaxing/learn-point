'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTaskContext } from '../contexts/TaskContext';

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { points } = useTaskContext();

  const menuItems = [
    { key: '/', label: '首页', icon: '🏠' },
    { key: '/tasks', label: '任务管理', icon: '📋' },
    { key: '/daily-checkin', label: '每日打卡', icon: '📅' },
    { key: '/statistics', label: '数据统计', icon: '📊' },
    { key: '/settings', label: '设置', icon: '⚙️' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      {/* 左侧菜单 */}
      <div style={{
        width: '250px',
        backgroundColor: '#001529',
        height: '100vh',
        padding: '20px 0',
        position: 'fixed',
        left: 0,
        top: 0
      }}>
        <div style={{
          color: 'white',
          fontSize: '20px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '30px',
          padding: '0 20px'
        }}>
          🏆 任务打卡系统
        </div>
        
        <nav>
          {menuItems.map(item => (
            <Link
              key={item.key}
              href={item.key}
              style={{
                color: pathname === item.key ? '#1890ff' : 'white',
                backgroundColor: pathname === item.key ? 'rgba(24, 144, 255, 0.1)' : 'transparent',
                padding: '12px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s ease',
                borderLeft: pathname === item.key ? '3px solid #1890ff' : '3px solid transparent',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                if (pathname !== item.key) {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (pathname !== item.key) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          right: '20px',
          color: 'white',
          textAlign: 'center',
          fontSize: '14px',
          opacity: 0.7
        }}>
          总积分: {points}
        </div>
      </div>

      {/* 右侧内容区 */}
      <div style={{ marginLeft: '250px', flex: 1, padding: '20px' }}>
        {children}
      </div>
    </div>
  );
}