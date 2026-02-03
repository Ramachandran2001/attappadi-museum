import Link from 'next/link';

export default function Navbar() {
    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Tribes', path: '/tribes' },
        { name: 'Culture', path: '/culture' },
        { name: 'Agriculture', path: '/agriculture' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full overflow-hidden border-b border-secondary/10 bg-white/95 backdrop-blur-md shadow-sm">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden">
                        {/* Placeholder for Kerala Logo or similar aesthetic */}
                        <svg viewBox="0 0 100 100" className="h-full w-full fill-primary">
                            <path d="M50 10 L90 90 L10 90 Z" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-black tracking-tighter text-secondary leading-none">
                            ATTAPPADY
                        </span>
                        <span className="text-xs font-bold tracking-[0.2em] text-primary">
                            MUSEUM
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex md:items-center md:gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            className="text-sm font-bold text-foreground/70 transition-all hover:text-primary uppercase tracking-widest border-b-2 border-transparent hover:border-accent pb-1"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <button className="rounded-full bg-secondary px-6 py-2 text-xs font-bold text-white hover:bg-secondary/90 transition-colors uppercase tracking-widest">
                        Book Visit
                    </button>
                </div>

                {/* Mobile Menu Button - simple version for now */}
                <div className="md:hidden">
                    <button className="text-stone-600 hover:text-primary">
                        <span className="sr-only">Open menu</span>
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
