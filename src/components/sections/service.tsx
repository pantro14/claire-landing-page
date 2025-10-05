import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DatabaseZap, BarChart3, Brain } from "lucide-react";

const services = [
    {
        icon: <DatabaseZap className="w-8 h-8 text-primary" />,
        title: "Data Integration",
        description: "Seamlessly integrate our solution with existing air quality data"
    },
    {
        icon: <BarChart3 className="w-8 h-8 text-primary" />,
        title: "Insightful Analytics",
        description: "Gain valuable insights with our advanced analytics and reporting features."
    },
    {
        icon: <Brain className="w-8 h-8 text-primary" />,
        title: "Clair-E Assistant",
        description: "Real time deisicion making assitance to improve your daily live."
    }
]

export function Service() {
    return (
        <section id="service" className="w-full py-20 lg:py-32 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Our Services</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Offer</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                           We provide a way to understand how air quality shapes our daily lives, and we help experts uncover the hidden connections between air quality data and policy making.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
                    {services.map((service, index) => (
                        <Card key={index} className="bg-background shadow-sm hover:shadow-lg transition-shadow duration-300">
                            <CardHeader className="gap-4 items-center text-center">
                                {service.icon}
                                <div className="space-y-1">
                                  <CardTitle className="text-xl">{service.title}</CardTitle>
                                  <CardDescription>{service.description}</CardDescription>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
