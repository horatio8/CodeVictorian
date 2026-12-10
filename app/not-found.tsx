// Holding mode fallback (middleware already redirects unknown paths to "/").
export default function NotFound() {
  return (
    <main className="gradient-navy flex min-h-screen items-center justify-center px-6 on-dark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="Code Victorian" className="h-40 w-auto sm:h-56" />
    </main>
  )
}
