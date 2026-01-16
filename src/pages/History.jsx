import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { format } from 'date-fns';
import { CalendarDays } from 'lucide-react';

const History = () => {
  const { user } = useAuth();
  const { getHistory } = useData();

  const history = getHistory(user.id).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <CalendarDays className="text-[var(--accent-primary)]" />
          My Attendance History
        </h1>
        <div className="text-sm text-[var(--text-secondary)]">
          Total Records: {history.length}
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[var(--text-secondary)] text-sm uppercase tracking-wider">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Check In</th>
                <th className="p-4 font-medium">Check Out</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {history.length > 0 ? history.map((record) => (
                <tr key={record.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-medium text-white">
                    {format(new Date(record.date), 'MMM dd, yyyy')}
                  </td>
                  <td className="p-4 font-mono text-indigo-200">
                    {record.checkIn ? format(new Date(record.checkIn), 'HH:mm') : '-'}
                  </td>
                  <td className="p-4 font-mono text-indigo-200">
                    {record.checkOut ? format(new Date(record.checkOut), 'HH:mm') : '-'}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      record.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300' :
                      record.status === 'Present' ? 'bg-amber-500/20 text-amber-300' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-[var(--text-secondary)]">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
