import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function Hero() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'phone-mockup');

    if (!heroImage) return null;

    return (
        <section id="home" className="w-full pt-32 pb-20 lg:pt-40 lg:pb-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="space-y-6 text-center lg:text-left">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-foreground">
                            Clair-E: Your Vision, Clarified
                        </h1>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto lg:mx-0">
                            A minimal and professional landing page for your brand. This is a sample text, you can replace it with your own content. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row justify-center lg:justify-start">
                            <Button size="lg">
                                Get Started Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button size="lg" variant="outline">
                                Book a Demo
                            </Button>
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                        <div className="relative w-[300px] h-[600px] lg:w-[350px] lg:h-[700px]">
                            <Image
                                src={heroImage.imageUrl}
                                alt={heroImage.description}
                                fill
                                className="rounded-3xl shadow-2xl object-cover border-4 border-foreground"
                                data-ai-hint={heroImage.imageHint}
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
