export default function AgriculturePage() {
    return (
        <div className="bg-background py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Agriculture & Millets</h2>
                    <p className="mt-2 text-lg leading-8 text-stone-600">
                        Attappady is the millet capital of Kerala. Discover the diversity of our crops.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="aspect-square bg-green-900/10 rounded-2xl flex items-center justify-center">
                        <span className="text-6xl">🌾</span>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">The Millet Revolution</h3>
                        <p className="text-lg text-stone-600 mb-6">
                            Millet farming is central to the tribal way of life in Attappady. Crops like Ragi (Finger Millet), Chama (Little Millet), and Thina (Foxtail Millet) are grown using traditional organic methods.
                        </p>
                        <ul className="space-y-4 text-stone-600">
                            <li className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-secondary"></span>
                                Climate-resilient farming
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-secondary"></span>
                                Nutritional powerhouse
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-secondary"></span>
                                Community-driven agriculture
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
