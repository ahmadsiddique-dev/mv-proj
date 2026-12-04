import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";

const content = [
    {
        image: "/hero/image1.png",
        alt: "hero-img-1",
    },
    {
        image: "/hero/image2.png",
        alt: "hero-img-2",
    },
    {
        image: "/hero/image3.png",
        alt: "hero-img-3",
    },
];

export function Hero() {
    alert("This project is Unaffliated with movies officials and is just a Fan Project")
    const plugin = React.useRef(Autoplay({ delay: 2000 }));
    return (
        <div className="">
            <Carousel plugins={[plugin.current]} className="w-full">
                <CarouselContent>
                    {content.map((c, index) => (
                        <CarouselItem key={index}>
                            <div className="">
                                <Card className="h-[90vh] m-0 p-0 rounded-none w-full bg-blend-hue bg-blue-300">
                                    <CardContent className="flex m-0 p-0 items-center justify-center">
                                        <img src={c.image} alt={c.alt} />
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    );
}
