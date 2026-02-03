import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white border-t-8 border-accent">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-8 w-8 bg-accent rounded-full" />
                            <h3 className="text-xl font-black tracking-tight uppercase">Attappady Museum</h3>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed font-medium">
                            Dedicated to preserving the ethnic wisdom and cultural diversity of the Attappady tribal region.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-6">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link href="/tribes" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">Tribal Communities</Link></li>
                            <li><Link href="/culture" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">Culture & Traditions</Link></li>
                            <li><Link href="/agriculture" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">Millet Heritage</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-6">Experience</h4>
                        <ul className="space-y-4">
                            <li><Link href="/gallery" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">Digital Gallery</Link></li>
                            <li><Link href="/about" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">About the Project</Link></li>
                            <li><Link href="/contact" className="text-sm font-bold text-white/80 hover:text-accent transition-colors">Get in Touch</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-6">Official</h4>
                        <ul className="space-y-4 text-sm font-medium text-white/70">
                            <li>Department of Culture</li>
                            <li>Government of Kerala</li>
                            <li>Agali, Palakkad - 678581</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs font-bold text-white/50 uppercase tracking-widest">
                        &copy; {new Date().getFullYear()} Attappady Digital Museum. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {/* Placeholder for Socials */}
                        <div className="h-4 w-4 bg-white/20 rounded hover:bg-accent transition-colors cursor-pointer" />
                        <div className="h-4 w-4 bg-white/20 rounded hover:bg-accent transition-colors cursor-pointer" />
                        <div className="h-4 w-4 bg-white/20 rounded hover:bg-accent transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
