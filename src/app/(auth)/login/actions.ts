import { toast, useUser } from '@/hooks';
import { userLogin } from '@/services/user-service';
import { useRouter } from 'next/navigation';

export default function useActions() {
  const { logIn } = useUser();
  const { replace } = useRouter();

  const loginAction = async (formData: FormData) => {
    try {
      const response = await userLogin({
        email: formData.get('email') as string,
        password: formData.get('password') as string,
      });

      if (response.status) {
        logIn(response.data.user);
        replace('/');
        toast({
          title: 'Success!',
          description: response.message,
        });
      }
    } catch (error: unknown) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return loginAction;
}
