'use client';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface PetProps {
    id: number;
    name: string;
    breed: string;
    age: string;
    gender: string;
    image: string; // First image
}

const PetCard = ({ pet }: { pet: PetProps }) => {
    return (
        <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group rounded-3xl bg-card">
            <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={pet.image}
                    alt={pet.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                    <Button
                        size="icon"
                        variant="secondary"
                        className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-muted-foreground hover:text-red-500 shadow-sm transition-colors"
                    >
                        <Heart className="h-5 w-5" />
                    </Button>
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
                    <div className="flex gap-2">
                        <span className="px-2 py-1 rounded-full bg-primary/90 text-white text-xs font-bold shadow-sm">
                            {pet.breed}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold shadow-sm">
                            {pet.gender}
                        </span>
                    </div>
                </div>
            </div>

            <CardHeader className="pt-4 pb-2">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {pet.name}
                    </h3>
                    <span className="text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                        {pet.age}
                    </span>
                </div>
            </CardHeader>

            <CardContent className="pb-2">
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1 text-primary" />
                    <span>Local Shelter (2km)</span>
                </div>
            </CardContent>

            <CardFooter className="pt-2 pb-4">
                <Link href={`/pets/${pet.id}`} className="w-full">
                    <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-md hover:translate-y-[-2px] transition-all">
                        查看详情
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
};

export default PetCard;
