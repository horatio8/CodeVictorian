// Holding mode: middleware redirects unknown paths to "/", so this is only a
// fallback. Keep it content-free.
export default function NotFound() {
  return (
    <main className="gradient-navy flex min-h-screen items-center justify-center px-6 text-center on-dark">
      <p className="lede">Coming soon.</p>
    </main>
  )
}
