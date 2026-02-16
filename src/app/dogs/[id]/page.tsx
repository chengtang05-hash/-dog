import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Heart, Info, Calendar, Dog as DogIcon, Ruler } from "lucide-react";
import prisma from "@/lib/prisma";

async function getDog(id: string) {
    const dogId = parseInt(id);
    if (isNaN(dogId)) return null;

    return await prisma.dog.findUnique({
        where: { id: dogId },
    });
}

export default async function DogDetailPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const dog = await getDog(id);

    if (!dog) {
        notFound();
    }

    return (
        <div className="container py-10 px-4 md:px-6">
            <Link
                href="/dogs"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors"
            >
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回列表
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left: Image */}
                <div className="space-y-6">
                    <div className="aspect-[4/3] relative overflow-hidden rounded-3xl bg-muted border shadow-sm">
                        {dog.imageUrl ? (
                            <Image
                                src={dog.imageUrl}
                                alt={dog.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <DogIcon className="h-24 w-24 text-muted" />
                            </div>
                        )}
                        <div className="absolute top-4 right-4">
                            <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-md ${dog.status === 'AVAILABLE' ? 'bg-green-500 text-white' : 'bg-zinc-500 text-white'
                                }`}>
                                {dog.status === 'AVAILABLE' ? '待领养' : '已领养'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right: Info */}
                <div className="flex flex-col space-y-8">
                    <div>
                        <div className="flex justify-between items-start mb-2">
                            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{dog.name}</h1>
                            <button className="rounded-full p-3 bg-secondary/50 text-primary hover:bg-secondary transition-colors">
                                <Heart className="h-6 w-6" />
                            </button>
                        </div>
                        <p className="text-xl text-muted-foreground">{dog.breed}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="bg-secondary/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                            <Calendar className="h-5 w-5 text-primary" />
                            <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">年龄</span>
                            <span className="font-bold">{dog.age}</span>
                        </div>
                        <div className="bg-secondary/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                            <Info className="h-5 w-5 text-primary" />
                            <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">性别</span>
                            <span className="font-bold">{dog.gender === 'Male' ? '公' : '母'}</span>
                        </div>
                        <div className="bg-secondary/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                            <Ruler className="h-5 w-5 text-primary" />
                            <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">体型</span>
                            <span className="font-bold">{dog.size}</span>
                        </div>
                        <div className="bg-secondary/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                            <DogIcon className="h-5 w-5 text-primary" />
                            <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">品种</span>
                            <span className="font-bold truncate w-full">{dog.breed}</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold">关于 {dog.name}</h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                            {dog.description}
                        </p>
                    </div>

                    <div className="pt-6">
                        {dog.status === 'AVAILABLE' ? (
                            <Link
                                href={`/apply/${dog.id}`}
                                className="w-full inline-flex h-14 items-center justify-center rounded-2xl bg-primary px-8 text-lg font-bold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]"
                            >
                                申请领养 {dog.name}
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="w-full h-14 rounded-2xl bg-muted text-muted-foreground text-lg font-bold cursor-not-allowed"
                            >
                                已被志同道合的人领养
                            </button>
                        )}
                        <p className="text-center text-sm text-muted-foreground mt-4">
                            提交申请后，我们的工作人员会在 3 个工作日内联系您。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
