import Link from "next/link";

export default function Home() {
  return (
      <main className="flex flex-col items-center p-24">
          <span className = "text-5xl">
            Hola Mundo!! - 
            {new Date().toLocaleDateString()}
          </span>
          <Link href="/about" className="text-2xl text-blue-500 underline mt-6">
            Go to About Page
          </Link>
      </main>

  );
}
