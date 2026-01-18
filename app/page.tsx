import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="h-screen bg-white dark:bg-black flex items-center justify-center p-10">
        <h2 className="text-4xl font-bold text-center">
          More content continues here...
        </h2>
      </div>
    </main>
  );
}
