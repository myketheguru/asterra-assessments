import React, { useState } from 'react';
import type { User } from './UserTable';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tag } from 'lucide-react';

interface HobbyFormProps {
  users: User[];
  onAddHobby: (hobby: { userId: number; hobby: string }) => void;
}

const HobbyForm: React.FC<HobbyFormProps> = ({ users, onAddHobby }) => {
  const [userId, setUserId] = useState<string>(''); // Changed to string for Select component
  const [hobby, setHobby] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !hobby) {
      alert('Please select a user and enter a hobby.');
      return;
    }
    onAddHobby({ userId: Number(userId), hobby });
    setUserId('');
    setHobby('');
    setOpen(false); // Close dialog on submit
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Tag className="h-4 w-4" /> Add User Hobby
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add User Hobby</DialogTitle>
          <DialogDescription>
            Select a user and add a new hobby.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user" className="text-right">
              User
            </Label>
            <Select value={userId} onValueChange={setUserId}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent>
                {users.map((user) => (
                  <SelectItem key={user.id} value={String(user.id)}>
                    {user.first_name} {user.last_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="hobby" className="text-right">
              Hobby
            </Label>
            <Input
              id="hobby"
              value={hobby}
              onChange={(e) => setHobby(e.target.value)}
              className="col-span-3"
              required
            />
          </div>
          <Button type="submit" className="w-full">Add Hobby</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default HobbyForm;