'use client';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormLabel,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { useForm, UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { loginSchema } from '@/schemas';
import { useFormStatus } from 'react-dom';
import useActions from './actions';

const SubmitButton = ({
  form,
}: {
  form: UseFormReturn<z.infer<typeof loginSchema>>;
}) => {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      className="w-full mt-4"
      isLoading={pending}
      disabled={!form.formState.isValid || pending}
    >
      Login
    </Button>
  );
};

function LoginForm() {
  const loginAction = useActions();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'all',
  });

  return (
    <Form {...form}>
      <form action={loginAction} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email Address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="Password" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <SubmitButton {...{ form }} />
      </form>
    </Form>
  );
}

export default LoginForm;
