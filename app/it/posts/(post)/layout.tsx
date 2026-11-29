import FractalTreeHero from "@/components/FractalTreeHero";
import MobileBackLink from "@/components/MobileBackLink";

/**
 * Shared chrome for any individual post under app/posts/(post)/<slug>/page.mdx.
 *
 * The route group `(post)` is invisible in the URL — a file at
 * `app/posts/(post)/welcome/page.mdx` is still served at `/it/posts/welcome/`.
 * This lets us share post-only layout without wrapping the /posts/ index.
 *
 * The Cusdis comment thread is rendered by each post page itself (or by a
 * wrapper component) so that the post can pass its own title in.
 *
 * `FractalTreeHero` is the landing symbol — a self-drawing tree shown above
 * the back link so the reader sees a symbol before any text. The faint
 * background tree (FractalTreeBackground) still runs underneath everything.
 */
export default function PostLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-fade-up">
      <FractalTreeHero />

      <MobileBackLink href="/it/posts/" label="Tutti gli articoli" />

      <div className="prose-bk">{children}</div>
    </article>
  );
}
