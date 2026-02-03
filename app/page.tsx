import Hero from "@/components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Introduction Section */}
      <section className="py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Welcome to the Attappady Digital Museum
            </h2>
            <p className="mt-4 text-lg leading-8 text-stone-600">
              Discover the untold stories, vibrant traditions, and sustainable lifestyle of one of Kerala's most significant cultural landscapes.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="flex flex-col items-start hover:bg-white p-6 rounded-2xl transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="rounded-md bg-white/5 p-2 ring-1 ring-inset ring-primary/10 group-hover:bg-primary/5">
                <span className="text-4xl">🏛️</span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-6 text-foreground group-hover:text-primary transition-colors">Digital Archives</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">
                Explore a vast collection of artifacts, documents, and oral histories preserved for future generations.
              </p>
              <Link href="/gallery" className="mt-4 text-sm font-semibold text-primary">View Gallery →</Link>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-start hover:bg-white p-6 rounded-2xl transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="rounded-md bg-white/5 p-2 ring-1 ring-inset ring-primary/10 group-hover:bg-primary/5">
                <span className="text-4xl">🌿</span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-6 text-foreground group-hover:text-primary transition-colors">Tribal Wisdom</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">
                Learn about the Irula, Muduga, and Kurumba tribes and their unique coexistence with nature.
              </p>
              <Link href="/tribes" className="mt-4 text-sm font-semibold text-primary">Meet the Tribes →</Link>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-start hover:bg-white p-6 rounded-2xl transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="rounded-md bg-white/5 p-2 ring-1 ring-inset ring-primary/10 group-hover:bg-primary/5">
                <span className="text-4xl">🌾</span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-6 text-foreground group-hover:text-primary transition-colors">Millet Revolution</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">
                Discover the agricultural heritage of Attappady, the millet hub of Kerala.
              </p>
              <Link href="/agriculture" className="mt-4 text-sm font-semibold text-primary">Learn Agriculture →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
