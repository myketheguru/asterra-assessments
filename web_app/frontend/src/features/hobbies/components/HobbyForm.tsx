import React from 'react';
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
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { addHobby } from '@/services/api';
import type { User } from '@/types/User';
import type { Hobby } from '@/types/Hobby';

const hobbyFormSchema = z.object({
  userId: z.string().min(1, 'User is required'),
  hobby: z.string().min(1, 'Hobby is required'),
});

type HobbyFormValues = z.infer<typeof hobbyFormSchema>;

interface HobbyFormProps {
  users: User[];
  onHobbyAdded: (hobby: Hobby) => void;
}

const HobbyForm: React.FC<HobbyFormProps> = ({ users, onHobbyAdded }) => {
  const [open, setOpen] = React.useState(false);

  const form = useForm<HobbyFormValues>({
    resolver: zodResolver(hobbyFormSchema),
    defaultValues: {
      userId: '',
      hobby: '',
    },
  });

  const onSubmit = async (values: HobbyFormValues) => {
    try {
      const response = await addHobby({ userId: Number(values.userId), hobby: values.hobby });
      if (response.data) {
        toast.success('Hobby added successfully!');
        onHobbyAdded(response.data);
        form.reset();
        setOpen(false);
      } else {
        toast.error(response.error || 'Failed to add hobby.');
      }
    } catch (error) {
      toast.error('An unexpected error occurred.');
      console.error('Failed to add hobby:', error);
    }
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="userId" className="text-right">
              User
            </Label>
            <Select onValueChange={(value) => form.setValue('userId', value)} value={form.watch('userId')}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent>
                {users.map((user) => (
                  <SelectItem key={user.id} value={String(user.id)}>
                    {user.firstName} {user.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.userId && (
              <p className="col-span-4 text-right text-red-500 text-sm">
                {form.formState.errors.userId.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="hobby" className="text-right">
              Hobby
            </Label>
            <Input
              id="hobby"
              {...form.register('hobby')}
              className="col-span-3"
            />
            {form.formState.errors.hobby && (
              <p className="col-span-4 text-right text-red-500 text-sm">
                {form.formState.errors.hobby.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full">Add Hobby</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default HobbyForm;
