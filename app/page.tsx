// Holding page: the Code Victorian site is offline. middleware.ts sends every
// other path here, so nothing else can be reached. Restore by reverting the
// commit that added this page and middleware.ts.
export default function Holding() {
  return (
    <main className="gradient-navy flex min-h-screen items-center justify-center px-6 on-dark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="Code Victorian" className="h-40 w-auto sm:h-56" />
    </main>
  )
}
