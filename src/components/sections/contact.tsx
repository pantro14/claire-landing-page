import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ContactCardProps {
 name: string;
 title: string;
 image: string;
 flag: string;
}

const ContactCard = ({ name, title, image, flag }: ContactCardProps) => (
 <div className="flex items-center space-x-4">
 <Avatar>
 <AvatarImage src={image} />
 </Avatar>
 <div className="flex-1">
 <div className="font-bold">{name}</div>
 <div className="text-sm text-muted-foreground">{title}</div>
 </div>
 <span className={flag + " text-xl"}></span>
 </div>
);

const contacts = [
 { name: "David Pardo", title: "Software Engineer", image: "/images/david-pardo.png", flag: "fi fi-us" },
 { name: "Rafael Dominguez", title: "IT Contractor", image: "/images/rafa.png", flag: "fi fi-gb" },
 { name: "Juana De la Hoz", title: "UX UI Designer", image: "/images/juana.png", flag: "fi fi-ca" },
 { name: "Jose Hurtado", title: "Tech Consultant.", image: "/images/jose.png", flag: "fi fi-au" },
 { name: "David Garizado", title: "Electronic Engineer", image: "/images/david-gary.png", flag: "fi fi-de" },
 { name: "Diana Pombo", title: "Filanthropist", image: "/images/diana.png", flag: "fi fi-fr" },
];


export function Contact() {
    return (
        <section id="contact" className="w-full py-20 lg:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-10 lg:grid-cols-2 items-center">
                    <div className="space-y-4 text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Get in Touch</h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed mx-auto lg:mx-0">
                           Have a question or want to work together? Fill out the form and we'll get back to you as soon as possible.
                        </p>
                    </div>
                    <div className="space-y-4">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-muted/50 p-6 rounded-lg">
 {contacts.map((contact, index) => (
 <ContactCard key={index} {...contact} />
 ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
