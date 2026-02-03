import { getMuseumSections } from "@/lib/api";

export default async function CulturePage() {
    // We might filter by slug or just show all generic sections
    const sections = await getMuseumSections() || [];
    // For now, assuming culture is a specific section or we filter client-side/server-side
    // Here we just display all museum sections as part of culture/history

    return (
        <div className="bg-background py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Culture & Traditions</h2>
                    <p className="mt-2 text-lg leading-8 text-stone-600">
                        The music, dance, and rituals that define Attappady.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl lg:max-w-none space-y-24">
                    {sections.length > 0 ? (
                        sections.map((section: any, idx: number) => (
                            <div key={section.id} className={`flex flex-col gap-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center`}>
                                <div className="w-full lg:w-1/2 aspect-[4/3] bg-stone-100 rounded-2xl overflow-hidden relative">
                                    {section.image ? (
                                        <img src={section.image} alt={section.title} className="absolute inset-0 h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-stone-400">Image Placeholder</div>
                                    )}
                                </div>
                                <div className="w-full lg:w-1/2">
                                    <h3 className="text-2xl font-bold text-foreground mb-4">{section.title}</h3>
                                    <div className="prose prose-lg text-stone-600" dangerouslySetInnerHTML={{ __html: section.content }}>
                                        {/* Content to be rendered */}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-surface rounded-lg">
                            <p className="text-stone-500">Cultural content is being curated. Please check back soon.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
