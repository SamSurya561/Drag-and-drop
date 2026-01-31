import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function LandingLogos() {
    const logos = PlaceHolderImages.filter(img => img.id.startsWith('logo-'));
    return (
        <section className="bg-background dark:bg-black py-24 sm:py-32">
            <div className="container">
                <h2 className="text-center text-lg font-semibold leading-8 text-foreground">
                    Trusted by the world’s most innovative teams
                </h2>
                <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
                    {logos.map((logo) => (
                        <Image
                            key={logo.id}
                            className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
                            src={logo.imageUrl}
                            alt={logo.description}
                            width={158}
                            height={48}
                            data-ai-hint={logo.imageHint}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
