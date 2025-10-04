import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
    return (
        <section id="contact" className="w-full py-20 lg:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 items-center">
                    <div className="space-y-4 text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Get in Touch</h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed mx-auto lg:mx-0">
                           Have a question or want to work together? Fill out the form and we'll get back to you as soon as possible.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <form className="space-y-4 bg-muted/50 p-6 rounded-lg">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input type="text" placeholder="First Name" className="h-12 bg-background" />
                                <Input type="text" placeholder="Last Name" className="h-12 bg-background" />
                            </div>
                            <Input type="email" placeholder="Email Address" className="h-12 bg-background" />
                            <Textarea placeholder="Your Message" rows={5} className="bg-background" />
                            <Button type="submit" size="lg" className="w-full">Send Message</Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
