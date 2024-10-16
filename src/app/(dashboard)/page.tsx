"use client";

import { Navbar } from "@/components/layouts";

export default function Home() {
  return (
    <>
      <Navbar title="Dashboard" />
      <div className="w-full h-[80vh] flex justify-center items-center">
        <h1 className="text-2xl text-primary font-semibold">
          Welcome to Cazh Operational
        </h1>
      </div>
    </>
  );
}
