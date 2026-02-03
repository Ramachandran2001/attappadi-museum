export default function AboutPage() {
    return (
        <div className="bg-background py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">About Attappady Museum</h2>
                <div className="mt-10 text-lg text-stone-600 space-y-6 max-w-3xl mx-auto">
                    <p>
                        The Attappady Museum project is a dedicated initiative to preserve the unique cultural, historical, and ecological heritage of the Attappady region.
                    </p>
                    <div className="mb-6">
                        <p>Key goals include:</p>
                        <ul className="list-disc pl-5 mt-4 space-y-2">
                            <li>Documenting the history of the Irula, Muduga, and Kurumba tribes.</li>
                            <li>Showcasing traditional agricultural practices, specifically millet farming.</li>
                            <li>Digitizing artifacts and oral histories.</li>
                            <li>Promoting sustainable tourism and awareness.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
