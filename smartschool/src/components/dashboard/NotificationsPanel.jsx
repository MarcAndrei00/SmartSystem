import React from 'react';
import { getNotifications } from '../../services/adminData.js';

const iconFor = (type) => {
  switch (type) {
    case 'payment':
      return '💳';
    case 'attendance':
      return '🕒';
    case 'system':
      return '⚙️';
    default:
      return '📢';
  }
};

export default function NotificationsPanel() {
  const notifications = getNotifications();
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200 shadow max-h-80 md:max-h-96 overflow-auto">
      <h3 className="font-semibold mb-3">Notifications</h3>
      <ul className="divide-y divide-slate-200">
        {notifications.map(n => (
          <li key={n.id} className="py-3 flex items-start gap-3">
            <span className="text-xl">{iconFor(n.type)}</span>
            <div className="flex-1">
              <p className="text-sm text-slate-700">{n.message}</p>
              <p className="text-xs text-slate-400 mt-1">{n.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
