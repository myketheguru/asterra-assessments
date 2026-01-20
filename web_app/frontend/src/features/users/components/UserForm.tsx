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
import { PlusCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { addUser } from '@/services/api';
import type { User } from '@/types/User';

const userFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address: z.string().optional(),
  phoneNumber: z.string().optional(),
});

type UserFormValues = z.infer<typeof userFormSchema>;

interface UserFormProps {
  onUserAdded: (user: User) => void;
}

const UserForm: React.FC<UserFormProps> = ({ onUserAdded }) => {
  const [open, setOpen] = React.useState(false);

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      address: '',
      phoneNumber: '',
    },
  });

  const onSubmit = async (values: UserFormValues) => {
    try {
      const response = await addUser(values);
      if (response.data) {
        toast.success('User added successfully!');
        onUserAdded(response.data);
        form.reset();
        setOpen(false);
      } else {
        toast.error(response.error || 'Failed to add user.');
      }
    } catch (error) {
      toast.error('An unexpected error occurred.');
      console.error('Failed to add user:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <PlusCircle className="h-4 w-4" /> Add New User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new user.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="firstName" className="text-right">
              First Name
            </Label>
            <Input
              id="firstName"
              {...form.register('firstName')}
              className="col-span-3"
            />
            {form.formState.errors.firstName && (
              <p className="col-span-4 text-right text-red-500 text-sm">
                {form.formState.errors.firstName.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="lastName" className="text-right">
              Last Name
            </Label>
            <Input
              id="lastName"
              {...form.register('lastName')}
              className="col-span-3"
            />
            {form.formState.errors.lastName && (
              <p className="col-span-4 text-right text-red-500 text-sm">
                {form.formState.errors.lastName.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="address" className="text-right">
              Address
            </Label>
            <Input
              id="address"
              {...form.register('address')}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phoneNumber" className="text-right">
              Phone Number
            </Label>
            <Input
              id="phoneNumber"
              {...form.register('phoneNumber')}
              className="col-span-3"
            />
          </div>
          <Button type="submit" className="w-full">Add User</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserForm;
