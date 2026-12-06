"use client";

const ErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <main className="min-h-screen flex justify-center items-center flex-col gap-6 px-6 text-center">
      <div className="glass-surface p-10 max-w-lg w-full space-y-6">
        <h1
          className="text-3xl font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          Something went wrong!
        </h1>
        <p className="text-base" style={{ color: "var(--text-secondary)" }}>
          {error.message}
        </p>

        <button
          type="button"
          className="inline-block rounded-xl px-6 py-3 text-base font-semibold cursor-pointer"
          style={{
            background: "var(--button-surface)",
            border: "1px solid var(--accent-border)",
            color: "var(--text-primary)",
          }}
          onClick={reset}
        >
          Try again
        </button>
      </div>
    </main>
  );
};

export default ErrorPage;
