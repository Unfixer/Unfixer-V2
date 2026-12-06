import Link from "next/link";

const NotFoundPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <div className="glass-surface p-10 max-w-lg w-full">
        <h1
          className="text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          Looks like I haven&apos;t made that project yet
        </h1>
        <Link
          href="/"
          className="inline-block text-base sm:text-lg font-bold hover:underline"
          style={{ color: "var(--secondary-accent)" }}
        >
          Go back home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
