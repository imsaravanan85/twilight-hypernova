import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Users, UserPlus, Clock, Activity } from 'lucide-react';
import { format } from 'date-fns';

const Admin = () => {
  const { users, attendance, addUser, deleteUser, getTodayRecord } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'user', department: '' });

  const handleAddUser = (e) => {
    e.preventDefault();
    addUser({ ...newUser, status: 'Active' });
    setNewUser({ name: '', email: '', role: 'user', department: '' });
    setShowAddModal(false);
  };

  const getUserStatus = (userId) => {
    const record = getTodayRecord(userId);
    if (record?.checkIn && !record.checkOut) return { text: 'Online', color: 'text-emerald-400', bg: 'bg-emerald-500/20' };
    if (record?.checkOut) return { text: 'Checked Out', color: 'text-gray-400', bg: 'bg-gray-500/20' };
    return { text: 'Offline', color: 'text-[var(--text-secondary)]', bg: 'bg-white/5' };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Users className="text-[var(--accent-primary)]" />
          Team Management
        </h1>
        <button 
          onClick={() => setShowAddModal(!showAddModal)}
          className="btn btn-primary"
        >
          <UserPlus size={18} />
          Add Member
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)]">Total Members</p>
              <p className="text-2xl font-bold">{users.length}</p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-emerald-500/20 rounded-lg text-emerald-400">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)]">Active Now</p>
              <p className="text-2xl font-bold">
                {users.filter(u => getUserStatus(u.id).text === 'Online').length}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-panel p-6">
           <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-amber-500/20 rounded-lg text-amber-400">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-[var(--text-secondary)]">Late Arrivals</p>
              <p className="text-2xl font-bold">
                 {/* Mock Logic */}
                 {Math.floor(Math.random() * 3)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Form (Inline or Modal) */}
      {showAddModal && (
        <div className="glass-panel p-6 animate-fade-in border border-indigo-500/30">
          <h3 className="text-lg font-bold mb-4">Add New Team Member</h3>
          <form onSubmit={handleAddUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              className="input-field" 
              placeholder="Full Name" 
              required 
              value={newUser.name}
              onChange={e => setNewUser({...newUser, name: e.target.value})}
            />
            <input 
              className="input-field" 
              placeholder="Email Address" 
              required 
              type="email"
              value={newUser.email}
              onChange={e => setNewUser({...newUser, email: e.target.value})}
            />
            <input 
              className="input-field" 
              placeholder="Department" 
              required 
              value={newUser.department}
              onChange={e => setNewUser({...newUser, department: e.target.value})}
            />
            <select 
              className="input-field"
              value={newUser.role}
              onChange={e => setNewUser({...newUser, role: e.target.value})}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary">Cancel</button>
              <button type="submit" className="btn btn-primary">Create Account</button>
            </div>
          </form>
        </div>
      )}

      {/* Users Table */}
      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[var(--text-secondary)] text-sm uppercase tracking-wider">
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Department</th>
              <th className="p-4 font-medium">Role</th>
              <th className="p-4 font-medium">Status Today</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map(u => {
              const status = getUserStatus(u.id);
              return (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-white">{u.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{u.email}</div>
                  </td>
                  <td className="p-4 text-indigo-200">{u.department}</td>
                  <td className="p-4 capitalize text-indigo-200">{u.role}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${status.bg} ${status.color}`}>
                      {status.text}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {u.role !== 'admin' && (
                        <button 
                            onClick={() => {
                                if(confirm('Are you sure you want to remove this member?')) {
                                    deleteUser(u.id);
                                }
                            }}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 p-2 rounded transition-colors text-xs font-medium"
                        >
                            Remove
                        </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
