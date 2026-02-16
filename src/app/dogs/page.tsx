import Link from "next/link";
import prisma from "@/lib/prisma";
import { Search } from "lucide-react";

async function getDogs(status?: string) {
    const where = status ? { status: status.toUpperCase() } : {};
    return await prisma.dog.findMany({
        where,
        orderBy: { createdAt: "desc" },
    });
}

export default async function DogsPage({
    searchParams,
}: {
    searchParams: { status?: string };
}) {
    // Await searchParams in Next.js 15+? No, this is 14+. Next 15 requires async searchParams.
    // Package.json says "next": "16.1.6". So YES, searchParams is Promise.
    // Need to await it.
    const { status } = await searchParams; // Await it!

    const dogs = await getDogs(status);

    return (
        <div className="container py-10 px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">寻找你的伙伴</h1>
                    <p className="text-muted-foreground mt-2">
                        浏览所有正在等待领养的狗狗。
                    </p>
                </div>

                {/* Simple Filter Links */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/dogs"
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!status ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}
                    >
                        全部
                    </Link>
                    <Link
                        href="/dogs?status=available"
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${status === 'available' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}
                    >
                        待领养
                    </Link>
                    <Link
                        href="/dogs?status=adopted"
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${status === 'adopted' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}
                    >
                        已领养
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dogs.map((dog: any) => (
                    <Link href={`/dogs/detail/${dog.id}`} key={dog.id} className="group block h-full">
                        <div className="rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:-translate-y-1 h-full flex flex-col overflow-hidden">
                            <div className="aspect-square relative overflow-hidden bg-muted">
                                <img
                                    src={dog.imageUrl}
                                    alt={dog.name}
                                    className="object-cover w-full h-full transition-transform group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide shadow-sm ${dog.status === 'AVAILABLE' ? 'bg-green-500 text-white' : 'bg-zinc-500 text-white'}`}>
                                        {dog.status === 'AVAILABLE' ? '待领养' : '已领养'}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="font-bold text-xl">{dog.name}</h2>
                                    <span className="text-xs text-muted-foreground bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full">
                                        {dog.breed}
                                    </span>
                                </div>
                                <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
                                    {dog.description}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t">
                                    <span className="text-sm font-medium">{dog.age}</span>
                                    <span className="text-sm font-bold text-primary group-hover:underline">查看详情 &rarr;</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
                {dogs.length === 0 && (
                    <div className="col-span-full text-center py-20 text-muted-foreground">
                        没有找到符合条件的狗狗。
                    </div>
                )}
            </div>
        </div>
    );
}
