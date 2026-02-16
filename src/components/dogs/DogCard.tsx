import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Dog {
    id: string
    name: string
    breed: string
    age: number
    gender: "Male" | "Female"
    location: string
    imageUrl?: string
}

interface DogCardProps {
    dog: Dog
    className?: string
}

export function DogCard({ dog, className }: DogCardProps) {
    return (
        <div className={cn("group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md", className)}>
            <div className="aspect-square bg-muted relative overflow-hidden">
                {dog.imageUrl ? (
                    <Image
                        src={dog.imageUrl}
                        alt={dog.name}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 bg-stone-100 flex items-center justify-center text-stone-300">
                        <span className="text-4xl">🐶</span>
                    </div>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 rounded-full bg-white/80 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-white"
                >
                    <Heart className="h-4 w-4" />
                    <span className="sr-only">Favorite</span>
                </Button>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold truncate">{dog.name}</h3>
                    <Badge variant={dog.gender === "Male" ? "secondary" : "default"}>
                        {dog.gender}
                    </Badge>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                    {dog.breed} • {dog.age} years old
                </p>

                <div className="flex items-center text-xs text-muted-foreground mb-4">
                    <MapPin className="h-3 w-3 mr-1" />
                    {dog.location}
                </div>

                <Button asChild className="w-full">
                    <Link href={`/dogs/${dog.id}`}>View Details</Link>
                </Button>
            </div>
        </div>
    )
}
