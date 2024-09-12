import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/molecules/header';
import LoginForm from './login-form';
import Particles from '@/components/magicui/particles';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full bg-surface flex justify-center items-center">
      <Card className="w-full max-w-[400px] shadow-md z-10 bg-nav-surface/75 backdrop-filter backdrop-blur-lg mx-8 rounded-xl">
        <CardHeader className="flex gap-y-4 justify-center items-center">
          <Header className="mt-4" />
          <CardTitle className="text-center text-xl tablet:text-2xl font-bold">
            Masuk ke akun anda
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
      <Particles
        className="absolute inset-0"
        quantity={250}
        ease={100}
        refresh
      />
    </div>
  );
}
