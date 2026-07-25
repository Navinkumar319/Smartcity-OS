import { useState, useEffect, useCallback } from 'react';
import type { Notification } from '../types';
import alertsData from '../data/alerts.json';

let idCounter = 100;

function generateId() {
  return `notif-${++idCounter}`;
}

const initialNotifications: Notification[] = alertsData.slice(0, 5).map((a, i) => ({
  id: generateId(),
  type: a.type as Notification['type'],
  title: a.title,
  message: a.description,
  timestamp: a.timestamp,
  read: i > 2,
  category: a.category,
  icon: getCategoryIcon(a.category),
}));

function getCategoryIcon(category: string): string {
  const map: Record<string, string> = {
    Traffic: 'Car',
    Power: 'Zap',
    Environment: 'Wind',
    Water: 'Droplets',
    Weather: 'CloudRain',
    Emergency: 'Flame',
    Waste: 'Trash2',
    Infrastructure: 'Building2',
  };
  return map[category] || 'Bell';
}

const LIVE_UPDATES: Omit<Notification, 'id' | 'timestamp' | 'read'>[] = [
  { type: 'warning', title: 'Traffic Congestion', message: 'Heavy traffic on Western Express Highway KM 15', category: 'Traffic', icon: 'Car' },
  { type: 'info', title: 'Water Supply Update', message: 'Scheduled maintenance in Bandra area 2:00–4:00 PM', category: 'Water', icon: 'Droplets' },
  { type: 'alert', title: 'Power Fluctuation', message: 'Voltage fluctuation reported in Residential North Zone', category: 'Power', icon: 'Zap' },
  { type: 'success', title: 'Pothole Repair Done', message: 'Reported pothole on MG Road has been fixed', category: 'Infrastructure', icon: 'CheckCircle' },
  { type: 'warning', title: 'Air Quality Worsening', message: 'AQI rising in downtown area. Sensitive groups advised caution.', category: 'Environment', icon: 'Wind' },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  useEffect(() => {
    const interval = setInterval(() => {
      const update = LIVE_UPDATES[Math.floor(Math.random() * LIVE_UPDATES.length)];
      const newNotif: Notification = {
        ...update,
        id: generateId(),
        timestamp: new Date().toISOString(),
        read: false,
      };
      setNotifications(prev => [newNotif, ...prev].slice(0, 30));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const markRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const dismiss = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, unreadCount, markRead, markAllRead, dismiss };
}
