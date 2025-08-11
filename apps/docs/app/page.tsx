"use client";

import { Button } from "@bootstrap-ui/react";

export default function Home() {
  return (
    <main className='p-4'>
      <h1 className='mb-4'>Test Bootstrap UI Library</h1>
      <Button variant='secondary' size='lg' rounded>
        Hello from UI Library
      </Button>
    </main>
  );
}
