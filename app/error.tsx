'use client';

export default function GlobalError({ reset }: Readonly<{ reset: () => void }>) {
  return (
    <main className="error-page">
      <h1>Something went wrong.</h1>
      <p>Please try again. You can still find volunteer work on the project GitHub page.</p>
      <button type="button" onClick={reset}>Try again</button>
    </main>
  );
}
