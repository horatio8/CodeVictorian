// Holding page: the Europe First site is offline. middleware.ts sends every
// other path here (and 404s the APIs), so nothing else can be reached.
// To bring the site back, restore app/page.tsx, app/layout.tsx and remove
// middleware.ts from git history (commit before this one).
export default function Holding() {
  return (
    <main className="gradient-navy flex min-h-screen items-center justify-center px-6 text-center on-dark">
      <div>
        <div className="fleur">✦ ⚜︎ ✦</div>
        <h1 className="mt-8 font-serif text-5xl font-medium text-white sm:text-6xl">
          <span className="italic font-normal text-gold-400">Europe</span> First
        </h1>
        <p className="lede mx-auto mt-6 max-w-md">Coming soon.</p>
      </div>
    </main>
  )
}
