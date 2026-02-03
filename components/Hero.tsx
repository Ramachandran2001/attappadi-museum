import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <div className="relative isolate overflow-hidden bg-background py-24 sm:py-32 border-b border-secondary/10">
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 -z-10 bg-[url('https://www.keralatourism.org/images/kt/pattern.png')] opacity-5"></div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl lg:mx-0">
                    <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-7xl font-sans leading-tight">
                        Experience the Soul of <span className="text-accent underline decoration-cyan decoration-4 underline-offset-8">Attappady</span>
                    </h1>
                    <p className="mt-8 text-xl leading-relaxed text-foreground/80 max-w-xl font-medium">
                        Explore the rich tribal heritage, ancient traditions, and the pristine natural beauty of Kerala's hidden gem.
                    </p>
                    <div className="mt-12 flex flex-wrap items-center gap-6">
                        <Link
                            href="/tribes"
                            className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 uppercase tracking-widest"
                        >
                            Explore Heritage
                        </Link>
                        <Link href="/gallery" className="text-sm font-bold leading-6 text-secondary hover:text-cyan transition-colors uppercase tracking-widest border-b-2 border-cyan/30">
                            Virtual Tour <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                <span className="text-[20rem] font-serif select-none text-primary">A</span>
            </div>
        </div>
    );
}
