import { getTribes } from "@/lib/api";
import Image from "next/image";

export default async function TribesPage() {
    const tribes = await getTribes() || [];

    return (
        <div className="bg-background py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">The Tribes of Attappady</h2>
                    <p className="mt-2 text-lg leading-8 text-stone-600">
                        Meet the custodians of this land.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {tribes.length > 0 ? (
                        tribes.map((tribe: any) => (
                            <article key={tribe.id} className="flex flex-col items-start justify-between p-6 rounded-2xl bg-surface hover:shadow-lg transition-all duration-300">
                                <div className="relative w-full">
                                    <div className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2] overflow-hidden">
                                        {tribe.main_image ? (
                                            <img src={tribe.main_image} alt={tribe.name} className="absolute inset-0 h-full w-full object-cover" />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-stone-200 text-stone-400">No Image</div>
                                        )}
                                    </div>
                                </div>
                                <div className="max-w-xl">
                                    <div className="group relative">
                                        <h3 className="mt-3 text-lg font-semibold leading-6 text-foreground group-hover:text-primary">
                                            {tribe.name}
                                        </h3>
                                        <p className="mt-5 line-clamp-4 text-sm leading-6 text-stone-600">{tribe.description}</p>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-12 bg-surface rounded-lg">
                            <p className="text-stone-500">No tribal information available yet. Please check back later or ensure the backend server is running.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
