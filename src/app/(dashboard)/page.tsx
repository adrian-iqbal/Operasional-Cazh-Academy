'use client';

import Navbar from '@/components/layouts/navbar';

export default function Home() {
  return (
    <div>
      <Navbar title="Dashboard" />
      <div className="w-full h-[86vh] flex justify-center items-center">
        <h1 className="text-2xl text-primary font-semibold">
          Welcome to Cazh Operational
        </h1>
      </div>
    </div>
  );
}
