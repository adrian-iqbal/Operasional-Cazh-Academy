'use client';
import Navbar from '@/components/ui/navbar';

export default function Home() {
  const title = 'dashboard';
  return (
    <>
      <Navbar {...{ title }} />
      <div className="w-full min-h-screen flex justify-center items-center">
        <h1 className="text-2xl text-primary font-semibold">
          Welcome to Cazh Operational
        </h1>
      </div>
    </>
  );
}
