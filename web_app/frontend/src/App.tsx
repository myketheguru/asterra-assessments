import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'sonner';
import Layout from './components/Layout';
import type { User } from './types/User';
import type { Hobby } from './types/Hobby';
import { getUsers } from './services/api';
import UserForm from './features/users/components/UserForm';
import UserTable from './features/users/components/UserTable';
import HobbyForm from './features/hobbies/components/HobbyForm';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await getUsers();
      if (response.data) {
        setUsers(response.data);
      } else {
        toast.error(response.error || 'Failed to fetch users.');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('An unexpected error occurred while fetching users.');
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleUserAdded = (newUser: User) => {
    // Optimistically update UI or refetch
    fetchUsers();
  };

  const handleHobbyAdded = (newHobby: Hobby) => {
    // Optimistically update UI or refetch
    fetchUsers();
  };

  const handleUserDeleted = (deletedUserId: number) => {
    // Optimistically update UI or refetch
    fetchUsers();
  };

  return (
    <Layout>
      <div className="flex justify-end gap-4 mb-4">
        <UserForm onUserAdded={handleUserAdded} />
        <HobbyForm users={users} onHobbyAdded={handleHobbyAdded} />
      </div>
      <UserTable users={users} onUserDeleted={handleUserDeleted} />
      <Toaster />
    </Layout>
  );
};

export default App;
