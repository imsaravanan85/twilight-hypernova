import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { format } from 'date-fns';
import { Clock, CheckCircle, LogIn, LogOut, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { attendance, clockIn, clockOut, getTodayRecord } = useData();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayRecord = getTodayRecord(user.id);
  const isCheckedIn = todayRecord?.checkIn && !todayRecord?.checkOut;
  const isCompleted = todayRecord?.checkIn && todayRecord?.checkOut;

  const handleAttendance = () => {
    if (isCheckedIn) {
      clockOut(user.id);
    } else if (!isCompleted) {
      clockIn(user.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 glass-panel rounded-2xl relative overflow-hidden bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/20">
        <div>
          <h1 className="text-3xl font-bold mb-1">Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, {user.name.split(' ')[0]}!</h1>
          <p className="text-lg text-indigo-200">{format(currentTime, 'EEEE, MMMM do, yyyy')}</p>
        </div>
        <div className="mt-4 md:mt-0 text-right">
          <div className="text-4xl font-mono font-bold tracking-wider text-white">
            {format(currentTime, 'HH:mm:ss')}
          </div>
          <p className="text-sm text-indigo-300 uppercase tracking-widest mt-1">Current Time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Action Card */}
        <div className="glass-panel p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
          <div className="mb-6">
             <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 mx-auto transition-all duration-500 ${
               isCheckedIn ? 'bg-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.3)]' : 
               isCompleted ? 'bg-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.3)]' :
               'bg-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.3)]'
             }`}>
               <Clock size={40} className={
                 isCheckedIn ? 'text-amber-400' : 
                 isCompleted ? 'text-emerald-400' : 
                 'text-indigo-400'
               } />
             </div>
             
             <h2 className="text-2xl font-bold mb-2">
               {isCompleted ? "You're done for today!" : 
                isCheckedIn ? "Currently Checked In" : 
                "Ready to work?"}
             </h2>
             <p className="text-[var(--text-secondary)]">
                {isCompleted ? "See you tomorrow." : 
                 isCheckedIn ? `Checked in at ${format(new Date(todayRecord.checkIn), 'HH:mm')}` : 
                 "Mark your attendance now."}
             </p>
          </div>

          {!isCompleted && (
            <button 
              onClick={handleAttendance}
              className={`btn btn-lg w-full max-w-xs text-lg py-4 ${isCheckedIn ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/20' : 'btn-primary'}`}
            >
              {isCheckedIn ? (
                <>
                  <LogOut size={24} />
                  Check Out
                </>
              ) : (
                <>
                  <LogIn size={24} />
                  Check In
                </>
              )}
            </button>
          )}
        </div>

        {/* Stats / Details Card */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar size={20} className="text-[var(--accent-primary)]" />
            Today's Status
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-primary)] border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
                  <LogIn size={24} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">Check In</p>
                  <p className="text-xl font-bold font-mono">
                    {todayRecord?.checkIn ? format(new Date(todayRecord.checkIn), 'HH:mm') : '--:--'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-primary)] border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-rose-500/10 rounded-lg text-rose-400">
                  <LogOut size={24} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">Check Out</p>
                  <p className="text-xl font-bold font-mono">
                    {todayRecord?.checkOut ? format(new Date(todayRecord.checkOut), 'HH:mm') : '--:--'}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 text-center">
              <p className="text-[var(--accent-glow)] font-medium">
                {isCheckedIn ? 'Have a productive day!' : isCompleted ? 'Good Job today!' : 'Start your day by checking in.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
