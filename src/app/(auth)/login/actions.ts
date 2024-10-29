import { toast, useUser } from '@/hooks';
import { userLogin } from '@/services/user-service';
import { useRouter } from 'next/navigation';

export default function useActions() {
  const { logIn } = useUser();
  const { replace } = useRouter();

  const loginAction = async (formData: FormData) => {
    const response = await userLogin({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    });

    if (response?.user) {
      logIn(response.user);
      replace('/');
      toast({
        title: 'Success!',
        description: "You're now logged in",
      });
    }
    if (response?.code === 401 && response?.message) {
      toast({
        title: 'An error occured!',
        description: response?.message,
        variant: 'destructive',
      });
    }
  };

  return loginAction;
}
