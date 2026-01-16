import React, { createContext, useContext, useState, useEffect } from 'react';
import { format } from 'date-fns';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);

  // Load data function to be called on mount and when updates happen
  const loadData = () => {
    const storedUsers = localStorage.getItem('users');
    const storedAttendance = localStorage.getItem('attendance');

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
    if (storedAttendance) {
      setAttendance(JSON.parse(storedAttendance));
    }
  };

  useEffect(() => {
    loadData();
    
    // Listen for storage events (optional, for multi-tab sync)
    // But more importantly, we might want to poll or just reload when we know things changed
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  const saveAttendance = (newAttendance) => {
    setAttendance(newAttendance);
    localStorage.setItem('attendance', JSON.stringify(newAttendance));
  };

  const updateUsers = (newUsers) => {
      setUsers(newUsers);
      localStorage.setItem('users', JSON.stringify(newUsers));
  }

  const addUser = (userData) => {
      const newUser = { ...userData, id: Date.now(), status: 'Active' };
      const updatedUsers = [...users, newUser];
      updateUsers(updatedUsers);
  };

  const deleteUser = (userId) => {
      const updatedUsers = users.filter(u => u.id !== userId);
      updateUsers(updatedUsers);
  };

  const clockIn = (userId) => {
    const now = new Date();
    const newRecord = {
      id: Date.now(),
      userId,
      date: format(now, 'yyyy-MM-dd'),
      checkIn: now.toISOString(),
      checkOut: null,
      status: 'Present'
    };
    saveAttendance([newRecord, ...attendance]);
  };

  const clockOut = (userId) => {
    const now = new Date();
    const todayStr = format(now, 'yyyy-MM-dd');
    
    const recordIndex = attendance.findIndex(r => 
      r.userId === userId && r.date === todayStr && !r.checkOut
    );

    if (recordIndex !== -1) {
      const updatedAttendance = [...attendance];
      updatedAttendance[recordIndex] = {
        ...updatedAttendance[recordIndex],
        checkOut: now.toISOString(),
        status: 'Completed'
      };
      saveAttendance(updatedAttendance);
    }
  };

  const getTodayRecord = (userId) => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return attendance.find(r => r.userId === userId && r.date === todayStr);
  };

  const getHistory = (userId) => {
      return attendance.filter(r => r.userId === userId);
  }

  const value = {
    users,
    attendance,
    clockIn,
    clockOut,
    getTodayRecord,
    getHistory,
    addUser,
    deleteUser,
    refreshData: loadData // Expose manually if needed
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
