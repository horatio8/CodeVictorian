// Holding mode: middleware redirects unknown paths to "/", so this is only a
// fallback. Keep it content-free.
export default function NotFound() {
  return (
    <main className="gradient-navy flex min-h-screen items-center justify-center px-6 text-center on-dark">
      <h1 className="font-serif text-5xl font-medium text-white sm:text-6xl">
        <span className="italic font-normal text-gold-400">Europe</span> First
      </h1>
    </main>
  )
}
