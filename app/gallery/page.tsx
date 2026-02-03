import { getGalleryImages } from "@/lib/api";

export default async function GalleryPage() {
    const images = await getGalleryImages() || [];

    return (
        <div className="bg-background py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Digital Gallery</h2>
                    <p className="mt-2 text-lg leading-8 text-stone-600">
                        A visual walk through the history and culture.
                    </p>
                </div>

                <div className="columns-1 gap-4 sm:columns-2 xl:columns-3 space-y-4">
                    {images.length > 0 ? (
                        images.map((img: any) => (
                            <div key={img.id} className="relative break-inside-avoid overflow-hidden rounded-xl bg-gray-200 group">
                                <img
                                    src={img.image}
                                    alt={img.title || "Gallery Image"}
                                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="text-sm font-semibold text-white">{img.title}</h3>
                                    {img.caption && <p className="text-xs text-stone-300 mt-1">{img.caption}</p>}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-12 bg-surface rounded-lg w-full break-inside-avoid">
                            <p className="text-stone-500">Gallery is currently empty.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
